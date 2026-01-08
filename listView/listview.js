import React, { useState, useEffect, useCallback, useMemo } from "react";
import { 
  Search, Filter, Layers, ChevronDown, ChevronRight, 
  Plus, X, Check, Database, Info, Loader2, Server, 
  Globe, Cpu, ChevronLeft, Save, AlertCircle
} from "lucide-react";

/**
 * SIMULATED REMOTE API WITH PERSISTENCE
 */
let DATABASE_MOCK = [
  { id: 1, name: "Cloud Infrastructure", lead: "Sarah", priority: "High", status: "Active", budget: 85000 },
  { id: 2, name: "Customer Portal", lead: "Mike", priority: "Medium", status: "Active", budget: 12000 },
  { id: 3, name: "Legacy Migration", lead: "Sarah", priority: "High", status: "Archived", budget: 45000 },
  { id: 4, name: "Security Audit", lead: "Anna", priority: "Low", status: "Active", budget: 8000 },
  { id: 5, name: "Mobile App v2", lead: "Mike", priority: "Medium", status: "Inactive", budget: 31000 },
  { id: 6, name: "Data Warehouse", lead: "Anna", priority: "High", status: "Active", budget: 55000 },
  { id: 7, name: "AI Integration", lead: "Sarah", priority: "High", status: "Active", budget: 92000 },
  { id: 8, name: "HR Dashboard", lead: "Mike", priority: "Low", status: "Active", budget: 15000 },
];

const api = {
  fetchData: async (queryParams) => {
    await new Promise(resolve => setTimeout(resolve, 500));
    const { search, filters, groupBy, page = 1, limit = 5 } = queryParams;

    let result = [...DATABASE_MOCK];

    // Filtering
    if (search) {
      const q = search.toLowerCase();
      result = result.filter(item => item.name.toLowerCase().includes(q));
    }
    filters.forEach(f => {
      result = result.filter(item => item[f.key] === f.value);
    });

    const totalCount = result.length;
    const totalPages = Math.ceil(totalCount / limit);

    // Grouping skips pagination logic for simplicity in this demo
    if (groupBy) {
      const grouped = result.reduce((acc, item) => {
        const val = item[groupBy] || "Unassigned";
        if (!acc[val]) acc[val] = [];
        acc[val].push(item);
        return acc;
      }, {});
      return { data: grouped, isGrouped: true, count: totalCount, totalPages };
    }

    // Pagination
    const start = (page - 1) * limit;
    const paginatedData = result.slice(start, start + limit);

    return { 
      data: paginatedData, 
      isGrouped: false, 
      count: totalCount,
      totalPages,
      currentPage: page
    };
  },

  createRecord: async (record) => {
    await new Promise(resolve => setTimeout(resolve, 800));
    const newRecord = { ...record, id: Date.now(), budget: Number(record.budget) };
    DATABASE_MOCK = [newRecord, ...DATABASE_MOCK];
    return newRecord;
  }
};

/**
 * CREATE MODAL COMPONENT
 */
const CreateModal = ({ isOpen, onClose, onSave, isSaving }) => {
  const [formData, setFormData] = useState({ name: "", lead: "Sarah", priority: "Medium", status: "Active", budget: "" });

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden border border-slate-200">
        <div className="px-8 py-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
          <h2 className="text-xl font-bold text-slate-800">New Database Entry</h2>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600"><X size={20}/></button>
        </div>
        <div className="p-8 space-y-5">
          <div>
            <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Project Name</label>
            <input 
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
              placeholder="Enter asset title..."
              value={formData.name}
              onChange={e => setFormData({...formData, name: e.target.value})}
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Lead</label>
              <select 
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none"
                value={formData.lead}
                onChange={e => setFormData({...formData, lead: e.target.value})}
              >
                <option>Sarah</option><option>Mike</option><option>Anna</option>
              </select>
            </div>
            <div>
              <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Priority</label>
              <select 
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none"
                value={formData.priority}
                onChange={e => setFormData({...formData, priority: e.target.value})}
              >
                <option>High</option><option>Medium</option><option>Low</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Budget Allocation ($)</label>
            <input 
              type="number"
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none"
              placeholder="0.00"
              value={formData.budget}
              onChange={e => setFormData({...formData, budget: e.target.value})}
            />
          </div>
        </div>
        <div className="px-8 py-6 bg-slate-50/50 border-t border-slate-100 flex gap-3">
          <button 
            disabled={isSaving}
            onClick={() => onSave(formData)}
            className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 rounded-xl shadow-lg shadow-indigo-200 transition-all flex items-center justify-center gap-2"
          >
            {isSaving ? <Loader2 size={18} className="animate-spin" /> : <Save size={18} />}
            {isSaving ? "Syncing..." : "Commit to DB"}
          </button>
        </div>
      </div>
    </div>
  );
};

