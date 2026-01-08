import React, { useState } from "react";
import {
  ShoppingBag,
  Users,
  Package,
  CreditCard,
  BarChart2,
  Settings,
  Plus,
  Search,
  Filter,
  ChevronDown,
  Bell,
  MoreHorizontal,
  Download,
  Calendar,
  Layers
} from "lucide-react";

/**
 * 1. MODERN SIDEBAR
 * Uses a white background with a subtle border and active state indicators
 */
const Sidebar = ({ activeTab, onTabChange }) => {
  const menus = [
    { id: "dashboard", label: "Dashboard", icon: Layers },
    { id: "sales", label: "Sales", icon: ShoppingBag },
    { id: "customers", label: "Customers", icon: Users },
    { id: "inventory", label: "Inventory", icon: Package },
    { id: "accounting", label: "Accounting", icon: CreditCard },
    { id: "reports", label: "Reports", icon: BarChart2 },
    { id: "settings", label: "Settings", icon: Settings },
  ];

  return (
    <aside className="w-64 bg-white border-r border-slate-100 flex flex-col h-full sticky top-0">
      <div className="h-16 px-8 flex items-center shrink-0">
        <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center mr-3 shadow-lg shadow-indigo-100">
          <div className="w-4 h-4 bg-white rounded-sm" />
        </div>
        <span className="text-slate-900 font-bold tracking-tight text-lg">Nexus<span className="text-indigo-600">.</span></span>
      </div>

      <nav className="flex-1 px-4 py-4 space-y-1">
        {menus.map((m) => (
          <button
            key={m.id}
            onClick={() => onTabChange(m.id)}
            className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl cursor-pointer transition-all duration-200 group
              ${
                activeTab === m.id
                  ? "bg-indigo-50 text-indigo-600 font-semibold"
                  : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
              }`}
          >
            <m.icon size={19} className={activeTab === m.id ? "text-indigo-600" : "text-slate-400 group-hover:text-slate-600"} />
            <span className="text-[13px]">{m.label}</span>
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-50 shrink-0">
        <div className="bg-slate-50 rounded-2xl p-4">
          <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2 text-left">Support</p>
          <button className="text-[12px] font-semibold text-slate-600 hover:text-indigo-600 flex items-center gap-2">
            Documentation center
          </button>
        </div>
      </div>
    </aside>
  );
};

/**
 * 2. REFINED STATUS BADGE
 */
const Status = ({ value }) => {
  const map = {
    Draft: "bg-slate-100 text-slate-600",
    Sent: "bg-blue-50 text-blue-600",
    Confirmed: "bg-emerald-50 text-emerald-600",
  };

  return (
    <span className={`px-2.5 py-1 rounded-lg text-[11px] font-bold tracking-wide uppercase ${map[value]}`}>
      {value}
    </span>
  );
};

/**
 * 3. MAIN APPLICATION VIEW
 */
export default function App() {
  const [activeTab, setActiveTab] = useState("sales");
  const [selected, setSelected] = useState([]);

  const records = [
    {
      id: "S00061",
      customer: "Blue Ocean Pvt Ltd",
      email: "billing@blueocean.com",
      date: "08 Jan 2026",
      total: "₹ 1,20,000",
      status: "Draft",
    },
    {
      id: "S00060",
      customer: "Skyline Builders",
      email: "orders@skyline.build",
      date: "06 Jan 2026",
      total: "₹ 85,400",
      status: "Sent",
    },
    {
      id: "S00059",
      customer: "Green Homes",
      email: "contact@greenhomes.in",
      date: "02 Jan 2026",
      total: "₹ 2,45,000",
      status: "Confirmed",
    },
    {
      id: "S00058",
      customer: "Apex Tech Solutions",
      email: "finance@apextech.co",
      date: "01 Jan 2026",
      total: "₹ 42,000",
      status: "Confirmed",
    },
  ];

  const toggle = (id) =>
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );

  return (
    <div className="flex h-screen bg-[#FDFDFD] text-slate-900 font-sans antialiased overflow-hidden">
      {/* SIDEBAR */}
      <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />

      <main className="flex-1 flex flex-col min-w-0">
        {/* TOP HEADER */}
        <header className="h-16 bg-white/80 backdrop-blur-md border-b border-slate-100 px-8 flex items-center justify-between sticky top-0 z-10 shrink-0">
          <div className="flex items-center gap-4">
            <h1 className="text-xl font-bold tracking-tight capitalize">{activeTab}</h1>
            <div className="h-4 w-[1px] bg-slate-200 hidden md:block" />
            <div className="hidden md:flex items-center gap-1 text-slate-400 text-sm">
              <span className="hover:text-slate-600 cursor-pointer">Nexus</span>
              <span className="text-slate-300">/</span>
              <span className="text-slate-900 font-medium capitalize">{activeTab}</span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="relative group">
              <Search
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-500 transition-colors"
              />
              <input
                placeholder="Search anything..."
                className="pl-10 pr-4 py-2 bg-slate-50 border-transparent rounded-xl text-sm w-64 focus:bg-white focus:ring-2 focus:ring-indigo-100 focus:outline-none transition-all duration-200"
              />
            </div>
            <button className="relative p-2 text-slate-400 hover:text-slate-600 transition-colors">
              <Bell size={20} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
            <div className="w-8 h-8 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center cursor-pointer">
              <span className="text-[10px] font-bold">JD</span>
            </div>
          </div>
        </header>

        {/* CONTENT AREA */}
        <div className="flex-1 overflow-auto p-8 space-y-6">
          
          {/* ACTION TOOLBAR */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <button className="flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-xl text-sm font-semibold hover:bg-slate-50 transition-colors">
                <Filter size={16} className="text-slate-500" />
                Filters
                <ChevronDown size={14} className="text-slate-400" />
              </button>
              <button className="flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-xl text-sm font-semibold hover:bg-slate-50 transition-colors">
                <Calendar size={16} className="text-slate-500" />
                Date Range
              </button>
              <div className="h-8 w-[1px] bg-slate-100 mx-2" />
              <button className="p-2 text-slate-400 hover:text-slate-600 transition-colors">
                <Download size={18} />
              </button>
            </div>

            <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-xl text-sm font-bold flex items-center gap-2 shadow-lg shadow-indigo-200 transition-all active:scale-95">
              <Plus size={18} />
              New {activeTab.slice(0, -1) || 'Entry'}
            </button>
          </div>

          {/* DATA TABLE */}
          <div className="bg-white border border-slate-100 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.02)] overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50/50 border-b border-slate-100">
                    <th className="px-6 py-4 w-12 text-center">
                      <input 
                        type="checkbox" 
                        className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                        checked={selected.length === records.length}
                        onChange={() => {
                          if (selected.length === records.length) setSelected([]);
                          else setSelected(records.map(r => r.id));
                        }}
                      />
                    </th>
                    <th className="px-6 py-4 text-[11px] font-black text-slate-400 uppercase tracking-widest">ID</th>
                    <th className="px-6 py-4 text-[11px] font-black text-slate-400 uppercase tracking-widest">Details</th>
                    <th className="px-6 py-4 text-[11px] font-black text-slate-400 uppercase tracking-widest">Date</th>
                    <th className="px-6 py-4 text-[11px] font-black text-slate-400 uppercase tracking-widest text-right">Amount</th>
                    <th className="px-6 py-4 text-[11px] font-black text-slate-400 uppercase tracking-widest text-center">Status</th>
                    <th className="px-6 py-4 w-12"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {records.map((r) => (
                    <tr
                      key={r.id}
                      className={`group transition-colors duration-150 ${selected.includes(r.id) ? 'bg-indigo-50/30' : 'hover:bg-slate-50/80'}`}
                    >
                      <td className="px-6 py-4 text-center">
                        <input
                          type="checkbox"
                          className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                          checked={selected.includes(r.id)}
                          onChange={() => toggle(r.id)}
                        />
                      </td>
                      <td className="px-6 py-4">
                        <span className="font-bold text-slate-900">{r.id}</span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex flex-col">
                          <span className="font-semibold text-sm text-slate-900">{r.customer}</span>
                          <span className="text-[11px] text-slate-400">{r.email}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-sm text-slate-600">{r.date}</span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <span className="font-black text-sm text-slate-900 tracking-tight">{r.total}</span>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <Status value={r.status} />
                      </td>
                      <td className="px-6 py-4 text-center">
                        <button className="p-1.5 text-slate-300 hover:text-slate-600 hover:bg-white rounded-lg transition-all">
                          <MoreHorizontal size={18} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* PAGINATION */}
            <div className="px-6 py-4 bg-slate-50/30 border-t border-slate-50 flex items-center justify-between">
              <span className="text-xs text-slate-500 font-medium">Showing {records.length} results</span>
              <div className="flex items-center gap-2">
                <button className="px-3 py-1.5 text-xs font-bold text-slate-400 cursor-not-allowed">Previous</button>
                <div className="flex items-center gap-1">
                  <button className="w-7 h-7 flex items-center justify-center rounded-lg bg-indigo-600 text-white text-xs font-bold">1</button>
                </div>
                <button className="px-3 py-1.5 text-xs font-bold text-slate-600 hover:text-indigo-600">Next</button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}