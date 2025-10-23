import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, Send, X, Bot, User } from 'lucide-react';
import { sendChatMessage } from '../services/api';
import './ChatAssistant.css';

const ChatAssistant = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hello! I'm your tomato disease detection assistant. I can help you with questions about tomato diseases, plant care, soil types, and growth stages. How can I assist you today?",
      sender: 'bot',
      timestamp: new Date()
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const getBotResponse = async (userMessage, context = {}) => {
    try {
      const response = await sendChatMessage(userMessage, context);
      return response.response;
    } catch (error) {
      console.error('Chat API Error:', error);
      
      // Provide more helpful fallback responses based on the question
      const message = userMessage.toLowerCase();
      
      if (message.includes('disease') || message.includes('sick') || message.includes('problem')) {
        return "🌱 I can help with tomato diseases! Common issues include Early Blight, Bacterial Spot, and Leaf Mold. For immediate help, try uploading an image for AI detection, or ask me about specific symptoms you're seeing!";
      }
      
      if (message.includes('fertilizer') || message.includes('nutrient') || message.includes('feed')) {
        return "🌿 I can recommend both organic and inorganic fertilizers! Try asking about specific growth stages or soil types. I have information about Neem Cake, Compost, NPK fertilizers, and more!";
      }
      
      if (message.includes('care') || message.includes('grow') || message.includes('plant')) {
        return "🌱 For tomato plant care, focus on proper watering (2-3 times per week), 6-8 hours of sunlight, well-draining soil, and regular monitoring for pests and diseases. What specific aspect of care do you need help with?";
      }
      
      return "🌿 I'm your tomato plant care assistant! I can help with disease identification, fertilizer recommendations, and general plant care. Try asking about specific problems or care needs!";
    }
  };

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return;

    const userMessage = {
      id: Date.now(),
      text: inputMessage,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    const currentMessage = inputMessage;
    setInputMessage('');
    setIsTyping(true);

    try {
      // Get context from the current page or user preferences
      const context = {
        currentPage: window.location.pathname,
        timestamp: new Date().toISOString()
      };

      const botResponseText = await getBotResponse(currentMessage, context);
      
      const botResponse = {
        id: Date.now() + 1,
        text: botResponseText,
        sender: 'bot',
        timestamp: new Date()
      };
      
      setMessages(prev => [...prev, botResponse]);
    } catch (error) {
      console.error('Error getting bot response:', error);
      const errorResponse = {
        id: Date.now() + 1,
        text: "I'm sorry, I'm having trouble processing your request. Please try again later.",
        sender: 'bot',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorResponse]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const formatTime = (timestamp) => {
    return timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <>
      {/* Chat Button */}
      {!isOpen && (
        <button
          className="chat-button"
          onClick={() => setIsOpen(true)}
          title="Open Chat Assistant"
        >
          <MessageCircle size={24} />
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className="chat-window">
          <div className="chat-header">
            <div className="chat-title">
              <Bot size={20} />
              <span>Tomato Assistant</span>
            </div>
            <button
              className="chat-close"
              onClick={() => setIsOpen(false)}
            >
              <X size={20} />
            </button>
          </div>

          <div className="chat-messages">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`message ${message.sender}`}
              >
                <div className="message-avatar">
                  {message.sender === 'bot' ? <Bot size={16} /> : <User size={16} />}
                </div>
                <div className="message-content">
                  <div className="message-text">{message.text}</div>
                  <div className="message-time">
                    {formatTime(message.timestamp)}
                  </div>
                </div>
              </div>
            ))}
            
            {isTyping && (
              <div className="message bot">
                <div className="message-avatar">
                  <Bot size={16} />
                </div>
                <div className="message-content">
                  <div className="typing-indicator">
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>
                </div>
              </div>
            )}
            
            <div ref={messagesEndRef} />
          </div>

          <div className="chat-input">
            <input
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Ask me about tomato diseases, care, or soil..."
              className="chat-input-field"
            />
            <button
              onClick={handleSendMessage}
              disabled={!inputMessage.trim()}
              className="chat-send"
            >
              <Send size={18} />
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default ChatAssistant;
