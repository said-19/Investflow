import React, { useState, useEffect, useRef } from 'react';
import { io } from 'socket.io-client';
import '../styles/chat.css';

const socket = io('http://localhost:5000');

const Chat = () => {
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([]);
  const [username] = useState('Trader' + Math.floor(Math.random() * 1000));
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    socket.on('message', (msg) => {
      setMessages((prevMessages) => [...prevMessages, msg]);
    });

    return () => {
      socket.off('message');
    };
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const sendMessage = (e) => {
    e.preventDefault();
    if (message.trim()) {
      const messageData = {
        user: username,
        text: message,
        timestamp: new Date().toLocaleTimeString()
      };
      socket.emit('message', messageData);
      setMessage('');
    }
  };

  return (
    <div className="chat-container">
      <div className="messages-container">
        {messages.map((msg, index) => (
          <div key={index} className="message">
            <span className="username">{msg.user}</span>
            <span className="timestamp">{msg.timestamp}</span>
            <p className="message-text">{msg.text}</p>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>
      <form className="message-form" onSubmit={sendMessage}>
        <input
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Écrivez un message..."
          className="message-input"
        />
        <button type="submit" className="send-button">
          Envoyer
        </button>
      </form>
    </div>
  );
};

export default Chat;