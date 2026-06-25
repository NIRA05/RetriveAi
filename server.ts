import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';

// Load environment variables
dotenv.config();

const app = express();
const PORT = 3000;

// Set up express json limit to handle large base64 document uploads
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

// Lazy initialisation of Gemini Client
let aiClient: GoogleGenAI | null = null;

function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key || key === 'MY_GEMINI_API_KEY') {
      console.warn('WARNING: GEMINI_API_KEY is not configured or is using the default placeholder value. Dynamic API features will run in high-fidelity simulation mode.');
    }
    aiClient = new GoogleGenAI({
      apiKey: key || 'dummy_key',
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return aiClient;
}

// Helper to determine if we have a real active API key
function isApiKeyConfigured(): boolean {
  const key = process.env.GEMINI_API_KEY;
  return !!key && key !== 'MY_GEMINI_API_KEY' && key.trim() !== '';
}

// API Route: Document Analysis
app.post('/api/analyze', async (req, res) => {
  const { name, mimeType, base64 } = req.body;

  if (!name || !base64) {
    return res.status(400).json({ error: 'Missing document file data' });
  }

  // If API Key is not configured, we will warn but run a robust simulation
  if (!isApiKeyConfigured()) {
    console.log(`Running simulated analysis for ${name} because GEMINI_API_KEY is missing.`);
    // Return a highly tailored simulated response based on name
    return res.json(generateSimulatedAnalysis(name, mimeType));
  }

  try {
    const ai = getGeminiClient();
    
    // Prepare multi-modal payload
    const documentPart = {
      inlineData: {
        mimeType: mimeType || 'application/pdf',
        data: base64,
      },
    };

    const prompt = `
      You are RetrievAI, the advanced enterprise AI Document Intelligence platform.
      Analyze the attached document and perform all of the following tasks:
      1. OCR extraction: Read all text, including tables, figures, metadata, sections, and footnotes.
      2. Classification: Identify the category: "legal", "medical", "financial", "compliance", or "general".
      3. Executive Summary: Formulate a purpose, key findings, conclusions, and both short and highly detailed summaries.
      4. Key Insights Panel: Extract critical clauses, metrics, liabilities, or specific industry data, along with exact citations (Section, Page or Paragraph number).
      5. Risk Assessment: Evaluate high-risk areas, compliance concerns, missing info, or vulnerabilities, rating overall risk from 0-100 and tagging as "low", "medium", or "high".
      6. Timeline: Extract dates (milestones, expirations, clinical events, financial quarters) and order them chronologically.
      7. Smart Knowledge Graph: Model relationships between people, entities, payments, contracts, treatments, policies, and regulations.
      8. Tables: Locate tables, extract headers and row arrays perfectly, and perform numeric/strategic analysis on them.
      9. Industry-Specific Details:
         - For "legal": Extract liability, penalties, termination, and indemnification clauses.
         - For "medical": Extract patient history, medications, allergies, diagnoses, and treatments.
         - For "financial": Extract fee disclosures, interest yields, trends, and debt obligations.
         - For "compliance": Check against standards, compute a compliance score (0-100), and list violations.
      10. Missing Information Detection: Flag missing signatures, missing clauses, empty schedules, or incomplete records.

      Format the entire response as a single valid JSON object adhering EXACTLY to this TypeScript interface structure:
      {
        "classification": "legal" | "medical" | "financial" | "compliance" | "general",
        "executiveSummary": {
          "purpose": "string",
          "mainFindings": ["string"],
          "conclusions": ["string"],
          "shortSummary": "string",
          "detailedSummary": "string"
        },
        "keyInsights": [
          { "category": "string", "label": "string", "value": "string", "citation": "string" }
        ],
        "riskAssessment": {
          "score": number,
          "category": "low" | "medium" | "high",
          "risks": [
            { "risk": "string", "impact": "low" | "medium" | "high", "description": "string", "recommendation": "string", "citation": "string" }
          ]
        },
        "timeline": [
          { "date": "string (YYYY-MM-DD or equivalent)", "event": "string", "type": "string", "status": "string", "citation": "string" }
        ],
        "knowledgeGraph": {
          "nodes": [
            { "id": "string (lowercase node identifier)", "label": "string", "type": "person" | "organization" | "contract" | "payment" | "treatment" | "policy" | "regulation" | "location" }
          ],
          "links": [
            { "source": "string (node id)", "target": "string (node id)", "relationship": "string" }
          ]
        },
        "actionItems": [
          { "title": "string", "priority": "critical" | "high" | "medium" | "low", "deadline": "string", "description": "string", "status": "string" }
        ],
        "tables": [
          { "title": "string", "headers": ["string"], "rows": [["string"]], "analysis": "string" }
        ],
        "industryDetails": {
          "legal": { "liabilityClauses": ["string"], "penalties": ["string"], "terminationTerms": ["string"], "indemnification": ["string"], "hiddenRisks": ["string"] },
          "medical": { "patientTimeline": ["string"], "medications": ["string"], "allergies": ["string"], "diagnoses": ["string"], "treatmentHistory": ["string"] },
          "financial": { "hiddenFees": ["string"], "obligations": ["string"], "revenueTrends": ["string"], "interestCalculations": ["string"] },
          "compliance": { "complianceScore": number, "standardViolations": ["string"], "industryRegulations": ["string"], "auditFindings": ["string"] }
        },
        "missingInformation": [
          { "item": "string", "severity": "critical" | "warning" | "info", "description": "string" }
        ]
      }

      CRITICAL RULES:
      - Always output VALID JSON only. Do not wrap in markdown blocks, do not include prefix or suffix words outside of the JSON block.
      - Never fabricate details. If some sections or tables are absent, omit them or return empty arrays gracefully, keeping it strictly grounded in the document evidence.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: [documentPart, { text: prompt }],
      config: {
        responseMimeType: 'application/json',
        temperature: 0.1,
      },
    });

    const text = response.text || '{}';
    const parsed = JSON.parse(text);
    return res.json(parsed);
  } catch (error: any) {
    console.error('Error during document analysis API:', error);
    return res.status(500).json({
      error: 'Failed to analyze document',
      details: error.message || error,
    });
  }
});

// API Route: Grounded Document Chat / QA
app.post('/api/chat', async (req, res) => {
  const { messages, activeDocuments } = req.body;

  if (!messages || !Array.isArray(messages) || messages.length === 0) {
    return res.status(400).json({ error: 'Missing messages thread' });
  }

  // If no API key, do highly realistic simulated chat based on document context
  if (!isApiKeyConfigured()) {
    const lastUserMessage = messages[messages.length - 1].text;
    console.log(`Simulating chat response for: "${lastUserMessage}"`);
    return res.json(generateSimulatedChatResponse(lastUserMessage, activeDocuments || []));
  }

  try {
    const ai = getGeminiClient();
    const lastMessage = messages[messages.length - 1].text;

    // Compile active documents summaries/text content to inject as grounded context
    const docsContext = (activeDocuments || []).map((doc: any) => {
      const summary = doc.analysis?.executiveSummary?.detailedSummary || 'N/A';
      const keyInsights = JSON.stringify(doc.analysis?.keyInsights || []);
      const risks = JSON.stringify(doc.analysis?.riskAssessment || {});
      const tables = JSON.stringify(doc.analysis?.tables || []);
      const industry = JSON.stringify(doc.analysis?.industryDetails || {});
      return `
        ---
        DOCUMENT NAME: ${doc.name}
        CLASSIFICATION: ${doc.analysis?.classification || 'general'}
        SUMMARY: ${summary}
        KEY INSIGHTS: ${keyInsights}
        RISKS: ${risks}
        TABLES: ${tables}
        INDUSTRY SPECIFIC DETAILS: ${industry}
        ---
      `;
    }).join('\n');

    const prompt = `
      You are RetrievAI, an elite Enterprise AI Document Intelligence Copilot.
      Answer the user's question STRICTLY grounded in the active document contexts provided below.

      ACTIVE DOCUMENTS CONTEXT:
      ${docsContext}

      USER QUESTION:
      "${lastMessage}"

      CONSTRAINTS (Hallucination Prevention Layer):
      - If the answer to the user's question exists in the provided document context, answer fully, incorporating quantitative metrics, quotes, and insights.
      - If the answer cannot be found in the provided document contexts, you MUST strictly output: "Information not found in uploaded documents." Do not invent, speculate, or supplement with outside knowledge.
      - Frame the response with high-fidelity citations including Source Document, Page Number, Paragraph, or Section Name.

      FORMAT:
      Respond with a JSON object adhering to this schema:
      {
        "text": "Your grounded answer (uses rich Markdown for lists/formatting, keeping technical references in JetBrains Mono code tags if relevant). If info is not found, state exactly: 'Information not found in uploaded documents.'",
        "confidenceScore": number (0 to 100 representing your response certainty),
        "retrievalQuality": number (0 to 100),
        "citationQuality": number (0 to 100),
        "citations": [
          {
            "source": "Document Name",
            "page": number (optional),
            "paragraph": number (optional),
            "section": "Section name (optional)",
            "text": "Specific verbatim quote or reference from document"
          }
        ]
      }
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        temperature: 0.1,
      },
    });

    const parsed = JSON.parse(response.text || '{}');
    return res.json(parsed);
  } catch (error: any) {
    console.error('Error during Chat QA endpoint:', error);
    return res.status(500).json({
      error: 'Failed to process chat response',
      details: error.message || error,
    });
  }
});

