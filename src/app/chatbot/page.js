'use client';
import { useState, useRef, useEffect } from 'react';
import { useStore } from '@/lib/store';
import { SUGGESTED_CHAT_QUERIES } from '@/lib/data';
import { Send, Bot, User, ThumbsUp, ThumbsDown, Copy, RefreshCw, Sparkles } from 'lucide-react';



export default function ChatbotPage() {
    const { language } = useStore();
    const [messages, setMessages] = useState([
        { role: 'assistant', content: language === 'hi' ? 'नमस्ते! 🙏 मैं **सारथी** हूँ — आपका AI करियर सहायक।\n\nमुझसे कुछ भी पूछें:\n• 📋 सरकारी नौकरी / प्राइवेट जॉब\n• 📚 परीक्षा की तैयारी\n• 💡 करियर गाइडेंस\n• 📝 फॉर्म भरने में मदद\n\nमैं हिंदी और English दोनों में बात कर सकता हूँ! 😊' : 'Hello! 🙏 I\'m **Saarthi** — your AI Career Assistant.\n\nAsk me anything about:\n• 📋 Govt & Private Jobs\n• 📚 Exam Preparation\n• 💡 Career Guidance\n• 📝 Form Help', timestamp: new Date() }
    ]);
    const [input, setInput] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef(null);

    useEffect(() => { messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages]);

    const sendMessage = async (text) => {
        const content = text || input.trim();
        if (!content) return;
        setMessages(prev => [...prev, { role: 'user', content, timestamp: new Date() }]);
        setInput('');
        setIsTyping(true);

        try {
            const res = await fetch('/api/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ message: content, context: 'chatbot_page' }),
            });

            const data = await res.json();

            if (res.ok) {
                setMessages(prev => [...prev, { role: 'assistant', content: data.reply, timestamp: new Date(), suggestions: data.suggestions }]);
            } else {
                throw new Error('Chat failed');
            }
        } catch (err) {
            setMessages(prev => [...prev, { role: 'assistant', content: language === 'hi' ? 'क्षमा करें, सर्वर से जुड़ने में समस्या आ रही है।' : 'Sorry, I am having trouble connecting to the server.', isError: true, timestamp: new Date() }]);
        } finally {
            setIsTyping(false);
        }
    };

    return (
        <div className="chatbot-page">
            <div className="chat-container">
                {/* Header */}
                <div className="chat-header">
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                        <div style={{ width: 42, height: 42, borderRadius: '50%', background: 'rgba(255,255,255,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <Bot size={22} />
                        </div>
                        <div>
                            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', margin: 0, color: 'white' }}>सारथी AI</h2>
                            <span style={{ fontSize: '0.75rem', color: '#69F0AE' }}>● {language === 'hi' ? 'ऑनलाइन' : 'Online'}</span>
                        </div>
                    </div>
                    <div style={{ display: 'flex', gap: 4 }}>
                        <span style={{ fontSize: '0.7rem', background: 'rgba(255,255,255,0.12)', padding: '4px 10px', borderRadius: 99, color: 'rgba(255,255,255,0.8)' }}>
                            Powered by AI ✨
                        </span>
                    </div>
                </div>

                {/* Messages */}
                <div className="chat-messages">
                    {messages.map((msg, i) => (
                        <div key={i} className={`msg-wrapper ${msg.role}`}>
                            {msg.role === 'assistant' && (
                                <div className="avatar-small"><Bot size={16} /></div>
                            )}
                            <div className={`chat-bubble ${msg.role}`}>
                                {msg.content.split('\n').map((line, j) => (
                                    <span key={j}>
                                        {line.split('**').map((part, k) => k % 2 === 1 ? <strong key={k}>{part}</strong> : part)}
                                        <br />
                                    </span>
                                ))}
                            </div>
                            {msg.role === 'assistant' && i > 0 && (
                                <div className="msg-actions">
                                    <button title="Good answer"><ThumbsUp size={13} /></button>
                                    <button title="Bad answer"><ThumbsDown size={13} /></button>
                                    <button title="Copy"><Copy size={13} /></button>
                                </div>
                            )}
                        </div>
                    ))}
                    {isTyping && (
                        <div className="msg-wrapper assistant">
                            <div className="avatar-small"><Bot size={16} /></div>
                            <div className="chat-bubble assistant" style={{ display: 'flex', gap: 4, padding: '16px 20px' }}>
                                <span className="dot"></span><span className="dot"></span><span className="dot"></span>
                            </div>
                        </div>
                    )}
                    <div ref={messagesEndRef} />
                </div>

                {/* Suggestions */}
                {(messages.length <= 2 || messages[messages.length - 1]?.suggestions) && (
                    <div className="chat-suggestions">
                        {(messages[messages.length - 1]?.role === 'assistant' && messages[messages.length - 1]?.suggestions
                            ? messages[messages.length - 1].suggestions
                            : SUGGESTED_CHAT_QUERIES
                        ).map((q, i) => (
                            <button key={i} className="chip" onClick={() => sendMessage(q)}>
                                {q}
                            </button>
                        ))}
                    </div>
                )}

                {/* Input */}
                <div className="chat-input-area">
                    <input
                        type="text"
                        placeholder={language === 'hi' ? 'अपना सवाल पूछें... 🤖' : 'Ask your question...'}
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
                        className="chat-input"
                        maxLength={500}
                    />
                    <button className="chat-send-btn" onClick={() => sendMessage()} disabled={!input.trim()}>
                        <Send size={20} />
                    </button>
                </div>
            </div>

            <style jsx>{`
        .chatbot-page { display: flex; justify-content: center; padding: 20px 20px 80px; }
        .chat-container { width: 100%; max-width: 800px; display: flex; flex-direction: column; height: calc(100vh - 200px); min-height: 500px; background: var(--bg-white); border-radius: var(--radius-xl); box-shadow: var(--shadow-lg); overflow: hidden; border: 1px solid var(--border-light); }
        .chat-header { background: linear-gradient(135deg, var(--primary), var(--primary-light)); color: white; padding: 16px 24px; display: flex; justify-content: space-between; align-items: center; }
        .chat-messages { flex: 1; overflow-y: auto; padding: 24px; display: flex; flex-direction: column; gap: 16px; }
        .msg-wrapper { display: flex; gap: 8; align-items: flex-end; }
        .msg-wrapper.user { justify-content: flex-end; }
        .avatar-small { width: 30px; height: 30px; border-radius: 50%; background: var(--bg-primary); color: var(--primary); display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
        .msg-actions { display: flex; gap: 2px; margin-left: 6px; }
        .msg-actions button { background: none; border: none; cursor: pointer; padding: 4px; color: var(--text-muted); border-radius: 4px; }
        .msg-actions button:hover { background: var(--bg-primary); color: var(--primary); }
        .dot { width: 8px; height: 8px; background: var(--text-muted); border-radius: 50%; animation: dotBounce 1.4s ease-in-out infinite; }
        .dot:nth-child(2) { animation-delay: 0.2s; }
        .dot:nth-child(3) { animation-delay: 0.4s; }
        @keyframes dotBounce { 0%, 80%, 100% { transform: scale(0.6); opacity: 0.4; } 40% { transform: scale(1); opacity: 1; } }
        .chat-suggestions { display: flex; flex-wrap: wrap; gap: 6px; padding: 0 24px 16px; }
        .chat-input-area { display: flex; gap: 10px; padding: 16px 24px; border-top: 1px solid var(--border-light); background: var(--bg-primary); }
        .chat-input { flex: 1; border: 2px solid var(--border); border-radius: var(--radius-full); padding: 12px 20px; font-size: 0.95rem; outline: none; background: var(--bg-white); font-family: var(--font-body); }
        .chat-input:focus { border-color: var(--primary); }
        .chat-send-btn { width: 48px; height: 48px; border-radius: 50%; background: var(--primary); color: white; border: none; cursor: pointer; display: flex; align-items: center; justify-content: center; transition: all 0.2s; flex-shrink: 0; }
        .chat-send-btn:hover { background: var(--primary-light); }
        .chat-send-btn:disabled { background: var(--border); cursor: not-allowed; }
        @media (max-width: 768px) {
          .chatbot-page { padding: 0 0 80px; }
          .chat-container { border-radius: 0; height: calc(100vh - 140px); }
        }
      `}</style>
        </div>
    );
}
