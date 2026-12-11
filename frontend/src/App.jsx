
import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'

import Sidebar from './components/Sidebar'
import Dashboard from './pages/Dashboard'
import Books from './pages/Books'
import AddBook from './pages/AddBook'
import Members from './pages/Members'
import Reports from './pages/Reports'
import AIChatbot from './pages/AIChatbot'
import Workspace from './pages/Workspace'
import ActivityFeed from './components/ActivityFeed'
import Login from './pages/Login'
import Register from './pages/Register'

import IssueReturn from './pages/IssueReturn'
import MyIssuedBooks from './pages/MyIssuedBooks'

import ErrorBoundary from './components/ErrorBoundary'
import './App.css'

function MainLayout() {
  return (
    <div className="flex min-h-screen">
      <Sidebar />

      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/activity-feed" element={<ActivityFeed />} />
          <Route path="/books" element={<Books />} />
          <Route path="/add-book" element={<AddBook />} />
          <Route path="/members" element={<Members />} />
          <Route path="/issue-return" element={<IssueReturn />} />
          <Route path="/my-issued-books" element={<MyIssuedBooks />} />
          <Route path="/ai-chatbot" element={<AIChatbot />} />
          <Route path="/workspace" element={<Workspace />} />
          <Route path="/reports" element={<Reports />} />
        </Routes>
      </main>
    </div>
  )
}

function App() {
  return (
    <ErrorBoundary>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/*" element={<MainLayout />} />
      </Routes>
    </ErrorBoundary>
  )
}

export default App