/**
 * PRESENTATIONAL VIEW
 */
const DynamicListView = ({ 
  data, 
  isLoading, 
  config, 
  onParamsChange,
  onCreate
}) => {
  const [params, setParams] = useState({ search: "", filters: [], groupBy: null, page: 1 });
  const [activeMenu, setActiveMenu] = useState(null);
  const [expandedGroups, setExpandedGroups] = useState({});

  useEffect(() => {
    onParamsChange(params);
  }, [params, onParamsChange]);

  const updateParam = (key, val) => setParams(prev => ({ ...prev, [key]: val, page: key === 'page' ? val : 1 }));

  return (
    <div className="flex flex-col h-screen bg-[#f8fafc] text-slate-900 font-sans">
      <header className="bg-white border-b border-slate-200 px-8 py-5">
        <div className="flex items-center justify-between gap-8 max-w-7xl mx-auto">
          <div className="flex items-center gap-4">
            <div className="bg-indigo-600 p-2.5 rounded-xl text-white"><Globe size={22} /></div>
            <div>
              <h1 className="text-xl font-bold text-slate-800">{config.title}</h1>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Master System Registry</span>
            </div>
          </div>

          <div className="flex-1 max-w-xl relative flex items-center gap-3">
            <div className="flex-1 flex items-center bg-slate-50 border border-slate-200 rounded-2xl px-4 py-2.5 focus-within:ring-2 focus-within:ring-indigo-500 transition-all">
              <Search size={18} className="text-slate-400 mr-2" />
              <input 
                className="bg-transparent outline-none text-sm w-full font-medium"
                placeholder="Search assets..."
                value={params.search}
                onChange={(e) => updateParam('search', e.target.value)}
              />
              <div className="flex items-center gap-2 ml-2 pl-3 border-l border-slate-200">
                <button onClick={() => setActiveMenu(activeMenu === 'f' ? null : 'f')} className={activeMenu === 'f' ? 'text-indigo-600' : 'text-slate-400'}><Filter size={18} /></button>
                <button onClick={() => setActiveMenu(activeMenu === 'g' ? null : 'g')} className={activeMenu === 'g' ? 'text-indigo-600' : 'text-slate-400'}><Layers size={18} /></button>
              </div>
            </div>
            <button 
              onClick={onCreate}
              className="bg-indigo-600 text-white p-2.5 rounded-2xl shadow-lg shadow-indigo-100 hover:scale-105 active:scale-95 transition-all"
            >
              <Plus size={22} />
            </button>
            
            {activeMenu && (
              <div className="absolute top-full left-0 right-12 mt-2 bg-white rounded-2xl shadow-xl border border-slate-100 z-50 py-2 ring-1 ring-black/5">
                {(activeMenu === 'f' ? config.filterOptions : config.groupOptions).map((opt) => (
                  <button
                    key={opt.label}
                    onClick={() => {
                      if (activeMenu === 'f') updateParam('filters', [...params.filters.filter(x => x.label !== opt.label), opt]);
                      else updateParam('groupBy', opt.key);
                      setActiveMenu(null);
                    }}
                    className="w-full text-left px-5 py-3 text-sm hover:bg-indigo-50 font-semibold text-slate-700 flex justify-between"
                  >
                    {opt.label} <Plus size={14} className="opacity-40" />
                  </button>
                ))}
                {(params.filters.length > 0 || params.groupBy) && (
                  <button onClick={() => { updateParam('filters', []); updateParam('groupBy', null); setActiveMenu(null); }} className="w-full text-center py-2 text-[10px] font-black text-rose-500 uppercase border-t mt-2">Clear All</button>
                )}
              </div>
            )}
          </div>

          <div className="flex items-center gap-4 bg-slate-50 p-1.5 rounded-2xl border border-slate-200">
             <div className="flex items-center gap-2 px-3">
                <span className="text-[11px] font-black text-slate-400">STATUS</span>
                <div className={`w-2 h-2 rounded-full ${isLoading ? 'bg-amber-400 animate-pulse' : 'bg-emerald-500'}`}></div>
             </div>
          </div>
        </div>
      </header>

      <main className="flex-1 overflow-auto p-8 relative">
        <div className="max-w-7xl mx-auto space-y-6">
          <div className={`bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden transition-opacity ${isLoading ? 'opacity-60' : 'opacity-100'}`}>
            <table className="w-full text-left">
              <thead className="bg-slate-50/50 border-b border-slate-100">
                <tr>
                  <th className="p-6 w-12 text-slate-400"><Database size={16}/></th>
                  {config.columns.map(col => (
                    <th key={col.key} className="p-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">{col.label}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {data.isGrouped ? (
                  Object.entries(data.data).map(([group, rows]) => (
                    <React.Fragment key={group}>
                      <tr className="bg-slate-50/30 cursor-pointer" onClick={() => setExpandedGroups(p => ({...p, [group]: !p[group]}))}>
                        <td className="p-6">{expandedGroups[group] ? <ChevronDown size={16}/> : <ChevronRight size={16}/>}</td>
                        <td colSpan={config.columns.length} className="p-6 text-sm font-bold text-slate-800">{group} ({rows.length})</td>
                      </tr>
                      {expandedGroups[group] && rows.map(row => <RowItem key={row.id} row={row} columns={config.columns} />)}
                    </React.Fragment>
                  ))
                ) : (
                  data.data.map(row => <RowItem key={row.id} row={row} columns={config.columns} />)
                )}
              </tbody>
            </table>
          </div>

          {/* PAGINATION FOOTER */}
          {!data.isGrouped && data.totalPages > 1 && (
            <div className="flex items-center justify-between px-2">
              <span className="text-xs font-bold text-slate-400">SHOWING {data.data.length} OF {data.count} ASSETS</span>
              <div className="flex items-center gap-2">
                <button 
                  disabled={params.page === 1}
                  onClick={() => updateParam('page', params.page - 1)}
                  className="p-2 bg-white border border-slate-200 rounded-xl disabled:opacity-30 hover:bg-slate-50 transition-colors"
                >
                  <ChevronLeft size={20} />
                </button>
                <div className="flex gap-1">
                  {[...Array(data.totalPages)].map((_, i) => (
                    <button 
                      key={i}
                      onClick={() => updateParam('page', i + 1)}
                      className={`w-10 h-10 rounded-xl font-bold text-sm transition-all ${params.page === i + 1 ? 'bg-indigo-600 text-white' : 'bg-white border border-slate-200 text-slate-600 hover:border-indigo-400'}`}
                    >
                      {i + 1}
                    </button>
                  ))}
                </div>
                <button 
                  disabled={params.page === data.totalPages}
                  onClick={() => updateParam('page', params.page + 1)}
                  className="p-2 bg-white border border-slate-200 rounded-xl disabled:opacity-30 hover:bg-slate-50 transition-colors"
                >
                  <ChevronRight size={20} />
                </button>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

const RowItem = ({ row, columns }) => (
  <tr className="hover:bg-indigo-50/20 group transition-colors">
    <td className="p-6 text-slate-200 group-hover:text-indigo-300"><Info size={16}/></td>
    {columns.map(col => (
      <td key={col.key} className="p-6 text-sm font-medium text-slate-600">
        {col.render ? col.render(row[col.key], row) : row[col.key]}
      </td>
    ))}
  </tr>
);

/**
 * APP ROOT
 */
export default function App() {
  const [data, setData] = useState({ data: [], isGrouped: false, count: 0, totalPages: 1 });
  const [loading, setLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [currentParams, setCurrentParams] = useState(null);

  const fetch = useCallback(async (params) => {
    setLoading(true);
    setCurrentParams(params);
    const res = await api.fetchData(params);
    setData(res);
    setLoading(false);
  }, []);

  const handleCreate = async (newRecord) => {
    setIsSaving(true);
    await api.createRecord(newRecord);
    setIsSaving(false);
    setIsModalOpen(false);
    // Refresh current view
    fetch(currentParams);
  };

  const CONFIG = {
    title: "Asset Ledger",
    columns: [
      { key: "name", label: "Project Title" },
      { key: "lead", label: "Lead" },
      { key: "priority", label: "Priority" },
      { key: "status", label: "Status" },
      { key: "budget", label: "Budget", render: (v) => `$${v.toLocaleString()}` }
    ],
    filterOptions: [
      { label: "Show Active", key: "status", value: "Active" },
      { label: "Show High Priority", key: "priority", value: "High" }
    ],
    groupOptions: [
      { label: "Group by Lead", key: "lead" },
      { label: "Group by Status", key: "status" }
    ]
  };

  return (
    <>
      <DynamicListView 
        data={data}
        isLoading={loading}
        config={CONFIG}
        onParamsChange={fetch}
        onCreate={() => setIsModalOpen(true)}
      />
    
    </>
  );
}