import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Truck } from 'lucide-react';
import { Link } from 'wouter';

type Message = {
  id: number;
  text: string;
  sender: 'bot' | 'user';
  isHtml?: boolean;
};

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: "Hi there! I'm the Jaatram Logistics Assistant. How can I help you today?",
      sender: 'bot',
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const quickReplies = [
    'Services',
    'Get a Quote',
    'Careers',
    'Delivery Areas',
    'Contact Us',
  ];

  const handleSend = (text: string) => {
    if (!text.trim()) return;

    // Add user message
    const newMessages = [
      ...messages,
      { id: Date.now(), text, sender: 'user' as const },
    ];
    setMessages(newMessages);
    setInputValue('');

    // Simulate bot thinking
    setTimeout(() => {
      let botResponse = '';
      let isHtml = false;

      const lowerText = text.toLowerCase();
      if (lowerText.includes('service')) {
        botResponse = 'We offer Last-Mile Delivery, E-Commerce Solutions, Retail Delivery, Vehicle Transport, Fleet Support, Scheduled Delivery, and Warehouse Operations. Which one interests you?';
      } else if (lowerText.includes('quote')) {
        botResponse = 'You can request a custom quote by visiting our Get a Quote page.';
        isHtml = true;
        botResponse = 'You can request a custom quote by clicking <a href="/quote" class="text-secondary font-bold underline">here</a>.';
      } else if (lowerText.includes('career') || lowerText.includes('job') || lowerText.includes('hir')) {
        botResponse = 'We are always looking for reliable drivers! Visit our Careers page to apply online.';
      } else if (lowerText.includes('area') || lowerText.includes('where') || lowerText.includes('location')) {
        botResponse = 'We operate across Ontario, Alberta, and British Columbia, 7 days a week.';
      } else if (lowerText.includes('contact') || lowerText.includes('phone') || lowerText.includes('email')) {
        botResponse = 'You can reach us at 1-800-555-0199 or dispatch@jaatramlogistics.ca.';
      } else {
        botResponse = 'Thanks for your message! For immediate help, call us at 1-800-555-0199 or visit our Contact page.';
      }

      setMessages((prev) => [
        ...prev,
        { id: Date.now(), text: botResponse, sender: 'bot', isHtml },
      ]);
    }, 600);
  };

  return (
    <>
      {/* Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 w-14 h-14 bg-secondary text-primary rounded-full shadow-[0_4px_20px_rgba(212,165,0,0.4)] flex items-center justify-center hover:scale-110 transition-transform z-50"
        aria-label="Toggle chat"
      >
        {isOpen ? <X size={24} /> : <MessageSquare size={24} />}
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 w-80 sm:w-96 bg-white rounded-lg shadow-2xl overflow-hidden z-50 flex flex-col border border-gray-200">
          {/* Header */}
          <div className="bg-primary text-white p-4 flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center">
              <Truck size={16} className="text-primary" />
            </div>
            <div>
              <h4 className="font-heading font-bold text-lg leading-none">Jaatram Assistant</h4>
              <span className="text-xs text-gray-300">Online</span>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 p-4 overflow-y-auto h-80 bg-gray-50 flex flex-col gap-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`max-w-[85%] p-3 rounded-lg text-sm ${
                  msg.sender === 'user'
                    ? 'bg-primary text-white self-end rounded-tr-none'
                    : 'bg-white border border-gray-100 text-gray-800 self-start rounded-tl-none shadow-sm'
                }`}
              >
                {msg.isHtml ? (
                  <div dangerouslySetInnerHTML={{ __html: msg.text }} />
                ) : (
                  msg.text
                )}
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Replies */}
          <div className="p-3 bg-white border-t border-gray-100 flex flex-wrap gap-2">
            {quickReplies.map((reply) => (
              <button
                key={reply}
                onClick={() => handleSend(reply)}
                className="text-xs border border-secondary text-primary hover:bg-secondary hover:text-primary px-3 py-1.5 rounded-full transition-colors"
              >
                {reply}
              </button>
            ))}
          </div>

          {/* Input */}
          <div className="p-3 bg-white border-t border-gray-100 flex items-center gap-2">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend(inputValue)}
              placeholder="Type your message..."
              className="flex-1 bg-gray-50 border border-gray-200 rounded-full px-4 py-2 text-sm focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary text-gray-800"
            />
            <button
              onClick={() => handleSend(inputValue)}
              disabled={!inputValue.trim()}
              className="w-9 h-9 rounded-full bg-primary text-secondary flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed shrink-0"
            >
              <Send size={16} className="-ml-0.5" />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
