import React, { useState } from 'react';
import { Mail, CheckCircle, AlertTriangle, HelpCircle, Eye, Info, Sparkles, BookOpen } from 'lucide-react';
import { PhishingScenario } from '../types';

const SCENARIOS: PhishingScenario[] = [
  {
    id: 'SCEN-01',
    title: 'Urgent Bank Verification Request',
    sender: 'Vertex Federal Bank Support',
    senderEmail: 'security-alerts@vertex-secure-verify.com',
    recipient: 'senthilanusha14@gmail.com',
    subject: 'URGENT: Suspicious Account Login Attempt - Immediate Verification Required',
    date: 'July 18, 2026 at 10:45 AM',
    isPhishing: true,
    body: `Dear Vertex Federal Bank Customer,

We have detected a highly suspicious login attempt to your online banking portal from an unrecognized IP address in Moscow, Russia. 

To safeguard your funds and prevent immediate account suspension, you MUST verify your personal identity within the next 24 hours. Failure to comply will result in an automatic block on all outgoing transactions.

Please click the secure link below to verify your login credentials and secure your account:

http://www.vertex-secure-verify.com/login/auth-session-id=49204

This is an automated system notification. Please do not reply directly to this email.

Sincerely,
Vertex Federal Security Department`,
    redFlags: [
      {
        id: 'flag-1',
        text: 'security-alerts@vertex-secure-verify.com',
        explanation: 'Suspicious Domain: Real banks use their main official domain (e.g., vertexbank.com), not misspelled or look-alike security domains like vertex-secure-verify.com.'
      },
      {
        id: 'flag-2',
        text: 'Immediate Verification Required / suspension',
        explanation: 'Extreme Urgency: Threatening immediate account suspension or transaction blocks is a classic high-pressure tactic to trigger emotional, unthinking actions.'
      },
      {
        id: 'flag-3',
        text: 'http://www.vertex-secure-verify.com/login/auth-session-id=49204',
        explanation: 'Non-Secure HTTP Link: Modern banks will NEVER direct you to an unencrypted "http" URL instead of a secure "https" gateway, and the domain matches the fake sender address.'
      },
      {
        id: 'flag-4',
        text: 'Dear Vertex Federal Bank Customer,',
        explanation: 'Generic Salutation: Banks address you by your full official name. Generic greetings like "Customer" indicate a bulk spam/phishing campaign.'
      }
    ],
    educationalTip: 'Always navigate directly to your bank\'s website by typing the official URL into your browser rather than clicking links inside warning emails.'
  },
  {
    id: 'SCEN-02',
    title: 'Legitimate Corporate HR Survey',
    sender: 'Anusha Senthil (HR Services)',
    senderEmail: 'hr@anushasenthil.dev',
    recipient: 'team@anushasenthil.dev',
    subject: 'Quarterly Employee Satisfaction & Workplace Culture Survey 2026',
    date: 'July 15, 2026 at 2:00 PM',
    isPhishing: false,
    body: `Hi Team,

As we hit the mid-year mark, we are excited to launch our anonymous Quarterly Satisfaction & Workplace Culture Survey. Your honest feedback is crucial in shaping our workspace and roadmap!

This anonymous survey is hosted entirely on our secure internal platform. It will take less than 5 minutes of your time, and the responses are strictly aggregated to protect confidentiality.

You can access the survey directly on our team portal:
https://portal.anushasenthil.dev/survey/satisfaction-2026

Please complete the survey by next Friday, July 24th, so we can compile the insights.

Thank you for your valuable feedback!

Warm regards,
Anusha Senthil
Lead, Internal Operations & IT`,
    redFlags: [],
    educationalTip: 'This email is legitimate! It features a secure official HTTPS link, a clear non-threatening corporate tone, and matches real internal activities. However, it is always safe to check the sender\'s active domain.'
  },
  {
    id: 'SCEN-03',
    title: 'Unclaimed Package Delivery Update',
    sender: 'Express Parcel Rescheduling Service',
    senderEmail: 'delivery-update@parcel-express-reschedule.com',
    recipient: 'senthilanusha14@gmail.com',
    subject: 'Notification: Failed Delivery Attempt - Action Required for Reshipping',
    date: 'July 17, 2026 at 8:15 AM',
    isPhishing: true,
    body: `EXPRESS PARCEL NOTIFICATION

We attempted to deliver a small priority package to your home address today, but our driver noted that there was no safe drop-off location or authorized signatory available.

The parcel has been returned to our local regional sorting facility. To schedule a new delivery date, we require a small $1.50 delivery correction handling fee to update our dispatch routing database.

Please complete the delivery payment page immediately to claim your package:

https://parcel-express-reschedule.com/pay/parcel-id-55102a

If the package is not claimed within 48 hours, it will be returned to the sender.

Tracking Details:
- Item: Priority Document / Envelope
- Origin: Global Dispatch Center

Thanks for choosing Express Parcel.`,
    redFlags: [
      {
        id: 'flag-1',
        text: 'parcel-express-reschedule.com',
        explanation: 'Impersonated Brand: Phishers set up custom domains like parcel-express-reschedule.com to mimic actual shipping giants (FedEx, UPS, DHL) without naming them directly.'
      },
      {
        id: 'flag-2',
        text: 'small $1.50 delivery correction handling fee',
        explanation: 'Smishing/Phishing Fee Trap: Requesting a tiny payment is a sneaky way to steal credit card details. Users often pay $1.50 without thinking, exposing their entire credit line.'
      },
      {
        id: 'flag-3',
        text: 'returned to the sender in 48 hours',
        explanation: 'Artificial Deadline: Imposing a strict 48-hour window pressures you into acting quickly before researching if you actually ordered a package.'
      }
    ],
    educationalTip: 'Delivery services never charge rerouting fees via random links. Track shipments exclusively through the official app or tracking number entered directly on original carrier sites.'
  }
];

