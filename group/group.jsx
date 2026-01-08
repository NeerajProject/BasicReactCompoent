import React from "react";
import { Info } from "lucide-react";

/**
 * FORM GROUPING COMPONENTS
 */

/**
 * FormGroup: The primary container for a logical set of fields.
 * Supports title and configurable column spans.
 */
const FormGroup = ({ title, children, columns = 2 }) => {
  return (
    <div className="mb-8 last:mb-0">
      {title && (
        <h3 className="text-xs font-bold uppercase tracking-widest text-indigo-600 mb-4 border-b border-gray-100 pb-2">
          {title}
        </h3>
      )}
      <div 
        className="grid gap-x-10 gap-y-4" 
        style={{ 
          gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` 
        }}
      >
        {children}
      </div>
    </div>
  );
};

/**
 * Field: The "Group By" unit. 
 * Pairs a label with a control and handles horizontal alignment.
 */
const Field = ({ label, children, required, help, className = "" }) => {
  return (
    <div className={`flex flex-col sm:flex-row items-baseline gap-2 py-1 ${className}`}>
      <label className="sm:w-1/3 text-sm font-semibold text-gray-600 shrink-0">
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </label>
      <div className="sm:w-2/3 w-full group">
        <div className="relative">
          {children}
        </div>
        {help && (
          <p className="mt-1 text-[11px] text-gray-400 flex items-center gap-1">
            <Info size={10} /> {help}
          </p>
        )}
      </div>
    </div>
  );
};

/**
 * EXAMPLE USAGE
 */

export default function App() {
  const inputClass = "w-full bg-transparent border-b border-gray-300 py-1 text-sm focus:border-indigo-500 outline-none transition-colors";

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-12 font-sans">
      <div className="max-w-5xl mx-auto bg-white shadow-xl rounded-lg overflow-hidden">
        {/* Header */}
        <div className="bg-white px-8 py-6 border-b border-gray-100">
          <h1 className="text-2xl font-bold text-gray-800">Registration Grouping</h1>
          <p className="text-sm text-gray-500">Structured field alignment example</p>
        </div>

        <div className="p-8">
          
          {/* GROUP 1: Two Column Layout */}
          <FormGroup title="Primary Contact" columns={2}>
            <Field label="Full Name" required>
              <input className={inputClass} placeholder="John Doe" />
            </Field>
            <Field label="Email Address" help="We'll never share your email.">
              <input className={inputClass} type="email" placeholder="john@example.com" />
            </Field>
            <Field label="Phone Number">
              <input className={inputClass} placeholder="+1 (555) 000-0000" />
            </Field>
            <Field label="Department">
              <select className={inputClass}>
                <option>Engineering</option>
                <option>Design</option>
                <option>Marketing</option>
              </select>
            </Field>
          </FormGroup>

          {/* GROUP 2: Single Column Layout (Spanning) */}
          <FormGroup title="Account Preferences" columns={1}>
            <Field label="Visibility Settings" help="Control who can see your profile data.">
              <div className="flex gap-4 mt-1">
                <label className="flex items-center gap-2 text-sm">
                  <input type="radio" name="vis" defaultChecked /> Public
                </label>
                <label className="flex items-center gap-2 text-sm">
                  <input type="radio" name="vis" /> Private
                </label>
              </div>
            </Field>
            <Field label="Biography">
              <textarea 
                className="w-full border border-gray-200 rounded p-2 text-sm focus:border-indigo-500 outline-none" 
                rows={3} 
                placeholder="Tell us about yourself..."
              />
            </Field>
          </FormGroup>

          {/* Footer Actions */}
          <div className="mt-8 pt-6 border-t border-gray-100 flex justify-end gap-3">
            <button className="px-6 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50 rounded">Cancel</button>
            <button className="px-6 py-2 text-sm font-medium bg-indigo-600 text-white hover:bg-indigo-700 rounded shadow-md">Submit Form</button>
          </div>

        </div>
      </div>
    </div>
  );
}