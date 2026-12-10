module TestReference

using Test
using Trixi
using MaxwellTrixi
using OrdinaryDiffEqLowStorageRK
using OrdinaryDiffEqLowOrderRK: RK4
using StaticArrays: SVector

# The resonant cavity in MaxwellTrixi and in the reference solver OpenSEMBA/dgtd, timed in one process after the other on the same node.
# TRIXI_TEST=reference_cavity selects it, HPC_VARIANT=p<polydeg>l<level> sets the polynomial degree and the refinement level.
# Both solvers read the same mesh file and use upwind fluxes, the classical Runge-Kutta method with the same fixed step, and one thread.
# HPC_VARIANT=p<polydeg>l<level>t<threads> compares the thread scaling instead, both solvers then use that many threads and run the classical Runge-Kutta method alone.
# The reference solver runs with one OpenMP thread on each core of the Julia threads.
# On level 0 they compute on identical elements, on finer levels each refines the mesh itself.
# OPENSEMBA_DGTD names the executable that hpc/install_opensemba.sh builds, without it only MaxwellTrixi runs.
# MaxwellTrixi also runs with further time integrators, which compares them at the accuracy of the spatial discretization.

include("hpc_results.jl")

const POLYDEG, LEVEL, SCALING = let variant = match(r"^p(\d+)l(\d+)(?:t(\d+))?$", VARIANT)
    variant === nothing &&
        error("variant $VARIANT is not of the form p<polydeg>l<level> or p<polydeg>l<level>t<threads>")
    threads = variant[3]
    threads === nothing || parse(Int, threads) == Threads.nthreads() ||
        error("variant $VARIANT asks for $threads threads, Julia runs $(Threads.nthreads())")
    parse(Int, variant[1]), parse(Int, variant[2]), threads !== nothing
end
const THREADS = Threads.nthreads()
# ThreadPinning pins the first of these threads to the cores where the threaded loops of Trixi run.
const CORES = first(getcpuids(; threadpool = :all), THREADS)
# Level 2 takes sixteen times as long per simulated time as level 1, so it runs once and over a quarter of the time.
const FINAL_TIME = LEVEL < 2 ? 1.0 : 0.25
const REPETITIONS = LEVEL < 2 ? 3 : 1
# Integrators with a fixed step, and how far their stability regions reach along the negative real axis.
const FIXED_STEP_INTEGRATORS = ("RK4" => (RK4(), 2.785),
                                "CarpenterKennedy2N54" => (CarpenterKennedy2N54(williamson_condition = false),
                                                           4.656),
                                "NDBLSRK144" => (NDBLSRK144(williamson_condition = false),
                                                 18.521))
const INTEGRATORS = SCALING ? (first(FIXED_STEP_INTEGRATORS),) : FIXED_STEP_INTEGRATORS
# Fraction of the largest stable step that these integrators use.
const STEP_FRACTION = 2 / 3
# Tolerance of the error-based step size control of RDPK3SpFSAL49.
const TOLERANCE = 1.0e-6
# Points inside the unit cube, away from the nodal planes of the mode.
const PROBE_POINTS = vec([SVector(x, y, z)
                          for x in (0.17, 0.39, 0.61, 0.83), y in (0.17, 0.39, 0.61, 0.83),
                              z in (0.17, 0.39, 0.61, 0.83)])
# Bound on the error at the probe points, which catches an unstable run.
const ERROR_BOUND = 0.05
# The errors of the two solvers differ by less than this fraction, since they discretize the same problem in the same way.
const ERROR_AGREEMENT = 0.5
const OPENSEMBA = get(ENV, "OPENSEMBA_DGTD", "")
isempty(OPENSEMBA) || isfile(OPENSEMBA) ||
    error("OPENSEMBA_DGTD names no file, run hpc/install_opensemba.sh first: $OPENSEMBA")
