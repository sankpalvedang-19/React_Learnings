import React from 'react'
import { NavLink } from 'react-router'
import AppRoutes from './routes/AppRoutes'

const App = () => {
  return (
    <div className='h-screen'>
      <nav className='bg-gray-300  p-4 flex items-center justify-between'>
        <h1>Logo</h1>
        <div className='flex justify-center items-center gap-12'>
          <NavLink to={'/'}>Home </NavLink>
          <NavLink to={'/about'}>About</NavLink>
          <NavLink to={'/contact'}>Contact</NavLink>
        </div>
        <button>Login</button>
      </nav>
      
      <div>
        <AppRoutes />
      </div>

    </div>
  )
}

export default App