import { useState } from 'react'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Scanner from './pages/Scanner'
import Footer from './components/Footer'
import History from './pages/History'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'


function App() {

  return (
    <>
    <Router>
      <Navbar />
      <div>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/scanner" element={<Scanner />} />
          <Route path="/history" element={<History />} />
        </Routes>
      </div>
      <Footer />
    </Router>
    </>
  )
}

export default App
