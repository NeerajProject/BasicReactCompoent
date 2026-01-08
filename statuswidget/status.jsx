import React, { useState } from "react";
import { ChevronRight, Clock, CheckCircle2, Circle, Lock, Unlock } from "lucide-react";

/**
 * StatusBar Component
 * stages: Array of objects { id, label, disabled? }
 * isLocked: Boolean to disable all interactions
 */
const StatusBar = ({ stages, currentStageId, onStageChange, isLocked }) => {
  return (
    <div className={`w-full bg-white border rounded-xl shadow-sm overflow-hidden transition-colors ${isLocked ? 'border-slate-100 bg-slate-50/20' : 'border-slate-200'}`}>
      <div className="flex items-stretch h-12 overflow-x-auto no-scrollbar">
        {stages.map((stage, index) => {
          const isActive = stage.id === currentStageId;
          const isPast = stages.findIndex(s => s.id === currentStageId) > index;
          const isLast = index === stages.length - 1;
          
          // A stage is non-clickable if the bar is locked OR if the specific stage is marked disabled
          const isDisabled = isLocked || stage.disabled;

          return (
            <button
              key={stage.id}
              disabled={isDisabled}
              onClick={() => onStageChange(stage.id)}
              className={`
                relative flex items-center px-6 transition-all duration-200 flex-shrink-0 group
                ${isActive ? 'bg-white shadow-[0_-2px_0_inset_#4f46e5]' : ''}
                ${isDisabled ? 'cursor-not-allowed opacity-60' : 'hover:bg-slate-100/50 cursor-pointer'}
              `}
            >
              <div className="flex items-center gap-2">
                {isPast ? (
                  <CheckCircle2 size={14} className="text-emerald-500" />
                ) : isActive ? (
                  <div className={`w-2 h-2 rounded-full bg-indigo-600 ${!isDisabled && 'animate-pulse'}`} />
                ) : (
                  <Circle size={14} className="text-slate-300" />
                )}
                
                <span className={`text-[11px] font-bold uppercase tracking-widest whitespace-nowrap
                  ${isActive ? 'text-indigo-600' : isPast ? 'text-slate-600' : 'text-slate-400'}
                `}>
                  {stage.label}
                  {stage.disabled && <span className="ml-1 text-[8px] opacity-50">(Locked)</span>}
                </span>
              </div>

              {!isLast && (
                <ChevronRight 
                  size={14} 
                  className={`ml-4 ${isActive || isPast ? 'text-slate-300' : 'text-slate-200'}`} 
                />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default function App() {
  const [currentStageId, setCurrentStageId] = useState("draft");
  const [isLocked, setIsLocked] = useState(true);
  
  const stages = [
    { id: "draft", label: "Draft" },
    { id: "review", label: "In Review" },
    { id: "billing", label: "Billing", disabled: true }, // Individual stage locked
    { id: "shipped", label: "Shipped" },
    { id: "done", label: "Completed" },
  ];

  const handleStageChange = (id) => {
    setCurrentStageId(id);
  };

  return (
      <div>

        <StatusBar 
          stages={stages} 
          currentStageId={currentStageId} 
          onStageChange={handleStageChange}
          isLocked={isLocked}
        />

         </div>
  );
}