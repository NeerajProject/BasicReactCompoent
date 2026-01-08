import React, { useState } from "react";
import { 
  Save, 
  Printer, 
  Trash2, 
  Loader2, 
  CheckCircle2,
  ChevronRight,
  ChevronLeft
} from "lucide-react";

/**
 * Odoo-style Action Bar with Breadcrumbs
 * @param {Array} breadcrumbs - Array of { label, onClick }
 * @param {Object} actions - { onSave, onDiscard, onPrint, onDelete }
 * @param {string} currentRecord - The active record name (bold at end of trail)
 */
const OdooActionBar = ({ 
  breadcrumbs = [], 
  actions = {}, 
  currentRecord = "New" 
}) => {
  const [saveStatus, setSaveStatus] = useState("idle"); // idle, saving, success

  const handleSaveClick = async () => {
    if (!actions.onSave) return;
    setSaveStatus("saving");
    try {
      await actions.onSave();
      setSaveStatus("success");
      setTimeout(() => setSaveStatus("idle"), 2000);
    } catch (error) {
      setSaveStatus("idle");
      console.error("Save failed:", error);
    }
  };

  return (
    <div className="w-full bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-full px-4 py-2.5 flex flex-wrap items-center justify-between gap-y-3">
        
        {/* Breadcrumb Navigation */}
        <nav className="flex items-center text-sm lg:text-base overflow-hidden">
          {/* Mobile Back Button (Optional logic) */}
          {breadcrumbs.length > 0 && (
            <button 
              onClick={breadcrumbs[breadcrumbs.length - 1].onClick}
              className="md:hidden p-1 mr-2 hover:bg-gray-100 rounded text-gray-500"
            >
              <ChevronLeft size={18} />
            </button>
          )}

          <div className="flex items-center text-gray-500 truncate">
            {breadcrumbs.map((crumb, index) => (
              <React.Fragment key={index}>
                <button
                  onClick={crumb.onClick}
                  className="hover:text-[#71639e] transition-colors whitespace-nowrap"
                >
                  {crumb.label}
                </button>
                <ChevronRight size={14} className="mx-2 text-gray-300 shrink-0" />
              </React.Fragment>
            ))}
            <span className="font-semibold text-gray-800 truncate">
              {currentRecord}
            </span>
          </div>
        </nav>

        {/* Action Controls */}
        <div className="flex items-center gap-4 ml-auto">
          {/* Save/Discard Group */}
          <div className="flex items-center gap-2">
            <button
              onClick={handleSaveClick}
              disabled={saveStatus === "saving"}
              className={`
                flex items-center gap-2 px-4 py-1.5 rounded text-sm font-semibold transition-all
                ${saveStatus === "success" 
                  ? "bg-emerald-600 text-white" 
                  : "bg-[#00A09D] hover:bg-[#008b88] text-white shadow-sm active:translate-y-px"}
                disabled:opacity-70
              `}
            >
              {saveStatus === "saving" ? (
                <Loader2 size={16} className="animate-spin" />
              ) : saveStatus === "success" ? (
                <CheckCircle2 size={16} />
              ) : (
                <Save size={16} />
              )}
              <span>{saveStatus === "success" ? "Saved" : saveStatus === "saving" ? "Saving..." : "Save"}</span>
            </button>

            <button
              onClick={actions.onDiscard}
              className="px-4 py-1.5 rounded text-sm font-medium text-gray-600 hover:bg-gray-50 border border-gray-300 bg-white shadow-sm"
            >
              Discard
            </button>
          </div>

          <div className="h-6 w-[1px] bg-gray-200" />

          {/* Icon Utilities */}
          <div className="flex items-center gap-1">
            {actions.onPrint && (
              <button
                onClick={actions.onPrint}
                className="p-2 text-gray-500 hover:text-[#71639e] hover:bg-gray-50 rounded-md transition-colors"
                title="Print"
              >
                <Printer size={18} />
              </button>
            )}

            {actions.onDelete && (
              <button
                onClick={actions.onDelete}
                className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-md transition-colors"
                title="Delete"
              >
                <Trash2 size={18} />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// --- App implementation ---

export default function App() {
  const [log, setLog] = useState([]);

  const addToLog = (msg) => setLog(prev => [`[${new Date().toLocaleTimeString()}] ${msg}`, ...prev]);

  // Breadcrumb structure
  const breadcrumbs = [
    { label: "Sales", onClick: () => addToLog("Navigating to Sales Dashboard") },
    { label: "Orders", onClick: () => addToLog("Navigating to Orders List") },
  ];

  // Logic functions
  const myActions = {
    onSave: async () => {
      await new Promise(r => setTimeout(r, 1000));
      addToLog("Record saved to Firestore");
    },
    onDiscard: () => addToLog("Discarded local changes"),
    onPrint: () => addToLog("Generated PDF report"),
    onDelete: () => addToLog("Delete operation requested")
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <OdooActionBar 
        breadcrumbs={breadcrumbs}
        currentRecord="S00042"
        actions={myActions}
      />
      
      <main className="flex-1 p-4 md:p-8 flex flex-col gap-6 max-w-6xl w-full mx-auto">
        {/* Mock Form Content */}
        <div className="bg-white border border-gray-200 rounded-sm shadow-sm p-6 space-y-8 animate-in fade-in duration-500">
          <div className="border-b border-gray-100 pb-6">
            <h1 className="text-2xl font-bold text-gray-800">Sales Order S00042</h1>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6">
            <div className="space-y-4">
              <div className="flex justify-between border-b border-gray-50 pb-2">
                <span className="text-gray-500 font-medium">Customer</span>
                <span className="text-gray-900">Azure Interior</span>
              </div>
              <div className="flex justify-between border-b border-gray-50 pb-2">
                <span className="text-gray-500 font-medium">Invoicing Address</span>
                <span className="text-gray-900">San Francisco, CA</span>
              </div>
            </div>
            <div className="space-y-4">
              <div className="flex justify-between border-b border-gray-50 pb-2">
                <span className="text-gray-500 font-medium">Expiration</span>
                <span className="text-gray-900">2024-12-31</span>
              </div>
              <div className="flex justify-between border-b border-gray-50 pb-2">
                <span className="text-gray-500 font-medium">Price List</span>
                <span className="text-gray-900">Public Pricelist (USD)</span>
              </div>
            </div>
          </div>
        </div>

        {/* Action Log View */}
        <div className="bg-gray-900 rounded-lg p-4 shadow-inner">
          <div className="flex items-center gap-2 mb-3 border-b border-gray-800 pb-2">
            <div className="w-2 h-2 rounded-full bg-green-500"></div>
            <span className="text-xs font-bold text-gray-500 uppercase tracking-widest">System Events</span>
          </div>
          <div className="font-mono text-sm space-y-1 h-32 overflow-y-auto text-green-400">
            {log.length === 0 && <span className="text-gray-600">No activity recorded...</span>}
            {log.map((msg, i) => (
              <div key={i} className="flex gap-3">
                <span className="text-gray-600 shrink-0">→</span>
                <span>{msg}</span>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}