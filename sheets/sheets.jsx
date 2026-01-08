import React from "react";

/**
 * OdooSheet Component
 * * The fundamental layout block of the Odoo UI. 
 * It provides the "Paper" effect: 
 * - Centered max-width container
 * - White background with a subtle border and shadow
 * - Standardized padding and overflow handling
 */
const OdooSheet = ({ children, className = "" }) => {
  return (
    <div className={`
      w-full 
      max-w-6xl 
      mx-auto 
      my-8 
      bg-white 
      shadow-sm 
      border 
      border-slate-300 
      min-h-[600px] 
      flex 
      flex-col 
      relative
      ${className}
    `}>
      {children}
    </div>
  );
};

export default function App() {
  return (
    <div className="min-h-screen bg-slate-100 p-4 font-sans">
      <OdooSheet>
        {/* Inside the sheet is where form content or lists are traditionally placed */}
        <div className="p-8 md:p-12">
          <div className="border-b border-slate-100 mb-8 pb-4">
            <h1 className="text-2xl font-semibold text-slate-800">
              Empty Sheet Structure
            </h1>
          </div>
          
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-8">
              <div className="h-32 border-2 border-dashed border-slate-100 rounded flex items-center justify-center text-slate-300">
                Left Group Area
              </div>
              <div className="h-32 border-2 border-dashed border-slate-100 rounded flex items-center justify-center text-slate-300">
                Right Group Area
              </div>
            </div>
            
            <div className="h-64 border-2 border-dashed border-slate-100 rounded flex items-center justify-center text-slate-300">
              Notebook / List Area
            </div>
          </div>
        </div>
      </OdooSheet>
    </div>
  );
}