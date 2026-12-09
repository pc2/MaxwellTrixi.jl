# Trixi applies the dense operators of one element with Octavian's threaded matrix-vector product, inside its threaded loops over the elements.
# For operators of this size the threading costs far more than the product itself, so the right-hand side hardly gets faster with threads.
# The methods below are more specific than Trixi's own and replace them for dense operators, until Trixi uses the serial product itself.
# A vector result is the data of one element, a matrix result holds all elements and keeps the threaded product.
@inline function element_product!(out::AbstractVector, A, x, args...)
    return Trixi.Octavian.matmul_serial!(out, A, x, args...)
end
@inline element_product!(out, A, x, args...) = Trixi.Octavian.matmul!(out, A, x, args...)

# out <- A * x
Trixi.mul_by!(A::Matrix) = @inline (out, x) -> element_product!(out, A, x)

# out <- out + α * A * x
function Trixi.mul_by_accum!(A::Matrix, α)
    return @inline (out, x) -> element_product!(out, A, x, α, Trixi.One())
end
