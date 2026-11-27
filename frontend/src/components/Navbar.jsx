import React from 'react'
import { Menu, Library } from 'lucide-react'

const Navbar = ({ toggleSidebar }) => {
  return (
    <nav className="top-navbar">
      <div className="navbar-left">
        <button onClick={toggleSidebar}>
          <Menu size={24} />
        </button>

        <h2>
          <Library size={24} />
          Library Management System
        </h2>
      </div>

      <div className="navbar-right">Admin</div>
    </nav>
  )
}

export default Navbar