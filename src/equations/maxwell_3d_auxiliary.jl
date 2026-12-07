# `HeterogeneousAuxiliary` keeps the material and pole parameters of `Heterogeneous` in the auxiliary variables of Trixi.jl.
# Each method below rebuilds the state of the `Heterogeneous` layout, evaluates the `Heterogeneous` method, and drops the passive components again, which have zero flux and zero source.

const MaxwellEquations3DAuxiliary = MaxwellEquations3D{HeterogeneousAuxiliary}

function Trixi.nauxvariables(::MaxwellEquations3D{HeterogeneousAuxiliary, Dispersion}) where {Dispersion}
    return num_material_components(Heterogeneous) +
           num_pole_parameters(Heterogeneous, Dispersion)
end

@inline heterogeneous_equations(equations::MaxwellEquations3DAuxiliary) = MaxwellEquations3D{Heterogeneous}(equations)

function Trixi.auxvarnames(equations::MaxwellEquations3DAuxiliary)
    heterogeneous = heterogeneous_equations(equations)
    return (material_names(heterogeneous)..., pole_parameter_names(heterogeneous)...)
end

# State of the `Heterogeneous` layout: fields, auxiliary variables, remaining components.
@inline function heterogeneous_state(u, aux,
                                     equations::MaxwellEquations3D{HeterogeneousAuxiliary,
                                                                   Dispersion, Absorber,
                                                                   NVARS}) where {
                                                                                  Dispersion,
                                                                                  Absorber,
                                                                                  NVARS}
    num_aux = Trixi.nauxvariables(equations)
    return SVector(ntuple(i -> i <= 6 ? u[i] :
                               (i <= 6 + num_aux ? aux[i - 6] : u[i - num_aux]),
                          Val(NVARS + num_aux)))
end

# Inverse of `heterogeneous_state` for the components of the state.
@inline function auxiliary_state(u_heterogeneous,
                                 equations::MaxwellEquations3D{HeterogeneousAuxiliary,
                                                               Dispersion, Absorber,
                                                               NVARS}) where {Dispersion,
                                                                              Absorber,
                                                                              NVARS}
    num_aux = Trixi.nauxvariables(equations)
    return SVector(ntuple(i -> i <= 6 ? u_heterogeneous[i] : u_heterogeneous[i + num_aux],
                          Val(NVARS)))
end

"""
    default_material_field(x, equations::MaxwellEquations3D{HeterogeneousAuxiliary})

Auxiliary variables of the material and poles of `equations` at every node, to be passed as `aux_field` to `SemidiscretizationHyperbolic`.
Assign the materials per element afterwards with [`set_materials!`](@ref).
"""
function default_material_field(x, equations::MaxwellEquations3DAuxiliary)
    heterogeneous = heterogeneous_equations(equations)
    return vcat(default_materials(heterogeneous), default_pole_parameters(heterogeneous))
end

function material_state(material::Material, equations::MaxwellEquations3DAuxiliary)
    return material_state(material, heterogeneous_equations(equations))
end

for Direction in (AbstractVector, Integer)
    @eval begin
        @inline function Trixi.flux(u, aux, direction::$Direction,
                                    equations::MaxwellEquations3DAuxiliary)
            f = Trixi.flux(heterogeneous_state(u, aux, equations), direction,
                           heterogeneous_equations(equations))
            return auxiliary_state(f, equations)
        end

        @inline function (numerical_flux::FluxUpwindPenalty)(u_ll, u_rr, aux_ll, aux_rr,
                                                             direction::$Direction,
                                                             equations::MaxwellEquations3DAuxiliary)
            f = numerical_flux(heterogeneous_state(u_ll, aux_ll, equations),
                               heterogeneous_state(u_rr, aux_rr, equations), direction,
                               heterogeneous_equations(equations))
            return auxiliary_state(f, equations)
        end

        @inline function Trixi.max_abs_speed_naive(u_ll, u_rr, aux_ll, aux_rr,
                                                   direction::$Direction,
                                                   equations::MaxwellEquations3DAuxiliary)
            return Trixi.max_abs_speed_naive(heterogeneous_state(u_ll, aux_ll, equations),
                                             heterogeneous_state(u_rr, aux_rr, equations),
                                             direction, heterogeneous_equations(equations))
        end
    end
end

@inline function Trixi.max_abs_speeds(u, aux, equations::MaxwellEquations3DAuxiliary)
    return Trixi.max_abs_speeds(heterogeneous_state(u, aux, equations),
                                heterogeneous_equations(equations))
end

@inline Trixi.cons2prim(u, aux, ::MaxwellEquations3DAuxiliary) = u

@inline function Trixi.cons2entropy(u, aux, equations::MaxwellEquations3DAuxiliary)
    w = Trixi.cons2entropy(heterogeneous_state(u, aux, equations),
                           heterogeneous_equations(equations))
    return auxiliary_state(w, equations)
end

function Trixi.energy_total(u, aux, equations::MaxwellEquations3DAuxiliary)
    return Trixi.energy_total(heterogeneous_state(u, aux, equations),
                              heterogeneous_equations(equations))
end

# Boundaries have no separate exterior material, so both sides use the interior one.
@inline function (boundary_condition::MaxwellBoundaryCondition)(u_inner,
                                                                aux_inner::AbstractVector,
                                                                normal_direction::AbstractVector,
                                                                x, t, surface_flux,
                                                                equations::MaxwellEquations3DAuxiliary)
    u_outer = boundary_state(boundary_condition, u_inner, x, t, equations)
    return boundary_flux(boundary_condition, surface_flux)(u_inner, u_outer, aux_inner,
                                                           aux_inner, normal_direction,
                                                           equations)
end

@inline function (flux::FluxTotalFieldScatteredField)(u_ll, u_rr, aux_ll, aux_rr,
                                                      normal_direction, equations)
    return flux.surface_flux(u_ll, u_rr, aux_ll, aux_rr, normal_direction, equations)
end

const PointwiseSourceTerms = Union{typeof(source_terms_conductivity),
                                   typeof(source_terms_dispersive), SourceTermsPML,
                                   CombinedSourceTerms, HertzianDipole}

@inline function (source::PointwiseSourceTerms)(u, aux, x, t,
                                                equations::MaxwellEquations3DAuxiliary)
    s = source(heterogeneous_state(u, aux, equations), x, t,
               heterogeneous_equations(equations))
    return auxiliary_state(s, equations)
end

# The quadrature of `ProjectedSourceTerms` evaluates the sources without auxiliary variables.
function Trixi.calc_sources!(backend::Nothing, du, u, t, source::ProjectedSourceTerms,
                             equations::MaxwellEquations3DAuxiliary, dg::DGSEM, cache)
    throw(ArgumentError("ProjectedSourceTerms need MaxwellEquations3D(Heterogeneous()) instead of HeterogeneousAuxiliary()"))
end
