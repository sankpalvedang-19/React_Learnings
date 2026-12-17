import React from 'react'
import About from '../pages/About'
import Home from '../pages/Home'
import Contact from '../pages/Contact'
import { Route, Routes } from 'react-router'
import Detail from '../pages/Detail'


const AppRoutes = () => {
  return (
    <div>
        <Routes>
          <Route path='/' element={<Home />}>
            <Route path='detail' element={<Detail />} />
          </Route>
          <Route path='/about' element={<About />}></Route>
          <Route path='/contact' element={<Contact />}></Route>
        </Routes>
    </div>
  )
}

export default AppRoutes