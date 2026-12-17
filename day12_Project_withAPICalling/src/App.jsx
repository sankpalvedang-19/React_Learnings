import React, { useContext, useEffect, useState } from 'react'
import axios from 'axios'
import Navbar from './components/Navbar'
import ProductCard from './components/ProductCard'
import CartScreen from './pages/CartScreen'
import { MyStore } from './context/MyCartContext'

const App = () => {

  const {isCartOpen, cartItems} = useContext(MyStore);



  const [productsData, setProductsData] = useState([])

  const getProductsData = async () => {
    try {
      let res = await axios.get('https://fakestoreapi.com/products')

      setProductsData(res.data)

      console.log(res.data)
    } catch (error) {
      console.log("error in API", error)
    }
  }


  useEffect(() => {

    getProductsData()

  }, [])

  return (
    <div className='flex flex-col gap-4 h-screen p-2'>

      <Navbar />

      {isCartOpen ?
        <div className='h-screen'>
          <CartScreen />
        </div>
        :
        <div className='grid grid-cols-4 gap-3'>
          {productsData.map((elem) => {



            let isInCart = cartItems.find((val)=>val.id === elem.id
            )
            
            return <ProductCard
            quantity = {isInCart?.quantity || 0}
            isInCart = {isInCart}
            key={elem.id} 
            product={elem} />
          })}
        </div>

      }


    </div>
  )
}

export default App