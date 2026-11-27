import React from 'react'

const Members = () => {
  const members = [
    {
      id: 'M001',
      name: 'Arun Kumar',
      email: 'arun@gmail.com',
      phone: '9876543210',
      status: 'Active'
    },
    {
      id: 'M002',
      name: 'Priya',
      email: 'priya@gmail.com',
      phone: '9876543211',
      status: 'Active'
    },
    {
      id: 'M003',
      name: 'Karthik',
      email: 'karthik@gmail.com',
      phone: '9876543212',
      status: 'Inactive'
    }
  ]

  return (
    <div className="page-container">
      <h1>Library Members</h1>
      <p>View registered library members.</p>

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Member ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {members.map((member) => (
              <tr key={member.id}>
                <td>{member.id}</td>
                <td>{member.name}</td>
                <td>{member.email}</td>
                <td>{member.phone}</td>
                <td>{member.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default Members
