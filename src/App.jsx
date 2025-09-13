import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Endpoint from './pages/Endpoint'
import Network from './pages/Network'
import Cloud from './pages/Cloud'
import Compliance from './pages/Compliance'
import About from './pages/About'
import Demo from './pages/Demo'

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/endpoint" element={<Endpoint />} />
          <Route path="/network" element={<Network />} />
          <Route path="/cloud" element={<Cloud />} />
          <Route path="/compliance" element={<Compliance />} />
          <Route path="/about" element={<About />} />
          <Route path="/demo" element={<Demo />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}
