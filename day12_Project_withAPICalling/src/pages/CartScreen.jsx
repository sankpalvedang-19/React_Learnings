import React, { useContext } from 'react'
import { MyStore } from '../context/MyCartContext'

const CartScreen = () => {

  let {deleteItem} = useContext(MyStore)

  const {cartItems, setCartItems} = useContext(MyStore)

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price,0
  )

    console.log("cartitems:",cartItems)

  return (
    <div className='min-h-screen bg-gray-100 p-6'>

      <div className='max-w-6xl mx-auto'>

        <h1 className='text-3xl font-bold text-gray-800 mb-2'>
          Shopping Cart
        </h1>

        <p className='text-gray-500 mb-8'>
          {cartItems.length} products in your cart
        </p>

        <div className='grid grid-cols-1 lg:grid-cols-3 gap-8'>

          {/* Cart Items */}
          <div className='lg:col-span-2 space-y-4'>

            {cartItems.length === 0 ? (

              <div className='bg-white p-10 rounded-xl text-center'>
                <h2 className='text-xl font-semibold'>
                  Your cart is empty!
                </h2>
                <p className='text-gray-500 mt-2'>
                  Add some products to get started.
                </p>
              </div>

            ) : (

              cartItems.map((item) => (

                <div
                  key={item.id}
                  className='bg-white rounded-xl p-5 flex flex-col sm:flex-row gap-5 items-center shadow-sm'
                >

                  {/* Product Image */}
                  <div className='w-28 h-28 bg-gray-50 rounded-lg p-3 shrink-0'>
                    <img
                      src={item.image}
                      alt={item.title}
                      className='w-full h-full object-contain'
                    />
                  </div>

                  {/* Product Details */}
                  <div className='flex-1 w-full'>

                    <h2 className='font-semibold text-gray-800 line-clamp-1'>
                      {item.title}
                    </h2>

                    <p className='text-sm text-gray-500 mt-1'>
                      {item.category}
                    </p>

                    <p className='text-indigo-600 font-bold mt-3'>
                      ${item.price}
                    </p>

                  </div>

                  {/* Quantity and Price */}
                  <div className='text-center sm:text-right shrink-0'>

                    <p className='text-gray-500 text-sm'>
                      Quantity: {item.quantity}
                    </p>

                    <h3 className='font-bold text-lg mt-2'>
                      ${(item.price).toFixed(2)}
                    </h3>

                    <button className='text-red-500 text-sm mt-2 hover:text-red-700'
                    onClick={()=>deleteItem(item.id)}
                    >
                      Remove
                    </button>

                  </div>

                </div>

              ))

            )}

          </div>

          {/* Order Summary */}
          <div className='bg-white rounded-xl p-6 shadow-sm h-fit'>

            <h2 className='text-xl font-bold mb-6'>
              Order Summary
            </h2>

            <div className='flex justify-between text-gray-600 mb-4'>
              <span>Subtotal</span>
              <span>${totalPrice.toFixed(2)}</span>
            </div>

            <div className='flex justify-between text-gray-600 mb-4'>
              <span>Shipping</span>
              <span className='text-green-600'>Free</span>
            </div>

            <hr className='my-5' />

            <div className='flex justify-between font-bold text-lg'>
              <span>Total</span>
              <span>${totalPrice.toFixed(2)}</span>
            </div>

            <button
              disabled={cartItems.length === 0}
              className='w-full bg-indigo-600 text-white py-3 rounded-lg mt-6 hover:bg-indigo-700 disabled:bg-gray-400'
            >
              Proceed to Checkout
            </button>

          </div>

        </div>

      </div>

    </div>
  )
}

export default CartScreen
