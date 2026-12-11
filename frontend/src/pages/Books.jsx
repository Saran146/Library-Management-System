
import React, { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  BookOpen,
  Plus,
  Search,
  Layers,
  PackageCheck,
  Pencil,
  Trash2,
  X,
  Check,
  LibraryBig
} from 'lucide-react'
import api from '../lib/axios'

const booksStyles = `
.bs-page {
  min-height: 100vh;
  width: 100%;
  padding: 35px;
  background: #f5f6fb;
  color: #30264d;
  font-family: Inter, sans-serif;
}
.bs-page * { box-sizing: border-box; }
.bs-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 20px;
  margin-bottom: 30px;
}
.bs-eyebrow {
  display: flex;
  align-items: center;
  gap: 8px;
  color: #7652c5;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 1.5px;
  margin-bottom: 12px;
}
.bs-header h1 {
  margin: 0 0 8px;
  color: #252044;
  font-size: 34px;
  font-weight: 800;
}
.bs-header p {
  margin: 0;
  color: #858198;
  font-size: 14px;
}
.bs-add-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 9px;
  padding: 13px 20px;
  border-radius: 11px;
  background: linear-gradient(120deg,#6545b5,#8563d3);
  color: white;
  font-size: 13px;
  font-weight: 700;
  text-decoration: none;
  white-space: nowrap;
  border: 0;
}
.bs-add-button:hover { filter: brightness(1.08); }
.bs-stats {
  display: grid;
  grid-template-columns: repeat(3,minmax(0,1fr));
  gap: 18px;
  margin-bottom: 35px;
}
.bs-stat-card {
  display: flex;
  align-items: center;
  gap: 17px;
  min-width: 0;
  padding: 23px;
  background: white;
  border: 1px solid #eceaf3;
  border-radius: 16px;
  box-shadow: 0 5px 18px rgba(40,30,70,.04);
}
.bs-stat-icon {
  width: 52px;
  height: 52px;
  flex-shrink: 0;
  display: grid;
  place-items: center;
  border-radius: 15px;
}
.bs-stat-icon.purple { background: #eee8ff; color: #7652c5; }
.bs-stat-icon.green { background: #def7eb; color: #18976b; }
.bs-stat-icon.orange { background: #ffeadc; color: #df8149; }
.bs-stat-card span {
  display: block;
  color: #777187;
  font-size: 12px;
  font-weight: 600;
}
.bs-stat-card h2 {
  margin: 7px 0 4px;
  color: #30264d;
  font-size: 27px;
  font-weight: 800;
}
.bs-stat-card p {
  margin: 0;
  color: #9993a4;
  font-size: 11px;
}
.bs-collection-heading {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 15px;
  margin-bottom: 19px;
}
.bs-collection-heading h2 {
  margin: 0 0 6px;
  color: #30264d;
  font-size: 23px;
  font-weight: 800;
}
.bs-collection-heading p {
  margin: 0;
  color: #898397;
  font-size: 13px;
}
.bs-collection-heading > span {
  padding: 9px 13px;
  border-radius: 20px;
  background: #eee8ff;
  color: #7652c5;
  font-size: 11px;
  font-weight: 700;
  white-space: nowrap;
}
.bs-toolbar {
  display: flex;
  align-items: center;
  gap: 13px;
  margin-bottom: 24px;
}
.bs-search {
  display: flex;
  align-items: center;
  gap: 10px;
  flex: 1;
  min-width: 0;
  height: 48px;
  padding: 0 15px;
  border: 1px solid #e7e3ef;
  border-radius: 11px;
  background: white;
  color: #948ba8;
}
.bs-search input {
  width: 100%;
  min-width: 0;
  border: none;
  outline: none;
  background: transparent;
  color: #30264d;
  font-size: 13px;
}
.bs-search button {
  display: grid;
  place-items: center;
  border: 0;
  background: transparent;
  color: #8b849b;
}
.bs-toolbar select {
  width: 190px;
  height: 48px;
  padding: 0 13px;
  border: 1px solid #e7e3ef;
  border-radius: 11px;
  background: white;
  color: #504568;
  outline: none;
  font-size: 13px;
}
.bs-grid {
  display: grid;
  grid-template-columns: repeat(3,minmax(0,1fr));
  gap: 22px;
}
.bs-book-card {
  min-width: 0;
  overflow: hidden;
  background: white;
  border: 1px solid #ebe8f2;
  border-radius: 17px;
  box-shadow: 0 5px 18px rgba(40,30,70,.045);
  transition: transform .2s ease, box-shadow .2s ease;
}
.bs-book-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 26px rgba(40,30,70,.1);
}
.bs-book-cover {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  height: 205px;
  overflow: hidden;
  background: linear-gradient(135deg,#e9e2fa,#f5e9e3);
}
.bs-book-cover > img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.bs-cover-placeholder {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  color: #8066b5;
}
.bs-cover-placeholder span {
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 2px;
}
.bs-category {
  position: absolute;
  top: 13px;
  left: 13px;
  padding: 7px 11px;
  border-radius: 20px;
  background: rgba(255,255,255,.95);
  color: #6545a1;
  font-size: 10px;
  font-weight: 800;
}
.bs-availability {
  position: absolute;
  right: 12px;
  bottom: 12px;
  padding: 7px 11px;
  border-radius: 20px;
  font-size: 10px;
  font-weight: 800;
}
.bs-availability.available { background: #dcfce7; color: #15803d; }
.bs-availability.unavailable { background: #fee2e2; color: #dc2626; }
.bs-book-info { padding: 19px; }
.bs-book-id {
  color: #8c70c1;
  font-size: 10px;
  font-weight: 800;
  letter-spacing: .8px;
}
.bs-book-info h3 {
  margin: 9px 0 5px;
  color: #30264d;
  font-size: 17px;
  line-height: 1.4;
  font-weight: 800;
}
.bs-author {
  margin: 0 0 18px;
  color: #898397;
  font-size: 12px;
}
.bs-book-details {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
  padding: 14px 0;
  border-top: 1px solid #f0edf5;
  border-bottom: 1px solid #f0edf5;
}
.bs-book-details span {
  display: block;
  margin-bottom: 7px;
  color: #9993a4;
  font-size: 10px;
  font-weight: 600;
}
.bs-book-details strong {
  color: #40345d;
  font-size: 13px;
  font-weight: 800;
}
.bs-stock input {
  width: 90px;
  padding: 6px 8px;
  border: 1px solid #d8c9f4;
  border-radius: 7px;
  outline: none;
  color: #30264d;
}
.bs-admin-actions {
  display: flex;
  align-items: center;
  gap: 9px;
  margin-top: 15px;
}
.bs-admin-actions button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  min-height: 37px;
  padding: 8px 12px;
  border: none;
  border-radius: 8px;
  font-size: 11px;
  font-weight: 700;
  cursor: pointer;
}
.bs-update-button,.bs-save-button {
  flex: 1;
  background: #eee8ff;
  color: #6545a1;
}
.bs-delete-button {
  width: 38px;
  background: #fff0f0;
  color: #dc4444;
}
.bs-cancel-button {
  flex: 1;
  background: #f1f1f5;
  color: #686477;
}
.bs-message,.bs-empty {
  padding: 45px 20px;
  border: 1px solid #eceaf3;
  border-radius: 16px;
  background: white;
  color: #777187;
  text-align: center;
}
.bs-error { color: #dc2626; }
.bs-empty svg { color: #9478c8; margin-bottom: 12px; }
.bs-empty h3 { margin: 0 0 8px; color: #30264d; font-size: 20px; }
.bs-empty p { margin: 0 0 18px; color: #898397; font-size: 13px; }

@media(max-width:1100px) {
  .bs-grid { grid-template-columns: repeat(2,minmax(0,1fr)); }
  .bs-page { padding: 25px; }
}
@media(max-width:700px) {
  .bs-page { padding: 18px; }
  .bs-header { align-items: flex-start; flex-direction: column; }
  .bs-stats,.bs-grid { grid-template-columns: 1fr; }
  .bs-toolbar { align-items: stretch; flex-direction: column; }
  .bs-toolbar select { width: 100%; }
  .bs-collection-heading { align-items: flex-start; flex-direction: column; }
}
`

