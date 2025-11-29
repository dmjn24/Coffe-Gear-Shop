import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import {
  addToWishlist,
  removeFromWishlist,
} from "@/redux/slices/wishlistSlice";
import { addToCart, removeFromCart } from "@/redux/slices/cartSlice";
import { FaHeart, FaShoppingCart } from "react-icons/fa";

export default function CategoryProductsGrid({
  products,
  loading,
}: {
  products: any[];
  loading: boolean;
}) {
  const dispatch = useAppDispatch();
  const wishlist = useAppSelector((state) => state.wishlist.items);
  const cartItems = useAppSelector((state) => state.cart.items);

  if (loading)
    return <p className="text-center py-20 text-gray-500">Loading...</p>;

  if (!products.length)
    return (
      <p className="text-center py-20 text-gray-500">No products found.</p>
    );

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {products.map((product) => {
        const inStock = product.stock > 0;
        const lowStock = product.stock > 0 && product.stock <= 5;

        const isWishlisted = wishlist.some((i) => i.id === product.id);
        const inCart = cartItems.some((i) => i.id === product.id);

        return (
          <div
            key={product.id}
            className="group relative border p-4 rounded-xl shadow-sm bg-white transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
          >
            {/* WISHLIST BUTTON */}

            <button
              title={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
              onClick={() =>
                isWishlisted
                  ? dispatch(removeFromWishlist(product.id))
                  : dispatch(
                      addToWishlist({
                        id: product.id,
                        title: product.name,
                        image: product.images?.[0]?.image_url,
                        price: product.price,
                      })
                    )
              }
              className="absolute top-3 right-3 z-20 bg-white p-2 rounded-full shadow-md hover:bg-gray-100 transition"
            >
              <FaHeart
                className={`w-5 h-5 ${
                  isWishlisted ? "text-red-500" : "text-gray-400"
                }`}
              />
            </button>
            {/* IMAGE */}
            <div className="overflow-hidden rounded-xl">
              <img
                src={product.images?.[0]?.image_url}
                alt={product.name}
                className="w-full h-48 object-cover rounded-xl transition-transform duration-300 group-hover:scale-105"
              />
            </div>

            {/* DISCOUNT BADGE */}
            <div className="text-right">
              {product.discount && (
                <span className="inline-block mt-3 text-right px-2 py-1 text-xs bg-red-500 text-white rounded-full">
                  -{product.discount}%
                </span>
              )}
            </div>

            {/* NAME + BRAND */}
            <h2 className="font-semibold mt-2">{product.name}</h2>
            <p className="text-gray-600 text-xs mt-0.5">
              {product.brand?.name}
            </p>

            {/* DESCRIPTION */}
            {product.description && (
              <p className="text-gray-500 text-sm mt-1 line-clamp-2">
                {product.description}
              </p>
            )}

            {/* PRICE */}
            <p className="mt-3 font-bold text-lg">${product.price}</p>

            {/* STOCK INDICATOR */}
            <div className="mt-2">
              {inStock ? (
                <span
                  className={`px-3 py-1 text-xs rounded-lg ${
                    lowStock
                      ? "bg-orange-100 text-orange-700"
                      : "bg-green-100 text-green-700"
                  }`}
                >
                  {lowStock ? `Only ${product.stock} left!` : "In Stock"}
                </span>
              ) : (
                <span className="px-3 py-1 text-xs rounded-lg bg-red-100 text-red-700">
                  Out of Stock
                </span>
              )}
            </div>

            {/* ADD TO CART BUTTON */}
            <button
              disabled={!inStock}
              onClick={() =>
                dispatch(
                  addToCart({
                    id: product.id,
                    title: product.name,
                    image: product.images?.[0]?.image_url,
                    price: product.price,
                    quantity: 1,
                  })
                )
              }
              className={`w-full mt-4 flex items-center justify-center gap-2 py-2 rounded-lg font-medium transition
                ${
                  inCart
                    ? "bg-gray-200 text-gray-600 cursor-not-allowed"
                    : "bg-blue-600 text-white hover:bg-blue-700"
                }
                ${!inStock && "opacity-50 cursor-not-allowed"}
              `}
            >
              <FaShoppingCart />
              {inCart ? "In Cart" : "Add to Cart"}
            </button>
          </div>
        );
      })}
    </div>
  );
}
