import React from 'react'
import Navbar from './global/Navbar'
import { Outlet } from 'react-router-dom'
import Footer from './global/Footer'

const Layout = () => {
  return (
    <div>
      <Navbar/>
      <Outlet/>
      <Footer/>
    </div>
  )
}

export default Layout
