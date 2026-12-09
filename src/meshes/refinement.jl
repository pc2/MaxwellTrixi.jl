# Vertex pairs of the six edges of a tetrahedron.
const TET_EDGES = ((1, 2), (1, 3), (1, 4), (2, 3), (2, 4), (3, 4))

# The six edge midpoints of a tetrahedron span an octahedron.
# Each entry holds the two ends of one of its diagonals and the four other midpoints in cyclic order around it, as indices into `TET_EDGES`.
# The cyclic order makes the four tetrahedra around the diagonal positively oriented.
const OCTAHEDRON_DIAGONALS = ((1, 6, (2, 3, 5, 4)),
                              (2, 5, (1, 4, 6, 3)),
                              (3, 4, (1, 2, 6, 5)))

# Id of the vertex in the middle of the edge between the vertices `i` and `j`, which is appended on first use.
function midpoint!(midpoints, (VX, VY, VZ), i, j)
    return get!(midpoints, minmax(i, j)) do
        push!(VX, (VX[i] + VX[j]) / 2)
        push!(VY, (VY[i] + VY[j]) / 2)
        push!(VZ, (VZ[i] + VZ[j]) / 2)
        return length(VX)
    end
end

"""
    refine_tetrahedra(vertex_coordinates, EToV)

Split every tetrahedron of a conforming, straight-sided mesh into eight.
Return the vertex coordinates and the connectivity of the refined mesh, and a dictionary that maps the sorted vertex pair of every edge to the id of its midpoint vertex.
Existing vertices keep their ids.
The children of element `e` are the rows `8e - 7` to `8e` and keep its orientation.
The refined mesh is conforming, because every face is split into four by its edge midpoints.
"""
function refine_tetrahedra(vertex_coordinates::NTuple{3, AbstractVector},
                           EToV::AbstractMatrix)
    coordinates = map(collect, vertex_coordinates)
    VX, VY, VZ = coordinates
    midpoints = Dict{NTuple{2, Int}, Int}()
    refined = Matrix{Int}(undef, 8 * size(EToV, 1), 4)
    squared_distance(i, j) = (VX[i] - VX[j])^2 + (VY[i] - VY[j])^2 + (VZ[i] - VZ[j])^2

    for element in axes(EToV, 1)
        v = ntuple(i -> EToV[element, i], 4)
        m = map(((i, j),) -> midpoint!(midpoints, coordinates, v[i], v[j]), TET_EDGES)
        # Four children sit at the corners, the other four fill the inner octahedron.
        # Splitting it along its shortest diagonal keeps them well shaped.
        a, b, ring = argmin(((a, b, _),) -> squared_distance(m[a], m[b]),
                            OCTAHEDRON_DIAGONALS)
        children = ((v[1], m[1], m[2], m[3]), (m[1], v[2], m[4], m[5]),
                    (m[2], m[4], v[3], m[6]), (m[3], m[5], m[6], v[4]),
                    ntuple(k -> (m[a], m[b], m[ring[k]], m[ring[mod1(k + 1, 4)]]), 4)...)
        for (child, vertices) in enumerate(children)
            refined[8 * (element - 1) + child, :] .= vertices
        end
    end
    return coordinates, refined, midpoints
end

"""
    refine(imported::ImportedMesh, levels = 1)

Refine a straight-sided mesh uniformly, `levels` times.
Each level splits every tetrahedron into eight and every face of a face set into four.
Children inherit the element group and the face set of their parent.
New vertices lie on the straight edges, so a curved boundary keeps the shape of the coarse mesh.
"""
function refine(imported::ImportedMesh, levels::Integer = 1)
    levels >= 0 ||
        throw(ArgumentError("the number of refinement levels must not be negative, got $levels"))
    if levels > 0 && !isempty(imported.edge_nodes)
        throw(ArgumentError("a mesh with curved tetrahedra cannot be refined, its children would be straight-sided"))
    end
    for _ in 1:levels
        imported = refine_once(imported)
    end
    return imported
end

function refine_once(imported::ImportedMesh)
    refined = refine_tetrahedra(imported.vertex_coordinates, imported.EToV)
    coordinates, EToV, midpoints = refined
    function midpoint(i, j)
        vertex = get(midpoints, minmax(i, j), 0)
        vertex == 0 &&
            throw(ArgumentError("a face set contains the edge $(minmax(i, j)), which belongs to no element"))
        return vertex
    end

    face_sets = Dict{Int, Vector{NTuple{3, Int}}}()
    for (tag, faces) in imported.face_sets
        children = sizehint!(NTuple{3, Int}[], 4 * length(faces))
        for (a, b, c) in faces
            ab, ac, bc = midpoint(a, b), midpoint(a, c), midpoint(b, c)
            push!(children, (a, ab, ac), (ab, b, bc), (ac, bc, c), (ab, bc, ac))
        end
        face_sets[tag] = children
    end

    return ImportedMesh(coordinates, EToV;
                        element_groups = repeat(imported.element_groups, inner = 8),
                        group_names = imported.group_names, face_sets,
                        face_set_names = imported.face_set_names)
end
