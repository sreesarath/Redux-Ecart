import { useState } from 'react'

import './App.css'
import { Route } from 'react-router-dom'
import { Routes } from 'react-router-dom'
import LandingPage from './Pages/LandingPage'
import DetailPage from './Pages/DetailPage'
import WishList from './Pages/WishList'
import Cart from './Pages/Cart'
import PageNotFound from './Pages/PageNotFound'
import Header from './Component/Header'
import Footer from './Component/Footer'

function App() {
  

  return (
    <>
    <Header/>
    <Routes>
      <Route path='/' element={<LandingPage/>}></Route>
      <Route path='/*' element={<PageNotFound/>}></Route>
      <Route path='/detail/:id' element={<DetailPage/>}></Route>
      <Route path='/wishlist' element={<WishList/>}></Route>
      <Route path='/cart' element={<Cart/>}></Route>
    </Routes>
    <Footer/>
     
    </>
  )
}

export default App
