import React, { useState, useRef, useEffect } from 'react';
import { X, Waves, Send, Bot, Sparkles } from 'lucide-react';
import { getOceanBotResponse } from '../services/geminiService';

interface Message {
  role: 'user' | 'bot';
  text: string;
}

const SUGGESTIONS = [
  'Quais são os vossos serviços?',
  'Como funciona o Combo Growth?',
  'Qual é o prazo de entrega?',
];

const OceanBot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    { role: 'bot', text: 'Olá! Sou o **Ocean Bot** 🌊. Como posso ajudá-lo a navegar rumo ao crescimento digital hoje?' }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async (text?: string) => {
    const msg = (text ?? input).trim();
    if (!msg || isLoading) return;

    setInput('');
    setShowSuggestions(false);
    setMessages(prev => [...prev, { role: 'user', text: msg }]);
    setIsLoading(true);

    const botResponse = await getOceanBotResponse(msg);
    setMessages(prev => [...prev, { role: 'bot', text: botResponse }]);
    setIsLoading(false);
  };

  const formatText = (text: string) => {
    return text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
  };

  return (
    <div className="fixed bottom-6 right-6 z-[90]">

      {/* Chat Window */}
      {isOpen && (
        <div
          className="absolute bottom-[72px] right-0 w-[330px] md:w-[385px] flex flex-col overflow-hidden rounded-3xl shadow-2xl"
          style={{
            height: '520px',
            background: '#FFFFFF',
            border: '1px solid rgba(10,108,255,0.12)',
            boxShadow: '0 24px 80px rgba(10,108,255,0.15), 0 4px 20px rgba(0,0,0,0.08)',
            animation: 'revealUp 0.35s cubic-bezier(0.16, 1, 0.3, 1) forwards',
          }}
        >
          {/* Header */}
          <div
            className="flex items-center gap-3 p-4 relative overflow-hidden"
            style={{ background: 'linear-gradient(135deg, #0052CC 0%, #1677FF 100%)' }}
          >
            {/* Ambient background */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                backgroundImage: 'radial-gradient(circle at 80% 50%, rgba(255,255,255,0.08) 0%, transparent 60%)'
              }}
            />
            <div
              className="size-10 rounded-xl flex items-center justify-center text-white relative z-10"
              style={{ background: 'rgba(255,255,255,0.15)', border: '1px solid rgba(255,255,255,0.2)' }}
            >
              <Waves size={18} />
            </div>
            <div className="flex-1 relative z-10">
              <h4 className="text-sm font-bold text-white leading-none mb-0.5">Ocean Bot</h4>
              <div className="flex items-center gap-1.5">
                <span className="size-1.5 rounded-full bg-[#00C2B3] animate-wave-pulse" />
                <span className="text-[9px] text-white/70 font-bold uppercase tracking-wider">
                  Inteligência Ativa
                </span>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="size-7 rounded-lg flex items-center justify-center transition-all relative z-10"
              style={{ background: 'rgba(255,255,255,0.12)', color: 'rgba(255,255,255,0.7)' }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.22)';
                (e.currentTarget as HTMLElement).style.color = '#fff';
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.12)';
                (e.currentTarget as HTMLElement).style.color = 'rgba(255,255,255,0.7)';
              }}
              aria-label="Fechar chat"
            >
              <X size={14} />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3" style={{ background: '#F7F9FF' }}>
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                {m.role === 'bot' && (
                  <div
                    className="size-7 rounded-xl flex items-center justify-center text-white mr-2 flex-shrink-0 mt-0.5"
                    style={{ background: 'linear-gradient(135deg, #0052CC, #1677FF)' }}
                  >
                    <Bot size={13} />
                  </div>
                )}
                <div
                  className="max-w-[80%] p-3.5 rounded-2xl text-[12.5px] leading-relaxed"
                  style={{
                    ...(m.role === 'user'
                      ? {
                          background: 'linear-gradient(135deg, #0052CC, #1677FF)',
                          color: '#fff',
                          borderTopRightRadius: '4px',
                          boxShadow: '0 4px 16px rgba(10,108,255,0.25)'
                        }
                      : {
                          background: '#fff',
                          color: '#0B1532',
                          borderTopLeftRadius: '4px',
                          border: '1px solid rgba(10,108,255,0.1)',
                          boxShadow: '0 2px 8px rgba(10,108,255,0.06)'
                        })
                  }}
                  dangerouslySetInnerHTML={{ __html: formatText(m.text) }}
                />
              </div>
            ))}

            {/* Loading indicator */}
            {isLoading && (
              <div className="flex justify-start">
                <div
                  className="size-7 rounded-xl flex items-center justify-center text-white mr-2 flex-shrink-0"
                  style={{ background: 'linear-gradient(135deg, #0052CC, #1677FF)' }}
                >
                  <Bot size={13} />
                </div>
                <div
                  className="p-3.5 rounded-2xl flex gap-1.5 items-center"
                  style={{
                    background: '#fff',
                    border: '1px solid rgba(10,108,255,0.1)',
                    borderTopLeftRadius: '4px'
                  }}
                >
                  {[0, 1, 2].map(i => (
                    <div
                      key={i}
                      className="size-2 rounded-full animate-bounce"
                      style={{
                        background: 'linear-gradient(135deg, #0052CC, #1677FF)',
                        animationDelay: `${i * 0.15}s`
                      }}
                    />
                  ))}
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Suggestions */}
          {showSuggestions && messages.length === 1 && (
            <div className="px-4 pb-2 flex flex-wrap gap-2" style={{ background: '#F7F9FF' }}>
              {SUGGESTIONS.map(s => (
                <button
                  key={s}
                  onClick={() => handleSend(s)}
                  className="text-[10px] font-semibold px-3 py-1.5 rounded-full transition-all"
                  style={{
                    background: 'rgba(10,108,255,0.07)',
                    border: '1px solid rgba(10,108,255,0.15)',
                    color: '#0A6CFF',
                  }}
                  onMouseEnter={e => {
                    (e.currentTarget as HTMLElement).style.background = 'rgba(10,108,255,0.14)';
                  }}
                  onMouseLeave={e => {
                    (e.currentTarget as HTMLElement).style.background = 'rgba(10,108,255,0.07)';
                  }}
                >
                  {s}
                </button>
              ))}
            </div>
          )}

          {/* Input */}
          <div
            className="p-3"
            style={{
              background: '#fff',
              borderTop: '1px solid rgba(10,108,255,0.08)',
            }}
          >
            <div className="relative flex items-center gap-2">
              <input
                type="text"
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleSend()}
                placeholder="Escreva a sua mensagem..."
                className="flex-1 rounded-xl py-2.5 pl-4 pr-4 text-[12.5px] focus:outline-none transition-all"
                style={{
                  background: '#F7F9FF',
                  border: '1px solid rgba(10,108,255,0.12)',
                  color: '#0B1532',
                }}
                onFocus={e => (e.target.style.borderColor = 'rgba(10,108,255,0.45)')}
                onBlur={e => (e.target.style.borderColor = 'rgba(10,108,255,0.12)')}
              />
              <button
                onClick={() => handleSend()}
                disabled={!input.trim() || isLoading}
                className="size-9 rounded-xl flex items-center justify-center text-white transition-all flex-shrink-0"
                style={{
                  background: input.trim() && !isLoading
                    ? 'linear-gradient(135deg, #0052CC, #1677FF)'
                    : 'rgba(10,108,255,0.2)',
                  boxShadow: input.trim() && !isLoading ? '0 4px 16px rgba(10,108,255,0.3)' : 'none',
                }}
                aria-label="Enviar mensagem"
              >
                <Send size={13} />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative size-14 rounded-full flex items-center justify-center text-white shadow-lg transition-all transform active:scale-95"
        style={{
          background: isOpen
            ? 'linear-gradient(135deg, #0052CC, #1677FF)'
            : 'linear-gradient(135deg, #0052CC, #1677FF)',
          boxShadow: '0 8px 32px rgba(10,108,255,0.4)',
          transform: isOpen ? 'rotate(90deg)' : 'rotate(0deg)',
          transition: 'all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)',
        }}
        onMouseEnter={e => {
          (e.currentTarget as HTMLElement).style.transform = isOpen ? 'rotate(90deg) scale(1.05)' : 'scale(1.07)';
        }}
        onMouseLeave={e => {
          (e.currentTarget as HTMLElement).style.transform = isOpen ? 'rotate(90deg)' : 'rotate(0deg)';
        }}
        aria-label="Chatbot helper"
      >
        {isOpen ? <X size={22} /> : <Bot size={22} />}

        {/* Live indicator */}
        {!isOpen && (
          <>
            <span
              className="absolute -top-0.5 -right-0.5 size-4 rounded-full animate-ping"
              style={{ background: '#00C2B3', opacity: 0.75 }}
            />
            <span
              className="absolute -top-0.5 -right-0.5 size-4 rounded-full"
              style={{ background: '#00C2B3' }}
            />
          </>
        )}
      </button>
    </div>
  );
};

export default OceanBot;
