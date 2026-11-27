import React from 'react'

const Dashboard = () => {
  const stats = [
    { title: 'Total Books', value: 250 },
    { title: 'Available Books', value: 180 },
    { title: 'Total Members', value: 75 },
    { title: 'Issued Books', value: 70 }
  ]

  return (
    <div className="page-container">
      <h1>Library Dashboard</h1>
      <p>Welcome to Library Management System</p>

      <div className="dashboard-cards">
        {stats.map((item, index) => (
          <div className="dashboard-card" key={index}>
            <h3>{item.title}</h3>
            <h2>{item.value}</h2>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Dashboard