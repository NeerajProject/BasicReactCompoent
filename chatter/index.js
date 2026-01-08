import React, { useState, useEffect } from "react";
import { 
  Send, 
  Paperclip, 
  MessageSquare, 
  StickyNote, 
  User, 
  Hash,
  ChevronDown,
  AtSign,
  Smile,
  MoreHorizontal,
  Clock,
  History
} from "lucide-react";

/**
 * OdooChatter Component
 * @param {string} recordId - The ID of the current form record (e.g., SO-001)
 */
const OdooChatter = ({ recordId }) => {
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState("");
  const [mode, setMode] = useState("comment"); // 'comment' or 'note'
  const [isExpanded, setIsExpanded] = useState(true);

  // Simulate fetching data whenever recordId changes
  useEffect(() => {
    // In a real app, you'd fetch messages for this recordId from Firestore/API
    const initialMessages = [
      {
        id: 1,
        author: "System",
        type: "notification",
        body: `Record ${recordId} was initialized.`,
        date: new Date().toLocaleString(),
      },
      {
        id: 2,
        author: "Mitchell Admin",
        type: "note",
        body: "Checked requirements for this specific entry.",
        date: new Date().toLocaleString(),
      }
    ];
    setMessages(initialMessages);
  }, [recordId]);

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;

    const newMessage = {
      id: Date.now(),
      author: "Mitchell Admin",
      type: mode,
      body: inputValue,
      date: new Date().toLocaleString(),
      recordId: recordId // Tagging message with the current record ID
    };

    setMessages(prev => [...prev, newMessage]);
    setInputValue("");
  };

  return (
    <div className="w-full bg-[#f8f9fa] border-t border-gray-300 mt-auto flex flex-col min-h-[500px]">
      {/* Sticky Header Toolbar */}
      <div className="sticky top-0 z-20 bg-[#f8f9fa] border-b border-gray-200 shadow-sm">
        <div className="max-w-5xl mx-auto px-4 py-2 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <button 
              onClick={() => setMode("comment")}
              className={`px-4 py-1.5 text-sm font-semibold rounded flex items-center gap-2 transition-all ${
                mode === 'comment' 
                ? 'bg-white border border-gray-300 shadow-sm text-[#714B67]' 
                : 'text-gray-600 hover:bg-gray-200'
              }`}
            >
              <MessageSquare size={16} /> Send Message
            </button>
            <button 
              onClick={() => setMode("note")}
              className={`px-4 py-1.5 text-sm font-semibold rounded flex items-center gap-2 transition-all ${
                mode === 'note' 
                ? 'bg-white border border-gray-300 shadow-sm text-[#714B67]' 
                : 'text-gray-600 hover:bg-gray-200'
              }`}
            >
              <StickyNote size={16} /> Log Note
            </button>
          </div>
          
          <div className="flex items-center gap-4">
             <div className="flex items-center gap-1.5 px-3 py-1 bg-white border border-gray-200 rounded-full text-gray-500 text-xs font-bold">
                <Hash size={12} className="text-[#714B67]" />
                <span>{recordId}</span>
             </div>
             <button 
               onClick={() => setIsExpanded(!isExpanded)} 
               className="p-1.5 hover:bg-gray-200 rounded-full transition-colors text-gray-600"
             >
                <ChevronDown size={18} className={`transform transition-transform duration-300 ${isExpanded ? '' : 'rotate-180'}`} />
             </button>
          </div>
        </div>
      </div>

      {isExpanded && (
        <div className="max-w-5xl mx-auto w-full p-4 md:p-8 space-y-8 animate-in fade-in slide-in-from-top-4 duration-500">
          
          {/* Composer */}
          <div className="relative group">
            <div className={`rounded-lg border-2 shadow-sm transition-all duration-300 overflow-hidden ${
              mode === 'note' 
              ? 'border-amber-200 bg-amber-50/40' 
              : 'border-gray-200 bg-white'
            } focus-within:border-[#714B67] focus-within:ring-4 focus-within:ring-[#714B67]/5`}>
              
              <textarea
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder={mode === 'comment' ? `Write to followers of ${recordId}...` : "Log an internal note..."}
                className="w-full p-4 bg-transparent text-sm outline-none resize-none min-h-[120px] placeholder:text-gray-400"
              />

              <div className="flex items-center justify-between p-2 px-4 border-t border-gray-100 bg-gray-50/50">
                <div className="flex gap-1">
                  {[Paperclip, AtSign, Smile].map((Icon, i) => (
                    <button key={i} className="p-2 text-gray-500 hover:text-[#714B67] hover:bg-white rounded-md transition-colors">
                      <Icon size={18} />
                    </button>
                  ))}
                </div>
                <div className="flex items-center gap-2">
                   <span className="text-[10px] text-gray-400 font-mono hidden sm:inline">ATTACHING TO {recordId}</span>
                   <button 
                    onClick={handleSendMessage}
                    disabled={!inputValue.trim()}
                    className={`px-6 py-2 rounded text-sm font-bold shadow-md transition-all active:scale-95 ${
                      inputValue.trim() 
                      ? (mode === 'note' ? 'bg-amber-600 hover:bg-amber-700 text-white' : 'bg-[#714B67] hover:bg-[#5a3c52] text-white') 
                      : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                    }`}
                  >
                    {mode === 'comment' ? 'Send' : 'Log'}
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Activity Feed */}
          <div className="space-y-6 pb-24">
            <div className="flex items-center gap-2 text-gray-400 text-xs font-bold uppercase tracking-widest pb-2 border-b border-gray-200">
              <History size={14} />
              <span>Communication History</span>
            </div>

            {messages.slice().reverse().map((msg, idx) => (
              <div key={msg.id} className="relative pl-14 group animate-in slide-in-from-left-2 duration-300">
                {/* Connector Line */}
                {idx !== messages.length - 1 && (
                  <div className="absolute left-6 top-12 bottom-[-24px] w-0.5 bg-gray-200 group-hover:bg-[#714B67]/20 transition-colors" />
                )}
                
                {/* Avatar Icon */}
                <div className={`absolute left-1 top-0 w-10 h-10 rounded-full flex items-center justify-center border-4 border-white shadow-sm z-10 transition-transform group-hover:scale-110 ${
                  msg.type === 'note' 
                  ? 'bg-amber-100 text-amber-600' 
                  : (msg.type === 'notification' ? 'bg-gray-100 text-gray-400' : 'bg-[#714B67] text-white')
                }`}>
                  {msg.type === 'notification' ? <Clock size={18} /> : <User size={20} />}
                </div>

                <div className="flex-1">
                  <div className="flex items-baseline justify-between mb-1.5">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-gray-900">{msg.author}</span>
                      <span className="text-[10px] text-gray-400 font-medium px-1.5 py-0.5 bg-gray-100 rounded uppercase">
                        {msg.date}
                      </span>
                    </div>
                  </div>
                  
                  <div className={`text-sm leading-relaxed rounded-xl p-4 shadow-sm border ${
                    msg.type === 'note' 
                    ? 'text-gray-700 italic bg-amber-50/50 border-amber-100' 
                    : (msg.type === 'notification' ? 'text-gray-500 bg-white/50 border-gray-100 border-dashed' : 'text-gray-700 bg-white border-gray-200')
                  }`}>
                    {msg.body}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

// Main App to demonstrate passing the ID
export default function App() {
  const [currentId, setCurrentId] = useState("SO-44291");

  return (
    <div className="min-h-screen bg-white flex flex-col font-sans">
      {/* Mock Header */}
      <div className="h-16 bg-[#714B67] text-white flex items-center px-6 justify-between shadow-lg">
        <h1 className="font-bold text-lg">Odoo Portal</h1>
        <div className="flex gap-2">
           <button onClick={() => setCurrentId("SO-1000")} className="px-3 py-1 bg-white/20 rounded text-xs hover:bg-white/30">Switch to SO-1000</button>
           <button onClick={() => setCurrentId("INV-998")} className="px-3 py-1 bg-white/20 rounded text-xs hover:bg-white/30">Switch to INV-998</button>
        </div>
      </div>

      <div className="flex-1 p-8 max-w-5xl mx-auto w-full">
        <div className="bg-white p-8 rounded-xl border border-gray-200 shadow-sm mb-12">
          <div className="flex justify-between items-start mb-6">
            <div>
              <h2 className="text-3xl font-black text-gray-800">{currentId}</h2>
              <p className="text-gray-500">Customer: Azure Interior</p>
            </div>
            <span className="px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-xs font-bold uppercase">Quotation Sent</span>
          </div>
          <div className="grid grid-cols-2 gap-8 py-6 border-y border-gray-100">
            <div>
              <p className="text-xs text-gray-400 font-bold uppercase mb-1">Expiration</p>
              <p className="text-sm font-medium">12/31/2025</p>
            </div>
            <div>
              <p className="text-xs text-gray-400 font-bold uppercase mb-1">Total Amount</p>
              <p className="text-sm font-medium">$ 12,450.00</p>
            </div>
          </div>
        </div>
      </div>

      {/* Passing the recordId here */}
      <OdooChatter recordId={currentId} />
    </div>
  );
}
