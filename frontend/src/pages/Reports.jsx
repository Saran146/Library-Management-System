
import React, { useEffect, useState } from 'react'
import {
  BookOpen,
  BookMarked,
  Users,
  Clock,
  CheckCircle2,
  AlertCircle,
  Wallet,
  TrendingUp,
  FileBarChart,
  RefreshCw
} from 'lucide-react'
import api from '../lib/axios'

const Reports = () => {
  const [books, setBooks] = useState([])
  const [members, setMembers] = useState([])
  const [issues, setIssues] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchReports = async () => {
      try {
        setError('')

        const [booksResponse, membersResponse, issuesResponse] =
          await Promise.all([
            api.get('/api/books'),
            api.get('/api/auth/members'),
            api.get('/api/issues')
          ])

        setBooks(
          Array.isArray(booksResponse.data) ? booksResponse.data : []
        )

        setMembers(
          Array.isArray(membersResponse.data) ? membersResponse.data : []
        )

        setIssues(
          Array.isArray(issuesResponse.data) ? issuesResponse.data : []
        )
      } catch (err) {
        console.error('Reports data error:', err)

        setError(
          err.response?.data?.message ||
          'Unable to load report data. Please try again.'
        )
      } finally {
        setLoading(false)
      }
    }

    fetchReports()
  }, [])

  const getStatus = (issue) =>
    String(issue.status || '').trim().toLowerCase()

  const getPaymentStatus = (issue) =>
    String(issue.paymentStatus || '').trim().toLowerCase()

  const getDateKey = (date) => {
    if (!date) return ''

    const parsed = new Date(date)

    if (Number.isNaN(parsed.getTime())) return ''

    const year = parsed.getFullYear()
    const month = String(parsed.getMonth() + 1).padStart(2, '0')
    const day = String(parsed.getDate()).padStart(2, '0')

    return `${year}-${month}-${day}`
  }

  const today = getDateKey(new Date())

  const totalBooks = books.length

  const availableCopies = books.reduce(
    (total, book) => total + Number(book.quantity || 0),
    0
  )

  const issuedCount = issues.filter(
    issue => getStatus(issue) === 'issued'
  ).length

  const returnedCount = issues.filter(
    issue => getStatus(issue) === 'returned'
  ).length

  const overdueCount = issues.filter(
    issue =>
      getStatus(issue) === 'issued' &&
      getDateKey(issue.dueDate) < today
  ).length

  const totalFine = issues.reduce(
    (total, issue) => total + Number(issue.fineAmount || 0),
    0
  )

  const pendingFine = issues.reduce(
    (total, issue) => {
      if (getPaymentStatus(issue) !== 'paid') {
        return total + Number(issue.fineAmount || 0)
      }
      return total
    },
    0
  )

  const paidFine = totalFine - pendingFine

  const formatDate = (date) => {
    if (!date) return '-'

    const parsed = new Date(date)

    if (Number.isNaN(parsed.getTime())) return '-'

    return parsed.toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    })
  }

  const getBookName = (issue) =>
    issue.book?.bookName || 'Unknown Book'

  const getMemberName = (issue) =>
    issue.member?.name || 'Unknown Member'

  const reportCards = [
    {
      title: 'Total Books',
      value: totalBooks,
      description: 'Books in library',
      icon: BookOpen,
      color: 'purple'
    },
    {
      title: 'Available Copies',
      value: availableCopies,
      description: 'Copies available for issue',
      icon: BookMarked,
      color: 'blue'
    },
    {
      title: 'Currently Issued',
      value: issuedCount,
      description: 'Books with members',
      icon: Clock,
      color: 'orange'
    },
    {
      title: 'Returned Books',
      value: returnedCount,
      description: 'Successfully returned',
      icon: CheckCircle2,
      color: 'green'
    },
    {
      title: 'Overdue Books',
      value: overdueCount,
      description: 'Past the due date',
      icon: AlertCircle,
      color: 'red'
    },
    {
      title: 'Registered Members',
      value: members.length,
      description: 'Library members',
      icon: Users,
      color: 'cyan'
    }
  ]

  const recentIssues = [...issues]
    .sort((a, b) => {
      return new Date(b.issueDate || b.createdAt || 0) -
        new Date(a.issueDate || a.createdAt || 0)
    })
    .slice(0, 8)

  return (
    <div className="rp-page">
      <style>{`
        .rp-page {
          width: 100%;
          min-height: 100%;
          padding: 30px;
          background: #f6f7fb;
          color: #24243e;
          font-family: Inter, sans-serif;
        }

        .rp-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 15px;
          margin-bottom: 27px;
        }

        .rp-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          color: #765bc9;
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 1.3px;
          margin-bottom: 10px;
        }

        .rp-header h1 {
          color: #25243e;
          font-size: 30px;
          font-weight: 800;
          letter-spacing: -1px;
          margin: 0 0 7px;
        }

        .rp-header p {
          color: #89899e;
          font-size: 13px;
          margin: 0;
        }

        .rp-header-icon {
          width: 52px;
          height: 52px;
          border-radius: 15px;
          display: grid;
          place-items: center;
          background: #eeeaff;
          color: #765bc9;
          flex-shrink: 0;
        }

        .rp-section-title {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 16px;
        }

        .rp-section-title h2 {
          color: #292841;
          font-size: 16px;
          font-weight: 800;
          margin: 0 0 5px;
        }

        .rp-section-title p {
          color: #9999aa;
          font-size: 11px;
          margin: 0;
        }

        .rp-cards {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 17px;
          margin-bottom: 28px;
        }

        .rp-card {
          position: relative;
          overflow: hidden;
          display: flex;
          align-items: center;
          gap: 15px;
          min-width: 0;
          padding: 21px 19px;
          background: #fff;
          border: 1px solid #ececf4;
          border-radius: 17px;
          box-shadow: 0 5px 18px rgba(39, 34, 82, .035);
          transition: transform .2s, box-shadow .2s;
        }

        .rp-card:hover {
          transform: translateY(-3px);
          box-shadow: 0 9px 24px rgba(39, 34, 82, .08);
        }

        .rp-card::after {
          content: '';
          position: absolute;
          width: 75px;
          height: 75px;
          border-radius: 50%;
          right: -28px;
          top: -30px;
          background: currentColor;
          opacity: .035;
        }

        .rp-card-icon {
          width: 49px;
          height: 49px;
          display: grid;
          place-items: center;
          flex-shrink: 0;
          border-radius: 14px;
        }

        .rp-card-icon.purple {
          color: #765bd0;
          background: #f0ebff;
        }

        .rp-card-icon.blue {
          color: #3784d8;
          background: #eaf4ff;
        }

        .rp-card-icon.orange {
          color: #d58a37;
          background: #fff4e7;
        }

        .rp-card-icon.green {
          color: #27a77a;
          background: #e9faf3;
        }

        .rp-card-icon.red {
          color: #e15d70;
          background: #fff0f1;
        }

        .rp-card-icon.cyan {
          color: #329da8;
          background: #e9f9fa;
        }

        .rp-card-content {
          min-width: 0;
        }

        .rp-card-content span {
          display: block;
          color: #89899d;
          font-size: 11px;
          font-weight: 650;
          margin-bottom: 5px;
        }

        .rp-card-content h3 {
          color: #282741;
          font-size: 26px;
          line-height: 1.1;
          font-weight: 800;
          margin: 0 0 6px;
        }

        .rp-card-content p {
          color: #a2a2b1;
          font-size: 10px;
          margin: 0;
        }

        .rp-finance {
          display: grid;
          grid-template-columns: 1fr 1fr 1fr;
          gap: 15px;
          margin-bottom: 28px;
        }

        .rp-finance-card {
          display: flex;
          align-items: center;
          gap: 13px;
          padding: 20px;
          border: 1px solid #ececf4;
          border-radius: 15px;
          background: #fff;
          box-shadow: 0 5px 18px rgba(39, 34, 82, .035);
        }

        .rp-finance-icon {
          width: 43px;
          height: 43px;
          flex-shrink: 0;
          display: grid;
          place-items: center;
          border-radius: 12px;
          background: #f0ebff;
          color: #765bc9;
        }

        .rp-finance-card:nth-child(2) .rp-finance-icon {
          background: #e9faf3;
          color: #27a77a;
        }

        .rp-finance-card:nth-child(3) .rp-finance-icon {
          background: #fff0f1;
          color: #e15d70;
        }

        .rp-finance-card span {
          display: block;
          color: #8b8ba0;
          font-size: 11px;
          font-weight: 650;
          margin-bottom: 5px;
        }

        .rp-finance-card h3 {
          color: #292841;
          font-size: 21px;
          font-weight: 800;
          margin: 0;
        }

        .rp-table-card {
          background: #fff;
          border: 1px solid #ececf4;
          border-radius: 18px;
          padding: 24px;
          box-shadow: 0 5px 20px rgba(39, 34, 82, .035);
        }

        .rp-table-heading {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 12px;
          margin-bottom: 20px;
        }

        .rp-table-heading h2 {
          color: #292841;
          font-size: 17px;
          font-weight: 800;
          margin: 0 0 5px;
        }

        .rp-table-heading p {
          color: #9999aa;
          font-size: 11px;
          margin: 0;
        }

        .rp-count {
          padding: 8px 13px;
          background: #f1edff;
          color: #7258c9;
          border-radius: 20px;
          font-size: 10px;
          font-weight: 750;
          white-space: nowrap;
        }

        .rp-table-scroll {
          width: 100%;
          overflow-x: auto;
          border: 1px solid #ededf3;
          border-radius: 12px;
        }

        .rp-table {
          width: 100%;
          min-width: 750px;
          border-collapse: collapse;
          text-align: left;
        }

        .rp-table thead {
          background: #f8f7fc;
        }

        .rp-table th {
          padding: 15px 14px;
          color: #77778d;
          font-size: 10px;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: .5px;
          white-space: nowrap;
          border-bottom: 1px solid #ededf3;
        }

        .rp-table td {
          padding: 15px 14px;
          color: #626379;
          font-size: 11px;
          font-weight: 550;
          white-space: nowrap;
          border-bottom: 1px solid #f0f0f5;
        }

        .rp-table tbody tr:hover {
          background: #fbfaff;
        }

        .rp-table tbody tr:last-child td {
          border-bottom: 0;
        }

        .rp-book {
          color: #33334e;
          font-weight: 750;
        }

        .rp-status {
          display: inline-flex;
          align-items: center;
          padding: 6px 10px;
          border-radius: 20px;
          font-size: 10px;
          font-weight: 750;
          text-transform: capitalize;
        }

        .rp-status.issued {
          background: #eaf2ff;
          color: #3979c5;
        }

        .rp-status.returned {
          background: #e7f8ef;
          color: #219568;
        }

        .rp-status.overdue {
          background: #fff0f0;
          color: #d14e5d;
        }

        .rp-empty {
          padding: 45px 15px;
          text-align: center;
          color: #aaa6c1;
        }

        .rp-empty svg {
          margin-bottom: 12px;
          color: #a99bdc;
        }

        .rp-empty h3 {
          color: #45445f;
          font-size: 15px;
          margin: 0 0 6px;
        }

        .rp-empty p {
          color: #a1a0b0;
          font-size: 11px;
          margin: 0;
        }

        .rp-error {
          padding: 18px;
          margin-bottom: 20px;
          border: 1px solid #ffd5d5;
          border-radius: 12px;
          background: #fff0f0;
          color: #c83f4e;
          font-size: 13px;
        }

        .rp-loading {
          padding: 50px 15px;
          text-align: center;
          color: #85879b;
          font-size: 13px;
        }

        .rp-loading svg {
          animation: rp-spin 1s linear infinite;
          margin-bottom: 12px;
          color: #8065d5;
        }

        @keyframes rp-spin {
          to { transform: rotate(360deg); }
        }

        @media (max-width: 1050px) {
          .rp-cards {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 700px) {
          .rp-page {
            padding: 20px 13px;
          }

          .rp-header h1 {
            font-size: 25px;
          }

          .rp-cards {
            gap: 11px;
          }

          .rp-card {
            gap: 10px;
            padding: 15px 11px;
          }

          .rp-card-icon {
            width: 39px;
            height: 39px;
          }

          .rp-card-icon svg {
            width: 19px;
          }

          .rp-card-content h3 {
            font-size: 22px;
          }

          .rp-card-content span {
            font-size: 10px;
          }

          .rp-card-content p {
            font-size: 9px;
          }

          .rp-finance {
            grid-template-columns: 1fr;
            gap: 10px;
          }

          .rp-table-card {
            padding: 17px 12px;
          }
        }

        @media (max-width: 380px) {
          .rp-cards {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      <div className="rp-header">
        <div>
          <span className="rp-eyebrow">
            <FileBarChart size={16} />
            LIBRARY ANALYTICS
          </span>

          <h1>Library Reports</h1>

          <p>
            Monitor library inventory, book circulation and fine collection.
          </p>
        </div>

        <div className="rp-header-icon">
          <TrendingUp size={25} />
        </div>
      </div>

      {loading ? (
        <div className="rp-loading">
          <RefreshCw size={28} />
          <p>Loading library reports...</p>
        </div>
      ) : error ? (
        <div className="rp-error">
          <AlertCircle size={18} style={{ marginRight: 8, verticalAlign: 'middle' }} />
          {error}
        </div>
      ) : (
        <>
          <div className="rp-section-title">
            <div>
              <h2>Library Overview</h2>
              <p>Current library statistics</p>
            </div>
          </div>

          <div className="rp-cards">
            {reportCards.map((report, index) => {
              const Icon = report.icon

              return (
                <div className="rp-card" key={index}>
                  <div className={`rp-card-icon ${report.color}`}>
                    <Icon size={23} />
                  </div>

                  <div className="rp-card-content">
                    <span>{report.title}</span>
                    <h3>{report.value}</h3>
                    <p>{report.description}</p>
                  </div>
                </div>
              )
            })}
          </div>

          <div className="rp-section-title">
            <div>
              <h2>Fine Collection</h2>
              <p>Overview of library fine payments</p>
            </div>
          </div>

          <div className="rp-finance">
            <div className="rp-finance-card">
              <div className="rp-finance-icon">
                <Wallet size={21} />
              </div>
              <div>
                <span>Total Fine</span>
                <h3>₹{totalFine}</h3>
              </div>
            </div>

            <div className="rp-finance-card">
              <div className="rp-finance-icon">
                <CheckCircle2 size={21} />
              </div>
              <div>
                <span>Fine Collected</span>
                <h3>₹{paidFine}</h3>
              </div>
            </div>

            <div className="rp-finance-card">
              <div className="rp-finance-icon">
                <AlertCircle size={21} />
              </div>
              <div>
                <span>Pending Fine</span>
                <h3>₹{pendingFine}</h3>
              </div>
            </div>
          </div>

          <div className="rp-table-card">
            <div className="rp-table-heading">
              <div>
                <h2>Recent Issue Records</h2>
                <p>Latest book issue and return transactions</p>
              </div>

              <span className="rp-count">
                {issues.length} Records
              </span>
            </div>

            <div className="rp-table-scroll">
              <table className="rp-table">
                <thead>
                  <tr>
                    <th>Book Name</th>
                    <th>Member</th>
                    <th>Issue Date</th>
                    <th>Due Date</th>
                    <th>Return Date</th>
                    <th>Fine</th>
                    <th>Status</th>
                  </tr>
                </thead>

                <tbody>
                  {recentIssues.length === 0 ? (
                    <tr>
                      <td colSpan="7">
                        <div className="rp-empty">
                          <BookOpen size={36} />
                          <h3>No records available</h3>
                          <p>Book transactions will appear here.</p>
                        </div>
                      </td>
                    </tr>
                  ) : (
                    recentIssues.map(issue => {
                      const status = getStatus(issue)
                      const overdue =
                        status === 'issued' &&
                        getDateKey(issue.dueDate) < today

                      return (
                        <tr key={issue._id}>
                          <td className="rp-book">
                            {getBookName(issue)}
                          </td>

                          <td>{getMemberName(issue)}</td>

                          <td>{formatDate(issue.issueDate)}</td>

                          <td>{formatDate(issue.dueDate)}</td>

                          <td>{formatDate(issue.returnDate)}</td>

                          <td>₹{issue.fineAmount ?? 0}</td>

                          <td>
                            <span className={`rp-status ${
                              overdue ? 'overdue' : status
                            }`}>
                              {overdue ? 'Overdue' : issue.status || 'Unknown'}
                            </span>
                          </td>
                        </tr>
                      )
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}
    </div>
  )
}

export default Reports
