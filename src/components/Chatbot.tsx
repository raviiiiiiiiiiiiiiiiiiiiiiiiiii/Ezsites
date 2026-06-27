import React, { useState, useRef, useEffect } from "react";
import { MessageSquare, X, SendHorizontal, Sparkles } from "lucide-react";
import { ChatMessage } from "../types";

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      content: "Hello! I am Ezsites AI, your partner in engineering digital success. Ask me anything about our services, methodologies, pricing, or custom features!",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const instantPrompts = [
    "What are your services?",
    "What is your pricing?",
    "How fast can you build an MVP?",
    "Do you sign NDA protections?"
  ];

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, loading]);

  const handleSendMessage = async (text: string) => {
    if (!text.trim() || loading) return;

    const userMsg: ChatMessage = {
      role: "user",
      content: text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: [...messages, userMsg].map(m => ({ role: m.role, content: m.content })) })
      });

      const data = await response.json();
      const assistantMsg: ChatMessage = {
        role: "assistant",
        content: data.reply || "I am currently optimizing my network layers. How can I assist you with your project blueprints?",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages((prev) => [...prev, assistantMsg]);
    } catch (err) {
      console.error(err);
      const errorMsg: ChatMessage = {
        role: "assistant",
        content: "Network handshake timed out. I will resolve this trace immediately. For direct bookings, use our Contact page!",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Floating Toggle Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="w-14 h-14 rounded-full glow-btn-primary flex items-center justify-center text-white shadow-2xl relative group cursor-pointer"
          aria-label="Open AI Chatbot"
        >
          <MessageSquare size={24} className="group-hover:scale-110 transition-transform" />
          <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-coral-glow rounded-full animate-ping"></span>
          <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-coral-glow rounded-full border border-space-bg"></span>
        </button>
      )}

      {/* Expandable Frosted Chat Panel */}
      {isOpen && (
        <div className="w-[350px] sm:w-[400px] h-[550px] rounded-3xl glass-card flex flex-col overflow-hidden shadow-2xl border border-white/12">
          {/* Chat Header */}
          <div className="p-4 bg-white/5 border-b border-white/8 flex items-center justify-between">
            <div className="flex items-center space-x-2.5">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-violet-accent to-cyan-accent flex items-center justify-center text-white">
                <Sparkles size={16} className="animate-pulse" />
              </div>
              <div className="flex flex-col">
                <span className="font-display font-bold text-xs text-white">Ezsites AI Core</span>
                <span className="font-mono text-[9px] text-cyan-accent flex items-center space-x-1">
                  <span className="w-1.5 h-1.5 bg-cyan-accent rounded-full animate-ping mr-1"></span>
                  <span>ONLINE & GUARANTEED</span>
                </span>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-white/40 hover:text-white transition-colors p-1"
              aria-label="Close Chat"
            >
              <X size={18} />
            </button>
          </div>

          {/* Chat Messages Log */}
          <div className="flex-1 p-4 overflow-y-auto space-y-4 font-sans text-xs scrollbar-thin">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex flex-col ${m.role === "user" ? "items-end" : "items-start"}`}
              >
                <div
                  className={`max-w-[85%] px-4 py-2.5 rounded-2xl ${
                    m.role === "user"
                      ? "bg-violet-accent/25 border border-violet-accent/30 text-[#F0F0FF] rounded-tr-none"
                      : "bg-white/5 border border-white/8 text-white/90 rounded-tl-none"
                  }`}
                >
                  <p className="leading-relaxed whitespace-pre-wrap">{m.content}</p>
                </div>
                <span className="text-[9px] text-white/30 font-mono mt-1 px-1">{m.timestamp}</span>
              </div>
            ))}

            {/* Glowing Loading bubbles */}
            {loading && (
              <div className="flex flex-col items-start">
                <div className="bg-white/5 border border-white/8 px-4 py-3 rounded-2xl rounded-tl-none flex items-center space-x-1.5">
                  <span className="w-1.5 h-1.5 bg-cyan-accent rounded-full animate-bounce" style={{ animationDelay: "0ms" }}></span>
                  <span className="w-1.5 h-1.5 bg-violet-accent rounded-full animate-bounce" style={{ animationDelay: "150ms" }}></span>
                  <span className="w-1.5 h-1.5 bg-cyan-accent rounded-full animate-bounce" style={{ animationDelay: "300ms" }}></span>
                </div>
                <span className="text-[8px] text-white/30 font-mono mt-1">Analyzing blueprint...</span>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Instant prompt pills */}
          {messages.length < 3 && !loading && (
            <div className="p-3 bg-white/[0.01] border-t border-white/5 flex flex-wrap gap-1.5">
              {instantPrompts.map((p) => (
                <button
                  key={p}
                  onClick={() => handleSendMessage(p)}
                  className="px-2.5 py-1.5 rounded-full border border-white/6 bg-white/5 text-[9px] text-white/70 hover:text-white hover:border-cyan-accent transition-all cursor-pointer"
                >
                  {p}
                </button>
              ))}
            </div>
          )}

          {/* Form Input Box */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage(input);
            }}
            className="p-3 bg-white/5 border-t border-white/8 flex items-center space-x-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about project timeline, stacks, rates..."
              className="flex-1 px-4 py-2 bg-black/30 border border-white/8 rounded-xl text-xs text-white placeholder-white/30 focus:outline-none focus:border-cyan-accent transition-colors"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="p-2.5 rounded-xl bg-gradient-to-r from-violet-accent to-cyan-accent text-white disabled:opacity-40 transition-opacity cursor-pointer"
              aria-label="Send Message"
            >
              <SendHorizontal size={14} />
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