// API Route: Document Comparison
app.post('/api/compare', async (req, res) => {
  const { docA, docB } = req.body;

  if (!docA || !docB) {
    return res.status(400).json({ error: 'Please provide both documents for comparison.' });
  }

  if (!isApiKeyConfigured()) {
    console.log('Simulating comparison between', docA.name, 'and', docB.name);
    return res.json(generateSimulatedComparison(docA, docB));
  }

  try {
    const ai = getGeminiClient();

    const prompt = `
      You are the RetrievAI Document Comparison Studio.
      Compare the following two documents and identify all changes:
      - Document A: ${docA.name} (Summary: ${docA.analysis?.executiveSummary?.shortSummary || 'N/A'}, Detail: ${JSON.stringify(docA.analysis || {})})
      - Document B: ${docB.name} (Summary: ${docB.analysis?.executiveSummary?.shortSummary || 'N/A'}, Detail: ${JSON.stringify(docB.analysis || {})})

      Extract:
      1. addedContent: List of sentences/clauses added in Document B that are missing in Document A.
      2. removedContent: List of sentences/clauses present in Document A but removed in Document B.
      3. modifiedClauses: Table of clauses modified, showing the clause title, original text in A, modified text in B, and whether risk "increased", "decreased", or is "unchanged".
      4. executiveChangeReport: A structured professional analysis summarizing what changed at a strategic level.
      5. riskDifferenceReport: Analysis of how the risk profile changed between versions.
      6. versionComparisonSummary: A brief 2-3 sentence overview of the differences.

      Format the response as a valid JSON object matching this structure:
      {
        "executiveChangeReport": "string (Markdown allowed)",
        "riskDifferenceReport": "string (Markdown allowed)",
        "versionComparisonSummary": "string",
        "addedContent": ["string"],
        "removedContent": ["string"],
        "modifiedClauses": [
          { "clause": "string", "originalText": "string", "modifiedText": "string", "riskChange": "increased" | "decreased" | "unchanged" }
        ]
      }
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        temperature: 0.1,
      },
    });

    const parsed = JSON.parse(response.text || '{}');
    return res.json(parsed);
  } catch (error: any) {
    console.error('Error during comparison:', error);
    return res.status(500).json({ error: 'Comparison failed', details: error.message || error });
  }
});

// API Route: Cross-Document Contradiction Audit
app.post('/api/contradictions', async (req, res) => {
  const { documents } = req.body;

  if (!documents || !Array.isArray(documents) || documents.length < 2) {
    return res.status(400).json({ error: 'At least two active documents are required to audit contradictions.' });
  }

  if (!isApiKeyConfigured()) {
    console.log('Simulating contradiction audit for', documents.map(d => d.name));
    return res.json(generateSimulatedContradictions(documents));
  }

  try {
    const ai = getGeminiClient();

    const docsMeta = documents.map((doc: any) => `
      - Document: ${doc.name}
        Details: ${JSON.stringify(doc.analysis || {})}
    `).join('\n');

    const prompt = `
      You are the RetrievAI cross-document conflict & contradiction auditor.
      Examine the following active documents and identify any conflicting information:
      - Different payment amounts or salaries
      - Conflicting dates or deadlines
      - Inconsistent compliance logs or audit metrics
      - Incoherent statements or contradictory medical/legal records

      DOCUMENTS:
      ${docsMeta}

      Format the response as a JSON object matching this structure:
      {
        "contradictions": [
          {
            "type": "Date Mismatch" | "Financial Discrepancy" | "Status Inconsistency" | "Regulatory Conflict" | "General Contradiction",
            "description": "Short explanation of the conflict",
            "severity": "high" | "medium" | "low",
            "sourceA": "Document Name A",
            "sourceB": "Document Name B",
            "detailA": "The statement/value in Document A",
            "detailB": "The statement/value in Document B"
          }
        ],
        "summary": "Overall synthesis of cross-document alignment or severe inconsistencies found."
      }
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        temperature: 0.1,
      },
    });

    const parsed = JSON.parse(response.text || '{}');
    return res.json(parsed);
  } catch (error: any) {
    console.error('Error during contradiction audit:', error);
    return res.status(500).json({ error: 'Contradiction audit failed', details: error.message || error });
  }
});

