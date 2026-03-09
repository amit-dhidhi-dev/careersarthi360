'use client';
import { useState, useRef, useEffect } from 'react';
import { useStore } from '@/lib/store';
import { SUGGESTED_CHAT_QUERIES } from '@/lib/data';
import { MessageCircle, X, Send, Mic, ThumbsUp, ThumbsDown, Copy, Bot, User } from 'lucide-react';

export default function ChatWidget() {
    const { chatWidgetOpen, toggleChatWidget, language } = useStore();
    const [messages, setMessages] = useState([
        {
            role: 'assistant',
            content: language === 'hi'
                ? 'नमस्ते! 🙏 मैं सारथी हूँ — आपका AI करियर सहायक। मुझसे कुछ भी पूछें — सरकारी नौकरी, प्राइवेट जॉब, एग्जाम की तैयारी, फॉर्म भरने में मदद — मैं हर कदम पर आपके साथ हूँ!'
                : 'Namaste! 🙏 I\'m Saarthi — your AI career assistant. Ask me anything about govt jobs, private jobs, exam preparation, or form filling help!',
            timestamp: new Date(),
        }
    ]);
    const [input, setInput] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef(null);
    const inputRef = useRef(null);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    const sendMessage = () => {
        if (!input.trim()) return;
        const userMsg = { role: 'user', content: input.trim(), timestamp: new Date() };
        setMessages(prev => [...prev, userMsg]);
        setInput('');
        setIsTyping(true);

        // Mock AI response
        setTimeout(() => {
            const responses = [
                'बहुत अच्छा सवाल है! 📋 इस बारे में मैं आपको बताता हूँ...\n\n' +
                'इस एग्जाम के लिए आपको ग्रेजुएशन पूरा करना होगा। उसके बाद ऑनलाइन फॉर्म भरें और तैयारी शुरू करें।\n\n' +
                '👉 पहला कदम: सिलेबस डाउनलोड करें\n' +
                '👉 दूसरा कदम: पिछले साल के पेपर्स सॉल्व करें\n' +
                '👉 तीसरा कदम: Daily current affairs पढ़ें',
                'जी, मैं इसमें आपकी मदद कर सकता हूँ! 💼\n\n' +
                'आपकी प्रोफाइल के हिसाब से, ये एग्जाम आपके लिए best हैं:\n\n' +
                '1. SSC CGL — Match Score: 87%\n' +
                '2. IBPS PO — Match Score: 82%\n' +
                '3. Railway NTPC — Match Score: 78%\n\n' +
                'किसी एक के बारे में detail में जानना है?',
            ];
            const aiMsg = {
                role: 'assistant',
                content: responses[Math.floor(Math.random() * responses.length)],
                timestamp: new Date(),
            };
            setMessages(prev => [...prev, aiMsg]);
            setIsTyping(false);
        }, 1500);
    };

    const handleChipClick = (query) => {
        setInput(query);
        setTimeout(() => sendMessage(), 100);
    };

    if (!chatWidgetOpen) {
        return (
            <button className="chat-widget-trigger" onClick={toggleChatWidget} aria-label="Open Saarthi AI Chat">
                <MessageCircle size={26} />
            </button>
        );
    }

    return (
        <div className="chat-widget">
            {/* Header */}
            <div className="cw-header">
                <div className="cw-header-info">
                    <div className="cw-avatar">
                        <Bot size={20} />
                    </div>
                    <div>
                        <h4 className="cw-name">सारथी AI</h4>
                        <span className="cw-status">● Online</span>
                    </div>
                </div>
                <button className="cw-close" onClick={toggleChatWidget}><X size={20} /></button>
            </div>

            {/* Messages */}
            <div className="cw-messages">
                {messages.map((msg, i) => (
                    <div key={i} className={`cw-msg ${msg.role}`}>
                        {msg.role === 'assistant' && (
                            <div className="cw-msg-avatar"><Bot size={14} /></div>
                        )}
                        <div className={`chat-bubble ${msg.role === 'user' ? 'user' : 'assistant'}`}>
                            {msg.content.split('\n').map((line, j) => (
                                <span key={j}>{line}<br /></span>
                            ))}
                        </div>
                    </div>
                ))}
                {isTyping && (
                    <div className="cw-msg assistant">
                        <div className="cw-msg-avatar"><Bot size={14} /></div>
                        <div className="chat-bubble assistant typing">
                            <span className="dot"></span>
                            <span className="dot"></span>
                            <span className="dot"></span>
                        </div>
                    </div>
                )}
                <div ref={messagesEndRef} />
            </div>

            {/* Quick Replies */}
            {messages.length <= 2 && (
                <div className="cw-chips">
                    {SUGGESTED_CHAT_QUERIES.slice(0, 3).map((q, i) => (
                        <button key={i} className="chip" onClick={() => handleChipClick(q)}>
                            {q}
                        </button>
                    ))}
                </div>
            )}

            {/* Input */}
            <div className="cw-input">
                <input
                    ref={inputRef}
                    type="text"
                    placeholder={language === 'hi' ? 'अपना सवाल पूछें...' : 'Ask your question...'}
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
                    maxLength={500}
                />
                <button className="cw-send" onClick={sendMessage} disabled={!input.trim()}>
                    <Send size={18} />
                </button>
            </div>

            <style jsx>{`
        .chat-widget {
          position: fixed;
          bottom: 24px;
          right: 24px;
          width: 380px;
          max-height: 560px;
          background: var(--bg-white);
          border-radius: var(--radius-xl);
          box-shadow: var(--shadow-xl);
          z-index: 1000;
          display: flex;
          flex-direction: column;
          overflow: hidden;
          animation: widgetSlideUp 0.3s ease;
          border: 1px solid var(--border-light);
        }
        @keyframes widgetSlideUp {
          from { transform: translateY(20px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        .cw-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 14px 18px;
          background: linear-gradient(135deg, var(--primary), var(--primary-light));
          color: white;
        }
        .cw-header-info {
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .cw-avatar {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          background: rgba(255,255,255,0.2);
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .cw-name {
          font-family: var(--font-display);
          font-size: 1rem;
          margin: 0;
          color: white;
        }
        .cw-status {
          font-size: 0.7rem;
          color: #69F0AE;
        }
        .cw-close {
          background: rgba(255,255,255,0.15);
          border: none;
          color: white;
          width: 32px;
          height: 32px;
          border-radius: 50%;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: background 0.2s;
        }
        .cw-close:hover { background: rgba(255,255,255,0.3); }
        .cw-messages {
          flex: 1;
          overflow-y: auto;
          padding: 16px;
          display: flex;
          flex-direction: column;
          gap: 12px;
          min-height: 300px;
          max-height: 360px;
        }
        .cw-msg {
          display: flex;
          gap: 8px;
          align-items: flex-end;
        }
        .cw-msg.user {
          justify-content: flex-end;
        }
        .cw-msg-avatar {
          width: 28px;
          height: 28px;
          border-radius: 50%;
          background: var(--bg-primary);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          color: var(--primary);
        }
        .typing {
          display: flex;
          gap: 4px;
          padding: 14px 18px !important;
        }
        .dot {
          width: 8px;
          height: 8px;
          background: var(--text-muted);
          border-radius: 50%;
          animation: dotBounce 1.4s ease-in-out infinite;
        }
        .dot:nth-child(2) { animation-delay: 0.2s; }
        .dot:nth-child(3) { animation-delay: 0.4s; }
        @keyframes dotBounce {
          0%, 80%, 100% { transform: scale(0.6); opacity: 0.4; }
          40% { transform: scale(1); opacity: 1; }
        }
        .cw-chips {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
          padding: 0 16px 12px;
        }
        .cw-input {
          display: flex;
          gap: 8px;
          padding: 12px 16px;
          border-top: 1px solid var(--border-light);
          background: var(--bg-primary);
        }
        .cw-input input {
          flex: 1;
          border: 2px solid var(--border);
          border-radius: var(--radius-full);
          padding: 10px 16px;
          font-size: 0.9rem;
          outline: none;
          font-family: var(--font-body);
          background: var(--bg-white);
        }
        .cw-input input:focus {
          border-color: var(--primary);
        }
        .cw-send {
          width: 42px;
          height: 42px;
          border-radius: 50%;
          background: var(--primary);
          color: white;
          border: none;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s;
          flex-shrink: 0;
        }
        .cw-send:hover { background: var(--primary-light); }
        .cw-send:disabled { background: var(--border); cursor: not-allowed; }

        @media (max-width: 480px) {
          .chat-widget {
            bottom: 0;
            right: 0;
            left: 0;
            width: 100%;
            max-height: 100vh;
            border-radius: 0;
          }
        }
      `}</style>
        </div>
    );
}
