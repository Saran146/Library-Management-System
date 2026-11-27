import React from 'react'

const Reports = () => {
  const reports = [
    { id: 1, title: 'Total Books', count: 250 },
    { id: 2, title: 'Available Books', count: 180 },
    { id: 3, title: 'Issued Books', count: 70 },
    { id: 4, title: 'Registered Members', count: 75 }
  ]

  return (
    <div className="page-container">
      <h1>Library Reports</h1>
      <p>Overview of library activities and records.</p>

      <div className="dashboard-cards">
        {reports.map((report) => (
          <div className="dashboard-card" key={report.id}>
            <h3>{report.title}</h3>
            <h2>{report.count}</h2>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Reports