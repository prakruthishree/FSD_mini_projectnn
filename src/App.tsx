import React, { useState, useRef, useEffect, FormEvent } from "react";
import { Send, Sparkles, Trash2, Github } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { sendMessage } from "./services/gemini";
import ChatMessage from "./components/ChatMessage";
import { Message } from "./types";

export default function App() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSend = async (e?: FormEvent) => {
    e?.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    try {
      const response = await sendMessage(
        messages.map((m) => ({ role: m.role, content: m.content })),
        input
      );

      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "model",
        content: response || "I'm sorry, I couldn't generate a response.",
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "model",
        content: "Oops! Something went wrong. Please check your connection and try again.",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const clearChat = () => {
    if (confirm("Are you sure you want to clear the conversation?")) {
      setMessages([]);
    }
  };

  return (
    <div className="h-screen w-full bg-[#0A0A0B] text-white font-sans overflow-hidden flex selection:bg-lime-custom selection:text-black">
      {/* Left Branding Side */}
      <div className="hidden lg:flex w-1/2 flex-col justify-between p-16 border-r border-custom shrink-0">
        <div className="flex items-center gap-4 text-xs font-bold tracking-[0.2em] uppercase">
          <motion.div 
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-3 h-3 rounded-full bg-lime-custom" 
          />
          <span className="text-zinc-400">System Online // Lumina v.3.1</span>
        </div>

        <div>
          <h1 className="huge-text mb-8">
            TALK<br />
            TO<br />
            <span className="text-lime-custom italic">ME.</span>
          </h1>
          <p className="text-sm text-zinc-500 max-w-xs leading-relaxed uppercase tracking-widest font-bold">
            I am your neural interface. Ask me anything, or nothing at all.
          </p>
        </div>

        <div className="flex gap-12 text-[10px] font-mono text-zinc-600 uppercase tracking-widest font-bold">
          <div className="flex gap-2">LATENCY: <span className="text-zinc-400">14MS</span></div>
          <div className="flex gap-2">LOAD: <span className="text-zinc-400">0.04%</span></div>
          <div className="flex gap-2">UPTIME: <span className="text-zinc-400">99.9%</span></div>
        </div>
      </div>

      {/* Right Chat Side */}
      <div className="flex-1 flex flex-col relative bg-[#111112] h-full overflow-hidden">
        {/* Background Decorative Text */}
        <div className="absolute -right-24 top-1/2 -translate-y-1/2 huge-text outline-text rotate-90 opacity-[0.03] select-none z-0">
          CHAT
        </div>

        {/* Chat Header (Mobile only or consistent) */}
        <div className="lg:hidden p-8 border-b border-custom flex items-center justify-between z-10 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-lime-custom" />
            <h1 className="text-lg font-black tracking-tighter uppercase">Lumina</h1>
          </div>
          {messages.length > 0 && (
            <button onClick={clearChat} className="text-zinc-500 hover:text-white transition-colors">
              <Trash2 size={18} />
            </button>
          )}
        </div>

        {/* Main Chat Area */}
        <main className="flex-1 overflow-y-auto px-8 lg:px-16 py-12 custom-scrollbar relative z-10">
          {messages.length === 0 ? (
            <div className="h-full flex flex-col justify-end gap-12 max-w-xl">
              <div className="space-y-4">
                <h2 className="text-5xl font-black tracking-tighter uppercase leading-none">
                  Neural <br /> <span className="text-lime-custom outline-text">Synchronization</span>
                </h2>
                <div className="w-12 h-1 bg-lime-custom" />
              </div>

              <div className="grid grid-cols-1 gap-4">
                {[
                  "Write a short poem about sunrise",
                  "Explain quantum physics simply",
                  "Give me 5 weekend project ideas"
                ].map((suggestion) => (
                  <button
                    key={suggestion}
                    onClick={() => {
                      setInput(suggestion);
                      setTimeout(() => document.getElementById('chat-form')?.dispatchEvent(new Event('submit', { cancelable: true, bubbles: true })), 0);
                    }}
                    className="group flex items-center justify-between p-6 border border-custom hover:border-lime-custom transition-all text-left bg-white/5"
                  >
                    <span className="text-sm font-bold uppercase tracking-wider text-zinc-400 group-hover:text-white">{suggestion}</span>
                    <Send size={16} className="text-zinc-600 group-hover:text-lime-custom group-hover:translate-x-1 transition-all" />
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="max-w-2xl mx-auto lg:mx-0 w-full">
              {messages.map((msg) => (
                <ChatMessage key={msg.id} message={msg} />
              ))}
              {isLoading && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex flex-col gap-3 items-start mb-10"
                >
                  <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Lumina // Thinking...</span>
                  <div className="bg-white/5 p-8 border border-custom rounded-br-[40px] rounded-tl-[40px] backdrop-blur-sm">
                    <div className="flex gap-2">
                      <motion.div animate={{ opacity: [0.2, 1, 0.2] }} transition={{ duration: 1, repeat: Infinity }} className="w-2 h-2 bg-lime-custom rounded-full" />
                      <motion.div animate={{ opacity: [0.2, 1, 0.2] }} transition={{ duration: 1, repeat: Infinity, delay: 0.2 }} className="w-2 h-2 bg-lime-custom rounded-full" />
                      <motion.div animate={{ opacity: [0.2, 1, 0.2] }} transition={{ duration: 1, repeat: Infinity, delay: 0.4 }} className="w-2 h-2 bg-lime-custom rounded-full" />
                    </div>
                  </div>
                </motion.div>
              )}
              <div ref={messagesEndRef} />
            </div>
          )}
        </main>

        {/* Input Area */}
        <footer className="p-8 lg:p-16 border-t border-custom shrink-0 z-10">
          <form
            id="chat-form"
            onSubmit={handleSend}
            className="flex items-center justify-between group max-w-4xl"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="TYPE YOUR MESSAGE..."
              disabled={isLoading}
              className="flex-1 bg-transparent text-2xl lg:text-3xl font-black tracking-tighter uppercase text-zinc-400 placeholder:text-zinc-800 focus:text-white focus:outline-none transition-all disabled:opacity-20"
            />
            <button
              type="submit"
              disabled={!input.trim() || isLoading}
              className={`w-14 h-14 bg-white rounded-full flex items-center justify-center transition-all shrink-0 ml-4 ${
                input.trim() && !isLoading ? "hover:scale-110 active:scale-95 bg-lime-custom shadow-[0_0_20px_rgba(212,255,63,0.4)]" : "opacity-20 pointer-events-none"
              }`}
            >
              <Send size={24} className="text-black" />
            </button>
          </form>
          
          <div className="mt-8 flex items-center justify-between">
            <p className="text-[10px] text-zinc-600 font-bold uppercase tracking-widest">
              Secured Neural Link [v.3.1.2]
            </p>
            <div className="flex gap-4">
              <button onClick={clearChat} className="text-[10px] text-zinc-600 hover:text-red-500 font-bold uppercase tracking-widest transition-colors">
                Terminative Session
              </button>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
