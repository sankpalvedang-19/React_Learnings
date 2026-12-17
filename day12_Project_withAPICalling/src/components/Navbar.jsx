import React, { useContext } from 'react'
import { MyStore } from '../context/MyCartContext'

const Navbar = () => {

  let {setIsCartOpen} = useContext(MyStore)

  return (
    <div className='bg-gray-500 rounded p-5 flex items-center justify-between'>
        <div>Logo</div>
        <div className='flex gap-10 text-xl'>
            <p className='cursor-pointer' onClick={()=>setIsCartOpen(false)}>Home</p>
            <p className='cursor-pointer' onClick={()=>setIsCartOpen(true)}>Cart</p>
        </div>
        <button className='p-2 border border-gray-500 rounded bg-blue-600 text-white'>Login</button>
    </div>
  )
}

export default Navbar