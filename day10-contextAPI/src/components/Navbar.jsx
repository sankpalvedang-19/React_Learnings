import React, { useContext } from 'react'
import { MyShop } from '../context/MyWebsite'

const Navbar = () => {

  let {setIsCartOpen} = useContext(MyShop)

  return (
    <div className='rounded bg-gray-500 p-5 flex items-center justify-between'>
      <div>Logo</div>
      <div className='flex gap-10 text-xl'>
        <p onClick={()=> setIsCartOpen(true)} className='cursor-pointer' >Home</p>
        <p onClick={()=> setIsCartOpen(false)} className='cursor-pointer' >Cart</p>
      </div>
      <button>Login</button>
    </div>
  )
}

export default Navbar
