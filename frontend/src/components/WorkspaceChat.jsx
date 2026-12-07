
import React, { useEffect, useState } from 'react';
import socket from '../services/socket';

function WorkspaceChat() {
    const [messages, setMessages] = useState([]);
    const [message, setMessage] = useState('');

    useEffect(() => {
        const handleMessage = (data) => {
            setMessages(prev => [...prev, data]);
        };

        const handleError = (error) => {
            alert(error.message);
        };

        socket.on('chat:message', handleMessage);
        socket.on('chat:error', handleError);

        return () => {
            socket.off('chat:message', handleMessage);
            socket.off('chat:error', handleError);
        };
    }, []);

    const sendMessage = (e) => {
        e.preventDefault();

        if (!message.trim()) return;

        socket.emit('chat:send', message.trim());
        setMessage('');
    };

    return (
        <div className="bg-white rounded-xl border shadow-sm p-5 mt-6">
            <h2 className="text-lg font-semibold mb-4">
                Workspace Notification Chat
            </h2>

            <div className="h-64 overflow-y-auto border rounded-lg p-3 mb-4 space-y-3">
                {messages.length === 0 ? (
                    <p className="text-sm text-gray-500">
                        No messages yet. Start a conversation.
                    </p>
                ) : (
                    messages.map((item, index) => (
                        <div key={index} className="bg-gray-100 rounded-lg p-3">
                            <p className="text-sm font-semibold">
                                {item.userName}
                            </p>
                            <p className="text-sm">{item.message}</p>
                        </div>
                    ))
                )}
            </div>

            <form onSubmit={sendMessage} className="flex gap-2">
                <input
                    type="text"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Type a workspace message..."
                    maxLength={1000}
                    className="flex-1 border rounded-lg px-3 py-2 outline-none"
                />

                <button
                    type="submit"
                    disabled={!message.trim()}
                    className="bg-blue-600 text-white px-5 py-2 rounded-lg disabled:opacity-50"
                >
                    Send
                </button>
            </form>
        </div>
    );
}

export default WorkspaceChat;
