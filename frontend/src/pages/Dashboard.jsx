
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  BookOpen,
  BookCheck,
  Users,
  BookCopy,
  Clock,
  ArrowRight,
  Plus,
  Sparkles,
  Bot,
  Compass
} from 'lucide-react'
import api from '../lib/axios'

const Dashboard = () => {
  const [stats, setStats] = useState([])
  const [loading, setLoading] = useState(true)

  const user = JSON.parse(localStorage.getItem('user') || '{}')
  const isMember = user.role === 'member'
  const firstName = user.name?.split(' ')[0] || 'Reader'

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const currentUser = JSON.parse(
          localStorage.getItem('user') || '{}'
        )

        const member = currentUser.role === 'member'

        const booksResponse = await api.get('/api/books')
        const books = Array.isArray(booksResponse.data)
          ? booksResponse.data
          : []

        const availableBooks = books.reduce(
          (total, book) => total + Number(book.quantity || 0),
          0
        )

        if (member) {
          const issuesResponse = await api.get('/api/issues/my')
          const issues = Array.isArray(issuesResponse.data)
            ? issuesResponse.data
            : []

          const myIssuedBooks = issues.filter(
            issue => issue.status === 'issued'
          )

          const today = new Date()
          const todayKey = `${today.getFullYear()}-${String(
            today.getMonth() + 1
          ).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`

          const overdueBooks = myIssuedBooks.filter(issue => {
            if (!issue.dueDate) return false

            const due = new Date(issue.dueDate)
            const dueKey = `${due.getFullYear()}-${String(
              due.getMonth() + 1
            ).padStart(2, '0')}-${String(due.getDate()).padStart(2, '0')}`

            return dueKey < todayKey
          })

          setStats([
            {
              title: 'Total Books',
              value: books.length,
              icon: BookOpen,
              color: 'lavender',
              description: 'Books in our library'
            },
            {
              title: 'Available Books',
              value: availableBooks,
              icon: BookCheck,
              color: 'mint',
              description: 'Ready to explore'
            },
            {
              title: 'My Issued Books',
              value: myIssuedBooks.length,
              icon: BookCopy,
              color: 'peach',
              description: 'Books with you'
            },
            {
              title: 'Overdue Books',
              value: overdueBooks.length,
              icon: Clock,
              color: 'rose',
              description: 'Need your attention'
            }
          ])
        } else {
          const [membersResponse, issuesResponse] = await Promise.all([
            api.get('/api/auth/members'),
            api.get('/api/issues')
          ])

          const members = Array.isArray(membersResponse.data)
            ? membersResponse.data
            : []

          const issues = Array.isArray(issuesResponse.data)
            ? issuesResponse.data
            : []

          const issuedBooks = issues.filter(
            issue => issue.status === 'issued'
          ).length

          setStats([
            {
              title: 'Total Books',
              value: books.length,
              icon: BookOpen,
              color: 'lavender',
              description: 'Books in collection'
            },
            {
              title: 'Available Books',
              value: availableBooks,
              icon: BookCheck,
              color: 'mint',
              description: 'Ready to borrow'
            },
            {
              title: 'Total Members',
              value: members.length,
              icon: Users,
              color: 'peach',
              description: 'Library community'
            },
            {
              title: 'Issued Books',
              value: issuedBooks,
              icon: BookCopy,
              color: 'rose',
              description: 'Currently borrowed'
            }
          ])
        }
      } catch (error) {
        console.error(
          'Dashboard data error:',
          error.response?.data || error.message
        )
      } finally {
        setLoading(false)
      }
    }

    fetchDashboardData()
  }, [])

  return (
    <div className="ls-dashboard">

      {/* HERO SECTION */}
      <section className="ls-hero">
        <div className="ls-hero-content">
          <span className="ls-eyebrow">
            <Sparkles size={15} />
            YOUR WORLD OF STORIES
          </span>

          <h1>
            Welcome back,
            <br />
            <span>{firstName}!</span>
          </h1>

          <p>
            Every book opens a new door.
            Discover something wonderful today.
          </p>

          <div className="ls-hero-actions">
            <Link to="/books" className="ls-primary-btn">
              Explore Books <ArrowRight size={17} />
            </Link>

            {isMember ? (
              <Link to="/my-issued-books" className="ls-light-btn">
                <BookCopy size={17} />
                My Issued Books
              </Link>
            ) : (
              <Link to="/members" className="ls-light-btn">
                <Users size={17} />
                View Members
              </Link>
            )}

            {!isMember && (
              <Link to="/add-book" className="ls-light-btn">
                <Plus size={17} />
                Add New Book
              </Link>
            )}
          </div>
        </div>

        <div className="ls-hero-visual">
          <div className="ls-hero-image">
            <img
              src="https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=900&auto=format&fit=crop"
              alt="Beautiful library interior"
            />
          </div>

          <div className="ls-floating-note">
            <BookOpen size={19} />
            <div>
              <strong>Read. Dream. Discover.</strong>
              <span>Your next adventure awaits</span>
            </div>
          </div>
        </div>

        <div className="ls-hero-decoration ls-circle-one"></div>
        <div className="ls-hero-decoration ls-circle-two"></div>
      </section>

      {/* LIBRARY OVERVIEW */}
      <section className="ls-stats-section">
        <div className="ls-section-heading">
          <div>
            <span className="ls-small-label">LIBRARY OVERVIEW</span>
            <h2>Your Library at a Glance</h2>
            <p>All your library essentials in one place.</p>
          </div>

          <div className="ls-live-label">
            <span></span> Live Overview
          </div>
        </div>

        <div className="ls-stat-grid">
          {loading ? (
            <div className="ls-loading">
              Loading your library...
            </div>
          ) : (
            stats.map((item, index) => {
              const Icon = item.icon

              return (
                <div
                  className={`ls-stat-card ${item.color}`}
                  key={item.title}
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="ls-stat-top">
                    <div className="ls-stat-icon">
                      <Icon size={23} strokeWidth={2} />
                    </div>

                    <span className="ls-stat-number">
                      0{index + 1}
                    </span>
                  </div>

                  <h3>{item.title}</h3>
                  <div className="ls-stat-value">{item.value}</div>
                  <p>{item.description}</p>
                </div>
              )
            })
          )}
        </div>
      </section>

      {/* AI ASSISTANT AND WORKSPACE */}
      <section className="ls-quick-section">
        <div className="ls-section-heading">
          <div>
            <span className="ls-small-label">QUICK ACCESS</span>
            <h2>Explore More</h2>
            <p>Your digital library tools.</p>
          </div>
        </div>

        <div className="ls-quick-grid">
          <Link to="/ai-chatbot" className="ls-quick-card">
            <div className="ls-quick-icon purple">
              <Bot size={22} />
            </div>

            <div>
              <h3>AI Assistant</h3>
              <p>Chat with your AI assistant</p>
            </div>

            <ArrowRight size={18} className="ls-quick-arrow" />
          </Link>

          <Link to="/workspace" className="ls-quick-card">
            <div className="ls-quick-icon green">
              <Compass size={22} />
            </div>

            <div>
              <h3>Workspace</h3>
              <p>Open your workspace</p>
            </div>

            <ArrowRight size={18} className="ls-quick-arrow" />
          </Link>
        </div>
      </section>

    </div>
  )
}

export default Dashboard
