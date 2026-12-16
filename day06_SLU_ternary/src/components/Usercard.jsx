import React from 'react'

const Usercard = ({user}) => {
  return (
    <div className='p-4 bg-white border-gray-800 rounded flex flex-col gap-4 '> 
        <div className='w-50 h-60'>
        <img className='h-full w-full ' src={user.image} alt="" />
        
        </div>
      <div>
        <h1>Name: {user.name}</h1>
        <p>Email: {user.email}</p>
        <p>Password: {user.password}</p>
      </div>
      <button className='bg-blue-500 text-white rounded p-2 font-semibold'>Delete</button>
    </div>
  )
}

export default Usercard
