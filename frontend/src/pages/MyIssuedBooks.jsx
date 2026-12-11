import React, { useEffect, useState } from 'react'
import {
  BookOpen,
  CalendarDays,
  Clock,
  CheckCircle2,
  AlertCircle,
  Wallet,
  LibraryBig,
  BookCheck,
  ArrowUpRight
} from 'lucide-react'
import api from '../lib/axios'

function MyIssuedBooks() {
  const [issues, setIssues] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchMyIssues = async () => {
      try {
        const response = await api.get('/api/issues/my')
        setIssues(Array.isArray(response.data) ? response.data : [])
      } catch (err) {
        setError(
          err.response?.data?.message || 'Unable to load your issued books.'
        )
      } finally {
        setLoading(false)
      }
    }

    fetchMyIssues()
  }, [])

  const formatDate = (date) => {
    if (!date) return '-'
    return new Date(date).toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    })
  }

  const getDateKey = (date) => {
    if (!date) return ''
    const parsed = new Date(date)
    const year = parsed.getFullYear()
    const month = String(parsed.getMonth() + 1).padStart(2, '0')
    const day = String(parsed.getDate()).padStart(2, '0')
    return `${year}-${month}-${day}`
  }

  const today = new Date()
  const todayKey = `${today.getFullYear()}-${String(
    today.getMonth() + 1
  ).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`

  const isOverdue = (issue) =>
    issue.status === 'issued' && getDateKey(issue.dueDate) < todayKey

  const overdueIssues = issues.filter(isOverdue)
  const issuedCount = issues.filter(
    (issue) => issue.status === 'issued' && !isOverdue(issue)
  ).length
  const returnedCount = issues.filter(
    (issue) => issue.status === 'returned'
  ).length
  const totalFine = issues.reduce(
    (total, issue) => total + Number(issue.fineAmount || 0),
    0
  )

  const paymentStatus = (issue) => {
    if (Number(issue.fineAmount || 0) === 0) return 'No Fine'
    return issue.paymentStatus === 'paid' ? 'Paid' : 'Pending'
  }

  const statusClass = (issue) => {
    if (isOverdue(issue)) return 'overdue'
    return issue.status === 'returned' ? 'returned' : 'issued'
  }

  return (
    <div className="mib-page">
      <style>{`
        .mib-page {
          min-height: 100vh;
          padding: 36px;
          background: #f8f7fc;
          color: #30264d;
          font-family: 'Inter', sans-serif;
        }
        .mib-container { max-width: 1500px; margin: auto; }
        .mib-header {
          display: flex; align-items: center; justify-content: space-between;
          margin-bottom: 30px;
        }
        .mib-eyebrow {
          display: flex; align-items: center; gap: 8px;
          color: #8969b8; font-size: 10px; font-weight: 800;
          letter-spacing: 1.5px; margin-bottom: 12px;
        }
        .mib-header h1 {
          margin: 0 0 8px; color: #30264d;
          font-family: Georgia, serif; font-size: 32px; font-weight: 700;
        }
        .mib-header p { margin: 0; color: #898397; font-size: 13px; }
        .mib-header-icon {
          width: 62px; height: 62px; display: grid; place-items: center;
          border-radius: 19px; background: #eee8fa; color: #7957aa;
        }
        .mib-stats {
          display: grid; grid-template-columns: repeat(4,minmax(0,1fr));
          gap: 18px; margin-bottom: 25px;
        }
        .mib-stat-card {
          display: flex; align-items: center; gap: 15px;
          padding: 22px; background: white; border: 1px solid #eeeaf5;
          border-radius: 17px; box-shadow: 0 5px 18px rgba(48,38,77,.04);
          transition: .2s;
        }
        .mib-stat-card:hover {
          transform: translateY(-3px);
          box-shadow: 0 10px 24px rgba(48,38,77,.08);
        }
        .mib-stat-icon {
          width: 47px; height: 47px; flex-shrink: 0;
          display: grid; place-items: center; border-radius: 14px;
        }
        .mib-stat-icon.purple { color: #7955ad; background: #f0eafa; }
        .mib-stat-icon.blue { color: #477bc0; background: #eaf2ff; }
        .mib-stat-icon.green { color: #319568; background: #e7f6ed; }
        .mib-stat-icon.orange { color: #d18a35; background: #fff2e1; }
        .mib-stat-card span {
          display: block; color: #898398; font-size: 11px;
          font-weight: 600; margin-bottom: 7px;
        }
        .mib-stat-card h2 {
          margin: 0; color: #302444; font-size: 25px; font-weight: 800;
        }
        .mib-alert {
          display: flex; gap: 14px; padding: 19px 21px;
          margin-bottom: 23px; background: #fff5f3;
          border: 1px solid #f4d8d2; border-radius: 15px;
        }
        .mib-alert-icon { color: #d65c50; flex-shrink: 0; }
        .mib-alert h3 { margin: 0 0 6px; color: #a9433a; font-size: 14px; }
        .mib-alert p { margin: 0 0 8px; color: #a65b53; font-size: 12px; }
        .mib-alert ul { padding-left: 18px; margin: 0; color: #a9433a; font-size: 12px; line-height: 1.8; }
        .mib-error {
          display: flex; align-items: center; gap: 10px; padding: 14px;
          margin-bottom: 18px; color: #b84242; background: #fff0f0;
          border: 1px solid #f3d0d0; border-radius: 12px; font-size: 13px;
        }
        .mib-table-card {
          overflow: hidden; background: white;
          border: 1px solid #eeeaf5; border-radius: 18px;
          box-shadow: 0 6px 22px rgba(48,38,77,.045);
        }
        .mib-table-header {
          display: flex; align-items: center; justify-content: space-between;
          padding: 23px 25px; border-bottom: 1px solid #f0edf5;
        }
        .mib-table-header h2 {
          margin: 0 0 6px; color: #342653;
          font-family: Georgia, serif; font-size: 19px;
        }
        .mib-table-header p { margin: 0; color: #9690a1; font-size: 12px; }
        .mib-record-count {
          padding: 8px 13px; color: #73549e; background: #f1ecf9;
          border-radius: 20px; font-size: 11px; font-weight: 700;
        }
        .mib-table-wrap { width: 100%; overflow-x: auto; }
        .mib-table {
          width: 100%; min-width: 1050px;
          border-collapse: collapse; text-align: left;
        }
        .mib-table thead { background: #faf9fc; }
        .mib-table th {
          padding: 16px 17px; color: #898398; font-size: 10px;
          font-weight: 800; text-transform: uppercase;
          letter-spacing: .6px; white-space: nowrap;
          border-bottom: 1px solid #eeeaf5;
        }
        .mib-table td {
          padding: 17px; color: #696477; font-size: 12px;
          border-bottom: 1px solid #f1eff5; white-space: nowrap;
        }
        .mib-table tbody tr:last-child td { border-bottom: none; }
        .mib-table tbody tr:hover { background: #fcfbfe; }
        .mib-book-cell { display: flex; align-items: center; gap: 11px; min-width: 180px; }
        .mib-book-icon {
          width: 40px; height: 43px; display: grid; place-items: center;
          flex-shrink: 0; color: #7958a7; background: #f0eafa;
          border-radius: 10px;
        }
        .mib-book-cell strong {
          display: block; max-width: 180px; overflow: hidden;
          margin-bottom: 5px; color: #393047; font-size: 12px;
          font-weight: 700; text-overflow: ellipsis;
        }
        .mib-book-cell span { display: block; color: #9a95a5; font-size: 11px; }
        .mib-date { display: flex; align-items: center; gap: 6px; }
        .mib-date svg { color: #9a86b9; }
        .mib-price { color: #403451 !important; font-weight: 700; }
        .mib-pill {
          display: inline-flex; align-items: center; justify-content: center;
          padding: 6px 11px; border-radius: 20px; font-size: 10px;
          font-weight: 800; text-transform: capitalize;
        }
        .mib-green { color: #27865c; background: #e7f6ed; }
        .mib-orange { color: #b77925; background: #fff2df; }
        .mib-blue { color: #4779b5; background: #eaf2ff; }
        .mib-red { color: #c44d4d; background: #ffebeb; }
        .mib-state {
          min-height: 280px; display: flex; flex-direction: column;
          align-items: center; justify-content: center;
          color: #9690a1; text-align: center;
        }
        .mib-state h3 { margin: 14px 0 0; color: #403451; font-size: 17px; }
        .mib-state p { margin: 10px 0 0; font-size: 13px; }
        .mib-empty-icon {
          width: 65px; height: 65px; display: grid; place-items: center;
          color: #7958a7; background: #f0eafa; border-radius: 20px;
        }
        .mib-loader {
          width: 30px; height: 30px; border: 3px solid #e9e2f3;
          border-top-color: #7958a7; border-radius: 50%;
          animation: mib-spin .8s linear infinite;
        }
        @keyframes mib-spin { to { transform: rotate(360deg); } }
        .mib-footer-note {
          display: flex; align-items: center; gap: 9px;
          margin-top: 20px; color: #8c829d; font-size: 12px;
        }
        .mib-footer-note svg { color: #45a47b; }
        @media(max-width: 1050px) {
          .mib-stats { grid-template-columns: repeat(2,minmax(0,1fr)); }
        }
        @media(max-width: 650px) {
          .mib-page { padding: 22px 14px; }
          .mib-header h1 { font-size: 25px; }
          .mib-header-icon { width: 48px; height: 48px; }
          .mib-stats { gap: 10px; }
          .mib-stat-card { padding: 14px 10px; gap: 9px; }
          .mib-stat-icon { width: 36px; height: 36px; }
          .mib-stat-card h2 { font-size: 21px; }
          .mib-stat-card span { font-size: 10px; }
          .mib-table-header { padding: 17px; }
        }
      `}</style>

      <div className="mib-container">
        <header className="mib-header">
          <div>
            <div className="mib-eyebrow">
              <LibraryBig size={15} />
              LIBRASPACE / MY BOOKS
            </div>
            <h1>My Issued Books</h1>
            <p>Manage your borrowed books and keep track of return dates.</p>
          </div>
          <div className="mib-header-icon">
            <BookOpen size={29} />
          </div>
        </header>

        <section className="mib-stats">
          <div className="mib-stat-card">
            <div className="mib-stat-icon purple"><BookOpen size={21} /></div>
            <div><span>Total Borrowed</span><h2>{issues.length}</h2></div>
          </div>
          <div className="mib-stat-card">
            <div className="mib-stat-icon blue"><Clock size={21} /></div>
            <div><span>Currently Issued</span><h2>{issuedCount}</h2></div>
          </div>
          <div className="mib-stat-card">
            <div className="mib-stat-icon green"><BookCheck size={21} /></div>
            <div><span>Returned Books</span><h2>{returnedCount}</h2></div>
          </div>
          <div className="mib-stat-card">
            <div className="mib-stat-icon orange"><Wallet size={21} /></div>
            <div><span>Total Fine</span><h2>₹{totalFine}</h2></div>
          </div>
        </section>

        {overdueIssues.length > 0 && (
          <div className="mib-alert">
            <div className="mib-alert-icon"><AlertCircle size={23} /></div>
            <div>
              <h3>Overdue Book Notification</h3>
              <p>You have {overdueIssues.length} overdue book(s). Please return them as soon as possible.</p>
              <ul>
                {overdueIssues.map((issue) => (
                  <li key={issue._id}>
                    {issue.book?.bookName || 'Unknown Book'} — Due Date: {formatDate(issue.dueDate)}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {error && <div className="mib-error"><AlertCircle size={18} />{error}</div>}

        <section className="mib-table-card">
          <div className="mib-table-header">
            <div>
              <h2>Borrowing History</h2>
              <p>Your complete book issue and return records.</p>
            </div>
            <div className="mib-record-count">{issues.length} Records</div>
          </div>

          {loading ? (
            <div className="mib-state">
              <div className="mib-loader" />
              <p>Loading your books...</p>
            </div>
          ) : issues.length === 0 ? (
            <div className="mib-state">
              <div className="mib-empty-icon"><BookOpen size={30} /></div>
              <h3>No Books Issued</h3>
              <p>You don't have any issued books currently.</p>
            </div>
          ) : (
            <div className="mib-table-wrap">
              <table className="mib-table">
                <thead>
                  <tr>
                    <th>Book Details</th>
                    <th>Price</th>
                    <th>Issue Date</th>
                    <th>Due Date</th>
                    <th>Return Date</th>
                    <th>Fine</th>
                    <th>Payment</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {issues.map((issue) => (
                    <tr key={issue._id}>
                      <td>
                        <div className="mib-book-cell">
                          <div className="mib-book-icon"><BookOpen size={19} /></div>
                          <div>
                            <strong>{issue.book?.bookName || 'Unknown Book'}</strong>
                            <span>{issue.book?.author || 'Author unavailable'}</span>
                          </div>
                        </div>
                      </td>
                      <td className="mib-price">
                        {issue.book?.price != null ? `₹${issue.book.price}` : '-'}
                      </td>
                      <td><div className="mib-date"><CalendarDays size={14} />{formatDate(issue.issueDate)}</div></td>
                      <td><div className="mib-date"><CalendarDays size={14} />{formatDate(issue.dueDate)}</div></td>
                      <td>{formatDate(issue.returnDate)}</td>
                      <td className="mib-price">₹{Number(issue.fineAmount || 0)}</td>
                      <td>
                        <span className={`mib-pill ${
                          paymentStatus(issue) === 'Pending' ? 'mib-orange' : 'mib-green'
                        }`}>
                          {paymentStatus(issue)}
                        </span>
                      </td>
                      <td>
                        <span className={`mib-pill ${
                          statusClass(issue) === 'overdue'
                            ? 'mib-red'
                            : statusClass(issue) === 'returned'
                              ? 'mib-green'
                              : 'mib-blue'
                        }`}>
                          {isOverdue(issue) ? 'Overdue' : issue.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <div className="mib-footer-note">
          <CheckCircle2 size={16} />
          Keep track of your due dates to avoid late return fines.
        </div>
      </div>
    </div>
  )
}

export default MyIssuedBooks