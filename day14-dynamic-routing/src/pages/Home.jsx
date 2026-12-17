import React, { useContext, useEffect } from 'react'
import axios from 'axios'
import { MyStore } from '../context/MyContext'
import ProductCard from '../components/ProductCard'

const Home = () => {

  let {productsData, setProductsData} = useContext(MyStore)

  let getProductsData = async ()=>{
    try {
      let res = await axios.get('https://fakestoreapi.com/products')
      setProductsData(res.data)
      
    } catch (error) {
      console.log("error in API",error)
    }
  }

  useEffect(()=>{
    getProductsData()
  },[])

  return (
    <div className='h-screen p-4'>Home page

        <div className='grid grid-cols-3  gap-4'>
          {
            productsData.map((val)=>{
              return <ProductCard
              key={val.id}
              product = {val}
              /> 
            })
          }
              
        </div>
    </div>
  )
}

export default Home