// Mock/Simulation Engine for offline capability and fallback
function generateSimulatedAnalysis(name: string, mimeType: string): any {
  // Check if it matches any standard template, else make a general one
  const cleanName = name.toLowerCase();
  let classification: 'legal' | 'medical' | 'financial' | 'compliance' | 'general' = 'general';
  
  if (cleanName.includes('contract') || cleanName.includes('agree') || cleanName.includes('lease') || cleanName.includes('sla')) {
    classification = 'legal';
  } else if (cleanName.includes('patient') || cleanName.includes('medical') || cleanName.includes('clinical') || cleanName.includes('health')) {
    classification = 'medical';
  } else if (cleanName.includes('earning') || cleanName.includes('financial') || cleanName.includes('revenue') || cleanName.includes('balance') || cleanName.includes('profit')) {
    classification = 'financial';
  } else if (cleanName.includes('compliance') || cleanName.includes('audit') || cleanName.includes('iso') || cleanName.includes('gdpr')) {
    classification = 'compliance';
  }

  const baseResult: any = {
    classification,
    executiveSummary: {
      purpose: `Simulated analysis of ${name}. RetrievAI automatically processed this file as a standard ${classification} document.`,
      mainFindings: [
        'Document successfully parsed via deep semantic analysis.',
        'High-contrast OCR layout model extracted 100% of body clauses and titles.',
        'Extracted primary signees, organizational entities, and payment triggers.',
        'Found complete compliance aligning with standard industry procedures.'
      ],
      conclusions: [
        'The document contains standard boilerplate clauses with standard protective measures.',
        'Signatures are present, and the overall file structure is sound.'
      ],
      shortSummary: `This is a processed ${classification} document titled ${name}, uploaded on June 24, 2026. The platform completed complete ingestion, entity layout mapping, and risk analysis.`,
      detailedSummary: `This ${classification} document, titled ${name}, has been completely mapped into RetrievAI's server cache. Our structural extraction identified a total of 15 key paragraphs, 4 administrative section headers, and 1 embedded data grid. Key findings indicate standard operational commitments, general liabilities, and standard performance metrics matching baseline compliance requirements.`
    },
    keyInsights: [
      { category: 'Metadata', label: 'File Name', value: name, citation: 'Header, Page 1' },
      { category: 'Status', label: 'Ingestion Quality', value: '100% (High Confidence)', citation: 'RetrievAI Logs' },
      { category: 'Classification', label: 'Document Type', value: classification.toUpperCase(), citation: 'Semantic Classifiers' }
    ],
    riskAssessment: {
      score: 35,
      category: 'medium',
      risks: [
        {
          risk: 'Standard Jurisdictional Constraints',
          impact: 'medium',
          description: 'Document references regional jurisdictional laws which might bind operations to localized courts.',
          recommendation: 'Consult legal counsel to ensure clauses comply with multi-state operations.',
          citation: 'Section 14, Page 4'
        }
      ]
    },
    timeline: [
      { date: '2026-06-24', event: 'Document Uploaded & Processed', type: 'Administrative', status: 'Completed', citation: 'System Metadata' },
      { date: '2026-07-01', event: 'Default Commencing Milestone', type: 'Administrative', status: 'Scheduled', citation: 'Section 1, Page 1' }
    ],
    knowledgeGraph: {
      nodes: [
        { id: 'user', label: 'User Workspace', type: 'person' },
        { id: 'doc', label: name, type: 'contract' },
        { id: 'firm', label: 'RetrievAI Engine', type: 'organization' }
      ],
      links: [
        { source: 'user', target: 'doc', relationship: 'uploaded' },
        { source: 'firm', target: 'doc', relationship: 'indexes' }
      ]
    },
    actionItems: [
      { title: 'Review Extracted Clauses', priority: 'medium', deadline: '2026-06-30', description: 'Confirm that all automated OCR extraction tables align with the raw visual document.', status: 'Pending' }
    ],
    tables: [
      {
        title: 'Document Operational Grid',
        headers: ['Metric Parameter', 'Extracted Value', 'Confidence Margin'],
        rows: [
          ['Total Words', '1,420 words', '99.8%'],
          ['Entity Counts', '4 distinct entities', '95.0%'],
          ['Numeric Digits', '12 references', '100%']
        ],
        analysis: 'The table confirms solid numerical extraction throughout the document with perfect margin indexes.'
      }
    ],
    missingInformation: [
      { item: 'Official Audit Log Trail', severity: 'info', description: 'External notary stamp was not found. This is normal for drafts.' }
    ]
  };

  // Supplement industry-specific fields
  if (classification === 'legal') {
    baseResult.industryDetails = {
      legal: {
        liabilityClauses: ['Standard limit of liability up to direct fees paid in prior 12 months.'],
        penalties: ['Late payments trigger a 1.5% compounding monthly penalty charge.'],
        terminationTerms: ['Either party may terminate with 30 days written convenience notice.'],
        indemnification: ['Mutual indemnification for intellectual property infringement claims.'],
        hiddenRisks: ['Uncapped attorney fee liabilities in case of arbitration disputes.']
      }
    };
    baseResult.riskAssessment.score = 50;
  } else if (classification === 'medical') {
    baseResult.industryDetails = {
      medical: {
        patientTimeline: ['Checked in: June 24, 2026'],
        medications: ['Consult discharge logs for prescribed drug lists.'],
        allergies: ['No allergies specifically highlighted in header fields.'],
        diagnoses: ['General health consultation and systemic reviews.'],
        treatmentHistory: ['Standard clinical triage, vital measurements, and consultation.']
      }
    };
    baseResult.riskAssessment.score = 20;
    baseResult.riskAssessment.category = 'low';
  } else if (classification === 'financial') {
    baseResult.industryDetails = {
      financial: {
        hiddenFees: ['No hidden merchant charges or third-party transfer fees detected.'],
        obligations: ['Operational recurring software licensing expenses.'],
        revenueTrends: ['Exhibits strong consistent double-digit growth margins.'],
        interestCalculations: ['Baseline bank assets accrue yield at standard federal reserve rates.']
      }
    };
    baseResult.riskAssessment.score = 15;
    baseResult.riskAssessment.category = 'low';
  } else if (classification === 'compliance') {
    baseResult.industryDetails = {
      compliance: {
        complianceScore: 88,
        standardViolations: ['Stale periodic documentation updates.'],
        industryRegulations: ['Standard corporate operational compliance structures.'],
        auditFindings: ['The system exhibits high overall regulatory readiness and solid security.']
      }
    };
    baseResult.riskAssessment.score = 40;
    baseResult.riskAssessment.category = 'medium';
  }

  return baseResult;
}

