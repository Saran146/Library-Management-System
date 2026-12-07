
import React, { useState, useRef, useEffect } from 'react'
import api from '../lib/axios'
import socket from '../services/socket'

const AIChatbot = () => {
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      text: 'Hello! I am your Library AI Assistant. How can I help you today?'
    }
  ])

  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)
  const bottomRef = useRef(null)

  useEffect(() => {
    socket.connect()

    return () => {
      socket.disconnect()
    }
  }, [])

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
    <div className="page-container library-dashboard">

      <div className="library-ai-container">

        <div className="library-ai-header">
          <div>
            <h2>AI Library Assistant</h2>
            <p>Ask questions and get AI assistance</p>
          </div>
          <span>Online</span>
        </div>

        <div className="library-chat-body">

          {messages.map((item, index) => (
            <div
              key={index}
              className={`library-chat-row ${item.role}`}
            >
              <div className="library-chat-bubble">
                {item.text}
              </div>
            </div>
          ))}

          {loading && (
            <div className="library-chat-row assistant">
              <div className="library-chat-bubble">
                AI is generating response...
              </div>
            </div>
          )}

          <div ref={bottomRef} />
        </div>

        <form
          onSubmit={handleSend}
          className="library-chat-form"
        >
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault()
                e.currentTarget.form.requestSubmit()
              }
            }}
            placeholder="Type your message here..."
            rows="1"
          />

          <button
            type="submit"
            disabled={loading || !message.trim()}
          >
            {loading ? 'Sending...' : '➤ Send'}
          </button>
        </form>

      </div>
    </div>
  )
}

export default AIChatbot
