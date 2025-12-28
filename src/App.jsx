import React from 'react'
import Navbar from './components/navbar/Navbar.jsx'
import Footer from './components/footer/Foteer.jsx'
import Home from './components/home/Home.jsx'
import Services from './components/services/Services.jsx'
import Products from './components/products/Products.jsx'
import Product from './components/product/Product.jsx'
import { Route, Routes } from 'react-router-dom'

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/products' element={<Products />} />
        <Route path='/services' element={<Services />} />
        <Route path='/product/:id' element={<Product />} />
      </Routes>
      <Footer />
    </>
  )
}

export default App
