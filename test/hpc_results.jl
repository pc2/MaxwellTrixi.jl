# Thread pinning and results of a cluster run, included by test_hpc.jl and test_reference.jl.
# Each run writes junit.xml with the test results, metrics.txt in OpenMetrics format and its data files to <case>/<variant>/ below HPC_RESULTS_DIR, by default results/.

using TestReports
using DelimitedFiles: writedlm
using ThreadPinning: pinthreads, getcpuids

# Threads that move between cores distort the timings, so each thread stays on one core of those that the job may use.
# The main task runs on the interactive thread, which takes part in the threaded loops, so that pool is pinned as well.
pinthreads(:affinitymask; threadpool = :all)
println("Julia threads on the cores ", getcpuids(; threadpool = :all))

const CASE = replace(ENV["TRIXI_TEST"], r"^(hpc|reference)_" => "")
const VARIANT = get(ENV, "HPC_VARIANT", "default")
const RESULTS_DIR = joinpath(get(ENV, "HPC_RESULTS_DIR", pkgdir(MaxwellTrixi, "results")),
                             CASE, VARIANT)
const EXAMPLES_DIR = pkgdir(MaxwellTrixi, "examples")
const MAXITERS = 10_000_000

function repository_commit()
    for key in ("CI_COMMIT_SHA", "GITHUB_SHA")
        haskey(ENV, key) && return ENV[key]
    end
    try
        return readchomp(`git -C $(pkgdir(MaxwellTrixi)) rev-parse HEAD`)
    catch
        return "unknown"
    end
end

const LABELS = (; case = CASE, variant = VARIANT, threads = Threads.nthreads(), ranks = 1,
                commit = repository_commit(), trixi = string(pkgversion(Trixi)),
                julia = string(VERSION), pipeline = get(ENV, "CI_PIPELINE_ID", ""),
                job = get(ENV, "CI_JOB_ID", ""), slurm_job = get(ENV, "SLURM_JOB_ID", ""))
const METRICS = String[]

# One OpenMetrics line per value; the labels identify the run.
function record(name, value; labels...)
    text = join(("$key=\"$label\"" for (key, label) in pairs(merge(LABELS, (; labels...)))),
                ",")
    push!(METRICS, "maxwelltrixi_$name{$text} $value")
end

# Calls and seconds of the right-hand side in Trixi's timer since its last reset.
# Trixi names the section differently across its versions.
function rhs_timing()
    sections = Trixi.TimerOutputs.todict(Trixi.timer())["inner_timers"]
    rhs = haskey(sections, "rhs!") ? sections["rhs!"] : sections["rhs_hyperbolic!"]
    return rhs["n_calls"], rhs["time_ns"] / 1e9
end

function write_data(columns)
    mkpath(RESULTS_DIR)
    names = reshape([first(column) for column in columns], 1, :)
    open(joinpath(RESULTS_DIR, "data.csv"), "w") do io
        writedlm(io, [names; reduce(hcat, last.(columns))], ',')
    end
end

function write_results(report_set)
    mkpath(RESULTS_DIR)
    write(joinpath(RESULTS_DIR, "metrics.txt"), join(METRICS, '\n') * '\n')
    open(joinpath(RESULTS_DIR, "junit.xml"), "w") do io
        print(io, report(report_set))
    end
    println("results in $RESULTS_DIR")
end
