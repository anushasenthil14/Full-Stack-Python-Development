import { useState, useEffect } from 'react';
import { Shield, ShieldAlert, ShieldCheck, Activity, Play, Zap, Flame, Terminal, HelpCircle, ArrowUpRight } from 'lucide-react';
import { NIDSLog } from '../types';

const INITIAL_LOGS: NIDSLog[] = [
  {
    id: 'ALRT-1002',
    timestamp: 'July 18, 23:28:10',
    sourceIp: '192.168.1.45',
    targetIp: '192.168.1.1',
    protocol: 'TCP',
    attackType: 'Normal',
    severity: 'low',
    status: 'monitored',
    payloadSummary: 'HTTPS handshake established on port 443',
    signatureMatch: 'None (Standard traffic)',
    remediation: 'No action required.'
  },
  {
    id: 'ALRT-1001',
    timestamp: 'July 18, 23:25:04',
    sourceIp: '10.0.0.12',
    targetIp: '10.0.0.2',
    protocol: 'UDP',
    attackType: 'Normal',
    severity: 'low',
    status: 'monitored',
    payloadSummary: 'NTP synchronization sync request',
    signatureMatch: 'None (Standard traffic)',
    remediation: 'No action required.'
  }
];

export default function NIDSDashboard() {
  const [logs, setLogs] = useState<NIDSLog[]>(INITIAL_LOGS);
  const [systemState, setSystemState] = useState<'nominal' | 'alert' | 'defending'>('nominal');
  const [blockedIps, setBlockedIps] = useState<string[]>(['185.190.140.10']);
  const [activeAnalysis, setActiveAnalysis] = useState<NIDSLog | null>(null);

  // Auto-generate minor normal background traffic logs when idle
  useEffect(() => {
    const interval = setInterval(() => {
      const rand = Math.random();
      if (rand > 0.7) {
        const port = Math.random() > 0.5 ? 443 : 80;
        const newLog: NIDSLog = {
          id: `ALRT-${Math.floor(Math.random() * 9000 + 1000)}`,
          timestamp: new Date().toLocaleTimeString(),
          sourceIp: `192.168.1.${Math.floor(Math.random() * 200 + 10)}`,
          targetIp: '192.168.1.1',
          protocol: 'TCP',
          attackType: 'Normal',
          severity: 'low',
          status: 'monitored',
          payloadSummary: `Outgoing connection handshake verified on TCP port ${port}`,
          signatureMatch: 'Whitelist OK',
          remediation: 'No action required.'
        };
        setLogs((prev) => [newLog, ...prev.slice(0, 9)]);
      }
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const triggerAttack = (type: 'DDoS Attack' | 'SQL Injection' | 'Brute Force' | 'Malware Beaconing') => {
    setSystemState('alert');
    const attackerIp = `${Math.floor(Math.random() * 150 + 40)}.${Math.floor(Math.random() * 200 + 10)}.${Math.floor(Math.random() * 250)}.${Math.floor(Math.random() * 254 + 1)}`;
    
    let alertLog: NIDSLog;

    switch (type) {
      case 'DDoS Attack':
        alertLog = {
          id: `ALRT-SEC-${Math.floor(Math.random() * 90000 + 10000)}`,
          timestamp: new Date().toLocaleTimeString(),
          sourceIp: attackerIp,
          targetIp: '192.168.1.1',
          protocol: 'TCP (SYN)',
          attackType: 'DDoS Attack',
          severity: 'critical',
          status: 'blocked',
          payloadSummary: 'SYN FLOOD detected - Rate exceed 10,000 packets/sec on port 80/443',
          signatureMatch: 'Scapy SYN packet delta threshold > 2000/s',
          remediation: 'Mitigated: Offending IP dropped. Rate limiting rule injected into iptables.'
        };
        break;
      case 'SQL Injection':
        alertLog = {
          id: `ALRT-SEC-${Math.floor(Math.random() * 90000 + 10000)}`,
          timestamp: new Date().toLocaleTimeString(),
          sourceIp: attackerIp,
          targetIp: '192.168.1.15',
          protocol: 'HTTP (POST)',
          attackType: 'SQL Injection',
          severity: 'high',
          status: 'blocked',
          payloadSummary: 'Payload matching regex pattern: SELECT * FROM users WHERE username = \' OR \'1\'=\'1\'',
          signatureMatch: 'Python Regex Match Pattern: (?i)(SELECT|UNION|INSERT|DELETE|DROP|OR\\s+1=1)',
          remediation: 'Mitigated: Request drop. Client IP added to blocklist. WAF rule compiled.'
        };
        break;
      case 'Brute Force':
        alertLog = {
          id: `ALRT-SEC-${Math.floor(Math.random() * 90000 + 10000)}`,
          timestamp: new Date().toLocaleTimeString(),
          sourceIp: attackerIp,
          targetIp: '192.168.1.200',
          protocol: 'SSH (22)',
          attackType: 'Brute Force',
          severity: 'high',
          status: 'quarantined',
          payloadSummary: 'SSH authentication failures limit exceeded: 45 login attempts in 15s',
          signatureMatch: 'Python Event Counter Threshold > 10 failures/minute',
          remediation: 'Mitigated: Temporarily quarantined connection. SSH port access restricted.'
        };
        break;
      case 'Malware Beaconing':
        alertLog = {
          id: `ALRT-SEC-${Math.floor(Math.random() * 90000 + 10000)}`,
          timestamp: new Date().toLocaleTimeString(),
          sourceIp: '192.168.1.104', // internal infected system
          targetIp: attackerIp, // external malicious C2 server
          protocol: 'DNS (Tunneling)',
          attackType: 'Malware Beaconing',
          severity: 'critical',
          status: 'blocked',
          payloadSummary: 'Repeated high-entropy DNS queries to unrecognized top-level domains',
          signatureMatch: 'Shannon Entropy calculation of request > 4.5 bits',
          remediation: 'Mitigated: Blocked malicious nameserver query. Isolated internal host 192.168.1.104.'
        };
        break;
    }

    setLogs((prev) => [alertLog, ...prev]);
    setActiveAnalysis(alertLog);
    setBlockedIps((prev) => [...prev, attackerIp]);

    // Change system state to defending and then nominal after 3 seconds
    setTimeout(() => {
      setSystemState('defending');
    }, 1500);

    setTimeout(() => {
      setSystemState('nominal');
    }, 4500);
  };

  return (
    <div id="nids-dashboard-container" className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-2xl">
      {/* Header */}
      <div className="bg-slate-950 px-6 py-4 border-b border-slate-800 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-emerald-500/10 text-emerald-400 rounded-lg">
            <Shield size={20} />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-slate-100 font-sans tracking-wide">
              Python intrusion Detection (NIDS) Console
            </h3>
            <p className="text-xs text-slate-400 font-mono">
              Live anomaly analysis dashboard & firewall control
            </p>
          </div>
        </div>

        {/* Live System State Indicators */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 bg-slate-900 px-3 py-1.5 rounded-lg border border-slate-800">
            <span className="relative flex h-2 w-2">
              <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${
                systemState === 'nominal' ? 'bg-emerald-400' : systemState === 'alert' ? 'bg-rose-500' : 'bg-amber-400'
              }`} />
              <span className={`relative inline-flex rounded-full h-2 w-2 ${
                systemState === 'nominal' ? 'bg-emerald-500' : systemState === 'alert' ? 'bg-rose-600' : 'bg-amber-500'
              }`} />
            </span>
            <span className="text-[10px] font-bold font-mono tracking-wider uppercase text-slate-300">
              {systemState === 'nominal' ? 'SYSTEM: SECURE' : systemState === 'alert' ? 'ALERT: ATTACK ACTIVE' : 'MITIGATING INTRUSION'}
            </span>
          </div>
        </div>
      </div>

      {/* Grid: Dashboard Details */}
      <div className="grid grid-cols-1 lg:grid-cols-12 h-[550px]">
        {/* Logs Stream (Left 7 Columns) */}
        <div className="lg:col-span-7 border-r border-slate-800 flex flex-col h-full bg-slate-950/20 overflow-hidden">
          <div className="p-3 border-b border-slate-800 bg-slate-950/40 flex items-center justify-between">
            <span className="text-[10px] font-bold font-mono text-slate-500 uppercase tracking-widest">
              Live Intrusion and Firewall Logs
            </span>
          </div>

          {/* Logs Table */}
          <div className="flex-1 overflow-y-auto p-4 space-y-2 font-mono text-xs">
            {logs.map((log) => {
              const isCrit = log.severity === 'critical' || log.severity === 'high';
              const isSelected = activeAnalysis?.id === log.id;
              return (
                <div
                  key={log.id}
                  onClick={() => setActiveAnalysis(log)}
                  className={`p-2.5 rounded-lg border cursor-pointer transition-all flex items-start gap-3 ${
                    isSelected
                      ? 'bg-emerald-500/10 border-emerald-500/60 text-slate-200'
                      : isCrit
                      ? 'bg-rose-950/20 border-rose-900/50 hover:bg-rose-950/30 text-rose-300'
                      : 'bg-slate-900/40 border-slate-800 hover:bg-slate-800/40 text-slate-300'
                  }`}
                >
                  <div className="mt-0.5">
                    {isCrit ? (
                      <ShieldAlert size={14} className="text-rose-500 animate-pulse" />
                    ) : (
                      <ShieldCheck size={14} className="text-emerald-500" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between text-[9px] text-slate-500 mb-1">
                      <span>{log.timestamp}</span>
                      <span>{log.id}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`text-[10px] font-extrabold uppercase px-1 rounded ${
                        isCrit ? 'bg-rose-500/10 text-rose-400' : 'bg-slate-850 text-slate-400'
                      }`}>
                        {log.attackType}
                      </span>
                      <span className="text-[10px] text-slate-400 truncate font-bold">
                        {log.sourceIp} → {log.targetIp}
                      </span>
                      <span className={`text-[9px] ml-auto font-semibold px-1.5 py-0.2 rounded-full ${
                        log.status === 'blocked' ? 'bg-rose-500/20 text-rose-400' : log.status === 'quarantined' ? 'bg-amber-500/20 text-amber-400' : 'bg-slate-800 text-slate-400'
                      }`}>
                        {log.status.toUpperCase()}
                      </span>
                    </div>
                    <p className="text-[10px] mt-1 text-slate-400 truncate">{log.payloadSummary}</p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Blocked IPs Pool Panel */}
          <div className="p-3 bg-slate-950/80 border-t border-slate-800 flex items-center gap-2 overflow-x-auto">
            <span className="text-[9px] font-bold text-rose-400 font-mono whitespace-nowrap">
              FIREWALL IPS BLOCKED:
            </span>
            <div className="flex gap-1.5 overflow-x-auto py-0.5">
              {blockedIps.map((ip) => (
                <span
                  key={ip}
                  className="bg-rose-950/30 border border-rose-900/50 text-[9px] px-2 py-0.5 rounded text-rose-300 font-mono"
                >
                  {ip}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Controls & Inspector (Right 5 Columns) */}
        <div className="lg:col-span-5 flex flex-col h-full bg-slate-950/40 overflow-hidden">
          
          {/* Simulation Attack Controls */}
          <div className="p-4 border-b border-slate-850 bg-slate-950/60">
            <h4 className="text-[10px] font-bold font-mono text-slate-500 uppercase tracking-widest mb-3">
              Intrusion Vector Simulator
            </h4>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => triggerAttack('DDoS Attack')}
                className="py-2 px-3 bg-rose-500/15 hover:bg-rose-500/25 border border-rose-500/20 hover:border-rose-500/40 text-rose-400 text-[10px] font-bold rounded-lg flex items-center justify-between group transition-all text-left"
              >
                <span>SYN Flood (DDoS)</span>
                <Flame size={12} className="group-hover:scale-125 transition-transform" />
              </button>
              <button
                onClick={() => triggerAttack('SQL Injection')}
                className="py-2 px-3 bg-indigo-500/15 hover:bg-indigo-500/25 border border-indigo-500/20 hover:border-indigo-500/40 text-indigo-400 text-[10px] font-bold rounded-lg flex items-center justify-between group transition-all text-left"
              >
                <span>SQL Injection (WAF)</span>
                <Zap size={12} className="group-hover:scale-125 transition-transform" />
              </button>
              <button
                onClick={() => triggerAttack('Brute Force')}
                className="py-2 px-3 bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/20 hover:border-amber-500/40 text-amber-400 text-[10px] font-bold rounded-lg flex items-center justify-between group transition-all text-left"
              >
                <span>SSH Brute Force</span>
                <Activity size={12} className="group-hover:scale-125 transition-transform" />
              </button>
              <button
                onClick={() => triggerAttack('Malware Beaconing')}
                className="py-2 px-3 bg-teal-500/15 hover:bg-teal-500/25 border border-teal-500/20 hover:border-teal-500/40 text-teal-400 text-[10px] font-bold rounded-lg flex items-center justify-between group transition-all text-left"
              >
                <span>Malware Beaconing</span>
                <Terminal size={12} className="group-hover:scale-125 transition-transform" />
              </button>
            </div>
          </div>

          {/* Mitigation/Analysis Inspector */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 font-mono text-xs bg-slate-950/20">
            <div className="flex items-center gap-1.5 border-b border-slate-850 pb-2">
              <Terminal size={13} className="text-emerald-400" />
              <span className="text-xs font-bold text-slate-300">Automated Remediation Report</span>
            </div>

            {activeAnalysis ? (
              <div className="space-y-3 text-[11px]">
                <div className="space-y-1">
                  <span className="text-slate-500 text-[10px]">THREAT CATEGORY:</span>
                  <div className="text-rose-400 font-bold text-xs uppercase">{activeAnalysis.attackType}</div>
                </div>

                <div className="space-y-1">
                  <span className="text-slate-500 text-[10px]">ANALYZER SIGNATURE MATCHED:</span>
                  <div className="bg-slate-900 border border-slate-850 p-2 rounded text-[10px] text-teal-400 break-all leading-normal font-mono">
                    {activeAnalysis.signatureMatch}
                  </div>
                </div>

                <div className="space-y-1">
                  <span className="text-slate-500 text-[10px]">LOG SUMMARY DETAIL:</span>
                  <p className="text-slate-300 text-[10px] leading-relaxed font-sans">{activeAnalysis.payloadSummary}</p>
                </div>

                <div className="p-2.5 bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 rounded-lg space-y-1">
                  <div className="flex items-center gap-1 font-bold font-sans text-[10px]">
                    <ShieldCheck size={12} /> AUTOMATED MITIGATION SUCCESSFUL
                  </div>
                  <p className="text-[9px] leading-relaxed font-sans text-emerald-200/95">
                    {activeAnalysis.remediation}
                  </p>
                </div>

                <div className="p-2.5 bg-slate-900 border border-slate-850 rounded-lg space-y-1">
                  <span className="text-[9px] text-indigo-300 font-bold flex items-center gap-1">
                    Python Source Code Snippet
                  </span>
                  <pre className="text-[8px] text-slate-400 leading-normal overflow-x-auto">
{`# Anusha's Signature Regex Filtering
import re

SIGNATURE = r"(?i)(select|union|insert|drop)"
def detect_sqli(payload):
    if re.search(SIGNATURE, payload):
        trigger_mitigation(severity="high")
        block_attacker_ip()`}
                  </pre>
                </div>
              </div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-slate-600 py-24 text-center font-sans">
                <ShieldCheck size={26} className="mb-2 text-slate-700" />
                <p className="text-[11px]">Select any signature alert log to view threat analysis, matched Python regex rules, and dynamic IPTables firewall responses.</p>
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}
