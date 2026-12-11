
import React, { useState, useRef, useEffect } from 'react'
import {
  Bot,
  UserRound,
  Send,
  Sparkles,
  BookOpen,
  Library,
  Lightbulb,
  Trash2,
  Wifi
} from 'lucide-react'
import api from '../lib/axios'

const suggestions = [
  {
    icon: BookOpen,
    title: 'Book Recommendations',
    question: 'Recommend some good books for reading.'
  },
  {
    icon: Library,
    title: 'Library Management',
    question: 'Explain how a library management system works.'
  },
  {
    icon: Lightbulb,
    title: 'Study Tips',
    question: 'Give me some useful tips for effective studying.'
  }
]

const AIChatbot = () => {
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      text: 'Hello! Welcome to LibraSpace. I am your Library AI Assistant. Ask me anything about books, reading, studying, or library management. How can I help you today?'
    }
  ])

  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)
  const bottomRef = useRef(null)
  const inputRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, loading])

  const handleSend = async (e, customMessage) => {
    if (e) e.preventDefault()

    const userMessage = (customMessage ?? message).trim()

    if (!userMessage || loading) return

    setMessages(prev => [
      ...prev,
      { role: 'user', text: userMessage }
    ])

    setMessage('')
    setLoading(true)

    try {
      const response = await api.post('/api/ai/summarize', {
        taskTitle: 'Library Question',
        taskDescription: userMessage
      })

      setMessages(prev => [
        ...prev,
        {
          role: 'assistant',
          text: response.data.summary || 'No response received.'
        }
      ])
    } catch (error) {
      setMessages(prev => [
        ...prev,
        {
          role: 'assistant',
          text: error.response?.data?.message ||
            'Unable to connect to AI. Please try again.'
        }
      ])
    } finally {
      setLoading(false)
    }
  }

  const clearChat = () => {
    setMessages([
      {
        role: 'assistant',
        text: 'Hello again! I am ready to help you. What would you like to know?'
      }
    ])
    setMessage('')
  }

  return (
    <div className="ai-page">
      <style>{`
        .ai-page {
          min-height: 100%;
          padding: 26px;
          font-family: 'Inter', sans-serif;
          color: #263d30;
        }

        .ai-page-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 15px;
          margin-bottom: 23px;
        }

        .ai-eyebrow {
          color: #789078;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 1.7px;
          margin-bottom: 8px;
        }

        .ai-page-title {
          font-family: Georgia, serif;
          font-size: 32px;
          color: #20392d;
          font-weight: 600;
          margin: 0;
        }

        .ai-page-subtitle {
          color: #899188;
          font-size: 12px;
          margin-top: 8px;
        }

        .ai-chat-card {
          max-width: 1050px;
          height: min(690px, calc(100vh - 205px));
          min-height: 480px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          background: white;
          border: 1px solid #e8ece5;
          border-radius: 17px;
          overflow: hidden;
          box-shadow: 0 6px 25px rgba(35,55,40,0.045);
        }

        .ai-chat-header {
          padding: 19px 24px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          border-bottom: 1px solid #edf0eb;
          background: #fff;
        }

        .ai-chat-brand {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .ai-bot-icon {
          width: 45px;
          height: 45px;
          border-radius: 13px;
          background: #eaf2e9;
          color: #416b49;
          display: grid;
          place-items: center;
        }

        .ai-chat-brand h2 {
          color: #294333;
          font-size: 14px;
          font-weight: 800;
          margin: 0;
        }

        .ai-chat-brand p {
          color: #929b91;
          font-size: 10px;
          margin: 5px 0 0;
        }

        .ai-header-actions {
          display: flex;
          align-items: center;
          gap: 14px;
        }

        .ai-online {
          display: flex;
          align-items: center;
          gap: 6px;
          color: #4c8155;
          font-size: 10px;
          font-weight: 800;
        }

        .ai-online-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #56a866;
          box-shadow: 0 0 0 3px #e7f4e8;
        }

        .ai-clear {
          width: 35px;
          height: 35px;
          display: grid;
          place-items: center;
          border: 1px solid #e9ede7;
          border-radius: 9px;
          background: white;
          color: #8b958a;
          cursor: pointer;
          transition: 0.2s;
        }

        .ai-clear:hover {
          color: #bd5149;
          background: #fff5f4;
        }

        .ai-chat-body {
          flex: 1;
          min-height: 0;
          overflow-y: auto;
          padding: 25px;
          background: #fafbf9;
        }

        .ai-welcome {
          text-align: center;
          padding: 15px 10px 25px;
        }

        .ai-welcome-icon {
          width: 57px;
          height: 57px;
          display: grid;
          place-items: center;
          margin: 0 auto 13px;
          border-radius: 17px;
          background: #eaf2e9;
          color: #416b49;
        }

        .ai-welcome h3 {
          color: #304b37;
          font-family: Georgia, serif;
          font-size: 21px;
          font-weight: 600;
          margin: 0 0 8px;
        }

        .ai-welcome p {
          color: #929b91;
          font-size: 11px;
          line-height: 1.7;
          margin: 0;
        }

        .ai-suggestions {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 12px;
          max-width: 700px;
          margin: 0 auto 27px;
        }

        .ai-suggestion {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 10px;
          padding: 15px;
          background: white;
          border: 1px solid #e7ece4;
          border-radius: 11px;
          text-align: left;
          cursor: pointer;
          transition: 0.2s;
        }

        .ai-suggestion:hover {
          border-color: #9bb69d;
          background: #f7faf6;
          transform: translateY(-2px);
        }

        .ai-suggestion-icon {
          color: #527a58;
        }

        .ai-suggestion strong {
          color: #435648;
          font-size: 11px;
        }

        .ai-suggestion span {
          color: #929b91;
          font-size: 10px;
          line-height: 1.5;
        }

        .ai-message-row {
          display: flex;
          align-items: flex-start;
          gap: 11px;
          margin-bottom: 20px;
        }

        .ai-message-row.user {
          flex-direction: row-reverse;
        }

        .ai-message-avatar {
          width: 34px;
          height: 34px;
          display: grid;
          place-items: center;
          flex-shrink: 0;
          border-radius: 11px;
          background: #e7f0e6;
          color: #426b49;
        }

        .ai-message-row.user .ai-message-avatar {
          background: #294d38;
          color: white;
        }

        .ai-message-content {
          max-width: 76%;
        }

        .ai-message-name {
          color: #8b958b;
          font-size: 10px;
          font-weight: 700;
          margin: 0 0 7px 3px;
        }

        .ai-message-row.user .ai-message-name {
          text-align: right;
          margin-right: 3px;
        }

        .ai-message-bubble {
          padding: 13px 16px;
          background: white;
          border: 1px solid #e8ece5;
          border-radius: 4px 13px 13px 13px;
          color: #4c5b4e;
          font-size: 12px;
          line-height: 1.8;
          white-space: pre-wrap;
          overflow-wrap: anywhere;
        }

        .ai-message-row.user .ai-message-bubble {
          background: #294d38;
          color: white;
          border: 1px solid #294d38;
          border-radius: 13px 4px 13px 13px;
        }

        .ai-typing {
          display: flex;
          align-items: center;
          gap: 5px;
          padding: 15px 17px;
          background: white;
          border: 1px solid #e8ece5;
          border-radius: 4px 13px 13px 13px;
          width: fit-content;
        }

        .ai-typing span {
          width: 6px;
          height: 6px;
          background: #719177;
          border-radius: 50%;
          animation: ai-bounce 1s infinite ease-in-out;
        }

        .ai-typing span:nth-child(2) {
          animation-delay: 0.15s;
        }

        .ai-typing span:nth-child(3) {
          animation-delay: 0.3s;
        }

        @keyframes ai-bounce {
          0%, 60%, 100% { transform: translateY(0); opacity: 0.5; }
          30% { transform: translateY(-5px); opacity: 1; }
        }

        .ai-chat-footer {
          padding: 16px 22px 18px;
          background: white;
          border-top: 1px solid #edf0eb;
        }

        .ai-input-form {
          display: flex;
          align-items: flex-end;
          gap: 11px;
          padding: 8px 9px 8px 16px;
          border: 1px solid #e1e7df;
          border-radius: 12px;
          background: #fafbf9;
          transition: 0.2s;
        }

        .ai-input-form:focus-within {
          border-color: #719477;
          box-shadow: 0 0 0 3px rgba(82,118,92,0.08);
          background: white;
        }

        .ai-input-form textarea {
          flex: 1;
          min-width: 0;
          resize: none;
          border: none;
          outline: none;
          background: transparent;
          color: #304334;
          font-family: inherit;
          font-size: 12px;
          line-height: 1.6;
          padding: 8px 0;
          max-height: 100px;
        }

        .ai-input-form textarea::placeholder {
          color: #a1aaa0;
        }

        .ai-send {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 7px;
          min-width: 88px;
          height: 39px;
          padding: 0 13px;
          background: #294d38;
          color: white;
          border: none;
          border-radius: 9px;
          font-size: 11px;
          font-weight: 800;
          cursor: pointer;
          transition: 0.2s;
        }

        .ai-send:hover {
          background: #1d3c2a;
        }

        .ai-send:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        .ai-footer-note {
          text-align: center;
          color: #a0a79e;
          font-size: 9px;
          margin-top: 10px;
        }

        @media (max-width: 650px) {
          .ai-page {
            padding: 15px;
          }

          .ai-page-title {
            font-size: 27px;
          }

          .ai-chat-card {
            height: calc(100vh - 190px);
            min-height: 450px;
          }

          .ai-chat-body {
            padding: 17px 13px;
          }

          .ai-suggestions {
            grid-template-columns: 1fr;
          }

          .ai-suggestion {
            flex-direction: row;
            align-items: center;
          }

          .ai-message-content {
            max-width: 85%;
          }

          .ai-chat-footer {
            padding: 12px;
          }

          .ai-chat-header {
            padding: 14px;
          }
        }

        @media (max-width: 380px) {
          .ai-online {
            display: none;
          }

          .ai-send {
            min-width: 42px;
            font-size: 0;
          }
        }
      `}</style>

      <div className="ai-page-header">
        <div>
          <div className="ai-eyebrow">SMART LIBRARY EXPERIENCE</div>
          <h1 className="ai-page-title">AI Assistant</h1>
          <p className="ai-page-subtitle">
            Your intelligent companion for books and knowledge.
          </p>
        </div>
      </div>

      <div className="ai-chat-card">

        <div className="ai-chat-header">
          <div className="ai-chat-brand">
            <div className="ai-bot-icon">
              <Bot size={24} />
            </div>
            <div>
              <h2>LibraSpace AI</h2>
              <p>Library Knowledge Assistant</p>
            </div>
          </div>

          <div className="ai-header-actions">
            <div className="ai-online">
              <span className="ai-online-dot" />
              Online
            </div>

            <button
              type="button"
              className="ai-clear"
              onClick={clearChat}
              title="Clear conversation"
              aria-label="Clear conversation"
            >
              <Trash2 size={16} />
            </button>
          </div>
        </div>

        <div className="ai-chat-body">

          {messages.length === 1 && (
            <>
              <div className="ai-welcome">
                <div className="ai-welcome-icon">
                  <Sparkles size={27} />
                </div>
                <h3>How can I help you today?</h3>
                <p>
                  Ask questions, explore books, or get helpful
                  learning suggestions.
                </p>
              </div>

              <div className="ai-suggestions">
                {suggestions.map((item) => {
                  const Icon = item.icon

                  return (
                    <button
                      type="button"
                      className="ai-suggestion"
                      key={item.title}
                      onClick={() => handleSend(null, item.question)}
                      disabled={loading}
                    >
                      <Icon className="ai-suggestion-icon" size={19} />
                      <div>
                        <strong>{item.title}</strong>
                        <br />
                        <span>{item.question}</span>
                      </div>
                    </button>
                  )
                })}
              </div>
            </>
          )}

          {messages.map((item, index) => (
            <div
              key={index}
              className={`ai-message-row ${item.role}`}
            >
              <div className="ai-message-avatar">
                {item.role === 'user'
                  ? <UserRound size={17} />
                  : <Bot size={19} />}
              </div>

              <div className="ai-message-content">
                <div className="ai-message-name">
                  {item.role === 'user' ? 'You' : 'LibraSpace AI'}
                </div>
                <div className="ai-message-bubble">
                  {item.text}
                </div>
              </div>
            </div>
          ))}

          {loading && (
            <div className="ai-message-row assistant">
              <div className="ai-message-avatar">
                <Bot size={19} />
              </div>
              <div>
                <div className="ai-message-name">LibraSpace AI</div>
                <div className="ai-typing">
                  <span />
                  <span />
                  <span />
                </div>
              </div>
            </div>
          )}

          <div ref={bottomRef} />
        </div>

        <div className="ai-chat-footer">
          <form
            onSubmit={handleSend}
            className="ai-input-form"
          >
            <textarea
              ref={inputRef}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault()
                  e.currentTarget.form.requestSubmit()
                }
              }}
              placeholder="Ask your library assistant anything..."
              rows="1"
            />

            <button
              type="submit"
              className="ai-send"
              disabled={loading || !message.trim()}
            >
              <Send size={15} />
              Send
            </button>
          </form>

          <p className="ai-footer-note">
            LibraSpace AI can make mistakes. Verify important information.
          </p>
        </div>

      </div>
    </div>
  )
}

export default AIChatbot
