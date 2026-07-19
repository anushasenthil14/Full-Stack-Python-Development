/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { 
  Terminal, Shield, Cpu, Mail, Phone, MapPin, GraduationCap, 
  Linkedin, Github, Database, Code, ShieldCheck, Copy, Check, Sparkles
} from 'lucide-react';
import NetworkSniffer from './components/NetworkSniffer';
import PhishingLearner from './components/PhishingLearner';
import NIDSDashboard from './components/NIDSDashboard';
import StartupValidator from './components/StartupValidator';
import SchemeMatcher from './components/SchemeMatcher';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('sniffer');
  const [copiedText, setCopiedText] = useState<string>('');

  const copyContact = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(label);
    setTimeout(() => setCopiedText(''), 2000);
  };

  const projectTabs = [
    { 
      id: 'nids', 
      label: 'Network Intrusion Detection System', 
      category: 'Security Alpha', 
      icon: ShieldCheck, 
      color: 'border-emerald-500/40 text-emerald-400', 
      textColor: 'text-emerald-400',
      bgColor: 'bg-emerald-500/5',
      index: '01',
      description: 'Passive real-time NIDS passively analyzing connection entropy, traffic frequency, and DDoS thresholds.',
      tags: ['Python', 'Scapy', 'NIDS Rules'],
      cols: 'lg:col-span-7'
    },
    { 
      id: 'sniffer', 
      label: 'Network Sniffer Panel', 
      category: 'SecOps', 
      icon: Terminal, 
      color: 'border-teal-500/40 text-teal-400', 
      textColor: 'text-teal-400',
      bgColor: 'bg-teal-500/5',
      index: '02',
      description: 'Deep packet inspection tool capturing raw ethernet and IP frames for real-time analysis.',
      tags: ['Raw Sockets', 'Packet Parsing'],
      cols: 'lg:col-span-5'
    },
    { 
      id: 'phishing', 
      label: 'Phishing Learner Module', 
      category: 'Education', 
      icon: Shield, 
      color: 'border-indigo-500/40 text-indigo-400', 
      textColor: 'text-indigo-400',
      bgColor: 'bg-indigo-500/5',
      index: '03',
      description: 'Interactive social engineering training suite identifying suspicious lookalike domains and spoof signs.',
      tags: ['Phishing Heuristics', 'URL Compliance'],
      cols: 'lg:col-span-4'
    },
    { 
      id: 'startup', 
      label: 'AI Startup Validator', 
      category: 'Full Stack AI', 
      icon: Cpu, 
      color: 'border-pink-500/40 text-pink-400', 
      textColor: 'text-pink-400',
      bgColor: 'bg-pink-500/5',
      index: '04',
      description: 'Automated valuation model parsing market dimensions and business model viability with LLM support.',
      tags: ['FastAPI', 'Gemini AI', 'SWOT Engine'],
      cols: 'lg:col-span-4'
    },
    { 
      id: 'scheme', 
      label: 'Gov Scheme Matcher & Organizer', 
      category: 'Welfare Systems', 
      icon: Database, 
      color: 'border-amber-500/40 text-amber-400', 
      textColor: 'text-amber-400',
      bgColor: 'bg-amber-500/5',
      index: '05',
      description: 'Secure state welfare catalog alignment and document checklist verification workflow wrapper.',
      tags: ['Django Backend', 'API Verification'],
      cols: 'lg:col-span-4'
    }
  ];

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 selection:bg-emerald-500/20 selection:text-emerald-300 font-sans leading-normal">
      
      {/* Ambient background accent */}
      <div className="absolute top-0 left-0 right-0 h-[400px] bg-gradient-to-b from-zinc-900/40 via-transparent to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 relative z-10 space-y-6">
        
        {/* Header Bento Grid Section */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          
          {/* Main Brand Identity Card (col-span-2) */}
          <div className="md:col-span-2 bg-zinc-900 border border-zinc-800/80 rounded-2xl p-6 flex flex-col justify-between space-y-4 hover:border-zinc-700/80 transition-colors">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-0.5 bg-zinc-800 border border-zinc-700 rounded-full text-[10px] font-mono uppercase tracking-wider text-zinc-300">
                  Full Stack Python Developer
                </span>
                <span className="px-2.5 py-0.5 bg-emerald-500/10 border border-emerald-500/20 rounded-full text-[10px] font-mono uppercase tracking-wider text-emerald-400">
                  Cybersecurity Analyst
                </span>
              </div>
              <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tighter text-zinc-100 uppercase">
                Anusha Senthil
              </h1>
              <p className="text-zinc-400 text-xs sm:text-sm leading-relaxed font-sans font-normal">
                Passionate B.Tech Information Technology engineering specialist centering on secure full-stack backend development, malicious threat intelligence, custom passive network intrusion checkers, and high-fidelity interface design.
              </p>
            </div>
            
            <div className="flex items-center gap-1.5 text-[10px] font-mono text-zinc-500 uppercase tracking-widest pt-2">
              <Sparkles size={12} className="text-emerald-500" />
              <span>Innovation through Secure Development</span>
            </div>
          </div>

          {/* Education & Bio Bento Card (col-span-1) */}
          <div className="md:col-span-1 bg-zinc-900 border border-zinc-800/80 rounded-2xl p-6 flex flex-col justify-between hover:border-zinc-700/80 transition-colors">
            <div>
              <p className="text-[9px] font-mono text-zinc-500 uppercase tracking-widest mb-3">Academic Context</p>
              <h3 className="text-lg font-bold text-zinc-100 flex items-center gap-2">
                <GraduationCap size={18} className="text-emerald-400" />
                <span>B.Tech IT</span>
              </h3>
              <p className="text-xs text-zinc-400 mt-1">Information Technology Major</p>
              <p className="text-[11px] text-zinc-500 font-mono mt-2">Class of 2026 • Graduate Fresher</p>
            </div>

            <div className="pt-4 border-t border-zinc-850">
              <span className="text-[9px] font-mono text-zinc-500 uppercase block mb-1.5">Academics</span>
              <div className="flex flex-wrap gap-1">
                {['DBMS', 'AppSec', 'Networks'].map((tag) => (
                  <span key={tag} className="bg-zinc-950 px-1.5 py-0.5 rounded text-[8px] text-zinc-400 border border-zinc-800 font-mono">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Access & Coordinates Bento Card (col-span-1) */}
          <div className="md:col-span-1 bg-zinc-900 border border-zinc-800/80 rounded-2xl p-6 flex flex-col justify-between space-y-4 hover:border-zinc-700/80 transition-colors">
            <div>
              <span className="text-[9px] font-mono text-zinc-500 uppercase tracking-widest block mb-3">Secure Gateways</span>
              <div className="space-y-2">
                <button 
                  onClick={() => copyContact('senthilanusha14@gmail.com', 'email')}
                  className="w-full flex items-center justify-between bg-zinc-950/60 hover:bg-zinc-950 border border-zinc-800/80 rounded-lg p-2 text-[11px] font-mono text-zinc-300 transition-colors group"
                >
                  <span className="flex items-center gap-1.5 truncate">
                    <Mail size={12} className="text-emerald-400 group-hover:text-emerald-300 shrink-0" />
                    <span className="truncate">senthilanusha14@gmail.com</span>
                  </span>
                  {copiedText === 'email' ? <Check size={11} className="text-emerald-400 shrink-0 ml-1" /> : <Copy size={11} className="text-zinc-600 group-hover:text-zinc-400 shrink-0 ml-1" />}
                </button>

                <button 
                  onClick={() => copyContact('7010358560', 'phone')}
                  className="w-full flex items-center justify-between bg-zinc-950/60 hover:bg-zinc-950 border border-zinc-800/80 rounded-lg p-2 text-[11px] font-mono text-zinc-300 transition-colors group"
                >
                  <span className="flex items-center gap-1.5 shrink-0">
                    <Phone size={12} className="text-emerald-400 group-hover:text-emerald-300" />
                    <span>+91 70103 58560</span>
                  </span>
                  {copiedText === 'phone' ? <Check size={11} className="text-emerald-400 shrink-0 ml-1" /> : <Copy size={11} className="text-zinc-600 group-hover:text-zinc-400 shrink-0 ml-1" />}
                </button>
              </div>
            </div>

            <div className="flex items-center gap-1.5 bg-zinc-950/40 border border-zinc-800/60 rounded-lg p-2 text-[10px] font-mono text-zinc-400">
              <MapPin size={12} className="text-rose-400" />
              <span>Tamil Nadu, India</span>
            </div>
          </div>

        </div>

        {/* Competencies Bento Row (Interactive look, full-width grid block) */}
        <div className="bg-zinc-900 border border-zinc-800/80 rounded-2xl p-6">
          <p className="text-[9px] font-mono text-zinc-500 uppercase tracking-widest mb-4">Core Competency Framework</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-zinc-300">
            
            <div className="space-y-1.5 border-l-2 border-emerald-500/20 pl-3">
              <p className="text-xs font-bold text-zinc-100 uppercase tracking-wide">Languages & Basics</p>
              <p className="text-[11px] text-zinc-400 leading-normal font-sans">
                Python systems scripting, relational database queries, secure local memory handling, and network routing.
              </p>
              <div className="flex flex-wrap gap-1 pt-1">
                {['Python', 'SQL', 'HTML5', 'CSS3'].map(s => (
                  <span key={s} className="text-[9px] font-mono px-1.5 py-0.5 bg-zinc-950 text-zinc-400 rounded border border-zinc-800/80">{s}</span>
                ))}
              </div>
            </div>

            <div className="space-y-1.5 border-l-2 border-indigo-500/20 pl-3">
              <p className="text-xs font-bold text-zinc-100 uppercase tracking-wide">Python Frameworks</p>
              <p className="text-[11px] text-zinc-400 leading-normal font-sans">
                Designing REST interfaces, structuring backend models, implementing regex validation constraints.
              </p>
              <div className="flex flex-wrap gap-1 pt-1">
                {['Django', 'FastAPI', 'Flask', 'Regex'].map(s => (
                  <span key={s} className="text-[9px] font-mono px-1.5 py-0.5 bg-zinc-950 text-zinc-400 rounded border border-zinc-800/80">{s}</span>
                ))}
              </div>
            </div>

            <div className="space-y-1.5 border-l-2 border-pink-500/20 pl-3">
              <p className="text-xs font-bold text-zinc-100 uppercase tracking-wide">AppSec & Full Stack</p>
              <p className="text-[11px] text-zinc-400 leading-normal font-sans">
                Real-time React interfaces, passive network log sniffing, state-driven interactive widgets.
              </p>
              <div className="flex flex-wrap gap-1 pt-1">
                {['React', 'TypeScript', 'Node.js', 'Tailwind'].map(s => (
                  <span key={s} className="text-[9px] font-mono px-1.5 py-0.5 bg-zinc-950 text-zinc-400 rounded border border-zinc-800/80">{s}</span>
                ))}
              </div>
            </div>

          </div>
        </div>

        {/* Section Heading */}
        <div className="pt-4 pb-2 space-y-1">
          <h2 className="text-xl font-bold tracking-tight text-zinc-100 uppercase flex items-center gap-2">
            <span className="w-1.5 h-3 bg-emerald-500 rounded" />
            <span>Interactive Project Bento Matrix</span>
          </h2>
          <p className="text-[11px] text-zinc-400 max-w-2xl font-sans">
            Click any bento block below to mount its active software simulator. Hovering blocks highlights their scope category.
          </p>
        </div>

        {/* PROJECT TAB BENTO MATRIX (Interactive Bento Grid of 5 Cards!) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4">
          {projectTabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`text-left rounded-2xl p-5 border flex flex-col justify-between transition-all relative overflow-hidden group ${tab.cols} ${
                  isActive 
                    ? `${tab.color} bg-zinc-900 ring-1 ring-zinc-800 shadow-[0_0_20px_rgba(16,185,129,0.04)]` 
                    : `bg-zinc-900/45 border-zinc-800/80 hover:bg-zinc-900 hover:border-zinc-700/80`
                }`}
              >
                {/* Active gradient glow backplane */}
                {isActive && (
                  <div className={`absolute top-0 right-0 w-32 h-32 rounded-full filter blur-[40px] opacity-[0.06] pointer-events-none -mr-8 -mt-8 ${tab.bgColor}`} />
                )}

                <div className="space-y-3.5">
                  <div className="flex justify-between items-start">
                    <span className={`text-[9px] px-2 py-0.5 rounded font-mono font-bold uppercase tracking-wider ${
                      isActive 
                        ? `${tab.textColor} ${tab.bgColor} border border-current/10` 
                        : 'text-zinc-500 bg-zinc-950/60'
                    }`}>
                      {tab.category}
                    </span>
                    <span className="text-[10px] font-mono text-zinc-600 font-bold tracking-widest">{tab.index}</span>
                  </div>

                  <div className="space-y-1">
                    <h3 className={`text-base font-bold tracking-tight transition-colors flex items-center gap-2 ${
                      isActive ? 'text-zinc-100' : 'text-zinc-300 group-hover:text-zinc-100'
                    }`}>
                      <Icon size={16} className={isActive ? tab.textColor : 'text-zinc-500 group-hover:text-zinc-400'} />
                      <span>{tab.label}</span>
                    </h3>
                    <p className="text-[11px] text-zinc-400 leading-normal font-sans line-clamp-2">
                      {tab.description}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-1 pt-4 border-t border-zinc-850 mt-3">
                  {tab.tags.map((tg) => (
                    <span key={tg} className="text-[8px] font-mono px-1.5 py-0.5 bg-zinc-950/50 rounded text-zinc-500 border border-zinc-800/40">
                      {tg}
                    </span>
                  ))}
                  {isActive && (
                    <span className={`ml-auto text-[8px] font-mono uppercase tracking-widest font-bold ${tab.textColor}`}>
                      ● ACTIVE PANEL
                    </span>
                  )}
                </div>
              </button>
            );
          })}
        </div>

        {/* ACTIVE SIMULATOR INTERFACE WRAPPER */}
        <main className="pt-2">
          {projectTabs.map((tab) => {
            if (tab.id !== activeTab) return null;
            
            return (
              <div key={tab.id} className="space-y-4">
                
                {/* Visual simulator contextual banner */}
                <div className={`p-4 rounded-xl border flex items-start gap-3 bg-zinc-900/60 ${
                  activeTab === 'nids' ? 'border-emerald-500/20' :
                  activeTab === 'sniffer' ? 'border-teal-500/20' :
                  activeTab === 'phishing' ? 'border-indigo-500/20' :
                  activeTab === 'startup' ? 'border-pink-500/20' :
                  'border-amber-500/20'
                }`}>
                  <div className={`p-2 rounded-lg bg-zinc-950 ${
                    activeTab === 'nids' ? 'text-emerald-400' :
                    activeTab === 'sniffer' ? 'text-teal-400' :
                    activeTab === 'phishing' ? 'text-indigo-400' :
                    activeTab === 'startup' ? 'text-pink-400' :
                    'text-amber-400'
                  }`}>
                    <tab.icon size={16} />
                  </div>
                  <div className="space-y-0.5 min-w-0">
                    <span className="text-[9px] font-mono text-zinc-500 uppercase tracking-widest font-bold">Project Objective</span>
                    <p className="text-zinc-300 text-xs leading-normal font-sans">
                      {activeTab === 'sniffer' && (
                        <><strong>Network Sniffer Framework:</strong> Built using Python’s <code>scapy</code> library. This simulator demonstrates raw packet captures, header decoding (TCP, UDP, ICMP), protocol flag mapping, and cleartext credential sniffing alarms.</>
                      )}
                      {activeTab === 'phishing' && (
                        <><strong>Phishing Analysis Learner:</strong> Explores string similarity scoring, credential endpoint alignment, and threat indicators using Python-based rulesets. Educates users through actionable cyber-defense scoring dashboards.</>
                      )}
                      {activeTab === 'nids' && (
                        <><strong>Network Intrusion Detection System (NIDS):</strong> Analyzes passive connection frequencies, rate entropy, database payload queries, and triggers automated iptables block lists based on signature triggers.</>
                      )}
                      {activeTab === 'startup' && (
                        <><strong>AI Startup Viability Validator:</strong> Multi-dimensional business model scoring, competitor assessment, monetization analysis, and complete automated SWOT reports powered by Gemini LLM integration.</>
                      )}
                      {activeTab === 'scheme' && (
                        <><strong>Government Scheme Alignment Desk:</strong> Integrates custom profession profiles, income limits, and region variables to map welfare eligibility. Simulates documentation submission pipelines and live state API audit logs.</>
                      )}
                    </p>
                  </div>
                </div>

                {/* Mounted simulator screen component */}
                <div className="bg-zinc-900/20 border border-zinc-800 rounded-2xl overflow-hidden p-1 shadow-xl">
                  {activeTab === 'sniffer' && <NetworkSniffer />}
                  {activeTab === 'phishing' && <PhishingLearner />}
                  {activeTab === 'nids' && <NIDSDashboard />}
                  {activeTab === 'startup' && <StartupValidator />}
                  {activeTab === 'scheme' && <SchemeMatcher />}
                </div>

              </div>
            );
          })}
        </main>

        {/* Footer Bento Decorative Block */}
        <footer className="pt-8 border-t border-zinc-800 text-center space-y-6">
          <div className="flex justify-center gap-6">
            <a 
              href="mailto:senthilanusha14@gmail.com" 
              className="text-zinc-500 hover:text-emerald-400 transition-colors"
              title="Mail Anusha"
            >
              <Mail size={18} />
            </a>
            <a 
              href="tel:7010358560" 
              className="text-zinc-500 hover:text-emerald-400 transition-colors"
              title="Call Anusha"
            >
              <Phone size={18} />
            </a>
            <span className="text-zinc-500 hover:text-emerald-400 cursor-pointer transition-colors" title="LinkedIn (Anusha Senthil)">
              <Linkedin size={18} />
            </span>
            <span className="text-zinc-500 hover:text-emerald-400 cursor-pointer transition-colors" title="GitHub (Anusha Senthil)">
              <Github size={18} />
            </span>
          </div>

          <div className="flex flex-col sm:flex-row justify-between items-center text-[10px] font-mono text-zinc-500 gap-2 border-t border-zinc-850 pt-4">
            <p>© 2026 PORTFOLIO CORE V1.0 • ANUSHA SENTHIL</p>
            <p className="uppercase tracking-widest italic text-zinc-600">Secure Development & Threat Mitigation</p>
            <p>LOCATION: INDIA / REMOTE</p>
          </div>
        </footer>

      </div>
    </div>
  );
}
