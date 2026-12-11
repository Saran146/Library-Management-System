
import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import {
  BookOpen,
  Hash,
  UserRound,
  Layers,
  Boxes,
  IndianRupee,
  Plus,
  CheckCircle2,
  AlertCircle
} from 'lucide-react'
import api from '../lib/axios'

const bookSchema = z.object({
  bookName: z.string().trim().min(1, 'Book name is required'),
  author: z.string().trim().min(1, 'Author name is required'),
  bookId: z.string().trim().min(1, 'Book ID is required'),
  category: z.string().min(1, 'Please select a category'),
  quantity: z.coerce.number().min(1, 'Quantity must be at least 1'),
  price: z.coerce.number().min(1, 'Price must be greater than 0')
})

const AddBook = () => {
  const [success, setSuccess] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm({
    resolver: zodResolver(bookSchema)
  })

  const onSubmit = async (data) => {
    try {
      setLoading(true)
      setSuccess('')
      setError('')

      await api.post('/api/books', data)

      setSuccess('Book added successfully!')
      reset()
    } catch (error) {
      setError(
        error.response?.data?.message || 'Failed to add book!'
      )
    } finally {
      setLoading(false)
    }
  }

  const fields = [
    {
      name: 'bookId',
      label: 'Book ID',
      placeholder: 'Example: LIB-001',
      icon: Hash,
      type: 'text'
    },
    {
      name: 'bookName',
      label: 'Book Name',
      placeholder: 'Enter book title',
      icon: BookOpen,
      type: 'text'
    },
    {
      name: 'author',
      label: 'Author Name',
      placeholder: 'Enter author name',
      icon: UserRound,
      type: 'text'
    }
  ]

  return (
    <div className="ab-page">
      <style>{`
        .ab-page {
          padding: 30px;
          min-height: 100%;
          font-family: 'Inter', sans-serif;
          color: #263d30;
        }

        .ab-header {
          margin-bottom: 27px;
        }

        .ab-eyebrow {
          color: #789078;
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 1.7px;
          margin-bottom: 9px;
        }

        .ab-title {
          font-family: Georgia, serif;
          font-size: 34px;
          font-weight: 600;
          color: #20392d;
          margin: 0;
        }

        .ab-subtitle {
          color: #899188;
          font-size: 13px;
          margin-top: 9px;
        }

        .ab-layout {
          display: grid;
          grid-template-columns: minmax(0, 1fr) 285px;
          gap: 22px;
          align-items: start;
        }

        .ab-card {
          background: white;
          border: 1px solid #e8ece5;
          border-radius: 15px;
          overflow: hidden;
          box-shadow: 0 5px 20px rgba(35,55,40,0.04);
        }

        .ab-card-header {
          padding: 23px 26px;
          border-bottom: 1px solid #edf0eb;
          display: flex;
          align-items: center;
          gap: 13px;
        }

        .ab-header-icon {
          width: 43px;
          height: 43px;
          display: grid;
          place-items: center;
          background: #edf4ed;
          color: #416b49;
          border-radius: 11px;
        }

        .ab-card-header h2 {
          font-size: 15px;
          font-weight: 800;
          margin: 0;
          color: #2b4132;
        }

        .ab-card-header p {
          font-size: 11px;
          color: #939b92;
          margin: 5px 0 0;
        }

        .ab-form {
          padding: 26px;
        }

        .ab-section-title {
          display: flex;
          align-items: center;
          gap: 9px;
          color: #496a4e;
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 1px;
          margin-bottom: 20px;
        }

        .ab-fields {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 19px 20px;
          margin-bottom: 28px;
        }

        .ab-field {
          min-width: 0;
        }

        .ab-field label {
          display: block;
          color: #465448;
          font-size: 12px;
          font-weight: 700;
          margin-bottom: 9px;
        }

        .ab-input-wrap {
          position: relative;
        }

        .ab-input-icon {
          position: absolute;
          left: 13px;
          top: 50%;
          transform: translateY(-50%);
          color: #89978a;
          width: 17px;
          height: 17px;
          pointer-events: none;
        }

        .ab-input,
        .ab-select {
          width: 100%;
          height: 47px;
          box-sizing: border-box;
          border: 1px solid #e1e7df;
          border-radius: 9px;
          background: #fafbf9;
          padding: 0 13px 0 40px;
          color: #304334;
          font-family: inherit;
          font-size: 12px;
          outline: none;
          transition: 0.2s;
        }

        .ab-input:focus,
        .ab-select:focus {
          border-color: #6d9272;
          background: white;
          box-shadow: 0 0 0 3px rgba(82,118,92,0.08);
        }

        .ab-input::placeholder {
          color: #a5ada4;
        }

        .ab-error {
          color: #d34d46;
          font-size: 10px;
          margin: 6px 0 0;
        }

        .ab-submit-area {
          border-top: 1px solid #edf0eb;
          padding-top: 22px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 15px;
        }

        .ab-reset {
          background: transparent;
          border: 1px solid #e1e7df;
          color: #69796b;
          padding: 13px 19px;
          border-radius: 9px;
          font-size: 12px;
          font-weight: 700;
          cursor: pointer;
        }

        .ab-submit {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 9px;
          background: #294d38;
          color: white;
          border: none;
          padding: 14px 23px;
          border-radius: 9px;
          font-size: 12px;
          font-weight: 800;
          cursor: pointer;
          transition: 0.2s;
        }

        .ab-submit:hover {
          background: #1d3c2a;
          transform: translateY(-1px);
          box-shadow: 0 7px 16px rgba(41,77,56,0.15);
        }

        .ab-submit:disabled {
          opacity: 0.6;
          cursor: not-allowed;
          transform: none;
        }

        .ab-message {
          display: flex;
          align-items: center;
          gap: 9px;
          border-radius: 9px;
          padding: 12px 14px;
          font-size: 12px;
          margin-bottom: 20px;
        }

        .ab-success {
          background: #edf7ed;
          border: 1px solid #d5e9d5;
          color: #356d40;
        }

        .ab-failure {
          background: #fff1f0;
          border: 1px solid #f4d7d4;
          color: #bd4038;
        }

        .ab-side {
          display: flex;
          flex-direction: column;
          gap: 17px;
        }

        .ab-tip-card {
          padding: 23px;
          background: #294d38;
          color: white;
          border-radius: 14px;
          overflow: hidden;
          position: relative;
        }

        .ab-tip-icon {
          width: 43px;
          height: 43px;
          display: grid;
          place-items: center;
          border-radius: 11px;
          background: rgba(255,255,255,0.13);
          margin-bottom: 21px;
        }

        .ab-tip-card h3 {
          font-family: Georgia, serif;
          font-size: 23px;
          line-height: 1.3;
          font-weight: 600;
          margin: 0 0 11px;
        }

        .ab-tip-card p {
          color: rgba(255,255,255,0.73);
          font-size: 11px;
          line-height: 1.8;
          margin: 0;
        }

        .ab-info-card {
          background: white;
          border: 1px solid #e8ece5;
          border-radius: 13px;
          padding: 21px;
        }

        .ab-info-card h3 {
          color: #344b39;
          font-size: 13px;
          font-weight: 800;
          margin: 0 0 16px;
        }

        .ab-info-item {
          display: flex;
          gap: 11px;
          align-items: flex-start;
          margin-bottom: 15px;
        }

        .ab-info-item:last-child {
          margin-bottom: 0;
        }

        .ab-info-item svg {
          color: #608066;
          flex-shrink: 0;
          margin-top: 2px;
        }

        .ab-info-item span {
          color: #7d897e;
          font-size: 11px;
          line-height: 1.6;
        }

        @media (max-width: 1000px) {
          .ab-layout {
            grid-template-columns: 1fr;
          }

          .ab-side {
            display: grid;
            grid-template-columns: 1fr 1fr;
          }
        }

        @media (max-width: 650px) {
          .ab-page {
            padding: 18px;
          }

          .ab-title {
            font-size: 29px;
          }

          .ab-form {
            padding: 20px;
          }

          .ab-card-header {
            padding: 19px;
          }

          .ab-fields {
            grid-template-columns: 1fr;
          }

          .ab-side {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 400px) {
          .ab-submit-area {
            flex-direction: column-reverse;
            align-items: stretch;
          }

          .ab-submit,
          .ab-reset {
            width: 100%;
          }
        }
      `}</style>

      <div className="ab-header">
        <div className="ab-eyebrow">LIBRARY MANAGEMENT</div>
        <h1 className="ab-title">Add New Book</h1>
        <p className="ab-subtitle">
          Add a new book to your library collection.
        </p>
      </div>

      <div className="ab-layout">
        <div className="ab-card">
          <div className="ab-card-header">
            <div className="ab-header-icon">
              <BookOpen size={22} />
            </div>
            <div>
              <h2>Book Information</h2>
              <p>Enter the details of the book below.</p>
            </div>
          </div>

          <form className="ab-form" onSubmit={handleSubmit(onSubmit)}>
            {success && (
              <div className="ab-message ab-success">
                <CheckCircle2 size={17} />
                {success}
              </div>
            )}

            {error && (
              <div className="ab-message ab-failure">
                <AlertCircle size={17} />
                {error}
              </div>
            )}

            <div className="ab-section-title">
              <BookOpen size={15} />
              BASIC INFORMATION
            </div>

            <div className="ab-fields">
              {fields.map((field) => {
                const Icon = field.icon

                return (
                  <div className="ab-field" key={field.name}>
                    <label>{field.label}</label>
                    <div className="ab-input-wrap">
                      <Icon className="ab-input-icon" />
                      <input
                        className="ab-input"
                        type={field.type}
                        placeholder={field.placeholder}
                        {...register(field.name)}
                      />
                    </div>
                    {errors[field.name] && (
                      <p className="ab-error">
                        {errors[field.name].message}
                      </p>
                    )}
                  </div>
                )
              })}

              <div className="ab-field">
                <label>Category</label>
                <div className="ab-input-wrap">
                  <Layers className="ab-input-icon" />
                  <select
                    className="ab-select"
                    {...register('category')}
                  >
                    <option value="">Select Category</option>
                    <option value="Programming">Programming</option>
                    <option value="Science">Science</option>
                    <option value="Literature">Literature</option>
                    <option value="History">History</option>
                  </select>
                </div>
                {errors.category && (
                  <p className="ab-error">{errors.category.message}</p>
                )}
              </div>
            </div>

            <div className="ab-section-title">
              <Boxes size={15} />
              INVENTORY & PRICING
            </div>

            <div className="ab-fields">
              <div className="ab-field">
                <label>Quantity</label>
                <div className="ab-input-wrap">
                  <Boxes className="ab-input-icon" />
                  <input
                    className="ab-input"
                    type="number"
                    min="1"
                    placeholder="Enter quantity"
                    {...register('quantity')}
                  />
                </div>
                {errors.quantity && (
                  <p className="ab-error">{errors.quantity.message}</p>
                )}
              </div>

              <div className="ab-field">
                <label>Price (₹)</label>
                <div className="ab-input-wrap">
                  <IndianRupee className="ab-input-icon" />
                  <input
                    className="ab-input"
                    type="number"
                    min="1"
                    placeholder="Enter book price"
                    {...register('price')}
                  />
                </div>
                {errors.price && (
                  <p className="ab-error">{errors.price.message}</p>
                )}
              </div>
            </div>

            <div className="ab-submit-area">
              <button
                type="button"
                className="ab-reset"
                onClick={() => {
                  reset()
                  setSuccess('')
                  setError('')
                }}
              >
                Clear Form
              </button>

              <button
                type="submit"
                className="ab-submit"
                disabled={loading}
              >
                <Plus size={17} />
                {loading ? 'Adding Book...' : 'Add Book'}
              </button>
            </div>
          </form>
        </div>

        <div className="ab-side">
          <div className="ab-tip-card">
            <div className="ab-tip-icon">
              <BookOpen size={23} />
            </div>
            <h3>Build your library, one book at a time.</h3>
            <p>
              Keep your collection organized by entering
              accurate book details and inventory information.
            </p>
          </div>

          <div className="ab-info-card">
            <h3>Before Adding a Book</h3>

            <div className="ab-info-item">
              <CheckCircle2 size={16} />
              <span>Enter a unique Book ID for each book.</span>
            </div>

            <div className="ab-info-item">
              <CheckCircle2 size={16} />
              <span>Provide the correct title and author name.</span>
            </div>

            <div className="ab-info-item">
              <CheckCircle2 size={16} />
              <span>Select the appropriate book category.</span>
            </div>

            <div className="ab-info-item">
              <CheckCircle2 size={16} />
              <span>Enter quantity and price greater than zero.</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AddBook
