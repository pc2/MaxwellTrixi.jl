@doc raw"""
    Material(; epsilon = 1.0, mu = one(epsilon), sigma = zero(epsilon),
             drude = (), lorentz = ())

Relative permittivity, relative permeability and normalized conductivity of a
linear medium, assigned per element with [`set_materials!`](@ref). A dispersive
medium adds tuples of [`DrudePole`](@ref)s and [`LorentzPole`](@ref)s, with
`epsilon` the high-frequency permittivity ``\epsilon_\infty``; it needs
equations with at least as many poles of each kind, the remaining poles of the
element are inactive.
"""
struct Material{RealT <: Real, Drude <: Tuple, Lorentz <: Tuple}
    epsilon::RealT
    mu::RealT
    sigma::RealT
    drude::Drude
    lorentz::Lorentz
end

Material(epsilon::Real, mu::Real, sigma::Real) = Material(epsilon, mu, sigma, (), ())

function Material(; epsilon = 1.0, mu = one(epsilon), sigma = zero(epsilon), drude = (),
                  lorentz = ())
    epsilon, mu, sigma = promote(float(epsilon), float(mu), float(sigma))
    RealT = typeof(epsilon)
    return Material(epsilon, mu, sigma,
                    map(pole -> convert(DrudePole{RealT}, pole), Tuple(drude)),
                    map(pole -> convert(LorentzPole{RealT}, pole), Tuple(lorentz)))
end

@inline material_components(material::Material) = SVector(material.epsilon, material.mu,
                                                          material.sigma)

@doc raw"""
    relative_permittivity(material::Material, frequency)

Complex relative permittivity ``\epsilon(\omega)`` of `material` at the
`frequency` ``f = \omega / 2\pi``, with the time dependence ``e^{-i \omega t}``
of [`mie_efficiencies`](@ref) and [`slab_transmittance_reflectance`](@ref), so
that absorption gives ``\operatorname{Im} \epsilon > 0``. The conductivity
contributes ``i \sigma / \omega``.
"""
function relative_permittivity(material::Material, frequency)
    omega = 2 * pi * frequency
    epsilon = complex(material.epsilon) + im * material.sigma / omega
    for pole in material.drude
        epsilon -= pole.plasma_frequency^2 / (omega^2 + im * pole.damping * omega)
    end
    for pole in material.lorentz
        epsilon += pole.delta_epsilon * pole.resonance_frequency^2 /
                   (pole.resonance_frequency^2 - omega^2 - im * pole.damping * omega)
    end
    return epsilon
end

# Passive components of the state for `material`: epsilon, mu, sigma and the pole
# parameters, padded with inactive poles up to the poles of the equations.
function material_state(material::Material,
                        equations::MaxwellEquations3D{Heterogeneous, Dispersion}) where {Dispersion}
    num_drude = num_drude_poles(Dispersion)
    num_lorentz = num_lorentz_poles(Dispersion)
    if length(material.drude) > num_drude || length(material.lorentz) > num_lorentz
        throw(ArgumentError("the material has $(length(material.drude)) Drude and $(length(material.lorentz)) Lorentz poles, the equations only $num_drude and $num_lorentz"))
    end
    RealT = eltype(equations.epsilon)
    drude = ntuple(k -> k <= length(material.drude) ? material.drude[k] :
                        DrudePole(zero(RealT), zero(RealT)), num_drude)
    lorentz = ntuple(k -> k <= length(material.lorentz) ? material.lorentz[k] :
                          LorentzPole(zero(RealT), zero(RealT), zero(RealT)), num_lorentz)
    return vcat(material_components(material),
                pole_parameter_vector(drude, lorentz, RealT))
end

function element_centroid(md, element)
    return SVector(ntuple(d -> sum(view(md.xyz[d], :, element)) / size(md.xyz[d], 1), 3))
end

function element_centroid(node_coordinates::AbstractArray{<:Any, 5}, element)
    nodes = view(node_coordinates, :, :, :, :, element)
    return SVector(ntuple(d -> sum(view(nodes, d, :, :, :)) /
                               length(view(nodes, d, :, :, :)),
                          3))
end

centroid_source(mesh::DGMultiMesh, cache) = mesh.md
centroid_source(mesh, cache) = cache.elements.node_coordinates

