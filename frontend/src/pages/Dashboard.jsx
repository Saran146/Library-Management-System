
import React from 'react'
import {
  BookOpen,
  BookCheck,
  Users,
  BookCopy
} from 'lucide-react'

const Dashboard = () => {
  const stats = [
    { title: 'Total Books', value: 250, icon: BookOpen, color: 'blue' },
    { title: 'Available Books', value: 180, icon: BookCheck, color: 'green' },
    { title: 'Total Members', value: 75, icon: Users, color: 'purple' },
    { title: 'Issued Books', value: 70, icon: BookCopy, color: 'orange' }
  ]

  return (
    <div className="page-container library-dashboard dashboard-modern">

      {/* Welcome Banner */}
      <div className="dashboard-hero">
        <h1>Welcome to Your Library</h1>

        
      </div>

      {/* Statistics Cards */}
      <div className="dashboard-cards dashboard-modern-cards">
        {stats.map((item, index) => {
          const Icon = item.icon

          return (
            <div className="dashboard-card modern-stat-card" key={index}>
              <div className={`stat-icon ${item.color}`}>
                <Icon size={23} />
              </div>

              <div>
                <h3>{item.title}</h3>
                <h2>{item.value}</h2>
              </div>
            </div>
          )
        })}
      </div>

    </div>
  )
}

export default Dashboard
