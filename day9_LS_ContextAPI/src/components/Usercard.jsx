import React from 'react'

const Usercard = ({setToggle, user, ind, delteUser, setUpdatedData}) => {

 

  return (
    <div className=' p-4 border  border-gray-400 rounded bg-gray-700 text-white'>
       <div className='h-full flex flex-col gap-4 items-center'>
        <img className='rounded-xl w-45 h-60 object-cover' src={user.image} alt="" />
       <div>
        <h1>Name: {user.name}</h1>
        <p>email: {user.email}</p>
        <p>contact: {user.mobile}</p>
       </div>
        <div className='flex gap-9'>
            <button 
            onClick={() =>{ 
              setUpdatedData(user)
              setToggle((prev) => !prev)
            }
            }
            
            className='p-2 bg-green-800 text-semibold text-white'>Update</button>
            <button onClick={() => delteUser(user.id)} className='p-2 bg-red-600 text-semibold text-white'>Delete</button>
        </div>
        </div>
    </div>
  )
}

export default Usercard
