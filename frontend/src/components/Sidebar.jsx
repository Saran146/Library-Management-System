import React from 'react'
import { NavLink } from 'react-router-dom'
import {
  LayoutDashboard,
  BookOpen,
  PlusCircle,
  Users,
  BarChart3
} from 'lucide-react'

const Sidebar = ({ isOpen, closeSidebar }) => {

  const menuItems = [
    { name: 'Dashboard', path: '/', icon: LayoutDashboard },
    { name: 'Books', path: '/books', icon: BookOpen },
    { name: 'Add Book', path: '/add-book', icon: PlusCircle },
    { name: 'Members', path: '/members', icon: Users },
    { name: 'Reports', path: '/reports', icon: BarChart3 }
  ]

  return (
    <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
      <h2>Library</h2>

      <ul>
        {menuItems.map((item) => {
          const Icon = item.icon

          return (
            <li key={item.path}>
              <NavLink
                to={item.path}
                end={item.path === '/'}
                onClick={closeSidebar}
                className={({ isActive }) =>
                  isActive ? 'active-menu' : ''
                }
              >
                <Icon size={20} />
                <span>{item.name}</span>
              </NavLink>
            </li>
          )
        })}
      </ul>
    </aside>
  )
}

export default Sidebar