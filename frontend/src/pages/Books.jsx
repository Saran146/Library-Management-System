
import React, { useEffect, useState } from 'react'
import axios from 'axios'

const Books = () => {
  const [books, setBooks] = useState([])

  useEffect(() => {
    axios.get('http://localhost:5000/api/books')
      .then((response) => {
        setBooks(response.data)
      })
      .catch((error) => {
        console.error('Error fetching books:', error)
      })
  }, [])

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
            {books.length > 0 ? (
              books.map((book) => (
                <tr key={book._id}>
                  <td>{book._id}</td>
                  <td>{book.bookName}</td>
                  <td>{book.author}</td>
                  <td>{book.category}</td>
                  <td>{book.quantity}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5">No books available. Please add a book.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default Books