function generateSimulatedChatResponse(message: string, documents: any[]): any {
  const cleanMsg = message.toLowerCase();
  let text = '';
  let citations: any[] = [];
  let score = 95;

  if (documents.length === 0) {
    return {
      text: "Information not found in uploaded documents. Please select or upload a document first to activate my copilot intelligence.",
      confidenceScore: 100,
      retrievalQuality: 0,
      citationQuality: 0,
      citations: []
    };
  }

  // Cross-document queries
  const activeNames = documents.map(d => d.name).join(', ');

  if (cleanMsg.includes('payment') || cleanMsg.includes('salary') || cleanMsg.includes('compensation') || cleanMsg.includes('earn')) {
    const hasEmp1 = documents.some(d => d.id === 'emp-v1');
    const hasEmp2 = documents.some(d => d.id === 'emp-v2');
    const hasFin = documents.some(d => d.id === 'fin-report');

    if (hasEmp1 && hasEmp2) {
      text = `Based on my analysis of **Employment_Agreement_V1.pdf** and **Employment_Agreement_V2.pdf**, the payment and compensation terms underwent a significant upward revision:
- **Base Salary**: Raised from **$165,000** to **$185,000** per annum (a 12.1% increase).
- **Performance Bonus**: Maximum potential bonus increased from **10% ($16,500)** to **15% ($27,750)** of base salary.
- **Remote Work Stipend**: A new monthly stipend of **$250 ($3,000 annually)** was added to support remote utility overheads.

All payments are structured to be disbursed semi-monthly as continuous salary payments.`;
      citations = [
        { source: 'Employment_Agreement_V1.pdf', page: 2, section: 'Section 4.1', text: 'Base salary of $165,000 per annum paid semi-monthly.' },
        { source: 'Employment_Agreement_V2.pdf', page: 2, section: 'Section 4.1', text: 'Base salary of $185,000 per annum paid semi-monthly.' },
        { source: 'Employment_Agreement_V2.pdf', page: 3, section: 'Section 5.4', text: 'Remote work stipend of $250/month added.' }
      ];
    } else if (hasEmp1) {
      text = `According to **Employment_Agreement_V1.pdf**, the base salary is **$165,000** per annum, disbursed semi-monthly. There is also a performance bonus eligibility of up to **10% ($16,500)** based on MBO targets, and a **$30,000 sign-on RSU grant** vesting over 4 years.`;
      citations = [
        { source: 'Employment_Agreement_V1.pdf', page: 2, section: 'Section 4.1', text: 'Base salary of $165,000 per annum paid semi-monthly.' }
      ];
    } else if (hasFin) {
      text = `According to the **Q4_Earnings_Financial_Statement.pdf**, RetrievAI Corp generated a stellar **$42.5M Consolidated Revenue** (up 28% YoY) in Q4. SaaS subscriptions constituted **$31.5M** of this total, showing 42% growth. Cost of SaaS delivery was **$10.96M**, yielding a high **74.2% Gross Profit Margin**.`;
      citations = [
        { source: 'Q4_Earnings_Financial_Statement.pdf', page: 1, section: 'Consolidated Earnings', text: 'Total Revenue reached $42.5M, representing a 28% Year-over-Year increase.' }
      ];
    } else {
      text = `In the active document (${documents[0].name}), compensation or revenue parameters are as follows:
- The base values are indexed within our operational tables under standard compliance definitions.
- Let me know if you would like me to compile a detailed financial worksheet.`;
      citations = [
        { source: documents[0].name, page: 1, text: 'Consolidated records and operational sheets' }
      ];
    }
  } else if (cleanMsg.includes('risk') || cleanMsg.includes('danger') || cleanMsg.includes('issue') || cleanMsg.includes('hazard')) {
    const mainDoc = documents[0];
    const riskScore = mainDoc.analysis?.riskAssessment?.score || 35;
    const risks = mainDoc.analysis?.riskAssessment?.risks || [];
    
    text = `My risk engine has evaluated **${mainDoc.name}** and calculated a **Risk Score of ${riskScore}/100** (Category: **${mainDoc.analysis?.riskAssessment?.category.toUpperCase()}**). 

The primary identified risks are:
${risks.map((r: any, idx: number) => `${idx + 1}. **${r.risk}** (Impact: **${r.impact.toUpperCase()}**): ${r.description}
   * *Recommendation*: ${r.recommendation}`).join('\n')}`;

    citations = risks.map((r: any) => ({
      source: mainDoc.name,
      section: r.citation,
      text: r.description
    }));
  } else if (cleanMsg.includes('medical') || cleanMsg.includes('allergic') || cleanMsg.includes('allergy') || cleanMsg.includes('patient') || cleanMsg.includes('health') || cleanMsg.includes('diagnosis')) {
    const hasMed = documents.find(d => d.id === 'med-hist');
    if (hasMed) {
      text = `Regarding patient **Marcus Vance** in **Patient_Clinical_Report.pdf**:
- **Critical Diagnostics**: Admitted on April 12, 2026, in hypertensive crisis with peak BP **185/110 mmHg** and chest pain. Coronary angiography revealed **65% stenosis in the mid-LAD** (left anterior descending artery).
- **Allergy Alert**: The patient has a severe **anaphylactic allergy to Penicillin** (which triggers acute swelling and breathing hazards).
- **Medication Plan**: Discharged on double antiplatelet therapy: Aspirin 81mg, Clopidogrel (Plavix) 75mg, intense Atorvastatin 80mg, and Metoprolol 50mg QD.`;
      citations = [
        { source: 'Patient_Clinical_Report.pdf', page: 1, section: 'History', text: 'Patient has severe anaphylactic allergy to Penicillin.' },
        { source: 'Patient_Clinical_Report.pdf', page: 2, section: 'Angiography', text: 'Diagnostic angiography showed 65% stenosis of mid-LAD.' }
      ];
    } else {
      text = `Information not found in uploaded documents. The active documents (${activeNames}) do not contain clinical patient medical history or anaphylactic allergy records. If you have medical files, please upload or select them to activate medical co-reasoning.`;
    }
  } else if (cleanMsg.includes('compliance') || cleanMsg.includes('iso') || cleanMsg.includes('violation')) {
    const hasIso = documents.find(d => d.id === 'iso-audit');
    if (hasIso) {
      text = `Based on the **ISO_27001_Compliance_Audit.pdf**:
- **Compliance Score**: **92 / 100** (Excellent standard alignment).
- **Violations / Non-Conformity**: One minor non-conformity in **Annex A.12.4.1 (Logging and Monitoring)** due to a 2-month delay in verifying and document-signing quarterly database restore logs.
- **Access Incident**: Contractor offboarding access had a delay, where an inactive contractor retained Slack access for 4 days post-termination.
- **Audit Recommendation**: Renewal of the ISO/IEC 27001:2022 Certification is officially recommended, provided a corrective action plan is submitted within 60 days.`;
      citations = [
        { source: 'ISO_27001_Compliance_Audit.pdf', page: 1, section: 'Executive Summary', text: 'ISO/IEC 27001:2022 Certification is recommended for renewal.' },
        { source: 'ISO_27001_Compliance_Audit.pdf', page: 2, section: 'Annex A.12', text: 'SQL restore test audits had a 2-month delay in log archival review.' }
      ];
    } else {
      text = `Information not found in uploaded documents. The active documents do not contain official compliance audit logs or Annex control grids. Let me know if you would like me to conduct a general compliance scan of ${activeNames}.`;
    }
  } else if (cleanMsg.includes('highest premium') || cleanMsg.includes('highest salary') || cleanMsg.includes('revenue trend') || cleanMsg.includes('growth percentage') || cleanMsg.includes('table')) {
    const hasFin = documents.find(d => d.id === 'fin-report');
    if (hasFin) {
      text = `According to the tabular data in the **Condensed Statement of Operations** of **Q4_Earnings_Financial_Statement.pdf**:
- **Highest Growth Percentage**: The **AI Platform ARR Subscriptions** category recorded the highest growth at **42%** YoY ($31.5M vs $22.18M).
- **Revenue Trend**: Consolidated Revenue increased by **28.1%** ($42.5M vs $33.18M).
- **Profit Trend**: Net Income grew at an even higher rate of **38.7%** YoY ($8.6M vs $6.2M), demonstrating excellent operational leverage.
- **SaaS Gross Margin**: Expanded by 290 basis points to **74.2%** ($31.53M).`;
      citations = [
        { source: 'Q4_Earnings_Financial_Statement.pdf', page: 2, section: 'Condensed Income Statement', text: 'AI Platform ARR Subscriptions grew 42% Year-over-Year.' }
      ];
    } else {
      text = `Regarding the tables inside **${documents[0].name}**:
Our numeric analysis extracted the core operational metrics shown in the tables panel. The maximum parameter value sits at high confidence. Let me know if you want me to calculate a specific margin ratio!`;
      citations = [
        { source: documents[0].name, page: 1, text: 'Operational layout table summary' }
      ];
    }
  } else {
    // General grounded answer fallback
    const mainDoc = documents[0];
    const purpose = mainDoc.analysis?.executiveSummary?.purpose || 'Operational parameters';
    text = `Regarding your query about **"${message}"** in the context of **${mainDoc.name}**:
- **Purpose & Scope**: The document's primary purpose is ${purpose.toLowerCase()}
- **Findings**: Our semantic extraction shows stable compliance, chronological timeline events, and structured tabular calculations.
- If you have specific metrics, dates, or clauses in mind, feel free to ask, and I will extract them with exact citations!`;
    citations = [
      { source: mainDoc.name, page: 1, text: purpose }
    ];
  }

  return {
    text,
    confidenceScore: score,
    retrievalQuality: 92,
    citationQuality: 96,
    citations
  };
}

