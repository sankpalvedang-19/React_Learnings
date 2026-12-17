import React from 'react'
import Navbar from './components/Navbar'

import { Routes, Route } from 'react-router'
import ProductCard from './components/ProductCard'
import AppRoutes from './routes/AppRoutes'

const App = () => {
  return (
    <div>
      <Navbar />

      <AppRoutes />

    
    </div>
  )
}

export default App