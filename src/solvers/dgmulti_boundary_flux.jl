# Trixi computes the boundary flux of `DGMulti` in a serial loop over the boundary faces, so it takes as long on many threads as on one.
# The method below is more specific than Trixi's own and loops over the faces in threads instead, until Trixi does so itself.
# Each face writes only its own points of `flux_face_values`, so the faces are independent.
function Trixi.calc_single_boundary_flux!(cache, t, boundary_condition, boundary_key,
                                          mesh::DGMultiMesh,
                                          have_nonconservative_terms::Trixi.False,
                                          equations::MaxwellEquations3D, dg::DGMulti{3})
    rd = dg.basis
    md = mesh.md
    (; u_face_values, flux_face_values) = cache.solution_container
    (; xyzf, nxyzJ, Jf) = md
    (; surface_flux) = dg.surface_integral
    num_pts_per_face = rd.Nfq ÷ StartUpDG.num_faces(rd.element_type)
    faces = mesh.boundary_faces[boundary_key]

    Trixi.@threaded for index in eachindex(faces)
        face = faces[index]
        for i in Base.OneTo(num_pts_per_face)
            # the points of a face are consecutive in the face arrays
            idM = (face - 1) * num_pts_per_face + i
            normal = SVector{3}(getindex.(nxyzJ, idM)) / Jf[idM]
            x = SVector{3}(getindex.(xyzf, idM))
            flux_face_values[idM] = boundary_condition(u_face_values[idM], normal, x, t,
                                                       surface_flux, equations) * Jf[idM]
        end
    end

    return nothing
end