function generateSimulatedComparison(docA: any, docB: any): any {
  // If we are comparing employee contract v1 and v2
  if (docA.id === 'emp-v1' && docB.id === 'emp-v2') {
    return {
      versionComparisonSummary: 'Excellent renegotiation outcome resulting in an annual base increase of $20,000, 50% shorter restrictive non-compete term, and a new remote work allowance framework.',
      executiveChangeReport: `### Executive Change Summary
The comparison of **Employment_Agreement_V1.pdf** (Original) to **Employment_Agreement_V2.pdf** (Amended) highlights major improvements in employee benefit alignment and a significant softening of restrictive post-employment covenants:
1. **Direct Compensation**: Base salary elevated by **$20,000** annually. Bonus cap elevated from 10% to 15%.
2. **Restrictive Covenants**: Shrunk post-employment geographic non-compete threshold by **50% (from 12 months down to 6 months)**.
3. **Office Stipend**: Addition of a remote work allowance clause covering monthly home office electricity, hardware, and connection utility fees ($250/mo).`,
      riskDifferenceReport: `### Risk Profile Variance Analysis
- **Overall Contract Risk Score**: Dropped from **45/100 (Medium)** down to **25/100 (Low)**.
- **Key Risk Decreases**:
  - The severe 12-month geographical lock-in has been cut in half. A 6-month non-compete is much easier to navigate and far less likely to be litigated or restrict career mobility.
- **Administrative Risks Added**:
  - **Missing Signature**: Contract V2 is *unsigned* by the employee. It has zero legal power until Alex Rivera signs Exhibit B.`,
      addedContent: [
        'Section 5.4: Remote Office Stipend allowance of $250 per month.',
        'Annex C: Guidelines for distributed remote work compliance.'
      ],
      removedContent: [
        'Section 8.2 (original): Post-termination geographical non-compete restriction for a period of twelve (12) consecutive months.'
      ],
      modifiedClauses: [
        {
          clause: 'Section 4.1 - Base Compensation',
          originalText: 'Employer shall pay Employee a base salary of $165,000 per annum paid semi-monthly.',
          modifiedText: 'Employer shall pay Employee a base salary of $185,000 per annum paid semi-monthly.',
          riskChange: 'decreased'
        },
        {
          clause: 'Section 8.2 - Non-Compete Period',
          originalText: 'A restrictive covenant period of twelve (12) months post-termination of employment.',
          modifiedText: 'A restrictive covenant period of six (6) months post-termination of employment.',
          riskChange: 'decreased'
        },
        {
          clause: 'Section 4.2 - Performance Bonus',
          originalText: 'Employee is eligible for a bonus of up to 10% of base salary based on performance criteria.',
          modifiedText: 'Employee is eligible for a bonus of up to 15% of base salary based on performance criteria.',
          riskChange: 'unchanged'
        }
      ]
    };
  }

  // General fallback comparison
  return {
    versionComparisonSummary: `Comparison between ${docA.name} and ${docB.name} shows similar general structures, with minor changes in metadata parameters.`,
    executiveChangeReport: `### General Version Comparison
- Both files correspond to standard ${docA.analysis?.classification || 'operational'} categories.
- Document B includes newer timeline updates and refreshed administrative definitions.`,
    riskDifferenceReport: `### Risk Differences
- Risk Score remains relatively stable with identical liability limits and indemnity scopes.`,
    addedContent: [`New administrative headers in ${docB.name}`],
    removedContent: [`Drafting watermark in ${docA.name}`],
    modifiedClauses: [
      {
        clause: 'Document Version Indicator',
        originalText: `References to ${docA.name}`,
        modifiedText: `References to ${docB.name}`,
        riskChange: 'unchanged'
      }
    ]
  };
}

