import React, { useState } from 'react'
import { Routes, Route } from 'react-router-dom'

import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'

import Dashboard from './pages/Dashboard'
import Books from './pages/Books'
import AddBook from './pages/AddBook'
import Members from './pages/Members'
import Reports from './pages/Reports'

import './App.css'

function App() {
  const [isOpen, setIsOpen] = useState(false)

  const toggleSidebar = () => {
    setIsOpen(!isOpen)
  }

  const closeSidebar = () => {
    setIsOpen(false)
  }

  return (
    <div className="app-layout">
      <Sidebar
        isOpen={isOpen}
        closeSidebar={closeSidebar}
      />

      <div className="main-area">
        <Navbar toggleSidebar={toggleSidebar} />

        <main className="page-content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/books" element={<Books />} />
            <Route path="/add-book" element={<AddBook />} />
            <Route path="/members" element={<Members />} />
            <Route path="/reports" element={<Reports />} />
          </Routes>
        </main>
      </div>
    </div>
  )
}

export default App