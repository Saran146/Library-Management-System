import React from 'react'

const Books = () => {
  const books = [
    { id: 'B001', name: 'Java Programming', author: 'James Gosling', category: 'Programming', quantity: 25 },
    { id: 'B002', name: 'Python Basics', author: 'Guido van Rossum', category: 'Programming', quantity: 15 },
    { id: 'B003', name: 'Web Development', author: 'Jon Duckett', category: 'Web Design', quantity: 10 },
    { id: 'B004', name: 'Database Systems', author: 'Thomas Connolly', category: 'Database', quantity: 5 }
  ]

  return (
    <div className="page-container">
      <h1>Books</h1>
      <p>Manage your library books.</p>

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Book ID</th>
              <th>Book Name</th>
              <th>Author</th>
              <th>Category</th>
              <th>Quantity</th>
            </tr>
          </thead>

          <tbody>
            {books.map((book) => (
              <tr key={book.id}>
                <td>{book.id}</td>
                <td>{book.name}</td>
                <td>{book.author}</td>
                <td>{book.category}</td>
                <td>{book.quantity}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default Books