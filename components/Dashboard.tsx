
import React, { useState, useEffect } from 'react';
import { WorkflowConfig } from '../types';

interface DashboardProps {
  config: WorkflowConfig;
}

interface RequestRecord {
  id: number;
  name: string;
  position: string;
  department: string;
  status: string;
  email: string;
}

const Dashboard: React.FC<DashboardProps> = ({ config }) => {
  const [records, setRecords] = useState<RequestRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const isConfigured = config.scriptUrl && !config.scriptUrl.includes('...');

  const fetchData = async () => {
    if (!isConfigured) return;

    setLoading(true);
    setError('');
    try {
      const response = await fetch(`${config.scriptUrl}?action=getData`);
      const data = await response.json();
      setRecords(Array.isArray(data) ? data : []);
    } catch (err) {
      setError("Connection Failed. This usually happens if the Google Script hasn't been deployed as a Web App with 'Anyone' access.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [config.scriptUrl]);

  const getStatusColor = (status: string) => {
    const s = status?.toLowerCase() || '';
    if (s.includes('approved') && !s.includes('pending')) return 'bg-emerald-100 text-emerald-700 border-emerald-200';
    if (s.includes('pending')) return 'bg-amber-100 text-amber-700 border-amber-200';
    if (s.includes('disapproved')) return 'bg-rose-100 text-rose-700 border-rose-200';
    return 'bg-slate-100 text-slate-700 border-slate-200';
  };

  if (!isConfigured) {
    return (
      <div className="max-w-4xl mx-auto space-y-8 animate-fade-in">
        <div className="bg-white p-10 rounded-3xl shadow-xl border border-slate-200">
          <div className="flex items-center space-x-4 mb-8">
            <div className="w-12 h-12 bg-amber-100 text-amber-600 rounded-2xl flex items-center justify-center">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <div>
              <h2 className="text-2xl font-black text-slate-800">Connection Required</h2>
              <p className="text-slate-500">You need to link your Google Script to this Dashboard.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="space-y-3">
              <div className="text-3xl font-black text-slate-200">01</div>
              <h4 className="font-bold text-slate-800">Generate Code</h4>
              <p className="text-sm text-slate-500">Go to the <strong>Code Generator</strong> tab and copy the <strong>Code.gs</strong> content.</p>
            </div>
            <div className="space-y-3">
              <div className="text-3xl font-black text-slate-200">02</div>
              <h4 className="font-bold text-slate-800">Deploy as Web App</h4>
              <p className="text-sm text-slate-500">In Google Apps Script, click <strong>Deploy > New Deployment</strong>. Set access to <strong>"Anyone"</strong>.</p>
            </div>
            <div className="space-y-3">
              <div className="text-3xl font-black text-slate-200">03</div>
              <h4 className="font-bold text-slate-800">Paste URL</h4>
              <p className="text-sm text-slate-500">Copy the "Web App URL" and paste it into the <strong>Configuration</strong> tab here.</p>
            </div>
          </div>

          <div className="mt-10 p-6 bg-slate-50 rounded-2xl border border-dashed border-slate-300 flex items-center justify-between">
            <div className="flex items-center space-x-3 text-slate-600">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="text-sm font-medium">Detailed instructions are in the <strong>Deployment Guide</strong> tab.</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-black text-slate-800">Records Dashboard</h2>
          <p className="text-sm text-slate-500">Live view of data stored in {config.sheetName}</p>
        </div>
        <button 
          onClick={fetchData}
          disabled={loading}
          className="flex items-center space-x-2 bg-white border border-slate-200 px-4 py-2 rounded-xl text-sm font-bold text-slate-600 hover:bg-slate-50 transition-all shadow-sm"
        >
          <svg className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
          <span>{loading ? 'Refreshing...' : 'Refresh Data'}</span>
        </button>
      </div>

      {error && (
        <div className="bg-rose-50 border border-rose-100 p-6 rounded-2xl text-rose-600">
          <div className="flex items-center space-x-3 mb-2">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span className="font-bold">Fetch Error</span>
          </div>
          <p className="text-sm opacity-90">{error}</p>
          <div className="mt-4 text-xs font-bold uppercase tracking-widest bg-white/50 w-fit px-2 py-1 rounded">
            Check Console for CORS errors
          </div>
        </div>
      )}

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                <th className="px-6 py-4 text-xs font-black text-slate-400 uppercase tracking-widest">Employee</th>
                <th className="px-6 py-4 text-xs font-black text-slate-400 uppercase tracking-widest">Department</th>
                <th className="px-6 py-4 text-xs font-black text-slate-400 uppercase tracking-widest">Status</th>
                <th className="px-6 py-4 text-xs font-black text-slate-400 uppercase tracking-widest">Position</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {records.length === 0 && !loading ? (
                <tr>
                  <td colSpan={4} className="px-6 py-12 text-center text-slate-400 text-sm italic">
                    {error ? 'No data visible due to connection error.' : 'No records found. Submit a request to see it here.'}
                  </td>
                </tr>
              ) : (
                records.map((record) => (
                  <tr key={record.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="font-bold text-slate-800">{record.name}</div>
                      <div className="text-xs text-slate-500">{record.email}</div>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-600 font-medium">
                      {record.department}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider border ${getStatusColor(record.status)}`}>
                        {record.status || 'Unknown'}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-500">
                      {record.position}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
