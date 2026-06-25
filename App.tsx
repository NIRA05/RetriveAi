import React, { useState } from 'react';
import { 
  FolderLock, 
  Compass, 
  MessageSquare, 
  Columns, 
  ShieldAlert, 
  Scale, 
  Activity, 
  FileCheck, 
  Sparkles,
  ArrowUpRight,
  ShieldAlert as ShieldIcon
} from 'lucide-react';

import DocumentVault from './components/DocumentVault';
import InteractiveWorkspace from './components/InteractiveWorkspace';
import AIChatHub from './components/AIChatHub';
import ComparisonStudio from './components/ComparisonStudio';
import CrossDocAudit from './components/CrossDocAudit';
import IndustryLabs from './components/IndustryLabs';
import EnterpriseAnalytics from './components/EnterpriseAnalytics';
import AutoReportGenerator from './components/AutoReportGenerator';

import { RetrievAIDocument } from './types';
import { TEMPLATE_DOCUMENTS } from './templates';

export default function App() {
  const [activeTab, setActiveTab] = useState<'vault' | 'workspace' | 'chat' | 'compare' | 'audit' | 'labs' | 'analytics' | 'reports'>('vault');
  const [documents, setDocuments] = useState<RetrievAIDocument[]>([...TEMPLATE_DOCUMENTS]);
  const [activeDoc, setActiveDoc] = useState<RetrievAIDocument | null>(TEMPLATE_DOCUMENTS[0]);

  const handleAddDocument = (doc: RetrievAIDocument) => {
    setDocuments(prev => {
      // Check for duplicates
      if (prev.some(d => d.id === doc.id)) return prev;
      return [...prev, doc];
    });
  };

  const handleRemoveDocument = (id: string) => {
    setDocuments(prev => prev.filter(d => d.id !== id));
    if (activeDoc?.id === id) {
      const remaining = documents.filter(d => d.id !== id);
      setActiveDoc(remaining.length > 0 ? remaining[0] : null);
    }
  };

  const handleSelectDoc = (doc: RetrievAIDocument) => {
    setActiveDoc(doc);
    setActiveTab('workspace'); // auto focus to workspace when selecting/loading a doc
  };

  // Nav Links setup
  const NAVIGATION_LINKS = [
    { id: 'vault', label: 'Document Vault', icon: FolderLock, badge: documents.length },
    { id: 'workspace', label: 'Cognitive Workspace', icon: Compass, badge: activeDoc ? 'Active' : '' },
    { id: 'chat', label: 'Grounded AI Chat', icon: MessageSquare },
    { id: 'compare', label: 'Comparison Studio', icon: Columns },
    { id: 'audit', label: 'Cross-Doc Audits', icon: ShieldAlert },
    { id: 'labs', label: 'Industry Labs', icon: Scale },
    { id: 'analytics', label: 'Admin & Security Ops', icon: Activity },
    { id: 'reports', label: 'Auto Report Maker', icon: FileCheck },
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans" id="retrievai-app">
      
      {/* Platform Level Header */}
      <header className="bg-slate-900 text-white border-b border-slate-800 shrink-0 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 bg-blue-600 rounded-xl flex items-center justify-center font-black text-sm tracking-tighter text-white shadow-lg shadow-blue-500/20">
              R
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-sm tracking-tight text-white">RetrievAI</span>
                <span className="text-[9px] font-black tracking-widest bg-blue-500/10 text-blue-400 border border-blue-500/25 px-1.5 py-0.5 rounded uppercase">Copilot</span>
              </div>
              <p className="text-[10px] text-slate-400 font-medium">Enterprise AI Document Intelligence Platform</p>
            </div>
          </div>

          <div className="flex items-center gap-4 text-xs font-semibold text-slate-300">
            {/* Quick stats indicator */}
            <div className="hidden sm:flex items-center gap-2 px-3 py-1 bg-slate-800 rounded-lg border border-slate-700">
              <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
              <span className="text-[10px] text-slate-400">Security:</span>
              <span className="text-slate-200">Local Cache Mode</span>
            </div>

            <div className="flex items-center gap-1.5 bg-blue-500/10 border border-blue-500/20 text-blue-400 px-3 py-1 rounded-lg">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Grounded QA Engine Active</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Body Layout */}
      <div className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col md:flex-row gap-8">
        
        {/* Sidebar Navigation */}
        <aside className="md:w-64 shrink-0 space-y-6">
          <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-3xs space-y-2">
            <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest px-2.5 pb-2 border-b border-slate-100">
              Platform Modules
            </p>
            
            <nav className="space-y-1">
              {NAVIGATION_LINKS.map((link) => {
                const Icon = link.icon;
                const isActive = activeTab === link.id;
                return (
                  <button
                    key={link.id}
                    onClick={() => setActiveTab(link.id as any)}
                    className={`w-full flex items-center justify-between p-2.5 rounded-xl text-xs font-bold transition-all group cursor-pointer ${
                      isActive
                        ? 'bg-blue-600 text-white shadow-xs shadow-blue-600/10'
                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <Icon className={`w-4 h-4 shrink-0 transition-colors ${
                        isActive ? 'text-white' : 'text-slate-400 group-hover:text-slate-600'
                      }`} />
                      <span className="leading-none">{link.label}</span>
                    </div>

                    {link.badge !== undefined && link.badge !== '' && (
                      <span className={`text-[9px] font-black px-1.5 py-0.5 rounded-md ${
                        isActive 
                          ? 'bg-blue-700 text-blue-200' 
                          : 'bg-slate-100 text-slate-500 group-hover:bg-slate-200'
                      }`}>
                        {link.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Quick Active File Card */}
          {activeDoc && (
            <div className="bg-slate-900 text-slate-300 p-4 rounded-2xl border border-slate-800 shadow-xl space-y-3.5 animate-fade-in">
              <div className="space-y-1">
                <p className="text-[9px] font-bold text-slate-500 uppercase tracking-wider">Active Analysis Subject</p>
                <p className="text-xs font-bold text-slate-100 truncate">{activeDoc.name}</p>
                <p className="text-[9px] text-slate-400 font-mono capitalize">Class: {activeDoc.analysis?.classification} copilot</p>
              </div>

              <div className="h-px bg-slate-800" />

              <div className="flex items-center justify-between text-[10px]">
                <span className="text-slate-400 font-medium">Surveillance status:</span>
                <span className="text-emerald-400 font-semibold flex items-center gap-1">
                  <span className="w-1 h-1 bg-emerald-400 rounded-full" /> Ingested
                </span>
              </div>
            </div>
          )}
        </aside>

        {/* Main Content Workspace viewport */}
        <main className="flex-1 bg-transparent min-w-0">
          <div className="h-full">
            {activeTab === 'vault' && (
              <DocumentVault
                documents={documents}
                onAddDocument={handleAddDocument}
                activeDoc={activeDoc}
                onSelectDoc={handleSelectDoc}
                onRemoveDoc={handleRemoveDocument}
              />
            )}

            {activeTab === 'workspace' && (
              <InteractiveWorkspace activeDoc={activeDoc} />
            )}

            {activeTab === 'chat' && (
              <AIChatHub documents={documents} activeDoc={activeDoc} />
            )}

            {activeTab === 'compare' && (
              <ComparisonStudio documents={documents} />
            )}

            {activeTab === 'audit' && (
              <CrossDocAudit documents={documents} />
            )}

            {activeTab === 'labs' && (
              <IndustryLabs documents={documents} activeDoc={activeDoc} />
            )}

            {activeTab === 'analytics' && (
              <EnterpriseAnalytics documents={documents} />
            )}

            {activeTab === 'reports' && (
              <AutoReportGenerator documents={documents} activeDoc={activeDoc} />
            )}
          </div>
        </main>

      </div>

      {/* Footer system status */}
      <footer className="bg-white border-t border-slate-200 py-3 text-center text-[10px] text-slate-400 shrink-0">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <p>© 2026 RetrievAI Corp. All privileges reserved. Grounded citation verification.</p>
          <div className="flex items-center justify-center gap-4 font-semibold text-slate-500">
            <span>TLS 1.3 Encryption</span>
            <span>•</span>
            <span>Role-Based Control Sandbox</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
