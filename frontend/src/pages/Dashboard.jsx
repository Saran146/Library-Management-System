import React from 'react'
import { BookOpen, Users, BookCheck, Clock } from 'lucide-react'

const Dashboard = () => {
  return (
    <div className="p-6">

      <h1 className="text-3xl font-bold mb-2">
        Dashboard
      </h1>

      <p className="text-gray-500 mb-6">
        Welcome to Library Management System
      </p>

      <div className="grid grid-cols-4 gap-5">

        <div className="bg-white p-5 rounded-xl shadow">
          <BookOpen size={30} />
          <h3 className="mt-3 text-gray-500">Total Books</h3>
          <h2 className="text-2xl font-bold">1200</h2>
        </div>

        <div className="bg-white p-5 rounded-xl shadow">
          <Users size={30} />
          <h3 className="mt-3 text-gray-500">Total Students</h3>
          <h2 className="text-2xl font-bold">350</h2>
        </div>

        <div className="bg-white p-5 rounded-xl shadow">
          <BookCheck size={30} />
          <h3 className="mt-3 text-gray-500">Issued Books</h3>
          <h2 className="text-2xl font-bold">180</h2>
        </div>

        <div className="bg-white p-5 rounded-xl shadow">
          <Clock size={30} />
          <h3 className="mt-3 text-gray-500">Overdue Books</h3>
          <h2 className="text-2xl font-bold">25</h2>
        </div>

      </div>

    </div>
  )
}

export default Dashboard