const Books = () => {
  const [books, setBooks] = useState([])
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All Categories')
  const [editingId, setEditingId] = useState(null)
  const [newQuantity, setNewQuantity] = useState('')

  const isAdmin = user?.role === 'admin'

  const fetchData = async () => {
    try {
      setLoading(true)
      setError('')

      const [userResponse, booksResponse] = await Promise.all([
        api.get('/api/auth/me'),
        api.get('/api/books')
      ])

      setUser(userResponse.data.user)
      setBooks(Array.isArray(booksResponse.data) ? booksResponse.data : [])
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to load books.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchData()
  }, [])

  const categories = useMemo(() => [
    'All Categories',
    ...new Set(books.map(book => book.category).filter(Boolean))
  ], [books])

  const filteredBooks = useMemo(() => {
    return books.filter(book => {
      const searchText = search.toLowerCase()
      const matchesSearch =
        book.bookName?.toLowerCase().includes(searchText) ||
        book.author?.toLowerCase().includes(searchText) ||
        book.bookId?.toLowerCase().includes(searchText)

      const matchesCategory =
        selectedCategory === 'All Categories' ||
        book.category === selectedCategory

      return matchesSearch && matchesCategory
    })
  }, [books, search, selectedCategory])

  const totalStock = books.reduce(
    (total, book) => total + Number(book.quantity || 0), 0
  )

  const totalCategories = new Set(
    books.map(book => book.category).filter(Boolean)
  ).size

  const handleStockUpdate = async book => {
    const quantity = Number(newQuantity)

    if (!Number.isInteger(quantity) || quantity < 1) {
      alert('Please enter a valid stock quantity.')
      return
    }

    try {
      await api.put(`/api/books/${book._id}`, {
        bookId: book.bookId,
        bookName: book.bookName,
        author: book.author,
        category: book.category,
        quantity,
        price: book.price
      })

      setEditingId(null)
      setNewQuantity('')
      await fetchData()
    } catch (err) {
      alert(err.response?.data?.message || 'Unable to update stock.')
    }
  }

  const handleDelete = async book => {
    const confirmDelete = window.confirm(
      `Are you sure you want to delete ${book.bookName}?`
    )

    if (!confirmDelete) return

    try {
      await api.delete(`/api/books/${book._id}`)
      await fetchData()
    } catch (err) {
      alert(err.response?.data?.message || 'Unable to delete book.')
    }
  }

  return (
    <div className="bs-page">
      <style>{booksStyles}</style>

      <div className="bs-header">
        <div>
          <span className="bs-eyebrow">
            <LibraryBig size={16} />
            LIBRARY COLLECTION
          </span>
          <h1>Books</h1>
          <p>Discover, manage and explore your library collection.</p>
        </div>

        {isAdmin && (
          <Link to="/add-book" className="bs-add-button">
            <Plus size={19} /> Add New Book
          </Link>
        )}
      </div>

      <div className="bs-stats">
        <div className="bs-stat-card">
          <div className="bs-stat-icon purple"><BookOpen size={23} /></div>
          <div>
            <span>Total Book Titles</span>
            <h2>{books.length}</h2>
            <p>Books in your collection</p>
          </div>
        </div>

        <div className="bs-stat-card">
          <div className="bs-stat-icon green"><PackageCheck size={23} /></div>
          <div>
            <span>Available Stock</span>
            <h2>{totalStock}</h2>
            <p>Total available copies</p>
          </div>
        </div>

        <div className="bs-stat-card">
          <div className="bs-stat-icon orange"><Layers size={23} /></div>
          <div>
            <span>Categories</span>
            <h2>{totalCategories}</h2>
            <p>Different book categories</p>
          </div>
        </div>
      </div>

      <div className="bs-collection-heading">
        <div>
          <h2>Book Collection</h2>
          <p>Browse all books available in the library.</p>
        </div>
        <span>{filteredBooks.length} Books Found</span>
      </div>

      <div className="bs-toolbar">
        <div className="bs-search">
          <Search size={19} />
          <input
            type="text"
            placeholder="Search books, author, ID..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          {search && (
            <button onClick={() => setSearch('')} aria-label="Clear search">
              <X size={17} />
            </button>
          )}
        </div>

        <select
          value={selectedCategory}
          onChange={e => setSelectedCategory(e.target.value)}
        >
          {categories.map(category => (
            <option key={category} value={category}>{category}</option>
          ))}
        </select>
      </div>

      {loading ? (
        <div className="bs-message">Loading your books...</div>
      ) : error ? (
        <div className="bs-message bs-error">{error}</div>
      ) : filteredBooks.length === 0 ? (
        <div className="bs-empty">
          <BookOpen size={48} />
          <h3>No books found</h3>
          <p>Try another search or category.</p>
          {isAdmin && (
            <Link to="/add-book" className="bs-add-button">
              <Plus size={18} /> Add New Book
            </Link>
          )}
        </div>
      ) : (
        <div className="bs-grid">
          {filteredBooks.map(book => {
            const available = Number(book.quantity || 0) > 0

            return (
              <article className="bs-book-card" key={book._id}>
                <div className="bs-book-cover">
                  {book.coverImageUrl ? (
                    <img src={book.coverImageUrl} alt={book.bookName} />
                  ) : (
                    <div className="bs-cover-placeholder">
                      <BookOpen size={55} strokeWidth={1.5} />
                      <span>LIBRASPACE</span>
                    </div>
                  )}

                  <span className="bs-category">
                    {book.category || 'General'}
                  </span>

                  <span className={`bs-availability ${available ? 'available' : 'unavailable'}`}>
                    {available ? 'Available' : 'Out of Stock'}
                  </span>
                </div>

                <div className="bs-book-info">
                  <span className="bs-book-id">{book.bookId}</span>
                  <h3>{book.bookName}</h3>
                  <p className="bs-author">by {book.author}</p>

                  <div className="bs-book-details">
                    <div>
                      <span>Book Price</span>
                      <strong>
                        {book.price != null ? `₹${book.price}` : 'Not available'}
                      </strong>
                    </div>

                    <div className="bs-stock">
                      <span>Stock Quantity</span>
                      {isAdmin && editingId === book._id ? (
                        <input
                          type="number"
                          min="1"
                          value={newQuantity}
                          onChange={e => setNewQuantity(e.target.value)}
                        />
                      ) : (
                        <strong>{book.quantity}</strong>
                      )}
                    </div>
                  </div>

                  {isAdmin && (
                    <div className="bs-admin-actions">
                      {editingId === book._id ? (
                        <>
                          <button
                            className="bs-save-button"
                            onClick={() => handleStockUpdate(book)}
                          >
                            <Check size={16} /> Save
                          </button>
                          <button
                            className="bs-cancel-button"
                            onClick={() => {
                              setEditingId(null)
                              setNewQuantity('')
                            }}
                          >
                            <X size={16} /> Cancel
                          </button>
                        </>
                      ) : (
                        <>
                          <button
                            className="bs-update-button"
                            onClick={() => {
                              setEditingId(book._id)
                              setNewQuantity(String(book.quantity))
                            }}
                          >
                            <Pencil size={16} /> Update Stock
                          </button>
                          <button
                            className="bs-delete-button"
                            onClick={() => handleDelete(book)}
                            aria-label={`Delete ${book.bookName}`}
                          >
                            <Trash2 size={17} />
                          </button>
                        </>
                      )}
                    </div>
                  )}
                </div>
              </article>
            )
          })}
        </div>
      )}
    </div>
  )
}

export default Books