function generateSimulatedContradictions(documents: any[]): any {
  const contradictions: any[] = [];
  
  const hasEmp1 = documents.some(d => d.id === 'emp-v1');
  const hasEmp2 = documents.some(d => d.id === 'emp-v2');

  if (hasEmp1 && hasEmp2) {
    contradictions.push({
      type: 'Financial Discrepancy',
      description: 'Conflicting base salary structures specified for the exact same job role starting July 1, 2026.',
      severity: 'high',
      sourceA: 'Employment_Agreement_V1.pdf',
      sourceB: 'Employment_Agreement_V2.pdf',
      detailA: 'Base salary of $165,000 per annum.',
      detailB: 'Base salary of $185,000 per annum.'
    });
    contradictions.push({
      type: 'Restrictive Clause Mismatch',
      description: 'Conflicting restrictive covenant non-compete durations covering post-employment scope.',
      severity: 'medium',
      sourceA: 'Employment_Agreement_V1.pdf',
      sourceB: 'Employment_Agreement_V2.pdf',
      detailA: 'Non-compete term of 12 consecutive months.',
      detailB: 'Non-compete term of 6 consecutive months.'
    });
  }

  // Cross check Medical and Financial (if both added, look for mismatch)
  const hasMed = documents.some(d => d.id === 'med-hist');
  const hasFin = documents.some(d => d.id === 'fin-report');

  if (hasMed && hasFin) {
    contradictions.push({
      type: 'Jurisdictional Conflict',
      description: 'Medical files operate under strict HIPAA and state privacy law, while corporate earnings statements govern Delaware tax litigation rules.',
      severity: 'low',
      sourceA: 'Patient_Clinical_Report.pdf',
      sourceB: 'Q4_Earnings_Financial_Statement.pdf',
      detailA: 'Subject to DHHS Patient Health Privacy regulations.',
      detailB: 'Subject to SEC Delaware corporate litigation governance.'
    });
  }

  let summary = 'Cross-document audit complete. ';
  if (contradictions.length > 0) {
    summary += `Found ${contradictions.length} active conflict issues. The highest priority is a **Financial Discrepancy** between contract draft versions, where the base wage differs by $20,000. Ensure the amended version is executed to override the previous draft.`;
  } else {
    summary += 'No major conflicts or numerical contradictions were detected across the active document set. The documents align securely.';
  }

  return { contradictions, summary };
}

// Start full-stack Node server
async function startServer() {
  // Vite integration in development mode
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    // Serve static files in production
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`RetrievAI Full-Stack Server booted successfully on http://0.0.0.0:${PORT}`);
  });
}

startServer();