# The default operator of OpenSEMBA/dgtd assembles a sparse matrix, which takes 2.6 GiB at degree 3 on level 0 and eight times more per level.
const OPENSEMBA_OPERATORS = LEVEL == 0 ? ("hesthaven", "global") : ("hesthaven",)

function probe_error(states, exact)
    maximum(maximum(abs, state - reference)
            for (state, reference) in zip(states, exact))
end

# Largest magnitude of the eigenvalues of the right-hand side, by power iteration.
# With upwind fluxes this eigenvalue is real and negative, so it sets the largest stable step of the integrators above.
# Trixi's step size estimate does not follow it across the refinement levels.
function spectral_radius(ode; iterations = 100)
    state, image = copy(ode.u0), similar(ode.u0)
    growth = 0.0
    for _ in 1:iterations
        ode.f(image, state, ode.p, 0.0)
        growth = sqrt(sum(abs2, image) / sum(abs2, state))
        state .= image ./ growth
    end
    return growth
end

# The fastest of several solves, with the wall time of the time loop and the calls and seconds of the right-hand side.
function timed_solve(ode, warmup, algorithm; options...)
    # the first solve compiles
    solve(warmup, algorithm; save_everystep = false, options...)
    best = nothing
    for _ in 1:REPETITIONS
        Trixi.reset_timer!(Trixi.timer())
        start = time_ns()
        sol = solve(ode, algorithm; save_everystep = false, maxiters = MAXITERS, options...)
        loop_time = (time_ns() - start) / 1e9
        calls, rhs_time = rhs_timing()
        if best === nothing || loop_time < best.loop_time
            best = (; sol, loop_time, calls, rhs_time)
        end
    end
    return best
end

function record_solve(timed, semi, analysis_callback, max_error; labels...)
    ndofs = Trixi.ndofs(semi)
    threads = Threads.nthreads()
    record("ndofs", ndofs; labels...)
    record("steps", timed.sol.stats.naccept; labels...)
    record("rhs_calls", timed.calls; labels...)
    record("rhs_seconds", timed.rhs_time; labels...)
    record("loop_seconds", timed.loop_time; labels...)
    record("time_per_dof_per_rhs_seconds", timed.rhs_time * threads / (ndofs * timed.calls);
           labels...)
    record("pid_seconds", timed.loop_time * threads / (ndofs * timed.calls); labels...)
    record("probe_absolute_error", max_error; labels...)
    record("l2_absolute_error", sqrt(sum(abs2, analysis_callback(timed.sol).l2)); labels...)
end

# Input of OpenSEMBA/dgtd for the cavity with its first resonant mode as the initial electric field.
# A point probe that records every `steps` steps holds the initial and the final state.
function opensemba_input(operator, steps)
    probes = join(("""{"position": [$(join(point, ", "))], "steps": $steps}"""
                   for point in PROBE_POINTS), ",\n      ")
    return """
    {
      "solver_options": {
        "evolution_operator": "$operator",
        "upwind_alpha": 1.0,
        "order": $POLYDEG,
        "ode_type": 0,
        "time_step": $(FINAL_TIME / steps),
        "final_time": $FINAL_TIME,
        "checkpoint_percent": 0
      },
      "model": {
        "filename": "$CASE.msh",
        "refinement": $LEVEL,
        "materials": [{"tags": [1], "type": "vacuum"}],
        "boundaries": [{"tags": [1, 2, 3, 4, 5, 6], "type": "PEC"}]
      },
      "probes": {
        "point": [
          $probes
        ]
      },
      "sources": [
        {
          "type": "initial",
          "field_type": "electric",
          "polarization": [0.0, 0.0, 1.0],
          "magnitude": {"type": "resonant", "modes": [1, 1]}
        }
      ]
    }
    """
end

