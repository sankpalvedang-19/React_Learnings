import { useContext, useState } from "react";
import { MyShop } from "../context/MyWebsite";

function ProductCard({product}) {

  let {setCartItems} = useContext(MyShop)


  const [isFavorite, setIsFavorite] = useState(false);

  return (
    <div className="group relative flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">

      {/* Product Image */}
      <div className="relative flex h-64 items-center justify-center bg-gray-50 p-6">

        <img
          src={product.image}
          alt={product.title}
          className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
        />

        {/* Wishlist */}
        <button
          onClick={() => setIsFavorite(!isFavorite)}
          aria-label="Toggle wishlist"
          className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white text-xl shadow-sm transition hover:scale-110"
        >
          <span className={isFavorite ? "text-red-500" : "text-gray-400"}>
            {isFavorite ? "♥" : "♡"}
          </span>
        </button>

        {/* Category */}
        <span className="absolute left-4 top-4 rounded-full bg-indigo-100 px-3 py-1 text-xs font-semibold capitalize text-indigo-700">
          {product.category}
        </span>
      </div>

      {/* Product Details */}
      <div className="flex flex-1 flex-col p-5">

        <h2 className="mb-2 line-clamp-2 min-h-12 text-base font-semibold text-gray-800">
          {product.title}
        </h2>

        <p className="mb-3 line-clamp-2 text-sm leading-relaxed text-gray-500">
          {product.description}
        </p>

        {/* Rating */}
        <div className="mb-4 flex items-center gap-2">
          <span className="text-sm font-bold text-gray-800">
            ★ {product.rating.rate}
          </span>

          <span className="text-xs text-gray-400">
            ({product.rating.count} reviews)
          </span>
        </div>

        {/* Price and Button */}
        <div className="mt-auto flex items-center justify-between gap-2 border-t border-gray-100 pt-4">

          <span className="text-xl font-bold text-gray-900">
            ${product.price.toFixed(2)}
          </span>

          <button
            onClick={() => setCartItems((prev) => [...prev, product])}
            className="rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700 active:scale-95"
          >
            Add to Cart
          </button>

        </div>
      </div>
    </div>
  );
}

export default ProductCard;
