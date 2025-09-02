// ChatApp.jsx
import React, { useEffect, useState } from 'react';
import io from 'socket.io-client';

const socket = io('https://chat-backend-lxnh.vercel.app'); // Connect to backend server

const ChatApp = () => {
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([]);
  const [isConnected, setIsConnected] = useState(false);

  // Handle connection status
  useEffect(() => {
    socket.on('connect', () => {
      console.log('Connected to server');
      setIsConnected(true);
    });

    socket.on('disconnect', () => {
      console.log('Disconnected from server');
      setIsConnected(false);
    });

    // Receive messages
    socket.on('message', (msg) => {
      setMessages(prev => [...prev, msg]);
    });

    // Clean up on unmount
    return () => {
      socket.off('connect');
      socket.off('disconnect');
      socket.off('message');
    };
  }, []);

  // Send message
  const sendMessage = () => {
    if (message.trim() !== '') {
      socket.emit('user-send-message', message);
      setMessage('');
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <h1>Chat App</h1>
      <div style={{ 
        padding: '10px', 
        marginBottom: '20px', 
        backgroundColor: isConnected ? '#d4edda' : '#f8d7da',
        color: isConnected ? '#155724' : '#721c24',
        borderRadius: '5px',
        textAlign: 'center'
      }}>
        {isConnected ? '🟢 Connected to server' : '🔴 Disconnected from server'}
      </div>
      
      <div>
        <input
          type="text"
          value={message}
          placeholder="Type your message here..."
          onChange={(e) => setMessage(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
          style={{ padding: '8px', marginRight: '10px', width: '300px' }}
        />
        <button 
          onClick={sendMessage}
          disabled={!isConnected}
          style={{ 
            padding: '8px 16px', 
            backgroundColor: isConnected ? '#007bff' : '#6c757d',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: isConnected ? 'pointer' : 'not-allowed'
          }}
        >
          Send
        </button>
      </div>

      <div id="messages" style={{ marginTop: '20px' }}>
        {messages.map((msg, index) => (
          <div key={index} style={{ 
            padding: '10px', 
            margin: '5px 0', 
            backgroundColor: '#f8f9fa', 
            borderRadius: '5px',
            borderLeft: '4px solid #007bff'
          }}>
            {msg}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ChatApp;
