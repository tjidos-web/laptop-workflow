
import React, { useState } from 'react';
import { WorkflowConfig, DeptMapping } from '../types';

interface RequestPortalProps {
  config: WorkflowConfig;
  mappings: DeptMapping[];
  isPublic?: boolean;
}

const RequestPortal: React.FC<RequestPortalProps> = ({ config, mappings, isPublic = false }) => {
  const [formData, setFormData] = useState({
    name: '',
    position: '',
    reason: '',
    department: mappings[0]?.department || '',
    manager: '',
    email: '',
  });

  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [showCopyNotice, setShowCopyNotice] = useState(false);

  const copyPublicLink = () => {
    try {
      // Create a clean URL for sharing
      // If we are on GitHub Pages, the origin + pathname is the correct base
      let baseUrl = window.location.origin + window.location.pathname;
      
      // Ensure the URL doesn't end with a filename if it's index.html
      baseUrl = baseUrl.replace(/index\.html$/, '');
      if (!baseUrl.endsWith('/')) baseUrl += '/';

      const publicUrl = `${baseUrl}?mode=public`;
      
      navigator.clipboard.writeText(publicUrl);
      setShowCopyNotice(true);
      setTimeout(() => setShowCopyNotice(false), 3000);
    } catch (err) {
      alert("Please manually copy the URL from your browser and add '?mode=public' at the end.");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!config.scriptUrl || config.scriptUrl.includes('...')) {
      setErrorMessage("System Connection Error: The Admin has not provided a valid Script URL in Configuration.");
      setStatus('error');
      return;
    }

    setStatus('submitting');
    try {
      // GAS doPost requires 'no-cors' for opaque submission
      await fetch(config.scriptUrl, {
        method: 'POST',
        mode: 'no-cors', 
        cache: 'no-cache',
        body: JSON.stringify(formData),
      });

      setStatus('success');
      setFormData({ 
        name: '', 
        position: '', 
        reason: '', 
        department: mappings[0]?.department || '', 
        manager: '', 
        email: '' 
      });
    } catch (err) {
      setErrorMessage("Network Failure: Could not reach the automation server. Check your internet connection.");
      setStatus('error');
    }
  };

  if (status === 'success') {
    return (
      <div className="bg-white p-12 rounded-3xl shadow-xl border border-slate-200 text-center max-w-2xl mx-auto animate-fade-in">
        <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h2 className="text-3xl font-black text-slate-800 mb-2">Submission Successful</h2>
        <p className="text-slate-500 mb-8 leading-relaxed">
          The request for <strong>{config.companyName}</strong> has been logged in the master database.<br/>
          An automated approval email has been dispatched to the Business Unit Head.
        </p>
        <button 
          onClick={() => setStatus('idle')}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3 rounded-xl font-bold transition-all shadow-lg active:scale-95"
        >
          Submit Another Request
        </button>
      </div>
    );
  }

  return (
    <div className="w-full max-w-3xl mx-auto">
      {!isPublic && (
        <div className="mb-6 bg-indigo-600 p-6 rounded-3xl shadow-lg text-white flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
              </svg>
            </div>
            <div>
              <h4 className="font-black uppercase tracking-tighter">Share this Portal</h4>
              <p className="text-indigo-100 text-xs">Send the link below to your HR team.</p>
            </div>
          </div>
          <button 
            onClick={copyPublicLink}
            className="w-full md:w-auto bg-white text-indigo-700 px-6 py-3 rounded-xl font-black text-sm hover:bg-indigo-50 transition-all shadow-md flex items-center justify-center space-x-2"
          >
            <span>{showCopyNotice ? 'Copied to Clipboard!' : 'Copy HR Link'}</span>
          </button>
        </div>
      )}

      <div className="bg-white rounded-3xl shadow-xl border border-slate-200 overflow-hidden">
        <div className="bg-slate-800 p-8 text-white relative">
          <div className="absolute top-0 right-0 p-8 opacity-10">
            <svg className="w-16 h-16" fill="currentColor" viewBox="0 0 24 24">
              <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 14H4V6h16v12z" />
            </svg>
          </div>
          <h2 className="text-2xl font-black mb-1">Laptop Request Form</h2>
          <p className="text-slate-400 text-xs font-bold uppercase tracking-widest">{config.companyName}</p>
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Full Legal Name</label>
              <input 
                required
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all outline-none"
                placeholder="Juan Dela Cruz"
                value={formData.name}
                onChange={e => setFormData({...formData, name: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Company Email</label>
              <input 
                required
                type="email"
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all outline-none"
                placeholder="juan@pycfoods.com"
                value={formData.email}
                onChange={e => setFormData({...formData, email: e.target.value})}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Job Position</label>
              <input 
                required
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all outline-none"
                placeholder="Operations Manager"
                value={formData.position}
                onChange={e => setFormData({...formData, position: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Cost Center / Dept</label>
              <select 
                required
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all outline-none appearance-none"
                value={formData.department}
                onChange={e => setFormData({...formData, department: e.target.value})}
              >
                {mappings.map(m => (
                  <option key={m.department} value={m.department}>{m.department}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Direct Manager / Approver</label>
            <input 
              required
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all outline-none"
              placeholder="Full name of reporting manager"
              value={formData.manager}
              onChange={e => setFormData({...formData, manager: e.target.value})}
            />
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Business Justification</label>
            <textarea 
              required
              rows={3}
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all outline-none resize-none"
              placeholder="e.g. New hire starting Monday, or Hardware replacement"
              value={formData.reason}
              onChange={e => setFormData({...formData, reason: e.target.value})}
            />
          </div>

          {status === 'error' && (
            <div className="p-5 bg-rose-50 border border-rose-100 rounded-2xl text-rose-600 text-sm">
              <div className="flex items-center space-x-2 mb-1">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className="font-black">Submission Error</span>
              </div>
              <p className="opacity-80 font-medium">{errorMessage}</p>
            </div>
          )}

          <button 
            type="submit"
            disabled={status === 'submitting'}
            className={`w-full py-4 rounded-2xl font-black text-lg transition-all shadow-xl flex items-center justify-center space-x-2 ${
              status === 'submitting' 
              ? 'bg-slate-100 text-slate-400 cursor-not-allowed' 
              : 'bg-indigo-600 hover:bg-indigo-700 text-white transform active:scale-[0.98]'
            }`}
          >
            {status === 'submitting' ? (
              <div className="flex items-center space-x-3">
                <svg className="animate-spin h-5 w-5 text-indigo-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <span>Synchronizing...</span>
              </div>
            ) : (
              <span>Submit Application</span>
            )}
          </button>
        </form>
      </div>

      <div className="mt-8 flex justify-center items-center space-x-4 text-slate-300">
        <div className="font-bold text-[10px] uppercase tracking-[0.2em]">{config.companyName} Internal Use Only</div>
        <div className="w-1.5 h-1.5 bg-slate-200 rounded-full"></div>
        <div className="font-bold text-[10px] uppercase tracking-[0.2em]">Procurement Protocol v2.1</div>
      </div>
    </div>
  );
};

export default RequestPortal;
