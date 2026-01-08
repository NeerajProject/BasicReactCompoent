import React, { useState } from "react";

/**
 * OdooNotebook
 * A tabbed container component that mimics the Odoo "Notebook" UI.
 * It manages the active state of its children (OdooPage components).
 */
export const OdooNotebook = ({ children }) => {
  const [activeTab, setActiveTab] = useState(0);
  
  // Convert children to array to handle indexing and mapping
  const childrenArray = React.Children.toArray(children).filter(
    (child) => child.type === OdooPage
  );

  if (childrenArray.length === 0) return null;

  return (
    <div className="w-full flex flex-col mt-4">
      {/* Tab Navigation Bar */}
      <div className="flex border-b border-slate-200 px-4 md:px-8 gap-1 bg-slate-50/50">
        {childrenArray.map((child, index) => (
          <button
            key={index}
            onClick={() => setActiveTab(index)}
            className={`
              px-4 py-2 text-sm font-semibold transition-all -mb-px border-t border-x rounded-t-sm
              ${
                activeTab === index
                  ? "bg-white border-slate-200 border-b-white text-purple-800 shadow-[0_-2px_0_inset_white]"
                  : "bg-transparent border-transparent text-slate-500 hover:text-slate-700 hover:bg-slate-100/50"
              }
            `}
          >
            {child.props.label}
          </button>
        ))}
      </div>

      {/* Content Area */}
      <div className="p-4 md:p-8 bg-white min-h-[200px]">
        {childrenArray[activeTab]}
      </div>
    </div>
  );
};

/**
 * OdooPage
 * Represents a single tab's content within an OdooNotebook.
 * @param {string} label - The text displayed on the tab button.
 */
export const OdooPage = ({ children, label }) => {
  return (
    <div className="animate-in fade-in duration-300">
      {children}
    </div>
  );
};

/**
 * Example Usage Implementation
 */
export default function App() {
  return (
    <div className="p-8 bg-slate-100 min-h-screen">

        
        <OdooNotebook>
          <OdooPage label="General Information">
            <div className="space-y-4">
              <p className="text-slate-600">This is the primary information page.</p>
              <div className="h-32 w-full bg-slate-50 rounded border border-dashed border-slate-200" />
            </div>
          </OdooPage>
          
          <OdooPage label="Internal Notes">
            <textarea 
              className="w-full p-3 border border-slate-200 rounded text-sm focus:ring-1 focus:ring-purple-500 outline-none"
              placeholder="Add an internal note..."
              rows={5}
            />
          </OdooPage>

          <OdooPage label="Settings">
            <div className="flex items-center gap-2 text-sm text-slate-500 italic">
              <div className="w-2 h-2 bg-green-500 rounded-full" />
              Configuration parameters are inherited from the parent template.
            </div>
          </OdooPage>
        </OdooNotebook>
    </div>
  );
}
