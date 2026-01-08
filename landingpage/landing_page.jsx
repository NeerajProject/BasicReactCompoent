import React, { useState, useEffect } from "react";
import { 
  LayoutGrid, 
  Search, 
  Settings, 
  Bell, 
  User, 
  ShoppingBag, 
  Users, 
  BarChart2, 
  Package, 
  CreditCard, 
  Calendar, 
  FileText, 
  Truck, 
  Target, 
  Clock, 
  Briefcase, 
  Zap, 
  MoreHorizontal, 
  Plus,
  ArrowLeft,
  ChevronRight,
  Filter,
  Download,
  Menu
} from "lucide-react";

/* -------------------- MOCK DATA -------------------- */
const APPS_CONFIG = [
  { id: "sales", name: "Sales", icon: ShoppingBag, color: "bg-indigo-600", desc: "Quotations & Orders" },
  { id: "crm", name: "CRM", icon: Target, color: "bg-blue-600", desc: "Pipeline & Leads" },
  { id: "inventory", name: "Inventory", icon: Package, color: "bg-sky-600", desc: "Stock & Logistics" },
  { id: "accounting", name: "Accounting", icon: CreditCard, color: "bg-emerald-600", desc: "Invoices & Payments" },
  { id: "projects", name: "Project", icon: Briefcase, color: "bg-cyan-600", desc: "Tasks & Planning" },
  { id: "employees", name: "Employees", icon: Users, color: "bg-teal-600", desc: "Human Resources" },
];

/* -------------------- COMPONENTS -------------------- */

const Navbar = ({ currentPath, onNavigate }) => (
  <nav className="h-12 bg-[#714B67] flex items-center justify-between px-4 text-white shadow-md shrink-0 z-50">
    <div className="flex items-center gap-4 h-full">
      <button 
        onClick={() => onNavigate('dashboard')}
        className="h-full px-3 hover:bg-white/10 flex items-center transition-colors"
      >
        <LayoutGrid size={20} fill="currentColor" />
      </button>
      <div className="flex items-center gap-2 text-sm font-semibold overflow-hidden">
        <span className="cursor-pointer hover:underline opacity-80" onClick={() => onNavigate('dashboard')}>NexusOS</span>
        {currentPath !== 'dashboard' && (
          <>
            <ChevronRight size={14} className="opacity-50 shrink-0" />
            <span className="truncate">{currentPath.charAt(0).toUpperCase() + currentPath.slice(1)}</span>
          </>
        )}
      </div>
    </div>

    <div className="flex items-center gap-1 h-full">
      <div className="hidden sm:flex items-center px-3 h-full hover:bg-white/10 transition-colors cursor-pointer">
        <Bell size={18} />
      </div>
      <div className="flex items-center px-3 h-full hover:bg-white/10 transition-colors cursor-pointer">
        <Settings size={18} />
      </div>
      <div className="flex items-center gap-2 pl-3 h-full border-l border-white/10 ml-2">
        <div className="w-7 h-7 bg-white/20 rounded-md flex items-center justify-center">
          <User size={16} />
        </div>
      </div>
    </div>
  </nav>
);

