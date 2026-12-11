
import React, { useEffect, useState } from 'react'
import { Send, MessageCircle } from 'lucide-react'
import socket from '../services/socket'

function WorkspaceChat() {
    const [messages, setMessages] = useState([])
    const [message, setMessage] = useState('')

    useEffect(() => {
        const handleMessage = (data) => {
            setMessages(prev => [...prev, data])
        }

        const handleError = (error) => {
            alert(error.message || 'Unable to send message')
        }

        socket.on('chat:message', handleMessage)
        socket.on('chat:error', handleError)

        socket.connect()

        return () => {
            socket.off('chat:message', handleMessage)
            socket.off('chat:error', handleError)
            socket.disconnect()
        }
    }, [])

    const sendMessage = (e) => {
        e.preventDefault()

        const text = message.trim()

        if (!text) return

        socket.emit('chat:send', text)
        setMessage('')
    }

    return (
        <div className="wsc-container">

            <style>{`
                .wsc-container {
                    width: 100%;
                    background: #ffffff;
                    border-radius: 16px;
                }

                .wsc-messages {
                    height: 280px;
                    overflow-y: auto;
                    border: 1px solid #e8eee8;
                    background: #fafcf9;
                    border-radius: 14px;
                    padding: 16px;
                    margin-bottom: 18px;
                    display: flex;
                    flex-direction: column;
                    gap: 12px;
                }

                .wsc-empty {
                    margin: auto;
                    text-align: center;
                    color: #9aa69d;
                    font-size: 13px;
                }

                .wsc-empty-icon {
                    width: 48px;
                    height: 48px;
                    margin: 0 auto 10px;
                    border-radius: 15px;
                    background: #eaf2eb;
                    color: #397653;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }

                .wsc-message {
                    background: #edf4ed;
                    border: 1px solid #e0ebe1;
                    border-radius: 12px;
                    padding: 12px 15px;
                    max-width: 85%;
                    overflow-wrap: anywhere;
                }

                .wsc-user {
                    color: #285b42;
                    font-size: 12px;
                    font-weight: 750;
                    margin-bottom: 5px;
                }

                .wsc-text {
                    color: #394b40;
                    font-size: 14px;
                    line-height: 1.6;
                    white-space: pre-wrap;
                    overflow-wrap: anywhere;
                }

                .wsc-form {
                    display: flex;
                    align-items: stretch;
                    gap: 12px;
                    padding: 8px;
                    border: 1px solid #dce8dd;
                    background: #ffffff;
                    border-radius: 15px;
                    box-shadow: 0 3px 12px rgba(30, 70, 45, 0.05);
                    transition: border-color 0.2s, box-shadow 0.2s;
                }

                .wsc-form:focus-within {
                    border-color: #659578;
                    box-shadow: 0 0 0 3px rgba(57, 118, 83, 0.10);
                }

                .wsc-input {
                    flex: 1;
                    min-width: 0;
                    min-height: 48px;
                    max-height: 120px;
                    resize: vertical;
                    border: none;
                    outline: none;
                    background: transparent;
                    padding: 13px 12px;
                    color: #244735;
                    font-size: 14px;
                    font-family: inherit;
                }

                .wsc-input::placeholder {
                    color: #a0aaa2;
                }

                .wsc-send {
                    min-width: 112px;
                    border: none;
                    border-radius: 11px;
                    padding: 0 19px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    gap: 9px;
                    background: linear-gradient(135deg, #326d4b, #194c35);
                    color: white;
                    font-size: 14px;
                    font-weight: 700;
                    cursor: pointer;
                    box-shadow: 0 4px 10px rgba(34, 91, 57, 0.18);
                    transition: all 0.2s ease;
                }

                .wsc-send:hover:not(:disabled) {
                    transform: translateY(-2px);
                    background: linear-gradient(135deg, #245c3d, #123d2a);
                    box-shadow: 0 7px 15px rgba(34, 91, 57, 0.25);
                }

                .wsc-send:active:not(:disabled) {
                    transform: scale(0.97);
                }

                .wsc-send:disabled {
                    background: #cbd8ce;
                    color: #f7faf7;
                    box-shadow: none;
                    cursor: not-allowed;
                }

                @media (max-width: 480px) {
                    .wsc-form {
                        gap: 6px;
                        padding: 6px;
                    }

                    .wsc-send {
                        min-width: 48px;
                        padding: 0 12px;
                    }

                    .wsc-send span {
                        display: none;
                    }
                }
            `}</style>

            <div className="wsc-messages">

                {messages.length === 0 ? (
                    <div className="wsc-empty">
                        <div className="wsc-empty-icon">
                            <MessageCircle size={23} />
                        </div>
                        <p>No messages yet.</p>
                        <p>Start a conversation with your team!</p>
                    </div>
                ) : (
                    messages.map((item, index) => (
                        <div
                            key={index}
                            className="wsc-message"
                        >
                            <p className="wsc-user">
                                {item.userName}
                            </p>

                            <p className="wsc-text">
                                {item.message}
                            </p>
                        </div>
                    ))
                )}

            </div>

            <form onSubmit={sendMessage} className="wsc-form">

                <textarea
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Type your message here..."
                    rows={2}
                    className="wsc-input"
                />

                <button
                    type="submit"
                    disabled={!message.trim()}
                    className="wsc-send"
                >
                    <Send size={17} />
                    <span>Send</span>
                </button>

            </form>

        </div>
    )
}

export default WorkspaceChat
