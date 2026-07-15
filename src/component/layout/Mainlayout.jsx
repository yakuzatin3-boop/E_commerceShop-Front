import React from 'react'
import Navbar from '../common/Navbar'
import { Outlet } from "react-router-dom";
import Cart from '../../pages/Cart';
import Footer from '../common/Footer';

export default function Mainlayout() {
  return (
    <div>
      <Navbar/>
      <div>
        <Outlet/>
        
      </div>
      <Footer/>
      
    </div>
  )
}