# Statistics, log and final probe states of a finished run in `directory`.
function opensemba_result(directory, wall_time)
    output = joinpath(only(readdir(joinpath(directory, "exports", "SimulationData");
                                   join = true)), CASE)
    statistics = read(joinpath(output, "SimulationStats", "statistics_rank0.dat"), String)
    value(key) = parse(Float64, match(Regex("\\Q$key\\E: *(\\S+)"), statistics)[1])
    log = read(joinpath(directory, "run.log"), String)
    # the solver prints averages of its operator application in milliseconds while it runs
    averages = [(parse(Int, sample[1]), parse(Float64, sample[2]))
                for sample in eachmatch(r"avg of (\d+) calls, ms/call\)\n.*\n.*\n\s*0\s*\|\s*([0-9.]+)",
                                        log)]
    rhs_time = isempty(averages) ? nothing :
               sum(prod, averages) / sum(first, averages) / 1e3
    states = map(eachindex(PROBE_POINTS)) do index
        lines = readlines(joinpath(output, "PointProbes", "PointProbe$(index - 1).dat"))
        position = parse.(Float64, split(lines[3]))
        isapprox(position, PROBE_POINTS[index]; atol = 1.0e-5) ||
            error("probe $(index - 1) is at $position instead of $(PROBE_POINTS[index])")
        return SVector{6}(parse.(Float64, split(lines[end]))[2:7])
    end
    return (; wall_time, rhs_time, states,
            steps = parse(Int, match(r"Steps Left\s*:\s*(\d+)", log)[1]),
            setup_time = value("Initialization Time"),
            loop_time = value("Simulation Run Time"),
            elements = round(Int, value("Number of Mesh Elements")),
            ndofs = round(Int, value("Number of Local Degrees of Freedom")),
            memory = max(value("Assembly Peak Memory Consumption (B)"),
                         value("Temporal Evolution Peak Sampled Memory (B)")))
end

# The fastest of several runs on one rank.
# The solver expects <case>/<case>.json next to <case>/<case>.msh and writes below its working directory.
# Its element loop uses OpenMP threads on every device, the device omp adds them to the vector operations of the time integrator.
function run_opensemba(operator, steps, mesh_file)
    directory = joinpath(RESULTS_DIR, "opensemba_$operator")
    input = joinpath(directory, CASE, "$CASE.json")
    mkpath(dirname(input))
    cp(mesh_file, joinpath(directory, CASE, "$CASE.msh"); force = true)
    write(input, opensemba_input(operator, steps))
    device = THREADS == 1 ? "cpu" : "omp"
    command = addenv(Cmd(`taskset --cpu-list $(join(CORES, ",")) $OPENSEMBA -i $input --device $device`;
                         dir = directory),
                     "OMP_NUM_THREADS" => string(THREADS), "OMP_PLACES" => "cores",
                     "OMP_PROC_BIND" => "close")
    best = nothing
    for _ in 1:REPETITIONS
        rm(joinpath(directory, "exports"); recursive = true, force = true)
        wall_time = @elapsed open(joinpath(directory, "run.log"), "w") do log
            run(pipeline(command; stdout = log, stderr = log))
        end
        result = opensemba_result(directory, wall_time)
        if best === nothing || result.loop_time < best.loop_time
            best = result
        end
    end
    return best
end

# hpc/install_opensemba.sh writes the commit of the solver next to its bin directory.
function opensemba_commit()
    marker = joinpath(dirname(dirname(OPENSEMBA)), "VERSION")
    return isfile(marker) ? String(first(split(read(marker, String)))) : "unknown"
end

elixir = joinpath(EXAMPLES_DIR, "dgmulti_3d", "elixir_maxwell_3d_cavity_gmsh.jl")
println("reference case $CASE, variant $VARIANT, $(Threads.nthreads()) threads: $elixir")
# The first setup compiles, the second one takes the time of the setup alone.
first_setup_time = @elapsed trixi_include(@__MODULE__, elixir; polydeg = POLYDEG,
                                          initial_refinement_level = LEVEL,
                                          tspan = (0.0, 0.0))
setup_time = @elapsed trixi_include(@__MODULE__, elixir; polydeg = POLYDEG,
                                    initial_refinement_level = LEVEL, tspan = (0.0, 0.0))

