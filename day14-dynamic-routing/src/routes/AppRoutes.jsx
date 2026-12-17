import React from 'react'
import { Route, Routes } from 'react-router'
import About from '../pages/About'
import Home from '../pages/Home'
import Products from '../pages/Products'
import ProductDetail from '../components/ProductDetail'

const AppRoutes = () => {
    return (
        <div>
            <Routes>
                <Route path='/' element={<Home />} />
                <Route path='/about' element={<About />} />
                <Route path='/products' element={<Products />} />
                <Route path='/detail/:id' element={<ProductDetail  />} />
            </Routes>
        </div>
    )
}

export default AppRoutes