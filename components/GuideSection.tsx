
import React from 'react';

const GuideSection: React.FC = () => {
  return (
    <div className="space-y-8 pb-12">
      {/* GitHub Pages Header */}
      <div className="bg-indigo-900 p-8 rounded-3xl shadow-xl text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-10">
          <svg className="w-32 h-32" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
          </svg>
        </div>
        <div className="relative z-10">
          <h2 className="text-3xl font-black mb-4">Deploying to GitHub Pages</h2>
          <p className="text-indigo-100 max-w-2xl leading-relaxed">
            Follow these steps to host your application for free on GitHub so your HR team can access it from anywhere.
          </p>
        </div>
      </div>

      <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
        <h3 className="text-xl font-black text-slate-800 mb-6">Step-by-Step Instructions</h3>
        
        <div className="space-y-6">
          <div className="flex gap-4">
            <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center font-bold text-slate-500 shrink-0">1</div>
            <div>
              <p className="font-bold text-slate-800">Create a GitHub Repository</p>
              <p className="text-sm text-slate-500">Go to GitHub.com and create a new repository named <code className="bg-slate-50 px-1 font-bold">laptop-workflow</code>.</p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center font-bold text-slate-500 shrink-0">2</div>
            <div className="w-full">
              <p className="font-bold text-slate-800">Upload Your Files</p>
              <p className="text-sm text-slate-500 mb-2">Push all files from this project to your new repository.</p>
              <div className="bg-slate-900 text-indigo-300 p-4 rounded-xl text-xs font-mono space-y-1">
                <div>git init</div>
                <div>git remote add origin https://github.com/YOUR_USER/laptop-workflow.git</div>
                <div>git add .</div>
                <div>git commit -m "Initial commit"</div>
                <div>git push -u origin main</div>
              </div>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center font-bold text-slate-500 shrink-0">3</div>
            <div className="w-full">
              <p className="font-bold text-slate-800">Deploy Command</p>
              <p className="text-sm text-slate-500 mb-2">Run this in your terminal to publish the app to the web:</p>
              <div className="bg-emerald-900 text-emerald-300 p-4 rounded-xl text-xs font-mono">
                npm run deploy
              </div>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center font-bold text-slate-500 shrink-0">4</div>
            <div>
              <p className="font-bold text-slate-800">Enable Pages</p>
              <p className="text-sm text-slate-500">In your GitHub Repo Settings → <strong>Pages</strong>, set the branch to <code className="bg-slate-50 px-1 font-bold">gh-pages</code> and folder to <code className="bg-slate-50 px-1 font-bold">/ (root)</code>.</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-amber-50 border border-amber-200 p-6 rounded-2xl flex items-start space-x-4">
        <div className="bg-amber-100 p-2 rounded-lg text-amber-600">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <div>
          <h4 className="font-bold text-amber-900 mb-1">Important: Update Script URL</h4>
          <p className="text-amber-800 text-sm leading-relaxed">
            After you deploy to GitHub, remember to go to your <strong>Configuration</strong> tab in the <em>hosted</em> app and paste your Google Apps Script URL again. The app saves settings to your browser's local storage.
          </p>
        </div>
      </div>
    </div>
  );
};

export default GuideSection;
