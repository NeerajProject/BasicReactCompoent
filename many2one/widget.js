import React, { useState, useRef, useEffect } from "react";
import { X, ChevronDown, Search, Plus, Command } from "lucide-react";

/**
 * Modern Many2One Widget
 * A high-end relational dropdown component.
 */
const Many2One = ({
  label,
  value,
  options = [],
  onChange,
  placeholder = "Search...",
  required = false,
  onCreate,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const containerRef = useRef(null);

  const selected = options.find((o) => o.value === value) || null;

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const filteredOptions = options.filter((o) =>
    o.label.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSelect = (option) => {
    onChange(option.value);
    setIsOpen(false);
    setSearchTerm("");
  };

  return (
    <div className="w-full font-sans antialiased" ref={containerRef}>
      <div className="relative group">
        {/* Modern Border & Shadow Container */}
        <div
          onClick={() => setIsOpen(!isOpen)}
          className={`
            relative flex items-center justify-between min-h-[48px] px-4 py-2 
            bg-white border rounded-xl cursor-pointer transition-all duration-300 ease-out
            ${isOpen 
              ? "border-blue-500 ring-4 ring-blue-500/10 shadow-lg translate-y-[-1px]" 
              : "border-slate-200 hover:border-slate-400 shadow-sm hover:shadow-md"
            }
          `}
        >
          {/* Label Logic */}
          <div className="flex flex-col flex-1 truncate">
             <span className={`text-[10px] font-bold uppercase tracking-widest transition-colors duration-200 ${isOpen ? 'text-blue-500' : 'text-slate-400'}`}>
                {label} {required && '•'}
             </span>
             <span className={`text-sm truncate leading-tight ${!selected ? "text-slate-400 italic" : "text-slate-900 font-semibold"}`}>
                {selected ? selected.label : placeholder}
             </span>
          </div>
          
          <div className="flex items-center gap-3 ml-4">
            {value && (
              <button
                type="button"
                onClick={(e) => { e.stopPropagation(); onChange(null); }}
                className="p-1.5 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
              >
                <X size={14} strokeWidth={3} />
              </button>
            )}
            <ChevronDown 
              size={18} 
              className={`text-slate-400 transition-transform duration-300 ${isOpen ? 'rotate-180 text-blue-500' : 'group-hover:text-slate-600'}`} 
            />
          </div>
        </div>

        {/* Floating Glass Dropdown */}
        {isOpen && (
          <div className="absolute z-50 w-full mt-3 bg-white/95 backdrop-blur-xl border border-slate-200/60 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.15)] overflow-hidden flex flex-col animate-in fade-in slide-in-from-top-4 duration-300 ease-out">
            
            {/* Search Header */}
            <div className="relative p-3 border-b border-slate-100/50">
              <Search size={16} className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                autoFocus
                type="text"
                className="w-full bg-slate-100/50 border-none rounded-xl pl-10 pr-4 py-2.5 text-sm focus:ring-2 focus:ring-blue-500/20 placeholder-slate-400 transition-all"
                placeholder="Find records..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onClick={(e) => e.stopPropagation()}
              />
            </div>

            {/* List */}
            <div className="max-h-[280px] overflow-y-auto scrollbar-hide py-2 px-2">
              {filteredOptions.length > 0 ? (
                filteredOptions.map((opt) => (
                  <div
                    key={opt.value}
                    onClick={() => handleSelect(opt)}
                    className={`
                      group/item px-4 py-3 rounded-xl text-sm cursor-pointer transition-all mb-1 flex items-center justify-between
                      ${value === opt.value 
                        ? "bg-blue-600 text-white shadow-md shadow-blue-200" 
                        : "text-slate-600 hover:bg-blue-50 hover:text-blue-700"
                      }
                    `}
                  >
                    <div className="flex flex-col">
                      <span className="font-medium">{opt.label}</span>
                      <span className={`text-[10px] ${value === opt.value ? 'text-blue-100' : 'text-slate-400 group-hover/item:text-blue-400'}`}>
                        ID: #{opt.value.toString().padStart(4, '0')}
                      </span>
                    </div>
                    {value === opt.value && <Command size={14} className="opacity-60" />}
                  </div>
                ))
              ) : (
                <div className="py-12 text-center">
                  <div className="inline-flex p-3 rounded-full bg-slate-50 text-slate-300 mb-2">
                    <Search size={24} />
                  </div>
                  <p className="text-sm text-slate-400 font-medium">No results for "{searchTerm}"</p>
                </div>
              )}
            </div>

            {/* Premium Action Footer */}
            <div className="p-2 bg-slate-50/80 border-t border-slate-100">
                <button
                type="button"
                onClick={() => { onCreate?.(searchTerm); setIsOpen(false); }}
                className="w-full flex items-center justify-center gap-2 py-2.5 px-4 bg-white border border-slate-200 hover:border-blue-200 hover:bg-blue-50 rounded-xl text-blue-600 text-xs font-bold shadow-sm hover:shadow transition-all"
                >
                <Plus size={16} strokeWidth={2.5} />
                New Entry
                </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default function App() {
  const [selectedId, setSelectedId] = useState(1);

  const mockOptions = [
    { value: 1, label: "Design System Overhaul" },
    { value: 2, label: "Q4 Marketing Strategy" },
    { value: 3, label: "Infrastructure Scaling" },
    { value: 4, label: "Customer Success Onboarding" },
    { value: 5, label: "Revenue Growth Analysis" },
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-start pt-20 px-6">


        <Many2One
          label="Project Association"
          required={true}
          value={selectedId}
          options={mockOptions}
          onChange={setSelectedId}
          placeholder="Type to search projects..."
          onCreate={(val) => console.log("Creating:", val)}
        />

     
     
    </div>
  );
}