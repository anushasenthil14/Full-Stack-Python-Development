/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type ProjectCategory = 'cybersecurity' | 'fullstack';

export interface Project {
  id: string;
  name: string;
  description: string;
  category: ProjectCategory;
  tags: string[];
  icon: string; // lucide icon name
  highlights: string[];
}

export interface Packet {
  id: string;
  timestamp: string;
  protocol: 'TCP' | 'UDP' | 'ICMP' | 'HTTP' | 'DNS';
  sourceIp: string;
  destIp: string;
  sourcePort?: number;
  destPort?: number;
  length: number;
  summary: string;
  payload: string;
  rawHex: string;
  isSuspicious: boolean;
  threatDetails?: string;
}

export interface PhishingScenario {
  id: string;
  title: string;
  sender: string;
  senderEmail: string;
  recipient: string;
  subject: string;
  date: string;
  body: string;
  isPhishing: boolean;
  redFlags: {
    id: string;
    text: string; // The text fragment that is suspicious
    explanation: string; // Why it is suspicious
  }[];
  educationalTip: string;
}

export interface NIDSLog {
  id: string;
  timestamp: string;
  sourceIp: string;
  targetIp: string;
  protocol: string;
  attackType: 'DDoS Attack' | 'SQL Injection' | 'Brute Force' | 'Port Scan' | 'Malware Beaconing' | 'Normal';
  severity: 'critical' | 'high' | 'medium' | 'low';
  status: 'blocked' | 'detected' | 'monitored' | 'quarantined';
  payloadSummary: string;
  signatureMatch: string;
  remediation: string;
}

export interface GovernmentScheme {
  id: string;
  name: string;
  category: 'Student' | 'Farmer' | 'Business' | 'General';
  sponsor: 'Central Government' | 'State Government';
  description: string;
  benefits: string;
  requiredDocuments: string[];
  eligibility: {
    maxIncome?: number; // annual income limit
    targetStates?: string[]; // empty means all-India
    professions?: string[];
    minAge?: number;
  };
}

export interface CompetitorAnalysis {
  name: string;
  strength: string;
  weakness: string;
}

export interface StartupValidationReport {
  score: number;
  strengths: string[];
  weaknesses: string[];
  opportunities: string[];
  threats: string[];
  competitors: CompetitorAnalysis[];
  monetization: string[];
  verdict: string;
  isFallback?: boolean;
}