ode = semidiscretize(semi, (0.0, FINAL_TIME))
warmup = semidiscretize(semi, (0.0, FINAL_TIME / 100))
evaluator = PointEvaluator(PROBE_POINTS, semi)
exact = [initial_condition_cavity(point, FINAL_TIME, equations) for point in PROBE_POINTS]
radius = spectral_radius(ode)

report_set = @testset ReportingTestSet "reference $CASE $VARIANT" begin
    reference_steps = 0
    reference_states = nothing
    reference_error = NaN
    @testset "MaxwellTrixi $name" for (name, (algorithm, extent)) in INTEGRATORS
        labels = (; solver = "maxwelltrixi", integrator = name)
        steps = ceil(Int, FINAL_TIME * radius / (STEP_FRACTION * extent))
        best = timed_solve(ode, warmup, algorithm; dt = FINAL_TIME / steps,
                           adaptive = false)
        states = evaluator(best.sol.u[end], semi)
        max_error = probe_error(states, exact)
        @test string(best.sol.retcode) == "Success"
        @test best.sol.stats.naccept == steps
        @test max_error < ERROR_BOUND
        record("time_step", FINAL_TIME / steps; labels...)
        record_solve(best, semi, analysis_callback, max_error; labels...)
        if name == "RK4"
            reference_steps = steps
            reference_states = states
            reference_error = max_error
            record("elements", mesh.md.num_elements; labels...)
            record("first_setup_seconds", first_setup_time; labels...)
            record("setup_seconds", setup_time; labels...)
            record("peak_memory_bytes", Sys.maxrss(); labels...)
        end
    end

    SCALING || @testset "MaxwellTrixi RDPK3SpFSAL49" begin
        best = timed_solve(ode, warmup, RDPK3SpFSAL49(); abstol = TOLERANCE,
                           reltol = TOLERANCE)
        max_error = probe_error(evaluator(best.sol.u[end], semi), exact)
        @test string(best.sol.retcode) == "Success"
        @test max_error < ERROR_BOUND
        record_solve(best, semi, analysis_callback, max_error; solver = "maxwelltrixi",
                     integrator = "RDPK3SpFSAL49")
    end

    isempty(OPENSEMBA) &&
        println("OPENSEMBA_DGTD is not set, the reference solver is skipped")
    @testset "OpenSEMBA $operator" for operator in (isempty(OPENSEMBA) ? () :
                                                    OPENSEMBA_OPERATORS)
        labels = (; solver = "opensemba_$operator", integrator = "RK4",
                  solver_commit = opensemba_commit())
        best = run_opensemba(operator, reference_steps, mesh_file)
        max_error = probe_error(best.states, exact)
        rhs_calls = 4 * best.steps
        @test best.steps == reference_steps
        @test best.ndofs == Trixi.ndofs(semi)
        @test isapprox(max_error, reference_error; rtol = ERROR_AGREEMENT)
        record("ndofs", best.ndofs; labels...)
        record("elements", best.elements; labels...)
        record("time_step", FINAL_TIME / reference_steps; labels...)
        record("steps", best.steps; labels...)
        record("rhs_calls", rhs_calls; labels...)
        record("loop_seconds", best.loop_time; labels...)
        record("pid_seconds", best.loop_time * THREADS / (best.ndofs * rhs_calls);
               labels...)
        if best.rhs_time !== nothing
            record("time_per_dof_per_rhs_seconds", best.rhs_time * THREADS / best.ndofs;
                   labels...)
        end
        record("setup_seconds", best.setup_time; labels...)
        record("wall_seconds", best.wall_time; labels...)
        record("peak_memory_bytes", best.memory; labels...)
        record("probe_absolute_error", max_error; labels...)
        record("probe_absolute_difference", probe_error(best.states, reference_states);
               labels...)
    end
end

write_results(report_set)

# a reporting testset is not counted by its parent, so its outcome is asserted here
@testset "reference $CASE $VARIANT passed" begin
    @test !any_problems(report_set)
end

end # module
