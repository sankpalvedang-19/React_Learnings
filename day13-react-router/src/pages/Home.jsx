import React from 'react'
import { Outlet } from 'react-router'

const Home = () => {
  return (
    <div>
      <h1>This is a Home page</h1>
      <Outlet />
    </div>
  )
}

export default Home