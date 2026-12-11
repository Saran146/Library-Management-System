
import React, { useEffect, useState } from 'react'
import {
  BookOpen,
  CalendarDays,
  Clock,
  AlertCircle,
  CheckCircle2,
  RotateCcw,
  Wallet,
  UserRound,
  LibraryBig,
  BookMarked
} from 'lucide-react'
import api from '../lib/axios'

function IssueReturn() {
  const [books, setBooks] = useState([])
  const [members, setMembers] = useState([])
  const [issues, setIssues] = useState([])

  const [bookId, setBookId] = useState('')
  const [memberId, setMemberId] = useState('')
  const [dueDate, setDueDate] = useState('')

  const [loading, setLoading] = useState(false)
  const [processingId, setProcessingId] = useState('')
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  const getStatus = (issue) =>
    String(issue.status || '').trim().toLowerCase()

  const getPaymentStatus = (issue) =>
    String(issue.paymentStatus || '').trim().toLowerCase()

  const loadData = async () => {
    setError('')

    const results = await Promise.allSettled([
      api.get('/api/books'),
      api.get('/api/auth/members'),
      api.get('/api/issues')
    ])

    if (results[0].status === 'fulfilled') {
      const data = results[0].value.data
      setBooks(Array.isArray(data) ? data : [])
    } else {
      setError(
        results[0].reason.response?.data?.message ||
        results[0].reason.message ||
        'Unable to load books.'
      )
    }

    if (results[1].status === 'fulfilled') {
      setMembers(
        Array.isArray(results[1].value.data)
          ? results[1].value.data
          : []
      )
    }

    if (results[2].status === 'fulfilled') {
      setIssues(
        Array.isArray(results[2].value.data)
          ? results[2].value.data
          : []
      )
    } else {
      setError(
        results[2].reason.response?.data?.message ||
        'Unable to load issue records.'
      )
    }
  }

  useEffect(() => {
    loadData()
  }, [])

  const getDateKey = (date) => {
    if (!date) return ''

    const parsedDate = new Date(date)

    if (Number.isNaN(parsedDate.getTime())) return ''

    const year = parsedDate.getFullYear()
    const month = String(parsedDate.getMonth() + 1).padStart(2, '0')
    const day = String(parsedDate.getDate()).padStart(2, '0')

    return `${year}-${month}-${day}`
  }

  const getTodayKey = () => getDateKey(new Date())

  const isOverdue = (issue) => {
    return (
      getStatus(issue) === 'issued' &&
      getDateKey(issue.dueDate) < getTodayKey()
    )
  }

  const overdueCount = issues.filter(isOverdue).length

  const issuedCount = issues.filter(
    issue => getStatus(issue) === 'issued'
  ).length

  const returnedCount = issues.filter(
    issue => getStatus(issue) === 'returned'
  ).length

  const pendingFine = issues.filter(
    issue =>
      Number(issue.fineAmount || 0) > 0 &&
      getPaymentStatus(issue) !== 'paid'
  ).length

  const handleIssue = async (e) => {
    e.preventDefault()
    setMessage('')
    setError('')
    setLoading(true)

    try {
      await api.post('/api/issues', {
        bookId,
        memberId,
        dueDate
      })

      setMessage('Book issued successfully!')
      setBookId('')
      setMemberId('')
      setDueDate('')

      await loadData()
    } catch (err) {
      setError(err.response?.data?.message || 'Book issue failed.')
    } finally {
      setLoading(false)
    }
  }

  const handleReturn = async (issueId) => {
    const confirmed = window.confirm(
      'Has the member returned this book? Confirm the return.'
    )

    if (!confirmed) return

    setMessage('')
    setError('')
    setProcessingId(issueId)

    try {
      const response = await api.put(`/api/issues/${issueId}/return`)

      const fine =
        response.data.fineAmount ??
        response.data.issue?.fineAmount ??
        0

      setMessage(`Book returned successfully! Fine Amount: ₹${fine}`)

      await loadData()
    } catch (err) {
      setError(err.response?.data?.message || 'Book return failed.')
    } finally {
      setProcessingId('')
    }
  }

  const handleMarkPaid = async (issueId) => {
    setMessage('')
    setError('')
    setProcessingId(issueId)

    try {
      await api.put(`/api/issues/${issueId}/pay-fine`)

      setMessage('Fine payment marked as Paid successfully!')

      await loadData()
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Unable to update fine payment.'
      )
    } finally {
      setProcessingId('')
    }
  }

  const formatDate = (date) => {
    if (!date) return '-'

    const parsedDate = new Date(date)

    if (Number.isNaN(parsedDate.getTime())) return '-'

    return parsedDate.toLocaleDateString('en-IN')
  }

  const getBookPrice = (issue) => {
    const issueBookId = issue.book?._id || issue.book
    const matchingBook = books.find(book => book._id === issueBookId)

    return matchingBook?.price ?? issue.book?.price ?? '-'
  }

  return (
    <div className="ir-page">
      <style>{`
        .ir-page {
          width: 100%;
          min-height: 100%;
          padding: 30px;
          background: #f6f7fb;
          color: #20243a;
          font-family: Inter, sans-serif;
        }

        .ir-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 26px;
        }

        .ir-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          color: #7560c9;
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 1.4px;
          margin-bottom: 10px;
        }

        .ir-header h1 {
          font-size: 30px;
          font-weight: 800;
          letter-spacing: -1px;
          color: #22233d;
          margin: 0 0 7px;
        }

        .ir-header p {
          color: #85879b;
          font-size: 13px;
          margin: 0;
        }

        .ir-stats {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 17px;
          margin-bottom: 25px;
        }

        .ir-stat-card {
          display: flex;
          align-items: center;
          gap: 15px;
          background: #fff;
          border: 1px solid #ececf4;
          border-radius: 17px;
          padding: 21px 18px;
          box-shadow: 0 5px 18px rgba(39, 34, 82, .035);
          min-width: 0;
          transition: transform .2s, box-shadow .2s;
        }

        .ir-stat-card:hover {
          transform: translateY(-3px);
          box-shadow: 0 9px 24px rgba(39, 34, 82, .08);
        }

        .ir-stat-icon {
          width: 49px;
          height: 49px;
          flex-shrink: 0;
          display: grid;
          place-items: center;
          border-radius: 14px;
        }

        .ir-stat-icon.purple {
          color: #765bd0;
          background: #f0ebff;
        }

        .ir-stat-icon.blue {
          color: #3784d8;
          background: #eaf4ff;
        }

        .ir-stat-icon.red {
          color: #e15d70;
          background: #fff0f1;
        }

        .ir-stat-icon.green {
          color: #27a77a;
          background: #e9faf3;
        }

        .ir-stat-card span {
          display: block;
          font-size: 11px;
          font-weight: 650;
          color: #85879b;
          margin-bottom: 5px;
        }

        .ir-stat-card h2 {
          font-size: 25px;
          line-height: 1.1;
          font-weight: 800;
          color: #26263e;
          margin: 0 0 5px;
        }

        .ir-stat-card p {
          font-size: 10px;
          color: #a1a2b1;
          margin: 0;
        }

        .ir-alert {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 13px 17px;
          border-radius: 11px;
          font-size: 13px;
          font-weight: 600;
          margin-bottom: 18px;
        }

        .ir-success {
          background: #eafaf2;
          border: 1px solid #c8efda;
          color: #19865c;
        }

        .ir-danger {
          background: #fff0f0;
          border: 1px solid #ffd5d5;
          color: #c83f4e;
        }

        .ir-form-card,
        .ir-table-card {
          background: #fff;
          border: 1px solid #ececf4;
          border-radius: 18px;
          padding: 25px;
          margin-bottom: 24px;
          box-shadow: 0 5px 20px rgba(39, 34, 82, .035);
        }

        .ir-section-heading {
          display: flex;
          align-items: center;
          gap: 13px;
          margin-bottom: 24px;
        }

        .ir-heading-icon {
          width: 43px;
          height: 43px;
          border-radius: 13px;
          background: #f0ebff;
          color: #755bd0;
          display: grid;
          place-items: center;
        }

        .ir-section-heading h2,
        .ir-table-heading h2 {
          color: #272740;
          font-size: 17px;
          font-weight: 800;
          margin: 0 0 5px;
        }

        .ir-section-heading p,
        .ir-table-heading p {
          color: #9899aa;
          font-size: 12px;
          margin: 0;
        }

        .ir-form {
          display: grid;
          grid-template-columns: 1.3fr 1.3fr 1fr auto;
          align-items: end;
          gap: 17px;
        }

        .ir-field {
          display: flex;
          flex-direction: column;
          gap: 9px;
          min-width: 0;
        }

        .ir-field label {
          display: flex;
          align-items: center;
          gap: 7px;
          color: #55566f;
          font-size: 12px;
          font-weight: 750;
        }

        .ir-field label svg {
          color: #8068ce;
        }

        .ir-field select,
        .ir-field input {
          width: 100%;
          height: 45px;
          padding: 0 12px;
          border: 1px solid #e4e3ed;
          border-radius: 10px;
          background: #fbfbfd;
          color: #38394f;
          outline: none;
          font-family: inherit;
          font-size: 12px;
          transition: border .2s, box-shadow .2s;
        }

        .ir-field select:focus,
        .ir-field input:focus {
          border-color: #8872d8;
          box-shadow: 0 0 0 3px rgba(136, 114, 216, .12);
        }

        .ir-field small {
          font-size: 10px;
          color: #d35b68;
        }

        .ir-submit-area {
          display: flex;
        }

        .ir-issue-button {
          height: 45px;
          padding: 0 20px;
          border: 0;
          border-radius: 10px;
          background: linear-gradient(135deg, #8065d5, #644ac0);
          color: #fff;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          font-size: 12px;
          font-weight: 750;
          white-space: nowrap;
          cursor: pointer;
          box-shadow: 0 5px 12px rgba(111, 83, 197, .2);
          transition: transform .2s, box-shadow .2s;
        }

        .ir-issue-button:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 16px rgba(111, 83, 197, .27);
        }

        .ir-issue-button:disabled {
          opacity: .6;
          cursor: not-allowed;
          transform: none;
        }

        .ir-table-heading {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 15px;
          margin-bottom: 21px;
        }

        .ir-record-count {
          background: #f1edff;
          color: #7258c9;
          padding: 8px 13px;
          border-radius: 20px;
          font-size: 11px;
          font-weight: 750;
          white-space: nowrap;
        }

        .ir-table-scroll {
          width: 100%;
          overflow-x: auto;
          overflow-y: visible;
          border: 1px solid #ededf3;
          border-radius: 12px;
        }

        .ir-table {
          width: 100%;
          min-width: 1100px;
          border-collapse: collapse;
          text-align: left;
        }

        .ir-table thead {
          background: #f8f7fc;
        }

        .ir-table th {
          padding: 15px 13px;
          color: #77778d;
          font-size: 10px;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: .55px;
          white-space: nowrap;
          border-bottom: 1px solid #ededf3;
        }

        .ir-table td {
          padding: 15px 13px;
          color: #626379;
          font-size: 11px;
          font-weight: 550;
          border-bottom: 1px solid #f0f0f5;
          white-space: nowrap;
          vertical-align: middle;
        }

        .ir-table tbody tr {
          transition: background .15s;
        }

        .ir-table tbody tr:hover {
          background: #fbfaff;
        }

        .ir-table tbody tr:last-child td {
          border-bottom: 0;
        }

        .ir-book-name {
          display: inline-block;
          max-width: 160px;
          overflow: hidden;
          text-overflow: ellipsis;
          color: #33334e;
          font-size: 11px;
          font-weight: 750;
        }

        .ir-fine {
          color: #d35c69 !important;
          font-weight: 750 !important;
        }

        .ir-status {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 6px 10px;
          border-radius: 20px;
          font-size: 10px;
          font-weight: 750;
          text-transform: capitalize;
        }

        .ir-status.neutral {
          background: #f0f1f5;
          color: #77798a;
        }

        .ir-status.paid,
        .ir-status.returned {
          background: #e7f8ef;
          color: #219568;
        }

        .ir-status.pending,
        .ir-status.overdue {
          background: #fff0f0;
          color: #d14e5d;
        }

        .ir-status.issued {
          background: #eaf2ff;
          color: #3979c5;
        }

        .ir-action-button {
          display: inline-flex !important;
          visibility: visible !important;
          opacity: 1 !important;
          align-items: center;
          justify-content: center;
          gap: 7px;
          min-height: 36px;
          border: 0;
          border-radius: 8px;
          padding: 9px 13px;
          font-family: inherit;
          font-size: 11px;
          font-weight: 800;
          white-space: nowrap;
          cursor: pointer;
          position: relative;
          z-index: 2;
          transition: transform .2s, opacity .2s;
        }

        .ir-action-button:hover {
          transform: translateY(-2px);
        }

        .ir-action-button:disabled {
          opacity: .55 !important;
          cursor: not-allowed;
        }

        .ir-action-button.return {
          background: #eeeaff !important;
          color: #7056c5 !important;
        }

        .ir-action-button.pay {
          background: #e5f8ef !important;
          color: #218d63 !important;
        }

        .ir-done-text {
          display: inline-block;
          color: #219568;
          font-size: 11px;
          font-weight: 750;
        }

        .ir-empty {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 50px 15px;
          color: #aaa6c1;
          text-align: center;
        }

        .ir-empty svg {
          color: #a99bdc;
          margin-bottom: 13px;
        }

        .ir-empty h3 {
          color: #45445f;
          font-size: 15px;
          margin: 0 0 7px;
        }

        .ir-empty p {
          color: #a1a0b0;
          font-size: 12px;
          margin: 0;
        }

        @media (max-width: 1100px) {
          .ir-stats {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .ir-form {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .ir-submit-area {
            grid-column: span 2;
          }
        }

        @media (max-width: 650px) {
          .ir-page {
            padding: 18px 13px;
          }

          .ir-header h1 {
            font-size: 24px;
          }

          .ir-stats {
            grid-template-columns: 1fr 1fr;
            gap: 10px;
          }

          .ir-stat-card {
            padding: 14px 11px;
            gap: 9px;
          }

          .ir-stat-icon {
            width: 38px;
            height: 38px;
          }

          .ir-stat-icon svg {
            width: 19px;
          }

          .ir-stat-card h2 {
            font-size: 21px;
          }

          .ir-stat-card span {
            font-size: 10px;
          }

          .ir-stat-card p {
            font-size: 9px;
          }

          .ir-form-card,
          .ir-table-card {
            padding: 17px 13px;
            border-radius: 14px;
          }

          .ir-form {
            grid-template-columns: 1fr;
          }

          .ir-submit-area {
            grid-column: auto;
          }

          .ir-issue-button {
            width: 100%;
          }

          .ir-table-heading {
            align-items: flex-start;
          }
        }
      `}</style>

      <div className="ir-header">
        <div>
          <span className="ir-eyebrow">
            <LibraryBig size={16} />
            LIBRARY MANAGEMENT
          </span>
          <h1>Issue & Return</h1>
          <p>Manage book circulation, returns and fine payments.</p>
        </div>
      </div>

      {message && (
        <div className="ir-alert ir-success">
          <CheckCircle2 size={19} />
          {message}
        </div>
      )}

      {error && (
        <div className="ir-alert ir-danger">
          <AlertCircle size={19} />
          {error}
        </div>
      )}

      <div className="ir-stats">
        <div className="ir-stat-card">
          <div className="ir-stat-icon purple">
            <BookMarked size={23} />
          </div>
          <div>
            <span>Total Records</span>
            <h2>{issues.length}</h2>
            <p>All issue transactions</p>
          </div>
        </div>

        <div className="ir-stat-card">
          <div className="ir-stat-icon blue">
            <Clock size={23} />
          </div>
          <div>
            <span>Currently Issued</span>
            <h2>{issuedCount}</h2>
            <p>Books not yet returned</p>
          </div>
        </div>

        <div className="ir-stat-card">
          <div className="ir-stat-icon red">
            <AlertCircle size={23} />
          </div>
          <div>
            <span>Overdue Books</span>
            <h2>{overdueCount}</h2>
            <p>Past their due date</p>
          </div>
        </div>

        <div className="ir-stat-card">
          <div className="ir-stat-icon green">
            <CheckCircle2 size={23} />
          </div>
          <div>
            <span>Returned Books</span>
            <h2>{returnedCount}</h2>
            <p>Successfully returned</p>
          </div>
        </div>
      </div>

      <div className="ir-form-card">
        <div className="ir-section-heading">
          <div className="ir-heading-icon">
            <BookOpen size={21} />
          </div>
          <div>
            <h2>Issue a Book</h2>
            <p>Choose a book, member and return due date.</p>
          </div>
        </div>

        <form onSubmit={handleIssue} className="ir-form">
          <div className="ir-field">
            <label>
              <BookOpen size={15} /> Select Book
            </label>
            <select
              value={bookId}
              onChange={e => setBookId(e.target.value)}
              required
            >
              <option value="">Choose a book</option>
              {books.map(book => (
                <option
                  key={book._id}
                  value={book._id}
                  disabled={Number(book.quantity) < 1}
                >
                  {book.bookName} - ₹{book.price} ({book.quantity} available)
                </option>
              ))}
            </select>
            {books.length === 0 && (
              <small>No books available. Check Books API.</small>
            )}
          </div>

          <div className="ir-field">
            <label>
              <UserRound size={15} /> Select Member
            </label>
            <select
              value={memberId}
              onChange={e => setMemberId(e.target.value)}
              required
            >
              <option value="">Choose a member</option>
              {members.map(member => (
                <option key={member._id} value={member._id}>
                  {member.name} ({member.email})
                </option>
              ))}
            </select>
          </div>

          <div className="ir-field">
            <label>
              <CalendarDays size={15} /> Due Date
            </label>
            <input
              type="date"
              value={dueDate}
              min={getTodayKey()}
              onChange={e => setDueDate(e.target.value)}
              required
            />
          </div>

          <div className="ir-submit-area">
            <button
              type="submit"
              disabled={loading}
              className="ir-issue-button"
            >
              <BookOpen size={18} />
              {loading ? 'Issuing...' : 'Issue Book'}
            </button>
          </div>
        </form>
      </div>

      <div className="ir-table-card">
        <div className="ir-table-heading">
          <div>
            <h2>Issued Books</h2>
            <p>Track all issued and returned books.</p>
          </div>
          <span className="ir-record-count">
            {issues.length} Records
          </span>
        </div>

        <div className="ir-table-scroll">
          <table className="ir-table">
            <thead>
              <tr>
                <th>Book</th>
                <th>Price</th>
                <th>Member</th>
                <th>Issue Date</th>
                <th>Due Date</th>
                <th>Return Date</th>
                <th>Fine</th>
                <th>Payment</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {issues.length === 0 ? (
                <tr>
                  <td colSpan="10">
                    <div className="ir-empty">
                      <BookOpen size={38} />
                      <h3>No issue records found</h3>
                      <p>Issued book records will appear here.</p>
                    </div>
                  </td>
                </tr>
              ) : (
                issues.map(issue => {
                  const status = getStatus(issue)
                  const paymentStatus = getPaymentStatus(issue)
                  const isProcessing = processingId === issue._id

                  return (
                    <tr key={issue._id}>
                      <td>
                        <strong className="ir-book-name">
                          {issue.book?.bookName || 'Unknown Book'}
                        </strong>
                      </td>

                      <td>₹{getBookPrice(issue)}</td>

                      <td>{issue.member?.name || 'Unknown Member'}</td>

                      <td>{formatDate(issue.issueDate)}</td>

                      <td>{formatDate(issue.dueDate)}</td>

                      <td>{formatDate(issue.returnDate)}</td>

                      <td className="ir-fine">
                        ₹{issue.fineAmount ?? 0}
                      </td>

                      <td>
                        {Number(issue.fineAmount || 0) <= 0 ? (
                          <span className="ir-status neutral">
                            No Fine
                          </span>
                        ) : paymentStatus === 'paid' ? (
                          <span className="ir-status paid">
                            Paid
                          </span>
                        ) : (
                          <span className="ir-status pending">
                            Pending
                          </span>
                        )}
                      </td>

                      <td>
                        {isOverdue(issue) ? (
                          <span className="ir-status overdue">
                            Overdue
                          </span>
                        ) : (
                          <span className={`ir-status ${
                            status === 'returned' ? 'returned' : 'issued'
                          }`}>
                            {issue.status || 'Unknown'}
                          </span>
                        )}
                      </td>

                      <td>
                        {status === 'issued' ? (
                          <button
                            type="button"
                            onClick={() => handleReturn(issue._id)}
                            disabled={isProcessing}
                            className="ir-action-button return"
                          >
                            <RotateCcw size={14} />
                            {isProcessing ? 'Processing...' : 'Return'}
                          </button>
                        ) : status === 'returned' &&
                          Number(issue.fineAmount || 0) > 0 &&
                          paymentStatus !== 'paid' ? (
                          <button
                            type="button"
                            onClick={() => handleMarkPaid(issue._id)}
                            disabled={isProcessing}
                            className="ir-action-button pay"
                          >
                            <Wallet size={14} />
                            {isProcessing ? 'Processing...' : 'Mark Paid'}
                          </button>
                        ) : (
                          <span className="ir-done-text">
                            {paymentStatus === 'paid'
                              ? 'Payment Done'
                              : 'Returned'}
                          </span>
                        )}
                      </td>
                    </tr>
                  )
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default IssueReturn
