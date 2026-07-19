import { useState } from 'react';
import { Landmark, Search, UserCheck, FileText, CheckCircle, Clock, Send, ArrowRight, ClipboardCheck, Sparkles } from 'lucide-react';
import { GovernmentScheme } from '../types';

const SCHEMES_DATABASE: GovernmentScheme[] = [
  {
    id: 'SCH-MUDRA',
    name: 'Pradhan Mantri Mudra Yojana (PMMY)',
    category: 'Business',
    sponsor: 'Central Government',
    description: 'Provides collateral-free loans up to 10 Lakhs to non-corporate, non-farm small/micro enterprises to start or expand their business ventures.',
    benefits: 'Collateral-free micro loans in 3 tiers: Shishu (up to Rs. 50,000), Kishor (Rs. 50,000 to 5 Lakhs), and Tarun (Rs. 5 to 10 Lakhs) with low-interest rates.',
    requiredDocuments: ['Aadhaar Card', 'Business Address Proof', 'PAN Card', 'Bank Statement', 'Project Business Proposal'],
    eligibility: {
      minAge: 18,
      professions: ['Business']
    }
  },
  {
    id: 'SCH-KISAN',
    name: 'PM-Kisan Samman Nidhi',
    category: 'Farmer',
    sponsor: 'Central Government',
    description: 'An initiative by the government of India that guarantees direct financial assistance to small and marginal farmer families across the country.',
    benefits: 'Direct income support of Rs. 6,000 per year, paid in three equal installments of Rs. 2,000 directly into bank accounts.',
    requiredDocuments: ['Land Ownership Registry (Patta/Chitta)', 'Aadhaar Card', 'Bank Account Passbook', 'Active Mobile Number'],
    eligibility: {
      professions: ['Farmer']
    }
  },
  {
    id: 'SCH-SEED',
    name: 'Startup India Seed Fund Scheme (SISFS)',
    category: 'Business',
    sponsor: 'Central Government',
    description: 'Provides financial assistance to early-stage startups for proof of concept, prototype development, product trials, and market entry.',
    benefits: 'Grants up to Rs. 20 Lakhs for validation of proof of concept, or up to Rs. 50 Lakhs investment through convertible debentures or debt for scaling market fit.',
    requiredDocuments: ['DPIIT Startup Recognition Certificate', 'Detailed Project Report (DPR)', 'Pitch Deck', 'Company incorporation certificate'],
    eligibility: {
      professions: ['Business']
    }
  },
  {
    id: 'SCH-POSTMATRIC',
    name: 'National Post-Matric Scholarship Scheme',
    category: 'Student',
    sponsor: 'Central Government',
    description: 'Financial assistance for meritorious students belonging to minority communities or economically weaker sections to complete higher education.',
    benefits: 'Full tuition fee reimbursement, maintenance allowance up to Rs. 1,200 per month, and academic research grants.',
    requiredDocuments: ['Income Certificate (Annual Income < 2.5 Lakhs)', 'Community Certificate', 'Previous Class Marksheet', 'College Admission Fee Receipt', 'Student Aadhaar Card'],
    eligibility: {
      maxIncome: 250000,
      professions: ['Student']
    }
  },
  {
    id: 'SCH-PUDHUMAI',
    name: 'Pudhumai Penn Scheme (Moovalur Ramamirtham Ammaiyar)',
    category: 'Student',
    sponsor: 'State Government',
    description: 'A special welfare initiative by the Government of Tamil Nadu to support girl students from government schools pursuing higher education.',
    benefits: 'Direct benefit transfer of Rs. 1,000 per month paid directly into the student\'s bank account throughout their undergraduate degree, diploma, or ITI program.',
    requiredDocuments: ['Government School 6th to 12th Study Certificate', 'College ID Card', 'Aadhaar Card', 'Student Bank Account Details', 'Community Certificate'],
    eligibility: {
      targetStates: ['Tamil Nadu'],
      professions: ['Student']
    }
  }
];

