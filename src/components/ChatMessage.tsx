import React from "react";
import { motion } from "motion/react";
import { User, Bot } from "lucide-react";
import { Message } from "../types";

interface ChatMessageProps {
  message: Message;
}

const ChatMessage: React.FC<ChatMessageProps> = ({ message }) => {
  const isUser = message.role === "user";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      className={`flex w-full mb-10 ${isUser ? "justify-end" : "justify-start"}`}
    >
      <div className={`flex flex-col ${isUser ? "items-end" : "items-start"} gap-3 max-w-[85%]`}>
        <span className={`text-[10px] font-bold uppercase tracking-wider ${isUser ? "text-lime-custom" : "text-zinc-500"}`}>
          {isUser ? "User" : "Lumina"} // {message.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
        </span>
        
        <div
          className={`px-8 py-6 rounded-none text-lg leading-snug transition-all ${
            isUser
              ? "bg-lime-custom text-black font-bold rounded-bl-[40px] rounded-tr-[40px] shadow-[0_10px_30px_-10px_rgba(212,255,63,0.3)]"
              : "bg-white/5 text-white border border-custom rounded-br-[40px] rounded-tl-[40px] backdrop-blur-sm"
          }`}
        >
          {message.content}
        </div>
      </div>
    </motion.div>
  );
};

export default ChatMessage;
