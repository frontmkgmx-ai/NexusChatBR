import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Image as ImageIcon, Type, Palette } from "lucide-react";

interface CreateStatusModalProps {
  onClose: () => void;
  onPublish: (data: any) => void;
}

const COLORS = [
  "bg-indigo-600",
  "bg-rose-500",
  "bg-emerald-500",
  "bg-amber-500",
  "bg-fuchsia-600",
  "bg-sky-500",
  "bg-zinc-800"
];

export default function CreateStatusModal({ onClose, onPublish }: CreateStatusModalProps) {
  const [text, setText] = useState("");
  const [bgColor, setBgColor] = useState(COLORS[0]);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4 backdrop-blur-sm"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.95, opacity: 0, y: 10 }}
          className="bg-zinc-900 border border-zinc-800 rounded-3xl w-full max-w-sm p-6 shadow-2xl relative overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex justify-between items-center mb-6 relative z-10">
            <h3 className="text-xl font-bold text-zinc-100 font-display tracking-tight">Criar Status</h3>
            <button onClick={onClose} className="p-2 bg-zinc-800/50 rounded-full text-zinc-400 hover:text-white hover:bg-zinc-700 transition">
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="space-y-5 relative z-10">
            <div className={`relative w-full aspect-square rounded-2xl flex items-center justify-center p-6 transition-colors duration-500 ${bgColor} shadow-inner`}>
              <textarea
                className="w-full bg-transparent text-center text-white placeholder-white/60 font-bold text-2xl md:text-3xl resize-none outline-none focus:ring-0"
                placeholder="No que está pensando?"
                rows={4}
                value={text}
                onChange={(e) => setText(e.target.value)}
                maxLength={150}
              />
              <div className="absolute bottom-4 right-4 text-white/50 text-xs font-mono">{text.length}/150</div>
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex gap-2">
                 {COLORS.slice(0, 5).map(color => (
                   <button 
                     key={color} 
                     onClick={() => setBgColor(color)}
                     className={`w-8 h-8 rounded-full ${color} border-2 transition-transform ${bgColor === color ? 'border-white scale-110 shadow-lg' : 'border-transparent hover:scale-105'}`}
                   />
                 ))}
                 <button 
                   onClick={() => setBgColor(COLORS[Math.floor(Math.random() * COLORS.length)])}
                   className="w-8 h-8 rounded-full bg-zinc-800 border-2 border-transparent flex items-center justify-center text-zinc-400 hover:text-white transition hover:bg-zinc-700"
                 >
                   <Palette className="w-4 h-4" />
                 </button>
              </div>
            </div>
          </div>

          <div className="mt-8 relative z-10">
            <button 
              disabled={!text.trim()}
              className="w-full bg-white text-black font-bold py-3.5 rounded-xl transition-all disabled:opacity-50 hover:bg-zinc-200 active:scale-95 shadow-[0_0_20px_rgba(255,255,255,0.1)]"
              onClick={() => onPublish({type: "text", text, bgColor})}
            >
              Publicar Status
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
