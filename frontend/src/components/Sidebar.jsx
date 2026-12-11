
import React, { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import {
  LayoutDashboard,
  BookOpen,
  PlusCircle,
  Users,
  BarChart3,
  Bot,
  Activity,
  Library,
  ChevronRight,
  LogOut,
  Repeat,
  BookMarked
} from 'lucide-react'
import api from '../lib/axios'

const Sidebar = ({ isOpen, closeSidebar }) => {
  const navigate = useNavigate()
  const [loggingOut, setLoggingOut] = useState(false)

  const user = JSON.parse(localStorage.getItem('user') || 'null')
  const role = user?.role

  const adminMenuGroups = [
    {
      title: 'OVERVIEW',
      items: [
        { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard }
      ]
    },
    {
      title: 'LIBRARY MANAGEMENT',
      items: [
        { name: 'Books', path: '/books', icon: BookOpen },
        { name: 'Add Book', path: '/add-book', icon: PlusCircle },
        { name: 'Members', path: '/members', icon: Users },
        { name: 'Issue & Return', path: '/issue-return', icon: Repeat },
        { name: 'Reports', path: '/reports', icon: BarChart3 }
      ]
    },
    {
      title: 'WORKSPACE',
      items: [
        { name: 'AI Assistant', path: '/ai-chatbot', icon: Bot },
        { name: 'Live Workspace', path: '/workspace', icon: Activity }
      ]
    }
  ]

  const memberMenuGroups = [
    {
      title: 'OVERVIEW',
      items: [
        { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard }
      ]
    },
    {
      title: 'LIBRARY',
      items: [
        { name: 'Books', path: '/books', icon: BookOpen },
        { name: 'My Issued Books', path: '/my-issued-books', icon: BookMarked }
      ]
    },
    {
      title: 'WORKSPACE',
      items: [
        { name: 'AI Assistant', path: '/ai-chatbot', icon: Bot },
        { name: 'Live Workspace', path: '/workspace', icon: Activity }
      ]
    }
  ]

  const menuGroups = role === 'admin'
    ? adminMenuGroups
    : memberMenuGroups

  const handleLogout = async () => {
    try {
      setLoggingOut(true)

      await api.post('/api/auth/logout')

      localStorage.removeItem('user')

      if (closeSidebar) {
        closeSidebar()
      }

      navigate('/login', { replace: true })
    } catch (error) {
      console.error('Logout error:', error)
      alert('Logout failed. Please try again.')
    } finally {
      setLoggingOut(false)
    }
  }

  return (
    <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
      <div className="sidebar-brand">
        <div className="sidebar-brand-icon">
          <Library size={25} />
        </div>

        <div>
          <h2>LibraSpace</h2>
          <p>LIBRARY MANAGEMENT</p>
        </div>
      </div>

      <div className="sidebar-menu">
        {menuGroups.map((group) => (
          <div className="sidebar-group" key={group.title}>
            <p className="sidebar-group-title">{group.title}</p>

            <ul>
              {group.items.map((item) => {
                const Icon = item.icon

                return (
                  <li key={item.path}>
                    <NavLink
                      to={item.path}
                      end={item.path === '/dashboard'}
                      onClick={closeSidebar}
                      className={({ isActive }) =>
                        isActive ? 'active-menu' : ''
                      }
                    >
                      <Icon size={19} />
                      <span>{item.name}</span>
                      <ChevronRight className="sidebar-arrow" size={15} />
                    </NavLink>
                  </li>
                )
              })}
            </ul>
          </div>
        ))}
      </div>

      <div className="sidebar-footer">
        <div className="sidebar-footer-icon">
          <Library size={18} />
        </div>

        <div>
          <p>LibraSpace</p>
          <span>{user?.name || 'Library User'}</span>
        </div>
      </div>

      <button
        type="button"
        className="sidebar-logout"
        onClick={handleLogout}
        disabled={loggingOut}
      >
        <LogOut size={19} />
        <span>{loggingOut ? 'Logging out...' : 'Logout'}</span>
      </button>
    </aside>
  )
}

export default Sidebar
