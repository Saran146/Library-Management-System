
import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'

const bookSchema = z.object({
  bookName: z.string().min(1, 'Book name is required'),
  author: z.string().min(1, 'Author name is required'),
  bookId: z.string().min(1, 'Book ID is required'),
  category: z.string().min(1, 'Please select a category'),
  quantity: z.coerce.number().min(1, 'Quantity must be at least 1'),
  price: z.coerce.number().min(1, 'Price must be greater than 0')
})

const AddBook = () => {
  const [success, setSuccess] = useState('')

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm({
    resolver: zodResolver(bookSchema)
  })

  const onSubmit = (data) => {
    const existingBooks = JSON.parse(
      localStorage.getItem('books') || '[]'
    )

    const duplicate = existingBooks.some(
      (book) => book.bookId === data.bookId
    )

    if (duplicate) {
      setSuccess('Book ID already exists!')
      return
    }

    const updatedBooks = [...existingBooks, data]

    localStorage.setItem('books', JSON.stringify(updatedBooks))

    setSuccess('Book added successfully!')
    reset()
  }

  return (
    <div className="page-container">
      <h1>Add New Book</h1>
      <p>Enter book details to add it to the library.</p>

      <form className="book-form" onSubmit={handleSubmit(onSubmit)}>
        <label>Book ID</label>
        <input {...register('bookId')} placeholder="Enter Book ID" />
        <p className="error">{errors.bookId?.message}</p>

        <label>Book Name</label>
        <input {...register('bookName')} placeholder="Enter Book Name" />
        <p className="error">{errors.bookName?.message}</p>

        <label>Author</label>
        <input {...register('author')} placeholder="Enter Author Name" />
        <p className="error">{errors.author?.message}</p>

        <label>Category</label>
        <select {...register('category')}>
          <option value="">Select Category</option>
          <option value="Programming">Programming</option>
          <option value="Science">Science</option>
          <option value="Literature">Literature</option>
          <option value="History">History</option>
        </select>
        <p className="error">{errors.category?.message}</p>

        <label>Quantity</label>
        <input type="number" {...register('quantity')} placeholder="Enter Quantity" />
        <p className="error">{errors.quantity?.message}</p>

        <label>Price</label>
        <input type="number" {...register('price')} placeholder="Enter Price" />
        <p className="error">{errors.price?.message}</p>

        <button type="submit">Add Book</button>

        {success && <p className="success">{success}</p>}
      </form>
    </div>
  )
}

export default AddBook
