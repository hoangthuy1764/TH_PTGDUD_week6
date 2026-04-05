import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { Link, Route, Routes } from 'react-router-dom'
import Home from './components/Home'
import About from './components/About'
import Contact from './components/Contact'
import NotFound from './components/Notfound'
import Products from './components/Products'
import ProductDetail from './components/ProductDetail'
import Checkout from './components/Checkout'

function App() {

  return (
    <>
    <nav>
        <Link to="/">Home</Link> |
        <Link to="/about">About</Link>|
        <Link to="/contact">Contact</Link>|
        <Link to="/products">Products</Link>
      </nav>
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/about' element={<About/>}/>
      <Route path='/contact' element={<Contact/>}/>
      <Route path='/notfound' element={<NotFound/>}/>
      <Route path='/products' element={<Products/>}/>
      <Route path='/products/:id' element={<ProductDetail/>}/>
        <Route path="/checkout" element={<Checkout />} />
        <Route path='*' element={<NotFound/>}/>
    </Routes>
    </>
  )
}

export default App
