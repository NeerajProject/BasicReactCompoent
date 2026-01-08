import React, { useState, useRef, useEffect } from "react";
import { 
  X, 
  ChevronDown, 
  Plus, 
  Hash, 
  ArrowUpRight, 
  Layers, 
  Users, 
  FileText, 
  Target, 
  TrendingUp,
  Settings
} from "lucide-react";

/**
 * Smart Button Component
 * Replicates Odoo's Stat Buttons used for drill-downs.
 */
const SmartButton = ({ 
  count = 0, 
  label = "Items", 
  icon: Icon = Layers, 
  onClick, 
  color = "indigo" 
}) => {
  const colorClasses = {
    indigo: "hover:border-indigo-200 hover:bg-indigo-50 text-indigo-700",
    emerald: "hover:border-emerald-200 hover:bg-emerald-50 text-emerald-700",
    amber: "hover:border-amber-200 hover:bg-amber-50 text-amber-700",
    rose: "hover:border-rose-200 hover:bg-rose-50 text-rose-700",
  };

  return (
    <button
      onClick={onClick}
      className={`
        flex items-center gap-3 px-4 py-3 min-w-[140px]
        bg-white border border-slate-200 rounded-xl
        transition-all duration-200 group relative overflow-hidden
        shadow-sm hover:shadow-md active:scale-95
        ${colorClasses[color] || colorClasses.indigo}
      `}
    >
      <div className="flex flex-col items-start text-left">
        <span className="text-lg font-bold leading-none mb-1 tabular-nums">
          {count}
        </span>
        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 group-hover:text-inherit transition-colors">
          {label}
        </span>
      </div>
      
      <div className="ml-auto flex items-center justify-center">
        <Icon size={18} className="opacity-40 group-hover:opacity-100 group-hover:scale-110 transition-all" />
        <ArrowUpRight 
          size={12} 
          className="absolute top-2 right-2 opacity-0 group-hover:opacity-40 transition-opacity" 
        />
      </div>
    </button>
  );
};

/**
 * Many2Many Tags Widget
 */
const Many2ManyTags = ({
  label,
  value = [],
  options = [],
  onChange,
  placeholder = "Add tags...",
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const containerRef = useRef(null);
  const inputRef = useRef(null);

  const selectedItems = options.filter((o) => value.includes(o.value));

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) setIsOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const filteredOptions = options.filter(
    (o) => o.label.toLowerCase().includes(searchTerm.toLowerCase()) && !value.includes(o.value)
  );

  const handleSelect = (option) => {
    onChange([...value, option.value]);
    setSearchTerm("");
    inputRef.current?.focus();
  };

  const removeTag = (id) => onChange(value.filter((v) => v !== id));

  const handleKeyDown = (e) => {
    if (e.key === "Backspace" && searchTerm === "" && value.length > 0) {
      removeTag(value[value.length - 1]);
    }
  };

  return (
    <div className="w-full" ref={containerRef}>
      {label && (
        <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 ml-1">
          {label}
        </label>
      )}
      <div className="relative group">
        <div
          onClick={() => { setIsOpen(true); inputRef.current?.focus(); }}
          className={`relative flex flex-wrap items-center gap-1.5 min-h-[48px] px-3 py-2 bg-white border rounded-xl cursor-text transition-all ${isOpen ? "border-indigo-500 ring-4 ring-indigo-500/10 shadow-lg" : "border-slate-200 hover:border-slate-400"}`}
        >
          {selectedItems.map((item) => (
            <div key={item.value} className="flex items-center gap-1.5 pl-2.5 pr-1.5 py-1 bg-indigo-50 text-indigo-700 border border-indigo-100 rounded-lg animate-in zoom-in-95">
              <span className="text-xs font-bold whitespace-nowrap">{item.label}</span>
              <button onClick={(e) => { e.stopPropagation(); removeTag(item.value); }} className="p-0.5 hover:bg-indigo-200/50 rounded-md">
                <X size={12} strokeWidth={3} />
              </button>
            </div>
          ))}
          <input
            ref={inputRef}
            type="text"
            className="flex-1 min-w-[80px] bg-transparent border-none focus:ring-0 text-sm p-1 placeholder-slate-400"
            placeholder={value.length === 0 ? placeholder : ""}
            value={searchTerm}
            onKeyDown={handleKeyDown}
            onChange={(e) => { setSearchTerm(e.target.value); setIsOpen(true); }}
          />
          <ChevronDown size={18} className={`text-slate-400 ml-auto transition-transform ${isOpen ? 'rotate-180' : ''}`} />
        </div>

        {isOpen && (
          <div className="absolute z-50 w-full mt-2 bg-white border border-slate-200 rounded-2xl shadow-xl overflow-hidden animate-in fade-in slide-in-from-top-2">
            <div className="max-h-[200px] overflow-y-auto p-2">
              {filteredOptions.map((opt) => (
                <div key={opt.value} onClick={() => handleSelect(opt)} className="group px-4 py-3 rounded-xl text-sm text-slate-600 cursor-pointer hover:bg-indigo-50 hover:text-indigo-700 flex items-center gap-3">
                  <Hash size={14} className="text-slate-300" />
                  <span className="font-medium">{opt.label}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

/**
 * Main App
 */
export default function App() {
  const [selectedTags, setSelectedTags] = useState([1, 4]);
  
  const tagOptions = [
    { value: 1, label: "Design" },
    { value: 2, label: "Development" },
    { value: 3, label: "Marketing" },
    { value: 4, label: "Urgent" },
  ];

  const handleDrillDown = (view) => {
    console.log("Drilling down to:", view);
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans p-4 md:p-12 flex justify-center">

        
        {/* Header with Smart Buttons */}
        <div className="p-4 border-b border-slate-100 bg-slate-50/30 flex flex-wrap gap-3">
          <SmartButton 
            count={12} 
            label="Tasks" 
            icon={Target} 
            color="indigo" 
            onClick={() => handleDrillDown('tasks')}
          />
          <SmartButton 
            count={4} 
            label="Invoices" 
            icon={FileText} 
            color="emerald" 
            onClick={() => handleDrillDown('invoices')}
          />
          <SmartButton 
            count={28} 
            label="Team" 
            icon={Users} 
            color="amber" 
            onClick={() => handleDrillDown('team')}
          />
  </div>
    </div>
  );
}