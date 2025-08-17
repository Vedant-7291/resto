import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import './index.css'
import Navbar from './components/Navbar'
import Banner from './components/Banner'
import Hero from './components/Hero'
import Services from './components/Services'
import AIPowered from './components/AIpowered'
import OrderManagement from './components/OrderManagement'
import Advantages from './components/Advantages'
import WhyDifferent from './components/WhyDifferent'
import DemoForm from './components/Demoform'

function App() {
  return (
    <>
      <Navbar />
      <Banner />
      <Hero />
      
      <AIPowered />
      <OrderManagement />
      <Advantages />
      <WhyDifferent />
      <DemoForm />
    </>
  )
}

export default App
