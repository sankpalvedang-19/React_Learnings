
import React, { useContext } from 'react'
import { useNavigate } from 'react-router'
// import { MyStore } from '../context/MyCartContext'

const ProductCard = ({ product, isInCart }) => {


const addToCart = ()=>{
    setCartItems((prev)=>[...prev, {...product, quantity:1 }])
    alert("Product added into cart")
  } 
  
  let navigate = useNavigate();

  return (
    <div className='bg-white rounded-xl shadow-sm border overflow-hidden hover:shadow-lg transition'>

      <div
      onClick={()=>navigate(`/detail/${product.id}`)}
      className='cursor-pointer h-56 bg-gray-50 p-5 flex justify-center items-center'>
        <img
          src={product.image}
          alt={product.title}
          className='h-full w-full object-contain'
        />
      </div>

      <div className='p-4'>

        <p className='text-xs text-indigo-600 uppercase font-semibold mb-2'>
          {product.category}
        </p>

        <h2 className='font-semibold text-gray-800 line-clamp-1'>
          {product.title}
        </h2>

        <p className='text-sm text-gray-500 mt-2 line-clamp-2'>
          {product.description}
        </p>

        <div className='flex justify-between items-center mt-4'>

          <h3 className='text-xl font-bold'>
            ${product.price}
          </h3>

          <p className='text-yellow-600 font-medium'>
            ★ {product.rating.rate}
          </p>

        </div>

        {
          isInCart ? (
          <button className='w-full bg-gray-500 text-white rounded-lg py-2 mt-4 hover:bg-gray-700 flex gap-3 items-center justify-center' >
            <span onClick={()=>incrementQuantity(product.id)} className='text-xl'>+</span>
            <span className='text-xl'>{isInCart.quantity}</span>
            <span onClick={()=>decrementQuantity(product.id)} className='text-xl'>-</span>
            </button> 
            ) : (
              <button className='w-full bg-indigo-600 text-white rounded-lg py-2 mt-4 hover:bg-indigo-700'
        onClick={()=>addToCart()}
        >
          Add to Cart
        </button>
          )
        }

      </div> 

    </div>
  )
}

export default ProductCard