export default function SchemeMatcher() {
  // Profile form state
  const [profession, setProfession] = useState<string>('Student');
  const [annualIncome, setAnnualIncome] = useState<number>(180000);
  const [stateName, setStateName] = useState<string>('Tamil Nadu');
  const [age, setAge] = useState<number>(20);

  // Application tracker state
  const [selectedScheme, setSelectedScheme] = useState<GovernmentScheme | null>(SCHEMES_DATABASE[4]);
  const [appStep, setAppStep] = useState<number>(0); // 0: unapplied, 1: upload docs, 2: audit, 3: approved
  const [uploadedFiles, setUploadedFiles] = useState<string[]>([]);
  const [successMsg, setSuccessMsg] = useState<string>('');

  // Filtering Logic (Python-like backend matcher logic)
  const matchedSchemes = SCHEMES_DATABASE.filter((scheme) => {
    // 1. Profession filter
    if (scheme.eligibility.professions && !scheme.eligibility.professions.includes(profession)) {
      return false;
    }
    // 2. Income filter
    if (scheme.eligibility.maxIncome && annualIncome > scheme.eligibility.maxIncome) {
      return false;
    }
    // 3. State filter
    if (scheme.eligibility.targetStates && !scheme.eligibility.targetStates.includes(stateName)) {
      return false;
    }
    // 4. Age filter
    if (scheme.eligibility.minAge && age < scheme.eligibility.minAge) {
      return false;
    }
    return true;
  });

  const selectSchemeForTrack = (sch: GovernmentScheme) => {
    setSelectedScheme(sch);
    setAppStep(0);
    setUploadedFiles([]);
    setSuccessMsg('');
  };

  const handleUploadDoc = (doc: string) => {
    if (uploadedFiles.includes(doc)) {
      setUploadedFiles((prev) => prev.filter((d) => d !== doc));
    } else {
      setUploadedFiles((prev) => [...prev, doc]);
    }
  };

  const advanceApplicationWorkflow = () => {
    if (appStep === 0) {
      if (selectedScheme && uploadedFiles.length < selectedScheme.requiredDocuments.length) {
        alert("Please upload/check all required documents first to establish validation eligibility.");
        return;
      }
      setAppStep(1); // Submitted -> auditing
      setSuccessMsg("Submitting files to the State Revenue API...");
      setTimeout(() => {
        setAppStep(2); // Auditing -> Local revenue officer review
        setSuccessMsg("Document authentication checklist success. Forwarded to local field officer.");
      }, 2500);

      setTimeout(() => {
        setAppStep(3); // Approved
        setSuccessMsg("Field verification completed. Fund disbursement workflow active!");
      }, 5500);
    }
  };

  return (
    <div id="scheme-matcher-container" className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-2xl">
      <div className="bg-slate-950 px-6 py-4 border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-amber-500/10 text-amber-400 rounded-lg">
            <Landmark size={20} />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-slate-100 font-sans tracking-wide">
              Government Scheme Matching & Organizer
            </h3>
            <p className="text-xs text-slate-400 font-mono">
              Direct benefit mapping & secure application workflow tracker
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 h-[580px] bg-slate-900/50">
        
        {/* Profile Metrics Form (Left 4 Columns) */}
        <div className="lg:col-span-4 border-r border-slate-800 flex flex-col h-full bg-slate-950/40 p-4 justify-between">
          <div className="space-y-4">
            <div className="pb-2 border-b border-slate-800">
              <span className="text-[10px] font-bold font-mono text-slate-500 uppercase tracking-widest flex items-center gap-1">
                <UserCheck size={12} className="text-amber-400" /> Matcher Profile Filters
              </span>
            </div>

            {/* Profile Inputs */}
            <div className="space-y-3.5 text-xs text-slate-300 font-sans">
              <div className="space-y-1.5">
                <label className="text-[11px] font-semibold text-slate-400">Current Profession</label>
                <select
                  value={profession}
                  onChange={(e) => setProfession(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1.5 text-slate-200 focus:outline-none focus:border-amber-500"
                >
                  <option value="Student">Student / Researcher</option>
                  <option value="Farmer">Farmer / Agro-Worker</option>
                  <option value="Business">Small Business / MSME Founder</option>
                  <option value="General">General / Other</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-[11px] font-semibold text-slate-400">Annual Family Income (INR)</label>
                <div className="relative">
                  <span className="absolute left-2.5 top-1.5 text-[10px] font-bold text-slate-500 font-mono">₹</span>
                  <input
                    type="number"
                    value={annualIncome}
                    onChange={(e) => setAnnualIncome(Number(e.target.value))}
                    className="w-full bg-slate-900 border border-slate-800 rounded-lg pl-6 pr-2.5 py-1.5 text-slate-200 font-mono focus:outline-none focus:border-amber-500"
                  />
                </div>
                <p className="text-[9px] text-slate-500 font-mono">Reimbursements apply under ₹2.5L limit</p>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-1.5">
                  <label className="text-[11px] font-semibold text-slate-400">State / Region</label>
                  <select
                    value={stateName}
                    onChange={(e) => setStateName(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 rounded-lg px-2 py-1.5 text-slate-200 focus:outline-none focus:border-amber-500"
                  >
                    <option value="Tamil Nadu">Tamil Nadu</option>
                    <option value="Karnataka">Karnataka</option>
                    <option value="Maharashtra">Maharashtra</option>
                    <option value="Delhi">Delhi</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[11px] font-semibold text-slate-400">Age (Years)</label>
                  <input
                    type="number"
                    value={age}
                    onChange={(e) => setAge(Number(e.target.value))}
                    className="w-full bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1.5 text-slate-200 font-mono focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Matches Summary Footer */}
          <div className="pt-4 border-t border-slate-800 bg-slate-950/60 p-3 rounded-lg space-y-1">
            <div className="flex justify-between items-center text-[10px] text-slate-400">
              <span>ELASTIC MATCHES:</span>
              <span className="text-amber-400 font-bold font-mono">{matchedSchemes.length} FOUND</span>
            </div>
            <p className="text-[9px] text-slate-500 leading-normal">
              Matched schemes dynamically adjust based on criteria eligibility scores mapped inside our database.
            </p>
          </div>
        </div>

        {/* Scheme Feed List (Middle 4 Columns) */}
        <div className="lg:col-span-4 border-r border-slate-800 flex flex-col h-full overflow-hidden bg-slate-950/20">
          <div className="p-3 border-b border-slate-800 bg-slate-950/40 flex items-center justify-between">
            <span className="text-[10px] font-bold font-mono text-slate-500 uppercase tracking-widest">
              Available Scheme Registry
            </span>
          </div>

          <div className="flex-1 overflow-y-auto divide-y divide-slate-850">
            {matchedSchemes.length === 0 ? (
              <div className="p-8 text-center text-slate-500 font-sans h-full flex flex-col justify-center items-center">
                <Search size={22} className="text-slate-600 mb-2" />
                <p className="text-xs">No matching schemes found for this profile profile</p>
                <p className="text-[9px] text-slate-600 mt-1">Try adjusting income limits or changing profession state filters</p>
              </div>
            ) : (
              matchedSchemes.map((sch) => {
                const isSelected = selectedScheme?.id === sch.id;
                return (
                  <div
                    key={sch.id}
                    onClick={() => selectSchemeForTrack(sch)}
                    className={`p-3.5 cursor-pointer text-left transition-colors space-y-1.5 ${
                      isSelected ? 'bg-amber-500/10' : 'hover:bg-slate-800/20'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[9px] text-slate-500 font-mono uppercase tracking-wide">
                        {sch.sponsor}
                      </span>
                      <span className="text-[8px] bg-amber-500/10 text-amber-400 font-bold px-1.5 rounded">
                        {sch.category}
                      </span>
                    </div>
                    <h4 className="text-[11px] font-bold text-slate-200 line-clamp-1">{sch.name}</h4>
                    <p className="text-[10px] text-slate-400 line-clamp-2 leading-relaxed">{sch.description}</p>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Workflow Application Tracker (Right 4 Columns) */}
        <div className="lg:col-span-4 flex flex-col h-full overflow-hidden bg-slate-950/80">
          <div className="p-3.5 border-b border-slate-800/80 flex items-center justify-between">
            <span className="text-[10px] font-bold font-mono text-slate-200 uppercase tracking-widest flex items-center gap-1">
              <ClipboardCheck size={12} className="text-amber-400" /> Live Application Desk
            </span>
          </div>

          {selectedScheme ? (
            <div className="flex-1 overflow-y-auto p-4 space-y-4 font-sans text-xs">
              <div className="space-y-1.5">
                <h4 className="text-[11px] font-bold text-slate-100">{selectedScheme.name}</h4>
                <div className="bg-slate-900 border border-slate-850 p-2.5 rounded-lg space-y-1 text-[10px] text-slate-300 leading-normal">
                  <span className="text-amber-400 font-bold">Welfare Benefits:</span>
                  <p>{selectedScheme.benefits}</p>
                </div>
              </div>

              {/* Required Documents Upload list */}
              <div className="space-y-2">
                <span className="text-[10px] font-bold font-mono text-slate-500 tracking-wider">
                  VITAL DOCUMENTS CHECKLIST
                </span>
                <p className="text-[9px] text-slate-500">Check boxes below to simulate document upload checks:</p>
                <div className="space-y-1 text-[10px] text-slate-300">
                  {selectedScheme.requiredDocuments.map((doc) => {
                    const isUploaded = uploadedFiles.includes(doc);
                    return (
                      <label
                        key={doc}
                        className={`flex items-center justify-between p-2 rounded-lg border transition-all cursor-pointer ${
                          isUploaded 
                            ? 'bg-amber-500/5 border-amber-500/20 text-slate-200' 
                            : 'bg-slate-900/40 border-slate-850 hover:bg-slate-900/80 text-slate-400'
                        }`}
                      >
                        <span className="truncate pr-2 font-mono text-[9px]">{doc}</span>
                        <input
                          type="checkbox"
                          checked={isUploaded}
                          onChange={() => handleUploadDoc(doc)}
                          className="rounded border-slate-800 bg-slate-950 text-amber-500 focus:ring-0 focus:ring-offset-0"
                        />
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* Application Workflow Status Steps */}
              <div className="space-y-2.5 pt-2 border-t border-slate-850">
                <span className="text-[10px] font-bold font-mono text-slate-500 tracking-wider">
                  APPLICATION TRACKER PIPELINE
                </span>

                <div className="relative pl-5 space-y-4 py-1">
                  {/* Stem line */}
                  <div className="absolute left-[7px] top-1 bottom-1 w-0.5 bg-slate-800" />

                  {/* Step 1: Upload */}
                  <div className="relative flex items-center gap-3">
                    <div className={`absolute -left-[23px] h-3 w-3 rounded-full border-2 border-slate-900 ${
                      uploadedFiles.length === selectedScheme.requiredDocuments.length ? 'bg-amber-400 shadow-[0_0_8px_rgba(245,158,11,0.5)]' : 'bg-slate-800'
                    }`} />
                    <div className="min-w-0">
                      <span className="text-[10px] font-bold text-slate-300 block">Step 1: Document Upload</span>
                      <span className="text-[9px] text-slate-500">
                        {uploadedFiles.length} of {selectedScheme.requiredDocuments.length} files matched
                      </span>
                    </div>
                  </div>

                  {/* Step 2: API Audit */}
                  <div className="relative flex items-center gap-3">
                    <div className={`absolute -left-[23px] h-3 w-3 rounded-full border-2 border-slate-900 ${
                      appStep >= 1 ? 'bg-amber-400 shadow-[0_0_8px_rgba(245,158,11,0.5)]' : 'bg-slate-800'
                    }`} />
                    <div className="min-w-0">
                      <span className="text-[10px] font-bold text-slate-300 block">Step 2: Automated Verification</span>
                      <span className="text-[9px] text-slate-500">Matching qualifications checklist</span>
                    </div>
                  </div>

                  {/* Step 3: Local Officer Check */}
                  <div className="relative flex items-center gap-3">
                    <div className={`absolute -left-[23px] h-3 w-3 rounded-full border-2 border-slate-900 ${
                      appStep >= 2 ? 'bg-amber-400 shadow-[0_0_8px_rgba(245,158,11,0.5)]' : 'bg-slate-800'
                    }`} />
                    <div className="min-w-0">
                      <span className="text-[10px] font-bold text-slate-300 block">Step 3: Field Officer Review</span>
                      <span className="text-[9px] text-slate-500">Approval check by Revenue Officer</span>
                    </div>
                  </div>

                  {/* Step 4: Approved/Disbursed */}
                  <div className="relative flex items-center gap-3">
                    <div className={`absolute -left-[23px] h-3 w-3 rounded-full border-2 border-slate-900 ${
                      appStep >= 3 ? 'bg-emerald-400 shadow-[0_0_8px_rgba(16,185,129,0.5)]' : 'bg-slate-800'
                    }`} />
                    <div className="min-w-0">
                      <span className="text-[10px] font-bold text-slate-300 block">Step 4: Welfare Disbursal</span>
                      <span className="text-[9px] text-slate-500">Direct Benefit Transfer (DBT) established</span>
                    </div>
                  </div>
                </div>

                {/* Submition Buttons */}
                {appStep === 0 ? (
                  <button
                    onClick={advanceApplicationWorkflow}
                    className="w-full py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded-lg text-[10px] tracking-wider transition-colors flex items-center justify-center gap-1"
                  >
                    <Send size={11} /> Submit Registration Scheme
                  </button>
                ) : (
                  <div className="p-2.5 bg-slate-900 border border-slate-850 rounded-lg space-y-1">
                    <div className="flex items-center gap-1 text-[10px] font-bold text-amber-400 font-mono">
                      {appStep === 3 ? <CheckCircle size={12} className="text-emerald-400" /> : <Clock size={12} className="animate-spin" />}
                      <span>{appStep === 3 ? 'SCHEME DISBURSED' : 'PROCESSING REGISTRATION'}</span>
                    </div>
                    <p className="text-[9px] text-slate-400 leading-normal font-sans">
                      {successMsg}
                    </p>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-slate-600 text-center font-sans p-6">
              <Landmark size={28} className="mb-2 text-slate-700 animate-pulse" />
              <p className="text-xs">Select any eligible scheme on the left to review checklists and simulate workflow audits</p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
