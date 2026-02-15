
import React, { useState } from 'react';
import { WorkflowConfig, DeptMapping } from '../types';
import { generateGASCode, generateHTMLEmail } from '../services/scriptGenerator';

interface ScriptGeneratorProps {
  config: WorkflowConfig;
  mappings: DeptMapping[];
}

const ScriptGenerator: React.FC<ScriptGeneratorProps> = ({ config, mappings }) => {
  const [copyStatus, setCopyStatus] = useState<string>('');
  const [activeFile, setActiveFile] = useState<'gs' | 'html'>('gs');

  const gasCode = generateGASCode(config, mappings);
  const htmlTemplate = generateHTMLEmail(config);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopyStatus('Copied!');
    setTimeout(() => setCopyStatus(''), 2000);
  };

  return (
    <div className="space-y-6">
      <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div>
            <h2 className="text-2xl font-bold text-slate-800">Code Generator</h2>
            <p className="text-slate-500 text-sm">Deploy this to your Google Apps Script environment.</p>
          </div>
          <div className="flex bg-slate-100 p-1 rounded-lg">
            <button 
              onClick={() => setActiveFile('gs')}
              className={`px-4 py-2 text-xs font-bold rounded-md transition-all ${activeFile === 'gs' ? 'bg-white shadow-sm text-indigo-600' : 'text-slate-500 hover:text-slate-700'}`}
            >
              Code.gs
            </button>
            <button 
              onClick={() => setActiveFile('html')}
              className={`px-4 py-2 text-xs font-bold rounded-md transition-all ${activeFile === 'html' ? 'bg-white shadow-sm text-indigo-600' : 'text-slate-500 hover:text-slate-700'}`}
            >
              EmailTemplate.html
            </button>
          </div>
        </div>

        <div className="relative">
          <pre className="bg-slate-900 text-indigo-200 p-6 rounded-xl text-sm overflow-x-auto max-h-[60vh] font-mono leading-relaxed selection:bg-indigo-500/30">
            <code>{activeFile === 'gs' ? gasCode : htmlTemplate}</code>
          </pre>
          <button 
            onClick={() => copyToClipboard(activeFile === 'gs' ? gasCode : htmlTemplate)}
            className="absolute top-4 right-4 bg-indigo-600 hover:bg-indigo-500 text-white px-3 py-1 rounded-md text-xs font-bold shadow-lg transition-all flex items-center"
          >
            {copyStatus || 'Copy Code'}
          </button>
        </div>
        
        <div className="mt-4 flex items-center space-x-2 text-[10px] text-emerald-600 font-bold bg-emerald-50 px-3 py-1.5 rounded-full w-fit">
          <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></span>
          <span>FULLY AUTOMATIC TRIGGER DETECTED IN CODE</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-rose-50 border border-rose-200 p-6 rounded-2xl flex items-start space-x-4">
          <div className="bg-rose-100 p-2 rounded-lg text-rose-600">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div>
            <h4 className="font-bold text-rose-900 mb-1 text-sm uppercase tracking-wider">Crucial: File Type Error</h4>
            <p className="text-rose-800 text-sm leading-relaxed">
              If you get a <strong>"Syntax error: Unexpected token &lt;"</strong>, it's because you pasted HTML into a <code className="bg-rose-100 px-1 rounded font-bold">.gs</code> file.
            </p>
            <ul className="text-rose-800 text-xs mt-2 list-disc ml-4 space-y-1">
              <li>For <strong>Code.gs</strong>: Click <code className="font-bold">+</code> then select <code className="font-bold">Script</code>.</li>
              <li>For <strong>EmailTemplate.html</strong>: Click <code className="font-bold">+</code> then select <code className="font-bold">HTML</code>.</li>
            </ul>
          </div>
        </div>

        <div className="bg-amber-50 border border-amber-200 p-6 rounded-2xl flex items-start space-x-4">
          <div className="bg-amber-100 p-2 rounded-lg text-amber-600">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
          </div>
          <div>
            <h4 className="font-bold text-amber-900 mb-1 text-sm uppercase tracking-wider">The "Set & Forget" Rule</h4>
            <p className="text-amber-800 text-sm leading-relaxed">
              You only run <code className="bg-amber-100 px-1 rounded">checkSetup</code> <strong>once</strong> to authorize.
            </p>
            <p className="text-amber-800 text-xs mt-2 italic font-semibold leading-relaxed">
              The <code className="bg-amber-100 px-1 rounded">onFormSubmit</code> trigger will take over and run automatically every time a new row is added.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ScriptGenerator;
