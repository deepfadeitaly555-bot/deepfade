import { useState } from 'react'
import './App.scss'
import {
  createBrowserRouter,
  RouterProvider,
  createRoutesFromElements,
  Route,
} from "react-router-dom";
import Home from './pages/Home/Home';
import Appointment from './pages/Appointment/Appointment';
import About from './pages/About/About';
import Contact from './pages/Contact/Contact';
import Cart from './pages/Cart/Cart';
import NoPage from './pages/NoPage/NoPage';
import Navigation from './components/Navigation/Navigation';

export const siteUrl = `http://localhost:8000`

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path='/' element={<Navigation />} errorElement={<NoPage />}>
      <Route index element={<Home />} />
      <Route path='/appointment' element={<Appointment />} />
      <Route path='/about' element={<About />} />
      <Route path='/Contact' element={<Contact />} />
      <Route path='/Cart' element={<Cart />} />
    </Route>
  )
)

function App() {

  return (
    <div className='app'>
      <RouterProvider router={router} />
    </div>
  )
}

export default App
