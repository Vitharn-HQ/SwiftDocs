import React, { useState } from 'react';
import { FileText, Search, Zap, Shield, Info, ArrowRight, CheckCircle, Scale } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

function App() {
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState(null);

  const startAnalysis = () => {
    setAnalyzing(true);
    setTimeout(() => {
      setResult({
        summary: "This document is a standard Rental Agreement. Key terms include a monthly rent of $1,200, a security deposit of one month's rent, and a 30-day notice period for termination. No pet clauses found.",
        risks: ["Clause 4.2: Late fee is above regional average.", "Clause 7.1: Maintenance responsibility is ambiguous."],
        score: 82
      });
      setAnalyzing(false);
    }, 2500);
  };

  return (
    <div className="min-h-screen bg-[#fcfdff] text-slate-700 p-8 font-sans">
      <header className="flex justify-between items-center mb-16 max-w-6xl mx-auto w-full">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg">
            <Scale className="text-white" size={24} />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-900 uppercase tracking-tight">Swift<span className="text-indigo-600">Docs</span></h1>
            <p className="text-[10px] text-slate-400 uppercase tracking-widest font-bold">AI Legal Assistant</p>
          </div>
        </div>
        <div className="flex gap-4 text-xs font-bold text-indigo-600 bg-indigo-50 px-5 py-2 rounded-full border border-indigo-100 uppercase tracking-widest">
          Citizen Access Mode
        </div>
      </header>

      <main className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-white p-12 rounded-[40px] shadow-xl shadow-indigo-900/5 border border-slate-100 flex flex-col items-center justify-center gap-8 min-h-[400px] relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-50 rounded-bl-[100px] flex items-center justify-center opacity-50">
              <FileText className="text-indigo-200" size={48} />
            </div>

            <div className="w-24 h-24 bg-indigo-50 rounded-3xl flex items-center justify-center text-indigo-600 mb-4">
              <Zap size={40} className={analyzing ? "animate-pulse" : ""} />
            </div>

            <div className="text-center">
              <h2 className="text-3xl font-black text-slate-900 mb-4">Drop Your Document</h2>
              <p className="text-sm text-slate-400 max-w-sm mx-auto">Upload any legal document (PDF, DOCX) to receive an instant plain-English summary and risk report.</p>
            </div>

            <button 
              onClick={startAnalysis}
              disabled={analyzing}
              className="px-12 py-4 bg-indigo-600 text-white rounded-2xl font-bold text-sm hover:bg-indigo-700 transition shadow-lg shadow-indigo-600/20"
            >
              {analyzing ? "ANALYZING STRUCTURE..." : "START AI SUMMARY"}
            </button>
          </div>

          <AnimatePresence>
            {result && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
                <div className="bg-white p-10 rounded-[40px] border border-slate-100 shadow-sm">
                  <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-6 flex items-center gap-2">
                    <CheckCircle size={18} className="text-emerald-500" /> Plain-English Summary
                  </h3>
                  <p className="text-lg text-slate-800 leading-relaxed font-medium">
                    {result.summary}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-red-50 p-8 rounded-[40px] border border-red-100">
                    <h4 className="text-xs font-bold text-red-600 uppercase tracking-widest mb-4">Potential Risks</h4>
                    <ul className="space-y-3">
                      {result.risks.map((risk, i) => (
                        <li key={i} className="text-sm font-medium text-red-800 flex items-start gap-2">
                          <span className="mt-1.5 w-1.5 h-1.5 bg-red-400 rounded-full shrink-0"></span> {risk}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="bg-emerald-50 p-8 rounded-[40px] border border-emerald-100 flex flex-col justify-center items-center text-center">
                    <h4 className="text-xs font-bold text-emerald-600 uppercase tracking-widest mb-2">Clarity Score</h4>
                    <div className="text-5xl font-black text-emerald-700">{result.score}%</div>
                    <p className="text-[10px] text-emerald-600/60 uppercase font-bold mt-2">Highly Readable</p>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="space-y-6">
          <div className="bg-slate-900 p-10 rounded-[40px] text-white shadow-xl">
            <h3 className="text-sm font-bold uppercase tracking-widest mb-6">Recent Reports</h3>
            <div className="space-y-4">
              {['Employment_Cont.pdf', 'Terms_of_Service.txt', 'NDA_Draft_v1.pdf'].map((doc, i) => (
                <div key={i} className="flex items-center justify-between p-4 bg-white/5 rounded-2xl hover:bg-white/10 transition cursor-pointer group">
                  <span className="text-xs font-medium text-slate-300">{doc}</span>
                  <ArrowRight size={14} className="text-slate-600 group-hover:text-white" />
                </div>
              ))}
            </div>
          </div>

          <div className="bg-indigo-50 p-8 rounded-[40px] border border-indigo-100">
            <h3 className="text-xs font-bold text-indigo-700 uppercase tracking-widest mb-6">Why SwiftDocs?</h3>
            <p className="text-xs text-indigo-900/60 leading-relaxed mb-6">
              Legal documents are often written in "Legalese" to protect institutions. SwiftDocs uses NLP to empower citizens by translating these documents into actionable insights.
            </p>
            <div className="flex items-center gap-3 text-indigo-700 font-bold text-xs uppercase tracking-widest">
              <Shield size={16} /> Privacy Guaranteed
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