const AppLauncher = ({ onNavigate }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [isSearching, setIsSearching] = useState(false);

  const filteredApps = APPS_CONFIG.filter((a) =>
    a.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="flex-1 flex flex-col p-6 md:p-12 overflow-y-auto bg-slate-50">
      <div className="max-w-6xl mx-auto w-full">
        {/* Search Bar */}
        <div className="max-w-xl mx-auto mb-16 relative">
          <div className={`flex items-center bg-white rounded-xl shadow-xl border px-4 py-4 transition-all ${isSearching ? 'ring-4 ring-indigo-500/10 border-indigo-500' : 'border-slate-200'}`}>
            <Search className="text-slate-400 mr-3" size={22} />
            <input
              placeholder="Search apps..."
              className="w-full bg-transparent outline-none text-xl font-medium text-slate-700"
              onFocus={() => setIsSearching(true)}
              onBlur={() => setTimeout(() => setIsSearching(false), 200)}
              onChange={(e) => setSearchTerm(e.target.value)}
              autoFocus
            />
          </div>

          {searchTerm && isSearching && (
            <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-2xl border border-slate-100 p-2 z-50">
              {filteredApps.map((app) => (
                <div
                  key={app.id}
                  onClick={() => onNavigate(app.id)}
                  className="flex items-center gap-3 p-3 hover:bg-slate-50 rounded-lg cursor-pointer transition-colors"
                >
                  <div className={`${app.color} w-8 h-8 rounded flex items-center justify-center text-white`}>
                    <app.icon size={14} />
                  </div>
                  <span className="font-bold text-slate-700">{app.name}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-10">
          {filteredApps.map((app) => (
            <div key={app.id} className="group flex flex-col items-center">
              <div className="relative mb-3">
                <div
                  onClick={() => onNavigate(app.id)}
                  className={`${app.color} w-24 h-24 rounded-[1.8rem] flex items-center justify-center text-white shadow-lg cursor-pointer transition-all duration-300 group-hover:scale-110 group-hover:shadow-indigo-200 group-hover:shadow-2xl`}
                >
                  <app.icon size={42} strokeWidth={1.5} />
                </div>
                <button
                  onClick={(e) => { e.stopPropagation(); onNavigate(`${app.id}-create`); }}
                  className="absolute -top-1 -right-1 w-8 h-8 bg-white rounded-full shadow-lg flex items-center justify-center opacity-0 group-hover:opacity-100 hover:bg-indigo-600 hover:text-white transition-all transform hover:scale-110"
                >
                  <Plus size={16} />
                </button>
              </div>
              <span className="text-sm font-bold text-slate-700">{app.name}</span>
              <span className="text-[11px] text-slate-400 font-medium">{app.desc}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const ModulePage = ({ app, view, onNavigate }) => {
  const isCreate = view === 'create';

  return (
    <div className="flex-1 flex overflow-hidden bg-white">
      {/* Sidebar - Classic ERP Style */}
      <aside className="w-64 bg-slate-50 border-r border-slate-200 hidden md:flex flex-col">
        <div className="p-4 border-b border-slate-200">
          <button 
            onClick={() => onNavigate(`${app.id}-create`)}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white rounded-md py-2 px-4 text-sm font-bold flex items-center justify-center gap-2 transition-colors shadow-sm"
          >
            <Plus size={16} /> New {app.name}
          </button>
        </div>
        <div className="flex-1 py-4 overflow-y-auto">
          <div className="px-4 text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-2">Operations</div>
          <div className="space-y-0.5">
            {['Quotations', 'Orders', 'To Invoice', 'Products'].map(item => (
              <div key={item} className="px-4 py-2 text-sm text-slate-600 hover:bg-slate-200 cursor-pointer font-medium flex items-center justify-between group">
                {item}
                <span className="bg-slate-200 text-slate-500 text-[10px] px-1.5 py-0.5 rounded group-hover:bg-white">12</span>
              </div>
            ))}
          </div>
          <div className="px-4 text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-2 mt-6">Reporting</div>
          <div className="px-4 py-2 text-sm text-slate-600 hover:bg-slate-200 cursor-pointer font-medium">Analytics</div>
          <div className="px-4 py-2 text-sm text-slate-600 hover:bg-slate-200 cursor-pointer font-medium">Forecast</div>
        </div>
      </aside>

      {/* Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Control Panel */}
        <header className="h-14 border-b border-slate-200 bg-white flex items-center justify-between px-4 shrink-0">
          <div className="flex items-center gap-4">
            <h1 className="text-lg font-bold text-slate-800">{isCreate ? `Create ${app.name}` : app.name}</h1>
            <div className="flex items-center bg-slate-100 rounded-md p-0.5">
              <button className="px-3 py-1 text-xs font-bold bg-white rounded shadow-sm text-slate-700">List</button>
              <button className="px-3 py-1 text-xs font-bold text-slate-500 hover:text-slate-700">Kanban</button>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="relative hidden sm:block">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input placeholder="Search..." className="pl-9 pr-4 py-1.5 bg-slate-50 border border-slate-200 rounded-md text-sm w-48 focus:w-64 focus:ring-2 focus:ring-indigo-500/20 transition-all outline-none" />
            </div>
            <button className="p-2 text-slate-500 hover:bg-slate-100 rounded-md"><Filter size={18} /></button>
            <button className="p-2 text-slate-500 hover:bg-slate-100 rounded-md"><Download size={18} /></button>
          </div>
        </header>

        {/* View Content */}
        <main className="flex-1 overflow-auto p-6">
          {isCreate ? (
            <div className="max-w-4xl bg-white border border-slate-200 rounded-lg shadow-sm p-8 mx-auto">
              <div className="mb-8">
                <label className="text-[11px] font-bold text-slate-400 uppercase">Customer</label>
                <input className="w-full text-2xl font-bold border-b-2 border-slate-100 focus:border-indigo-600 outline-none pb-2 placeholder:text-slate-200" placeholder="New Company Name..." />
              </div>
              <div className="grid grid-cols-2 gap-8">
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-500 mb-1">Expiration Date</label>
                    <input type="date" className="w-full border border-slate-200 rounded-md px-3 py-2 text-sm" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-500 mb-1">Pricelist</label>
                    <select className="w-full border border-slate-200 rounded-md px-3 py-2 text-sm">
                      <option>Public Pricelist (USD)</option>
                      <option>EUR Wholesale</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-500 mb-1">Payment Terms</label>
                    <select className="w-full border border-slate-200 rounded-md px-3 py-2 text-sm">
                      <option>Immediate Payment</option>
                      <option>15 Days</option>
                      <option>30 Days</option>
                    </select>
                  </div>
                </div>
              </div>
              <div className="mt-12 flex gap-3">
                <button onClick={() => onNavigate(app.id)} className="bg-indigo-600 text-white px-6 py-2 rounded font-bold text-sm shadow-md hover:bg-indigo-700 transition-colors">Save</button>
                <button onClick={() => onNavigate(app.id)} className="bg-white border border-slate-200 text-slate-600 px-6 py-2 rounded font-bold text-sm hover:bg-slate-50 transition-colors">Discard</button>
              </div>
            </div>
          ) : (
            <div className="bg-white border border-slate-200 rounded-lg shadow-sm overflow-hidden">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 border-b border-slate-200 text-[11px] font-bold text-slate-500 uppercase">
                  <tr>
                    <th className="px-4 py-3">Reference</th>
                    <th className="px-4 py-3">Creation Date</th>
                    <th className="px-4 py-3">Customer</th>
                    <th className="px-4 py-3">Salesperson</th>
                    <th className="px-4 py-3 text-right">Total</th>
                    <th className="px-4 py-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {[...Array(8)].map((_, i) => (
                    <tr key={i} className="hover:bg-slate-50 cursor-pointer transition-colors group">
                      <td className="px-4 py-4 font-bold text-indigo-600">S0000{i + 1}</td>
                      <td className="px-4 py-4 text-slate-500">2023-10-1{i}</td>
                      <td className="px-4 py-4 font-medium text-slate-700">Azure Interior</td>
                      <td className="px-4 py-4 text-slate-500">Mitchell Admin</td>
                      <td className="px-4 py-4 text-right font-bold">$ {(Math.random() * 1000).toFixed(2)}</td>
                      <td className="px-4 py-4">
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${i % 3 === 0 ? 'bg-emerald-100 text-emerald-700' : 'bg-blue-100 text-blue-700'}`}>
                          {i % 3 === 0 ? 'Fully Invoiced' : 'Sales Order'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

/* -------------------- MAIN APP -------------------- */
export default function App() {
  const [currentPath, setCurrentPath] = useState("dashboard");

  // Router logic simulation
  const renderContent = () => {
    if (currentPath === "dashboard") {
      return <AppLauncher onNavigate={setCurrentPath} />;
    }

    const [appId, action] = currentPath.split("-");
    const app = APPS_CONFIG.find(a => a.id === appId);

    if (app) {
      return <ModulePage app={app} view={action || 'list'} onNavigate={setCurrentPath} />;
    }

    return <div className="p-10">404 - Not Found</div>;
  };

  return (
    <div className="h-screen flex flex-col font-sans selection:bg-indigo-100 text-slate-900 overflow-hidden">
      
      {renderContent()}

      <footer className="h-7 bg-white border-t border-slate-200 flex items-center justify-between px-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest shrink-0">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5 text-emerald-600">
            <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></span>
            Connected
          </div>
          <div className="opacity-30">|</div>
          <div>Nexus_v16_Enterprise</div>
        </div>
        <div className="flex items-center gap-3">
          <Clock size={10} /> 12:44 PM
          <div className="opacity-30">|</div>
          <MoreHorizontal size={14} className="cursor-pointer hover:text-slate-600" />
        </div>
      </footer>
    </div>
  );
}