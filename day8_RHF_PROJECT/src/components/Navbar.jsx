import React from 'react'

const Navbar = ({setToggle}) => {
  return (
    <div className='rounded p-4 flex justify-between bg-gray-700 text-white items-center'>
        <div className='w-17'>
            <img className='rounded-full' src= "./public/Closiq_Logo.jpg" alt="" />
        </div>
        <div className='flex gap-8 font-semibold text-xl'>
            <p>Home</p>
            <p>About</p>
            <p>Contact</p>
        </div>
        <button className='p-2 pl-5 pr-5 bg-blue-600 text-white text-semibold cursor-pointer rounded'
        onClick={()=> setToggle((prev)=>!prev)}
        >CREATE USER</button>
    </div>
  )
}

export default Navbar
