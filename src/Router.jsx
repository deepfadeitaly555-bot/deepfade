import React from 'react'
import { Route } from 'react-router-dom'
import Home from './pages/Home/Home'
import Appointment from './pages/Appointment/Appointment'
import About from './pages/About/About'
import Contact from './pages/Contact/Contact'
import Cart from './pages/Cart/Cart'
import NoPage from './pages/NoPage/NoPage'
import Navigation from './components/Navigation/Navigation'

const MyRouter = () => {
  return (
    <Route path='/' element={<Navigation />}>
      <Route index element={<Home />} />
      {/* <Route path='/appointment' element={<Appointment />} /> */}
      <Route path='/about' element={<About />} />
      <Route path='/contact' element={<Contact />} />
      {/* <Route path='/cart' element={<Cart />} /> */}
      <Route path="*" element={<NoPage />} />
    </Route>
  )
}

export default MyRouter