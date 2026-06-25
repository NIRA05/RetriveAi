export interface KeyInsight {
  category: string;
  label: string;
  value: string;
  citation: string;
}

export interface RiskItem {
  risk: string;
  impact: 'low' | 'medium' | 'high';
  description: string;
  recommendation: string;
  citation: string;
}

export interface RiskAssessment {
  score: number;
  category: 'low' | 'medium' | 'high';
  risks: RiskItem[];
}

export interface TimelineEvent {
  date: string;
  event: string;
  type: string;
  status: string;
  citation: string;
}

export interface GraphNode {
  id: string;
  label: string;
  type: 'person' | 'organization' | 'contract' | 'payment' | 'treatment' | 'policy' | 'regulation' | 'location';
}

export interface GraphLink {
  source: string;
  target: string;
  relationship: string;
}

export interface KnowledgeGraph {
  nodes: GraphNode[];
  links: GraphLink[];
}

export interface ActionItem {
  title: string;
  priority: 'critical' | 'high' | 'medium' | 'low';
  deadline: string;
  description: string;
  status: string;
}

export interface TableData {
  title: string;
  headers: string[];
  rows: string[][];
  analysis: string;
}

export interface LegalDetails {
  liabilityClauses: string[];
  penalties: string[];
  terminationTerms: string[];
  indemnification: string[];
  hiddenRisks: string[];
}

export interface MedicalDetails {
  patientTimeline: string[];
  medications: string[];
  allergies: string[];
  diagnoses: string[];
  treatmentHistory: string[];
}

export interface FinancialDetails {
  hiddenFees: string[];
  obligations: string[];
  revenueTrends: string[];
  interestCalculations: string[];
}

export interface ComplianceDetails {
  complianceScore: number;
  standardViolations: string[];
  industryRegulations: string[];
  auditFindings: string[];
}

export interface MissingInfoItem {
  item: string;
  severity: 'critical' | 'warning' | 'info';
  description: string;
}

export interface ExecutiveSummary {
  purpose: string;
  mainFindings: string[];
  conclusions: string[];
  shortSummary: string;
  detailedSummary: string;
}

export interface AnalysisResult {
  classification: 'legal' | 'medical' | 'financial' | 'compliance' | 'general';
  executiveSummary: ExecutiveSummary;
  keyInsights: KeyInsight[];
  riskAssessment: RiskAssessment;
  timeline: TimelineEvent[];
  knowledgeGraph: KnowledgeGraph;
  actionItems: ActionItem[];
  tables: TableData[];
  industryDetails?: {
    legal?: LegalDetails;
    medical?: MedicalDetails;
    financial?: FinancialDetails;
    compliance?: ComplianceDetails;
  };
  missingInformation: MissingInfoItem[];
}

export interface RetrievAIDocument {
  id: string;
  name: string;
  mimeType: string;
  size: number;
  uploadedAt: string;
  isTemplate?: boolean;
  content?: string; // base64 content
  textLength?: number;
  analysis?: AnalysisResult;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
  citations?: {
    source: string;
    page?: number;
    paragraph?: number;
    section?: string;
    text: string;
  }[];
  confidenceScore?: number;
  retrievalQuality?: number;
  citationQuality?: number;
}

export interface ComparisonResult {
  executiveChangeReport: string;
  riskDifferenceReport: string;
  versionComparisonSummary: string;
  addedContent: string[];
  removedContent: string[];
  modifiedClauses: {
    clause: string;
    originalText: string;
    modifiedText: string;
    riskChange: 'increased' | 'decreased' | 'unchanged';
  }[];
}

export interface ContradictionItem {
  type: string;
  description: string;
  severity: 'high' | 'medium' | 'low';
  sourceA: string;
  sourceB: string;
  detailA: string;
  detailB: string;
}

export interface ContradictionReport {
  contradictions: ContradictionItem[];
  summary: string;
}
