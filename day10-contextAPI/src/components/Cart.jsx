
import React, { useCallback, useContext } from 'react'
import { MyShop } from '../context/MyWebsite';

const Cart = () => {

  let {cartItems} = useContext(MyShop)

  const totalPrice = cartItems.reduce((total, item) => {
    return total + item.price;
  }, 0);

  return (
    <div className="min-h-screen bg-gray-100 px-6 py-10">

      <div className="mx-auto max-w-6xl">

        <h1 className="mb-8 text-3xl font-bold text-gray-900">
          Shopping Cart
        </h1>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">

          {/* Cart Products */}
          <div className="space-y-4 lg:col-span-2">

            {cartItems.length === 0 ? (
              <div className="rounded-xl bg-white p-10 text-center shadow-sm">
                <p className="text-lg font-semibold text-gray-600">
                  Your cart is empty!
                </p>
                <p className="mt-2 text-sm text-gray-400">
                  Add some products to get started.
                </p>
              </div>
            ) : (

              cartItems.map((product) => (

                <div
                  key={product.id}
                  className="flex flex-col gap-5 rounded-xl border border-gray-200 bg-white p-5 shadow-sm sm:flex-row"
                >

                  {/* Product Image */}
                  <div className="flex h-36 w-full shrink-0 items-center justify-center rounded-lg bg-gray-50 p-4 sm:w-36">
                    <img
                      src={product.image}
                      alt={product.title}
                      className="h-full w-full object-contain"
                    />
                  </div>

                  {/* Product Details */}
                  <div className="flex flex-1 flex-col justify-between">

                    <div>
                      <span className="text-xs font-semibold uppercase text-indigo-600">
                        {product.category}
                      </span>

                      <h2 className="mt-2 line-clamp-2 font-semibold text-gray-800">
                        {product.title}
                      </h2>

                      <p className="mt-2 text-sm text-gray-500">
                        ★ {product.rating.rate} ({product.rating.count} reviews)
                      </p>
                    </div>

                    <div className="mt-4 flex items-center justify-between">

                      <p className="text-xl font-bold text-gray-900">
                        ${product.price.toFixed(2)}
                      </p>

                      <button
                        className="text-sm font-medium text-red-500 transition hover:text-red-700"
                      >
                        Remove
                      </button>

                    </div>

                  </div>

                </div>

              ))

            )}

          </div>

          {/* Order Summary */}
          <div className="h-fit rounded-xl border border-gray-200 bg-white p-6 shadow-sm">

            <h2 className="mb-6 text-xl font-bold text-gray-900">
              Order Summary
            </h2>

            <div className="flex justify-between border-b border-gray-100 pb-4 text-gray-600">
              <span>Products</span>
              <span>{cartItems.length}</span>
            </div>

            <div className="mt-4 flex justify-between text-gray-600">
              <span>Subtotal</span>
              <span className="font-semibold text-gray-900">
                ${totalPrice.toFixed(2)}
              </span>
            </div>

            <div className="mt-4 flex justify-between text-gray-600">
              <span>Shipping</span>
              <span className="font-semibold text-green-600">
                Free
              </span>
            </div>

            <div className="mt-6 flex justify-between border-t border-gray-200 pt-5">
              <span className="text-lg font-bold text-gray-900">
                Total
              </span>

              <span className="text-xl font-bold text-indigo-600">
                ${totalPrice.toFixed(2)}
              </span>
            </div>

            <button
              disabled={cartItems.length === 0}
              className="mt-6 w-full rounded-lg bg-indigo-600 py-3 font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:bg-gray-300"
            >
              Proceed to Checkout
            </button>

          </div>

        </div>

      </div>
    </div>
  )
}

export default Cart
