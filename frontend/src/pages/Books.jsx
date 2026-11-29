
import React, { useEffect, useState } from 'react'

const Books = () => {
  const [books, setBooks] = useState([])

  useEffect(() => {
    const savedBooks = JSON.parse(
      localStorage.getItem('books') || '[]'
    )

    setBooks(savedBooks)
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
              <th>Price</th>
            </tr>
          </thead>

          <tbody>
            {books.length > 0 ? (
              books.map((book) => (
                <tr key={book.bookId}>
                  <td>{book.bookId}</td>
                  <td>{book.bookName}</td>
                  <td>{book.author}</td>
                  <td>{book.category}</td>
                  <td>{book.quantity}</td>
                  <td>₹{book.price}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6">No books available. Please add a book.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default Books