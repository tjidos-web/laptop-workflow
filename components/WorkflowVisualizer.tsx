
import React from 'react';
import { WorkflowConfig } from '../types';

interface WorkflowVisualizerProps {
  config: WorkflowConfig;
}

const WorkflowVisualizer: React.FC<WorkflowVisualizerProps> = ({ config }) => {
  const steps = [
    {
      id: 1,
      title: 'HR Submission',
      desc: 'HR enters request details into the Google Sheet.',
      icon: '📝',
      color: 'bg-blue-100 border-blue-200 text-blue-700',
    },
    {
      id: 2,
      title: 'BUH Approval',
      desc: 'Business Unit Head receives email with interactive buttons.',
      icon: '👤',
      color: 'bg-amber-100 border-amber-200 text-amber-700',
    },
    {
      id: 3,
      title: 'CFO Review',
      desc: 'Final financial clearance required after BUH approval.',
      icon: '💰',
      color: 'bg-emerald-100 border-emerald-200 text-emerald-700',
    },
    {
      id: 4,
      title: 'IT Deployment',
      desc: 'IT Team receives final notice to ship and configure the laptop.',
      icon: '💻',
      color: 'bg-indigo-100 border-indigo-200 text-indigo-700',
    },
  ];

  return (
    <div className="space-y-8">
      <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
        <h2 className="text-2xl font-bold text-slate-800 mb-2">Automated Laptop Lifecycle</h2>
        <p className="text-slate-600 mb-10">Real-time status tracking for PYC Foods infrastructure requests.</p>
        
        <div className="relative">
          {/* Connector Line */}
          <div className="absolute top-24 left-0 w-full h-1 bg-slate-100 hidden md:block -z-0"></div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {steps.map((step, idx) => (
              <div key={step.id} className="relative z-10 flex flex-col items-center text-center">
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center text-3xl mb-4 shadow-sm border ${step.color}`}>
                  {step.icon}
                </div>
                <div className="bg-white px-2">
                  <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1 block">Step {step.id}</span>
                  <h3 className="text-lg font-bold text-slate-800 leading-tight mb-2">{step.title}</h3>
                  <p className="text-sm text-slate-500">{step.desc}</p>
                </div>
                {idx < steps.length - 1 && (
                  <div className="md:hidden w-1 h-8 bg-slate-100 my-4"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
          <h3 className="font-bold text-slate-800 mb-4 flex items-center">
            <svg className="w-5 h-5 mr-2 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            System Parameters
          </h3>
          <ul className="space-y-3">
            {[
              { label: 'Company', value: config.companyName },
              { label: 'CFO Mail', value: config.cfoEmail },
              { label: 'IT Mail', value: config.itEmail },
              { label: 'Data Store', value: config.sheetName },
            ].map((item, i) => (
              <li key={i} className="flex justify-between items-center text-sm border-b border-slate-50 pb-2">
                <span className="text-slate-500 font-medium">{item.label}</span>
                <span className="text-slate-800 font-bold">{item.value}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-indigo-600 p-6 rounded-2xl shadow-lg text-white">
          <h3 className="font-bold mb-4 flex items-center">
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Workflow Benefits
          </h3>
          <ul className="space-y-2 text-sm text-indigo-100">
            <li>• Eliminates paper-based tracking</li>
            <li>• Automatic BUH discovery via department map</li>
            <li>• Standardized professional email branding</li>
            <li>• CFO financial audit compliance baked-in</li>
            <li>• Mobile-friendly approval buttons</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default WorkflowVisualizer;
