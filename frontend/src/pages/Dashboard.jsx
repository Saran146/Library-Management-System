
import React, { useState, useRef, useEffect } from 'react'
import api from '../lib/axios'

const Dashboard = () => {
  const stats = [
    { title: 'Total Books', value: 250 },
    { title: 'Available Books', value: 180 },
    { title: 'Total Members', value: 75 },
    { title: 'Issued Books', value: 70 }
  ]

  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      text: 'Hello! 👋 I am your Library AI Assistant. Ask me to summarize a task or describe what you need.'
    }
  ])

  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)
  const bottomRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, loading])

  const handleSend = async (e) => {
    e.preventDefault()

    const userMessage = message.trim()

    if (!userMessage || loading) return

    setMessages(prev => [
      ...prev,
      { role: 'user', text: userMessage }
    ])

    setMessage('')
    setLoading(true)

    try {
      const response = await api.post('/api/ai/summarize', {
        taskTitle: 'User Task',
        taskDescription: userMessage
      })

      setMessages(prev => [
        ...prev,
        {
          role: 'assistant',
          text: response.data.summary
        }
      ])
    } catch (error) {
      setMessages(prev => [
        ...prev,
        {
          role: 'assistant',
          text: error.response?.data?.message ||
            'Sorry, something went wrong. Please try again.'
        }
      ])
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="page-container">
      <h1>Library Dashboard</h1>
      <p>Welcome to Library Management System</p>

      <div className="dashboard-cards">
        {stats.map((item, index) => (
          <div className="dashboard-card" key={index}>
            <h3>{item.title}</h3>
            <h2>{item.value}</h2>
          </div>
        ))}
      </div>

      <div style={{
        marginTop: '30px',
        background: '#fff',
        borderRadius: '12px',
        boxShadow: '0 2px 12px rgba(0,0,0,0.08)',
        overflow: 'hidden'
      }}>

        <div style={{
          padding: '18px 22px',
          background: '#1e293b',
          color: '#fff'
        }}>
          <h2 style={{ margin: 0 }}>AI Library Assistant</h2>
          <p style={{ margin: '5px 0 0', color: '#cbd5e1' }}>
            Ask anything about your tasks
          </p>
        </div>

        <div style={{
          height: '400px',
          overflowY: 'auto',
          padding: '22px',
          background: '#f8fafc'
        }}>
          {messages.map((item, index) => (
            <div
              key={index}
              style={{
                display: 'flex',
                justifyContent:
                  item.role === 'user' ? 'flex-end' : 'flex-start',
                marginBottom: '18px'
              }}
            >
              <div style={{
                maxWidth: '75%',
                padding: '13px 17px',
                borderRadius: '14px',
                background:
                  item.role === 'user' ? '#2563eb' : '#ffffff',
                color:
                  item.role === 'user' ? '#ffffff' : '#1e293b',
                boxShadow: '0 1px 5px rgba(0,0,0,0.08)',
                whiteSpace: 'pre-wrap',
                lineHeight: '1.6',
                overflowWrap: 'anywhere'
              }}>
                {item.text}
              </div>
            </div>
          ))}

          {loading && (
            <div style={{
              color: '#64748b',
              marginBottom: '15px'
            }}>
              AI is generating response...
            </div>
          )}

          <div ref={bottomRef} />
        </div>

        <form
          onSubmit={handleSend}
          style={{
            display: 'flex',
            gap: '10px',
            padding: '16px',
            borderTop: '1px solid #e2e8f0',
            background: '#fff'
          }}
        >
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault()
                handleSend(e)
              }
            }}
            placeholder="Type your message here..."
            rows="2"
            style={{
              flex: 1,
              resize: 'none',
              padding: '13px',
              border: '1px solid #cbd5e1',
              borderRadius: '9px',
              outline: 'none',
              fontSize: '15px'
            }}
          />

          <button
            type="submit"
            disabled={loading || !message.trim()}
            style={{
              padding: '0 22px',
              background: '#2563eb',
              color: '#fff',
              border: 'none',
              borderRadius: '9px',
              cursor: 'pointer',
              opacity: loading || !message.trim() ? 0.6 : 1
            }}
          >
            {loading ? '...' : 'Send'}
          </button>
        </form>

      </div>
    </div>
  )
}

export default Dashboard