export default function PhishingLearner() {
  const [selectedScenarioId, setSelectedScenarioId] = useState<string>(SCENARIOS[0].id);
  const [revealedFlags, setRevealedFlags] = useState<string[]>([]);
  const [userGuess, setUserGuess] = useState<'phishing' | 'safe' | null>(null);
  const [hasCheckedGuess, setHasCheckedGuess] = useState<boolean>(false);
  const [selectedFlagInfo, setSelectedFlagInfo] = useState<string | null>(null);
  const [customEmailText, setCustomEmailText] = useState<string>('');
  const [customAnalysis, setCustomAnalysis] = useState<{ keywords: string[]; score: number } | null>(null);

  const scenario = SCENARIOS.find((s) => s.id === selectedScenarioId) || SCENARIOS[0];

  const handleScenarioChange = (id: string) => {
    setSelectedScenarioId(id);
    setRevealedFlags([]);
    setUserGuess(null);
    setHasCheckedGuess(false);
    setSelectedFlagInfo(null);
  };

  const toggleRevealFlag = (flagId: string, explanation: string) => {
    if (revealedFlags.includes(flagId)) {
      setRevealedFlags((prev) => prev.filter((id) => id !== flagId));
      if (selectedFlagInfo === explanation) setSelectedFlagInfo(null);
    } else {
      setRevealedFlags((prev) => [...prev, flagId]);
      setSelectedFlagInfo(explanation);
    }
  };

  const handleQuizAnswer = (answer: 'phishing' | 'safe') => {
    setUserGuess(answer);
    setHasCheckedGuess(true);
    // Auto-reveal all flags if it's phishing
    if (answer === 'phishing' && scenario.isPhishing) {
      setRevealedFlags(scenario.redFlags.map((rf) => rf.id));
    }
  };

  const analyzeCustomEmail = () => {
    if (!customEmailText.trim()) return;
    const textLower = customEmailText.toLowerCase();
    const flags = [
      { term: 'urgent', weight: 15 },
      { term: 'immediate', weight: 10 },
      { term: 'password', weight: 10 },
      { term: 'verify', weight: 15 },
      { term: 'suspend', weight: 20 },
      { term: 'bank', weight: 10 },
      { term: 'routing', weight: 15 },
      { term: 'click here', weight: 20 },
      { term: 'http://', weight: 25 },
      { term: 'inheritance', weight: 30 },
      { term: 'claim', weight: 15 },
      { term: 'fee', weight: 15 },
      { term: 'winner', weight: 25 }
    ];

    const matchedKeywords: string[] = [];
    let phishingRiskScore = 10; // baseline

    flags.forEach((flag) => {
      if (textLower.includes(flag.term)) {
        matchedKeywords.push(flag.term.toUpperCase());
        phishingRiskScore += flag.weight;
      }
    });

    if (phishingRiskScore > 100) phishingRiskScore = 100;

    setCustomAnalysis({
      keywords: matchedKeywords,
      score: phishingRiskScore
    });
  };

  const highlightEmailBody = (body: string, redFlags: PhishingScenario['redFlags']) => {
    if (redFlags.length === 0) return <p className="whitespace-pre-line text-slate-300 leading-relaxed text-xs">{body}</p>;

    let elements: React.ReactNode[] = [];
    let currentText = body;
    let keyIdx = 0;

    // A simple parser to inject highlighting on the specific text pieces
    // To make it straightforward, we will search for the flag texts in order
    // and split the string
    let sortedFlags = [...redFlags].sort((a, b) => {
      return body.indexOf(a.text) - body.indexOf(b.text);
    });

    let index = 0;
    sortedFlags.forEach((flag) => {
      const pos = currentText.indexOf(flag.text);
      if (pos !== -1) {
        // Add leading plain text
        if (pos > 0) {
          elements.push(
            <span key={`plain-${index}`} className="whitespace-pre-line">
              {currentText.substring(0, pos)}
            </span>
          );
        }

        // Add highlighted text
        const isRevealed = revealedFlags.includes(flag.id);
        elements.push(
          <button
            key={`flag-${flag.id}`}
            onClick={() => toggleRevealFlag(flag.id, flag.explanation)}
            className={`cursor-pointer transition-all border-b-2 font-semibold select-none rounded px-0.5 ${
              isRevealed
                ? 'bg-rose-500/20 border-rose-500 text-rose-300'
                : 'bg-amber-500/10 border-amber-500/50 hover:bg-amber-500/20 text-amber-200'
            }`}
            title="Click to view explanation"
          >
            {flag.text}
          </button>
        );

        currentText = currentText.substring(pos + flag.text.length);
        index++;
      }
    });

    if (currentText.length > 0) {
      elements.push(
        <span key={`plain-end`} className="whitespace-pre-line">
          {currentText}
        </span>
      );
    }

    return <div className="text-slate-300 leading-relaxed text-xs font-sans">{elements}</div>;
  };

  return (
    <div id="phishing-learner-module" className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-2xl">
      <div className="bg-slate-950 px-6 py-4 border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-indigo-500/10 text-indigo-400 rounded-lg">
            <BookOpen size={20} />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-slate-100 font-sans tracking-wide">
              Phishing Learning & Analysis Sandbox
            </h3>
            <p className="text-xs text-slate-400 font-mono">
              Identify security threats & test email phishing vectors
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 h-[600px] bg-slate-900/50">
        {/* Email Inbox Navigation (Left 4 Columns) */}
        <div className="lg:col-span-4 border-r border-slate-800 flex flex-col h-full bg-slate-950/40">
          <div className="p-3 border-b border-slate-800/80 bg-slate-950/60">
            <span className="text-[10px] font-bold font-mono text-slate-500 uppercase tracking-widest">
              Simulated Inbox
            </span>
          </div>

          {/* Inbox Stream */}
          <div className="flex-1 overflow-y-auto divide-y divide-slate-850">
            {SCENARIOS.map((scen) => {
              const isSelected = scen.id === selectedScenarioId;
              return (
                <div
                  key={scen.id}
                  onClick={() => handleScenarioChange(scen.id)}
                  className={`p-3.5 cursor-pointer text-left transition-colors flex gap-2.5 items-start ${
                    isSelected ? 'bg-indigo-500/10' : 'hover:bg-slate-800/30'
                  }`}
                >
                  <div className={`p-2 rounded-lg mt-0.5 ${
                    scen.isPhishing ? 'bg-rose-500/10 text-rose-400' : 'bg-emerald-500/10 text-emerald-400'
                  }`}>
                    <Mail size={14} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-center gap-2">
                      <span className="text-[10px] font-semibold text-slate-400 truncate">{scen.sender}</span>
                      <span className="text-[9px] text-slate-600 font-mono">NEW</span>
                    </div>
                    <h4 className="text-xs font-semibold text-slate-200 mt-1 truncate">{scen.subject}</h4>
                    <p className="text-[10px] text-slate-500 mt-0.5 truncate">{scen.body}</p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Educational Sandbox Box */}
          <div className="p-4 border-t border-slate-850 bg-slate-950/80">
            <h4 className="text-xs font-bold text-slate-300 flex items-center gap-1.5 mb-2">
              <Sparkles size={14} className="text-indigo-400" /> Python Analyzer Sandbox
            </h4>
            <p className="text-[10px] text-slate-500 leading-normal mb-3">
              Write or paste an email template below to check its risk signature score using Anusha's validation keywords.
            </p>
            <div className="space-y-2">
              <textarea
                value={customEmailText}
                onChange={(e) => setCustomEmailText(e.target.value)}
                placeholder="Paste email text here (e.g. Urgent password verify click http://...)"
                rows={2}
                className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-[10px] font-mono text-slate-300 placeholder-slate-600 focus:outline-none focus:border-indigo-500"
              />
              <button
                onClick={analyzeCustomEmail}
                className="w-full py-1.5 bg-indigo-500 hover:bg-indigo-400 text-slate-950 font-semibold rounded-lg text-[10px] tracking-wider transition-colors"
              >
                Scan Risk Signature
              </button>
            </div>

            {customAnalysis && (
              <div className="mt-3 bg-slate-900 border border-slate-800 p-2 rounded-lg space-y-1.5 font-mono text-[9px]">
                <div className="flex justify-between">
                  <span className="text-slate-500">PHISHING RISK:</span>
                  <span className={`font-bold ${customAnalysis.score > 50 ? 'text-rose-400' : 'text-emerald-400'}`}>
                    {customAnalysis.score}%
                  </span>
                </div>
                <div className="w-full bg-slate-950 h-1 rounded overflow-hidden">
                  <div
                    className={`h-full transition-all duration-350 ${
                      customAnalysis.score > 50 ? 'bg-rose-500' : 'bg-emerald-400'
                    }`}
                    style={{ width: `${customAnalysis.score}%` }}
                  />
                </div>
                {customAnalysis.keywords.length > 0 && (
                  <div className="text-[8px] text-slate-400 flex flex-wrap gap-1 mt-1">
                    <span>KEYWORDS:</span>
                    {customAnalysis.keywords.map((k) => (
                      <span key={k} className="bg-slate-850 px-1 rounded text-indigo-300">{k}</span>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Email Client Viewer (Right 8 Columns) */}
        <div className="lg:col-span-8 flex flex-col h-full overflow-hidden bg-slate-950/20">
          
          {/* Email Headers */}
          <div className="px-6 py-4 border-b border-slate-800 bg-slate-950/60 space-y-2">
            <div className="flex items-start justify-between flex-wrap gap-2">
              <h2 className="text-sm font-bold text-slate-200">{scenario.subject}</h2>
              <span className="text-[10px] text-slate-500 font-mono bg-slate-900 border border-slate-850 px-2 py-0.5 rounded">
                ID: {scenario.id}
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 text-[11px] gap-1 font-mono text-slate-400">
              <div>
                <span className="text-slate-600">FROM:</span> {scenario.sender} <span className="text-slate-500">&lt;{scenario.senderEmail}&gt;</span>
              </div>
              <div className="md:text-right">
                <span className="text-slate-600">DATE:</span> {scenario.date}
              </div>
              <div>
                <span className="text-slate-600">TO:</span> {scenario.recipient}
              </div>
            </div>
          </div>

          {/* Email Body Workspace */}
          <div className="flex-1 overflow-y-auto p-6 bg-slate-900/10">
            <div className="bg-slate-900/90 border border-slate-850 rounded-lg p-5 shadow-inner min-h-[220px]">
              {highlightEmailBody(scenario.body, scenario.redFlags)}
            </div>
          </div>

          {/* Quiz / Decision Panel */}
          <div className="p-4 border-t border-slate-800 bg-slate-950 flex flex-col gap-3">
            
            {!hasCheckedGuess ? (
              <div className="flex flex-col md:flex-row items-center justify-between gap-4 p-2 bg-slate-900/60 rounded-xl border border-slate-800/80">
                <div className="flex items-center gap-2">
                  <HelpCircle className="text-indigo-400" size={18} />
                  <span className="text-xs font-sans font-medium text-slate-300">
                    Security Quiz: Is this inbound email safe or is it a Phishing attack?
                  </span>
                </div>
                <div className="flex gap-2 w-full md:w-auto">
                  <button
                    onClick={() => handleQuizAnswer('safe')}
                    className="flex-1 md:flex-none px-4 py-1.5 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-emerald-400 text-xs font-semibold rounded-lg transition-colors"
                  >
                    Mark as SAFE
                  </button>
                  <button
                    onClick={() => handleQuizAnswer('phishing')}
                    className="flex-1 md:flex-none px-4 py-1.5 bg-rose-500 hover:bg-rose-400 text-slate-950 text-xs font-bold rounded-lg transition-colors"
                  >
                    Mark as PHISHING
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                {/* Guess Feedback Alert */}
                <div className={`p-3.5 rounded-lg border flex items-start gap-2.5 ${
                  (userGuess === 'phishing' && scenario.isPhishing) || (userGuess === 'safe' && !scenario.isPhishing)
                    ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-300'
                    : 'bg-rose-500/10 border-rose-500/20 text-rose-300'
                }`}>
                  <div className="mt-0.5">
                    {((userGuess === 'phishing' && scenario.isPhishing) || (userGuess === 'safe' && !scenario.isPhishing)) ? (
                      <CheckCircle size={16} className="text-emerald-400" />
                    ) : (
                      <AlertTriangle size={16} className="text-rose-400" />
                    )}
                  </div>
                  <div className="space-y-1">
                    <h5 className="text-xs font-bold font-sans">
                      {((userGuess === 'phishing' && scenario.isPhishing) || (userGuess === 'safe' && !scenario.isPhishing))
                        ? 'CORRECT ANALYSIS!'
                        : 'INCORRECT ASSESSMENT - SAFETY RISK'}
                    </h5>
                    <p className="text-[11px] leading-relaxed opacity-90 font-sans">
                      {scenario.isPhishing 
                        ? `This is indeed a Phishing email! We've highlighted the ${scenario.redFlags.length} primary indicators. Hover or click highlighted text to learn why.`
                        : 'This email is legitimate and has no malicious payload. We can trust the secure portal domain.'}
                    </p>
                  </div>
                </div>

                {/* Educational Breakdown & Selected Flag Explanation */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-1.5">
                  <div className="bg-slate-900 border border-slate-800/80 p-3 rounded-lg flex items-start gap-2">
                    <Info size={16} className="text-indigo-400 mt-0.5 flex-shrink-0" />
                    <div>
                      <h6 className="text-[11px] font-bold text-slate-300">Anusha's Professional Advice:</h6>
                      <p className="text-[10px] text-slate-400 mt-0.5 leading-relaxed font-sans">{scenario.educationalTip}</p>
                    </div>
                  </div>

                  <div className="bg-slate-900 border border-slate-800/80 p-3 rounded-lg flex flex-col justify-between">
                    <div className="flex items-start gap-2">
                      <Eye size={16} className="text-amber-400 mt-0.5 flex-shrink-0" />
                      <div className="min-h-[40px]">
                        <h6 className="text-[11px] font-bold text-slate-300">Red Flag Analyzer:</h6>
                        <p className="text-[10px] text-slate-400 mt-0.5 leading-relaxed font-sans">
                          {selectedFlagInfo || 'Click any highlighted text above to inspect its security vulnerability signature.'}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}