"""
    set_materials!(u_ode, semi, material_at)
    set_materials!(u_ode, semi, element_groups, materials::AbstractDict)
    set_materials!(semi, material_at)
    set_materials!(semi, element_groups, materials::AbstractDict)

Assign a [`Material`](@ref) to every element.
The forms with `material_at` evaluate `material_at(x)` at the element centroid, the forms with `element_groups` look up `materials[element_groups[element]]`, for example with the groups of an [`ImportedMesh`](@ref).
With [`MaxwellEquations3D`](@ref)`{Heterogeneous}` the material is written into the passive components of the state, so call the forms with `u_ode` after `semidiscretize` on `ode.u0`.
With `MaxwellEquations3D{HeterogeneousAuxiliary}` the material is written into the auxiliary variables of `semi`, so call the forms without `u_ode` before solving.
"""
function set_materials!(u_ode, semi, material_at)
    check_material_model(semi, Heterogeneous, "set_materials!(u_ode, semi, ...)")
    return set_materials_by_element!(u_ode, semi, material_states(semi, material_at))
end

function set_materials!(u_ode, semi, element_groups::AbstractVector{<:Integer},
                        materials::AbstractDict)
    check_material_model(semi, Heterogeneous, "set_materials!(u_ode, semi, ...)")
    return set_materials_by_element!(u_ode, semi,
                                     material_states(semi, element_groups, materials))
end

function set_materials!(semi::Trixi.AbstractSemidiscretization, material_at)
    check_material_model(semi, HeterogeneousAuxiliary, "set_materials!(semi, ...)")
    return set_auxiliary_materials!(semi, material_states(semi, material_at))
end

function set_materials!(semi::Trixi.AbstractSemidiscretization,
                        element_groups::AbstractVector{<:Integer}, materials::AbstractDict)
    check_material_model(semi, HeterogeneousAuxiliary, "set_materials!(semi, ...)")
    return set_auxiliary_materials!(semi,
                                    material_states(semi, element_groups, materials))
end

function check_material_model(semi, Model, form)
    equations = Trixi.mesh_equations_solver_cache(semi)[2]
    if !(equations isa MaxwellEquations3D{Model})
        throw(ArgumentError("$form needs MaxwellEquations3D($(nameof(Model))()), got $(typeof(equations).name.wrapper) with material $(typeof(equations).parameters[1])"))
    end
    return nothing
end

# Function returning the material components of every element.
function material_states(semi, material_at)
    mesh, equations, solver, cache = Trixi.mesh_equations_solver_cache(semi)
    geometry = centroid_source(mesh, cache)
    return element -> material_state(material_at(element_centroid(geometry, element)),
                                     equations)
end

function material_states(semi, element_groups, materials)
    mesh, equations, solver, cache = Trixi.mesh_equations_solver_cache(semi)
    num_elements = Trixi.nelements(mesh, solver, cache)
    length(element_groups) == num_elements ||
        throw(ArgumentError("got $(length(element_groups)) element groups for $num_elements elements"))
    for group in unique(element_groups)
        haskey(materials, group) ||
            throw(ArgumentError("no material given for element group $group"))
    end
    return element -> material_state(materials[element_groups[element]], equations)
end

# Trixi.jl derives the auxiliary variables at interfaces and mortars from those of the elements, so they are derived again after the elements are set.
function set_auxiliary_materials!(semi, state_of_element)
    mesh, equations, solver, cache = Trixi.mesh_equations_solver_cache(semi)
    (; aux_vars) = cache
    (; aux) = aux_vars
    for element in Trixi.eachelement(solver, cache)
        components = state_of_element(element)
        for k in eachnode(solver), j in eachnode(solver), i in eachnode(solver),
            v in eachindex(components)

            aux[v, i, j, k, element] = components[v]
        end
    end
    Trixi.init_aux_surface_node_vars!(aux_vars, mesh, equations, solver, cache)
    return semi
end

function set_materials_by_element!(u_ode, semi, material_of_element)
    u = Trixi.wrap_array(u_ode, semi)
    return set_materials_by_element!(u, material_of_element)
end

# `state_of_element(element)` returns the passive components from index 7 on.
function set_materials_by_element!(u::AbstractArray{<:Any, 5}, state_of_element)
    for element in axes(u, 5)
        components = state_of_element(element)
        for k in axes(u, 4), j in axes(u, 3), i in axes(u, 2), v in eachindex(components)
            u[6 + v, i, j, k, element] = components[v]
        end
    end
    return u
end

function set_materials_by_element!(u, state_of_element)
    for element in axes(u, 2)
        components = state_of_element(element)
        for node in axes(u, 1)
            u_node = u[node, element]
            for v in eachindex(components)
                u_node = Base.setindex(u_node, components[v], 6 + v)
            end
            u[node, element] = u_node
        end
    end
    return u
end
