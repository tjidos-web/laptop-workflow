
import React, { useState } from 'react';
import { WorkflowConfig, DeptMapping } from '../types';

interface SetupFormProps {
  config: WorkflowConfig;
  setConfig: React.Dispatch<React.SetStateAction<WorkflowConfig>>;
  mappings: DeptMapping[];
  setMappings: React.Dispatch<React.SetStateAction<DeptMapping[]>>;
}

const SetupForm: React.FC<SetupFormProps> = ({ config, setConfig, mappings, setMappings }) => {
  const [newMapping, setNewMapping] = useState<DeptMapping>({ department: '', buhName: '', buhEmail: '' });

  const handleConfigChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setConfig(prev => ({ ...prev, [name]: value }));
  };

  const addMapping = () => {
    if (newMapping.department && newMapping.buhEmail) {
      setMappings(prev => [...prev, newMapping]);
      setNewMapping({ department: '', buhName: '', buhEmail: '' });
    }
  };

  const removeMapping = (index: number) => {
    setMappings(prev => prev.filter((_, i) => i !== index));
  };

  const isUrlMissing = !config.scriptUrl || config.scriptUrl.includes('...');

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Script Connection Section */}
      <div className={`p-8 rounded-3xl border-2 transition-all ${isUrlMissing ? 'bg-indigo-50 border-indigo-200 ring-4 ring-indigo-500/10' : 'bg-white border-slate-200 shadow-sm'}`}>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
          <div>
            <h2 className="text-2xl font-black text-slate-800">System Connection</h2>
            <p className="text-slate-500 text-sm">This URL links the UI to your Google Apps Script backend.</p>
          </div>
          {isUrlMissing && (
            <div className="bg-indigo-600 text-white px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider animate-pulse">
              Paste URL Below
            </div>
          )}
        </div>

        <div className="space-y-4">
          <label className="block text-xs font-black text-slate-400 uppercase tracking-widest">Google Apps Script Web App URL</label>
          <div className="relative">
            <input 
              name="scriptUrl"
              placeholder="https://script.google.com/macros/s/.../exec"
              value={config.scriptUrl}
              onChange={handleConfigChange}
              className={`w-full px-6 py-4 rounded-2xl text-sm font-mono focus:ring-4 transition-all outline-none ${
                isUrlMissing 
                ? 'bg-white border-2 border-indigo-400 focus:ring-indigo-500/20' 
                : 'bg-slate-50 border border-slate-200 focus:ring-indigo-500/10'
              }`}
            />
            {isUrlMissing && (
              <div className="absolute right-4 top-1/2 -translate-y-1/2 text-indigo-400">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
            )}
          </div>
          <p className="text-[11px] text-slate-400">
            <strong>Hint:</strong> After deploying your script as a Web App in Google, copy the URL and paste it here. Make sure "Who has access" is set to "Anyone".
          </p>
        </div>
      </div>

      <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
        <h2 className="text-xl font-black text-slate-800 mb-6">Environment Emails</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Company Name</label>
              <input 
                name="companyName"
                value={config.companyName}
                onChange={handleConfigChange}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:bg-white outline-none transition-all"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">CFO Email Address</label>
              <input 
                name="cfoEmail"
                value={config.cfoEmail}
                onChange={handleConfigChange}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:bg-white outline-none transition-all"
              />
            </div>
          </div>
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">IT Support Email</label>
              <input 
                name="itEmail"
                value={config.itEmail}
                onChange={handleConfigChange}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:bg-white outline-none transition-all"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">HR Admin Email</label>
              <input 
                name="hrEmail"
                value={config.hrEmail}
                onChange={handleConfigChange}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:bg-white outline-none transition-all"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
        <h2 className="text-xl font-black text-slate-800 mb-6">Department BUH Mapping</h2>
        
        <div className="overflow-x-auto mb-6">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                <th className="px-4 py-4 text-xs font-black text-slate-400 uppercase tracking-widest">Department</th>
                <th className="px-4 py-4 text-xs font-black text-slate-400 uppercase tracking-widest">BUH Name</th>
                <th className="px-4 py-4 text-xs font-black text-slate-400 uppercase tracking-widest">BUH Email</th>
                <th className="px-4 py-4 text-xs font-black text-slate-400 uppercase tracking-widest">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {mappings.map((m, i) => (
                <tr key={i} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-4 py-4 text-sm text-slate-700 font-bold">{m.department}</td>
                  <td className="px-4 py-4 text-sm text-slate-600">{m.buhName}</td>
                  <td className="px-4 py-4 text-sm text-slate-600">{m.buhEmail}</td>
                  <td className="px-4 py-4">
                    <button onClick={() => removeMapping(i)} className="text-rose-500 hover:text-rose-700 text-xs font-black uppercase tracking-widest">Delete</button>
                  </td>
                </tr>
              ))}
              <tr className="bg-indigo-50/20">
                <td className="px-4 py-3">
                  <input 
                    placeholder="e.g. Finance"
                    value={newMapping.department}
                    onChange={(e) => setNewMapping(prev => ({ ...prev, department: e.target.value }))}
                    className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </td>
                <td className="px-4 py-3">
                  <input 
                    placeholder="e.g. John Doe"
                    value={newMapping.buhName}
                    onChange={(e) => setNewMapping(prev => ({ ...prev, buhName: e.target.value }))}
                    className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </td>
                <td className="px-4 py-3">
                  <input 
                    placeholder="e.g. john@company.com"
                    value={newMapping.buhEmail}
                    onChange={(e) => setNewMapping(prev => ({ ...prev, buhEmail: e.target.value }))}
                    className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </td>
                <td className="px-4 py-3">
                  <button 
                    onClick={addMapping}
                    className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-xs font-black uppercase tracking-wider shadow-lg hover:bg-indigo-700 transition-all"
                  >
                    Add
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default SetupForm;
