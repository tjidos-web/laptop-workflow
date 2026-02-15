
import React, { useState, useEffect } from 'react';
import { AppTab, WorkflowConfig, DeptMapping } from './types';
import Navigation from './components/Navigation';
import WorkflowVisualizer from './components/WorkflowVisualizer';
import ScriptGenerator from './components/ScriptGenerator';
import SetupForm from './components/SetupForm';
import GuideSection from './components/GuideSection';
import RequestPortal from './components/RequestPortal';
import Dashboard from './components/Dashboard';

const App: React.FC = () => {
  // Check if we are in public mode based on URL parameters
  const [isPublicMode, setIsPublicMode] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setIsPublicMode(params.get('mode') === 'public');
  }, []);

  const [activeTab, setActiveTab] = useState<AppTab>(AppTab.Portal);
  
  // Update active tab if we are in public mode
  useEffect(() => {
    if (isPublicMode) {
      setActiveTab(AppTab.Portal);
    }
  }, [isPublicMode]);

  const [config, setConfig] = useState<WorkflowConfig>({
    cfoEmail: 'cfo@pycfoods.com',
    itEmail: 'it.support@pycfoods.com',
    hrEmail: 'hr@pycfoods.com',
    sheetName: 'Laptop Requests',
    scriptUrl: 'https://script.google.com/.../exec',
    companyName: 'PYC Foods Corporation'
  });

  const [mappings, setMappings] = useState<DeptMapping[]>([
    { department: 'Marketing', buhName: 'Jane Smith', buhEmail: 'jane.marketing@pycfoods.com' },
    { department: 'Operations', buhName: 'John Doe', buhEmail: 'john.ops@pycfoods.com' },
    { department: 'Finance', buhName: 'Alice Wong', buhEmail: 'alice.finance@pycfoods.com' },
  ]);

  const isConfigured = config.scriptUrl && !config.scriptUrl.includes('...');

  const renderContent = () => {
    // If public mode is active, strictly only show the portal
    if (isPublicMode) {
      return <RequestPortal config={config} mappings={mappings} isPublic={true} />;
    }

    switch (activeTab) {
      case AppTab.Portal:
        return <RequestPortal config={config} mappings={mappings} isPublic={false} />;
      case AppTab.Dashboard:
        return <Dashboard config={config} />;
      case AppTab.Workflow:
        return <WorkflowVisualizer config={config} />;
      case AppTab.Generator:
        return <ScriptGenerator config={config} mappings={mappings} />;
      case AppTab.Setup:
        return (
          <SetupForm 
            config={config} 
            setConfig={setConfig} 
            mappings={mappings} 
            setMappings={setMappings} 
          />
        );
      case AppTab.Guide:
        return <GuideSection />;
      default:
        return <RequestPortal config={config} mappings={mappings} isPublic={false} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      <header className={`bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between sticky top-0 z-50 ${isPublicMode ? 'shadow-sm' : ''}`}>
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold text-xl shadow-lg">
            P
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-800">{config.companyName}</h1>
            <p className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Automated Request System</p>
          </div>
        </div>
        {!isPublicMode && (
          <div className="flex items-center space-x-4">
            <div className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider border flex items-center space-x-2 ${
              isConfigured 
              ? 'bg-emerald-50 text-emerald-600 border-emerald-100' 
              : 'bg-rose-50 text-rose-600 border-rose-100'
            }`}>
              <span className={`w-1.5 h-1.5 rounded-full ${isConfigured ? 'bg-emerald-500 animate-pulse' : 'bg-rose-500'}`}></span>
              <span>{isConfigured ? 'Connected' : 'Disconnected'}</span>
            </div>
            <div className="hidden md:block">
              <span className="bg-indigo-50 text-indigo-700 px-3 py-1 rounded-full text-xs font-bold border border-indigo-100">
                Admin Console
              </span>
            </div>
          </div>
        )}
      </header>

      <div className="flex flex-1 overflow-hidden">
        {!isPublicMode && <Navigation activeTab={activeTab} setActiveTab={setActiveTab} />}
        <main className={`flex-1 overflow-y-auto p-6 md:p-10 ${isPublicMode ? 'bg-slate-50/50' : ''}`}>
          <div className={`max-w-5xl mx-auto animate-fade-in ${isPublicMode ? 'flex flex-col items-center justify-center min-h-full' : ''}`}>
            {renderContent()}
          </div>
        </main>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fadeIn 0.4s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default App;
