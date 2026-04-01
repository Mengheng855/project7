import React from 'react'
import Navbar from '../components/Navbar'
import Routee from '../routes/Routee'
import Footer from '../components/Footer'

export default function MainLayout() {
  return (
    <div>
        <Navbar/>
        <Routee/>
        <Footer/>
    </div>
  )
}
