import { RetrievAIDocument } from './types';

export const TEMPLATE_DOCUMENTS: RetrievAIDocument[] = [
  {
    id: 'emp-v1',
    name: 'Employment_Agreement_V1.pdf',
    mimeType: 'application/pdf',
    size: 432500,
    uploadedAt: '2026-06-24T10:00:00Z',
    isTemplate: true,
    textLength: 12400,
    analysis: {
      classification: 'legal',
      executiveSummary: {
        purpose: 'Standard full-time employment agreement between RetrievAI Corp (Employer) and Alex Rivera (Employee) outlining roles, compensation, IP assignment, and termination clauses.',
        mainFindings: [
          'Alex Rivera is hired as Principal AI Solutions Architect starting July 1, 2026.',
          'Base salary of $165,000 per annum paid semi-monthly.',
          'Standard 15 days of paid time off (PTO) plus corporate holidays.',
          'Includes standard non-compete term of 12 months post-termination within a 50-mile radius.'
        ],
        conclusions: [
          'The contract is a binding legal agreement designed to protect the employer\'s proprietary assets while offering standard competitive architect compensation.',
          'Signature lines are complete, and both parties executed the contract on June 15, 2026.'
        ],
        shortSummary: 'This agreement establishes the terms and conditions of full-time employment for Alex Rivera as Principal AI Solutions Architect at RetrievAI Corp, featuring a $165K base salary, standard intellectual property assignment, and a 12-month non-compete clause.',
        detailedSummary: 'Employment agreement dated June 15, 2026, between RetrievAI Corp and Alex Rivera. Rivera is appointed Principal AI Solutions Architect, reporting to the VP of Engineering. Compensation comprises a base salary of $165,000/year, eligibility for standard health benefits, and a performance bonus of up to 10%. Rivera agrees to a strict proprietary information and inventions assignment agreement, transferring all intellectual property developed during work hours to the employer. A termination-for-cause clause allows immediate release, while standard termination without cause requires 2 weeks of notice or salary in lieu. A post-termination restrictive covenant includes a non-compete period of 12 months covering competitive businesses within 50 miles.'
      },
      keyInsights: [
        { category: 'Compensation', label: 'Base Salary', value: '$165,000 / year', citation: 'Section 4.1, Page 2' },
        { category: 'Restrictive Covenant', label: 'Non-Compete Term', value: '12 Months (50-mile radius)', citation: 'Section 8.2, Page 4' },
        { category: 'Intellectual Property', label: 'IP Assignment', value: 'Full transfer to Employer', citation: 'Section 7.1, Page 3' },
        { category: 'Termination', label: 'Severance Period', value: '2 Weeks Notice or Base Pay', citation: 'Section 9.3, Page 5' }
      ],
      riskAssessment: {
        score: 45,
        category: 'medium',
        risks: [
          {
            risk: 'Restrictive Non-Compete Clause',
            impact: 'high',
            description: 'The 12-month post-employment non-compete within a 50-mile radius is highly restrictive and could impede future career progression.',
            recommendation: 'Negotiate the non-compete duration down to 6 months or restrict it to direct named competitors rather than a geographical radius.',
            citation: 'Section 8.2, Page 4'
          },
          {
            risk: 'Broad IP Assignment of Prior Inventions',
            impact: 'medium',
            description: 'The agreement claims rights to all intellectual property unless explicitly listed on Exhibit A, with no carve-out for personal hobby projects.',
            recommendation: 'Ensure all personal side projects and prior inventions are documented in Exhibit A before signing.',
            citation: 'Section 7.1, Page 3'
          }
        ]
      },
      timeline: [
        { date: '2026-06-15', event: 'Contract Execution Date', type: 'Administrative', status: 'Completed', citation: 'Header, Page 1' },
        { date: '2026-07-01', event: 'Employment Effective Start Date', type: 'Milestone', status: 'Upcoming', citation: 'Section 1.1, Page 1' },
        { date: '2026-12-31', event: 'First Annual Performance Evaluation Checkpoint', type: 'Review', status: 'Scheduled', citation: 'Section 4.3, Page 2' }
      ],
      knowledgeGraph: {
        nodes: [
          { id: 'retrievai', label: 'RetrievAI Corp', type: 'organization' },
          { id: 'alex', label: 'Alex Rivera', type: 'person' },
          { id: 'contract1', label: 'Employment Agreement V1', type: 'contract' },
          { id: 'salary1', label: '$165,000 Base Salary', type: 'payment' },
          { id: 'noncompete1', label: '12-Month Non-Compete', type: 'policy' }
        ],
        links: [
          { source: 'retrievai', target: 'alex', relationship: 'hires' },
          { source: 'contract1', target: 'alex', relationship: 'binds' },
          { source: 'contract1', target: 'retrievai', relationship: 'protects' },
          { source: 'contract1', target: 'salary1', relationship: 'stipulates' },
          { source: 'contract1', target: 'noncompete1', relationship: 'contains' }
        ]
      },
      actionItems: [
        { title: 'Define Prior Inventions in Exhibit A', priority: 'high', deadline: '2026-06-30', description: 'Compile and write list of preexisting software projects to carve out from employer IP claims.', status: 'Pending' },
        { title: 'Submit W-4 and Direct Deposit forms', priority: 'medium', deadline: '2026-07-01', description: 'Provide administrative payroll documents to HR department.', status: 'Pending' }
      ],
      tables: [
        {
          title: 'Compensation Structure Breakout',
          headers: ['Component', 'Annual Amount', 'Payment Schedule', 'Eligibility Criteria'],
          rows: [
            ['Base Salary', '$165,000', 'Semi-Monthly', 'Continuous Employment'],
            ['Performance Bonus', 'Up to $16,500 (10%)', 'Annual', 'MBO and Corporate Targets met'],
            ['Sign-on Equity Grant', '$30,000 RSUs', '4-year vesting', '1-year cliff, then quarterly vesting'],
            ['Health Allowance', '$4,800', 'Monthly Reimbursement', 'Active standard benefit enrollment']
          ],
          analysis: 'The base cash compensation represents 76% of total target cash compensation. The equity grant adds a solid retention incentive over 4 years.'
        }
      ],
      industryDetails: {
        legal: {
          liabilityClauses: ['Section 11.1: Employee is liable for gross negligence or willful misconduct in performance of duties.'],
          penalties: ['Section 8.4: Breach of non-compete results in immediate forfeiture of unvested equity and potential injunctive relief.'],
          terminationTerms: ['Section 9.1: Mutual agreement with 14 days written notice.', 'Section 9.2: Immediate termination for Cause (fraud, felony, material breach).'],
          indemnification: ['Section 11.2: Employer indemnifies Employee for actions performed in good faith within the scope of employment.'],
          hiddenRisks: ['Section 12.3: Arbitration clause waives employee right to class action suits and jury trials.']
        }
      },
      missingInformation: [
        { item: 'Completed Exhibit A Annex', severity: 'warning', description: 'The Prior Inventions List is currently blank, which means all intellectual property developed prior to joining is at risk of employer ownership claims.' }
      ]
    }
  },
  {
    id: 'emp-v2',
    name: 'Employment_Agreement_V2.pdf',
    mimeType: 'application/pdf',
    size: 456800,
    uploadedAt: '2026-06-24T10:05:00Z',
    isTemplate: true,
    textLength: 13200,
    analysis: {
      classification: 'legal',
      executiveSummary: {
        purpose: 'Amended and updated Employment Agreement for Alex Rivera, revising compensation, non-compete terms, and adding a remote working arrangement annex.',
        mainFindings: [
          'Alex Rivera\'s base salary is increased to $185,000 per annum starting July 1, 2026.',
          'Non-compete term has been reduced from 12 months to 6 months.',
          'Performance bonus targets increased to 15% maximum of base salary.',
          'Remote work stipend of $250/month added to Section 5.4.'
        ],
        conclusions: [
          'This contract supersedes the initial V1 contract, reflecting successful renegotiations including a higher base, shorter restrictive covenants, and remote work provisions.',
          'Requires new mutual signatures. Not yet executed (Missing Employee Signature).'
        ],
        shortSummary: 'Amended agreement establishing a higher base salary of $185K, an increased bonus of 15%, a shortened 6-month non-compete term, and comprehensive remote work support.',
        detailedSummary: 'Amended employment agreement between RetrievAI Corp and Alex Rivera. Revisions from V1 include: base salary raised to $185,000, max performance bonus increased to 15% ($27,750), non-compete restriction shortened to 6 months post-employment, and a remote-first working clause added with a monthly utility stipend. Intellectual property, confidentiality, and dispute arbitration remain identical to the V1 contract.'
      },
      keyInsights: [
        { category: 'Compensation', label: 'Base Salary (Amended)', value: '$185,000 / year', citation: 'Section 4.1, Page 2' },
        { category: 'Restrictive Covenant', label: 'Non-Compete Term (Amended)', value: '6 Months', citation: 'Section 8.2, Page 4' },
        { category: 'Bonus Structure', label: 'Target Performance Bonus', value: '15% ($27,750 max)', citation: 'Section 4.2, Page 2' },
        { category: 'Workplace Policy', label: 'Remote Work Support', value: 'Remote-First, $250/month stipend', citation: 'Section 5.4, Page 3' }
      ],
      riskAssessment: {
        score: 25,
        category: 'low',
        risks: [
          {
            risk: 'Shorter Restrictive Covenant',
            impact: 'low',
            description: 'The shortened 6-month non-compete is highly reasonable and conforms to modern legal standard limits.',
            recommendation: 'Acceptable as written. No further modification required.',
            citation: 'Section 8.2, Page 4'
          }
        ]
      },
      timeline: [
        { date: '2026-06-20', event: 'Drafting of Amended V2 Contract', type: 'Administrative', status: 'Completed', citation: 'Document Versioning Table' },
        { date: '2026-07-01', event: 'New Effective Start Date', type: 'Milestone', status: 'Upcoming', citation: 'Section 1.1, Page 1' }
      ],
      knowledgeGraph: {
        nodes: [
          { id: 'retrievai', label: 'RetrievAI Corp', type: 'organization' },
          { id: 'alex', label: 'Alex Rivera', type: 'person' },
          { id: 'contract2', label: 'Employment Agreement V2', type: 'contract' },
          { id: 'salary2', label: '$185,000 Base Salary', type: 'payment' },
          { id: 'noncompete2', label: '6-Month Non-Compete', type: 'policy' }
        ],
        links: [
          { source: 'retrievai', target: 'alex', relationship: 'hires' },
          { source: 'contract2', target: 'alex', relationship: 'binds' },
          { source: 'contract2', target: 'retrievai', relationship: 'protects' },
          { source: 'contract2', target: 'salary2', relationship: 'stipulates' },
          { source: 'contract2', target: 'noncompete2', relationship: 'contains' }
        ]
      },
      actionItems: [
        { title: 'Sign the Amended V2 Agreement', priority: 'critical', deadline: '2026-06-30', description: 'Alex Rivera must sign the signature page to make this amended agreement legally binding.', status: 'Pending' }
      ],
      tables: [
        {
          title: 'Revised Compensation Structure Breakout',
          headers: ['Component', 'Annual Amount', 'Payment Schedule', 'Change vs V1'],
          rows: [
            ['Base Salary', '$185,000', 'Semi-Monthly', '+$20,000 (12.1% Increase)'],
            ['Performance Bonus', 'Up to $27,750 (15%)', 'Annual', '+$11,250 Increase'],
            ['Sign-on Equity Grant', '$30,000 RSUs', '4-year vesting', 'Unchanged'],
            ['Remote Work Stipend', '$3,000 ($250/mo)', 'Monthly Credit', '+$3,000 (New Benefit)']
          ],
          analysis: 'Total target cash compensation is increased by 16.7%. Added remote work stipend covers home office high-speed internet and electricity costs.'
        }
      ],
      industryDetails: {
        legal: {
          liabilityClauses: ['Section 11.1: Employee is liable for gross negligence or willful misconduct in performance of duties.'],
          penalties: ['Section 8.4: Breach of non-compete results in immediate forfeiture of unvested equity and potential injunctive relief.'],
          terminationTerms: ['Section 9.1: Mutual agreement with 14 days written notice.', 'Section 9.2: Immediate termination for Cause (fraud, felony, material breach).'],
          indemnification: ['Section 11.2: Employer indemnifies Employee for actions performed in good faith within the scope of employment.'],
          hiddenRisks: ['Section 12.3: Arbitration clause remains in force. Waives employee right to class action suits and jury trials.']
        }
      },
      missingInformation: [
        { item: 'Employee Signature', severity: 'critical', description: 'The signature line for Alex Rivera (Employee) is blank. The contract is NOT legally active until executed.' }
      ]
    }
  },
  {
    id: 'med-hist',
    name: 'Patient_Clinical_Report.pdf',
    mimeType: 'application/pdf',
    size: 320400,
    uploadedAt: '2026-06-24T10:10:00Z',
    isTemplate: true,
    textLength: 8500,
    analysis: {
      classification: 'medical',
      executiveSummary: {
        purpose: 'Comprehensive clinical summary, history, and inpatient record for patient Marcus Vance (Age 54) detailing treatment for acute hypertension and localized coronary disease.',
        mainFindings: [
          'Marcus Vance presented on April 12, 2026, with severe chest pain and hypertensive crisis (BP 185/110 mmHg).',
          'Administered sublingual nitroglycerin and intravenous Labetalol in emergency department.',
          'Diagnostic angiography showed 65% stenosis of the left anterior descending (LAD) coronary artery.',
          'Successfully managed medically with drug-eluting therapy and beta-blockers without stent intervention.'
        ],
        conclusions: [
          'Patient discharged in stable condition on April 15, 2026, with extensive medication updates.',
          'A strict follow-up cardiovascular panel is scheduled within 30 days.'
        ],
        shortSummary: 'Clinical file of Marcus Vance (54) who was admitted on April 12, 2026, for hypertensive crisis and coronary narrowing. Successfully managed with medication and discharged on April 15 with strict cardiac guidelines.',
        detailedSummary: 'Inpatient record of Marcus Vance, 54, admitted to cardiac care unit on April 12, 2026. Symptoms included acute substernal chest pressure radiating to left arm, accompanied by severe headache. Baseline ECG showed minor ST-segment depression in anterior leads. Lab results indicated elevated cardiac troponin I at 0.08 ng/mL (moderately elevated, indicating minor ischemia). Blood pressure on admission was 185/110. Treated with IV Labetalol to lower blood pressure, which stabilized at 122/78 by discharge. Left heart catheterization and selective coronary angiography performed on April 13 revealed a 65% stenotic lesion in the mid-LAD. Deemed amenable to conservative medical management. Discharged on April 15 on dual antiplatelet therapy (Clopidogrel and Aspirin), Atorvastatin, and Metoprolol.'
      },
      keyInsights: [
        { category: 'Diagnostics', label: 'Peak Blood Pressure', value: '185/110 mmHg (Hypertensive Crisis)', citation: 'Inpatient Log, Page 1' },
        { category: 'Coronary Angiography', label: 'LAD Stenosis Level', value: '65% mid-LAD narrowing', citation: 'Angiography Report, Page 2' },
        { category: 'Laboratory Markers', label: 'Cardiac Troponin I', value: '0.08 ng/mL (Slightly Elevated)', citation: 'Lab Results, Page 2' },
        { category: 'Clinical Outcome', label: 'Patient Status', value: 'Discharged Stable, Medical Management', citation: 'Discharge Summary, Page 3' }
      ],
      riskAssessment: {
        score: 75,
        category: 'high',
        risks: [
          {
            risk: 'Severe Coronary Stenosis (65% LAD)',
            impact: 'high',
            description: 'Significant obstruction in the critical "widowmaker" artery leaves the patient highly vulnerable to future myocardial infarction if blood pressure is unmanaged.',
            recommendation: 'Strict adherence to antiplatelet and cholesterol-lowering medication. Conduct follow-up nuclear stress test in 6 months.',
            citation: 'Angiography Findings, Page 2'
          },
          {
            risk: 'Drug-Allergy Contraindication (Penicillin)',
            impact: 'high',
            description: 'Patient has a documented anaphylactic allergy to Penicillin, requiring active vigilance during any potential future clinical procedures.',
            recommendation: 'Ensure all future medical chart systems have allergy alerts enabled. Use alternative antibiotics like Cephalosporins or Macrolides with extreme caution.',
            citation: 'General Medical History, Page 1'
          }
        ]
      },
      timeline: [
        { date: '2026-04-12 18:30', event: 'Emergency Room Admission with Chest Pain', type: 'Clinical Event', status: 'Completed', citation: 'CCU Log, Page 1' },
        { date: '2026-04-12 19:15', event: 'IV Labetalol Administration and BP Stabilization', type: 'Treatment', status: 'Completed', citation: 'Medication Chart, Page 1' },
        { date: '2026-04-13 10:00', event: 'Coronary Angiography & LAD Lesion Detection', type: 'Diagnostic Procedure', status: 'Completed', citation: 'Catheterization Lab, Page 2' },
        { date: '2026-04-15 14:00', event: 'Discharge with Prescriptions and Cardiac Instructions', type: 'Milestone', status: 'Completed', citation: 'Discharge Log, Page 3' },
        { date: '2026-05-15', event: 'First Follow-Up Cardiovascular Appointment', type: 'Review', status: 'Upcoming', citation: 'Discharge Instructions, Page 3' }
      ],
      knowledgeGraph: {
        nodes: [
          { id: 'marcus', label: 'Marcus Vance (Patient)', type: 'person' },
          { id: 'cardiologist', label: 'Dr. Sarah Lin (Cardiologist)', type: 'person' },
          { id: 'report1', label: 'Patient Clinical Report', type: 'contract' },
          { id: 'statin', label: 'Atorvastatin 80mg', type: 'treatment' },
          { id: 'penicillin', label: 'Penicillin (Anaphylaxis Allergy)', type: 'policy' }
        ],
        links: [
          { source: 'cardiologist', target: 'marcus', relationship: 'treats' },
          { source: 'report1', target: 'marcus', relationship: 'charts' },
          { source: 'marcus', target: 'statin', relationship: 'prescribed' },
          { source: 'marcus', target: 'penicillin', relationship: 'allergic_to' }
        ]
      },
      actionItems: [
        { title: 'Schedule Cardiology Stress Test Follow-Up', priority: 'high', deadline: '2026-05-15', description: 'Schedule appointment with cardiology clinic to run post-admission cardiovascular checkup and ECG panel.', status: 'Pending' },
        { title: 'Update Pharmacy Records with Penicillin Allergy', priority: 'critical', deadline: '2026-04-20', description: 'Verify local retail pharmacy has severe anaphylactic allergy notes updated in database.', status: 'Completed' }
      ],
      tables: [
        {
          title: 'Prescribed Medication Regimen',
          headers: ['Medication', 'Dosage', 'Frequency', 'Clinical Purpose'],
          rows: [
            ['Aspirin', '81 mg', 'Once Daily (AM)', 'Antiplatelet therapy / Ischemia prevention'],
            ['Clopidogrel (Plavix)', '75 mg', 'Once Daily (AM)', 'Dual-antiplatelet synergy for CAD'],
            ['Atorvastatin (Lipitor)', '80 mg', 'Once Daily (PM)', 'Intense lipid-lowering & plaque stabilization'],
            ['Metoprolol Succinate', '50 mg', 'Once Daily (AM)', 'Beta-blocker / Blood pressure & heart rate control']
          ],
          analysis: 'This is a standard post-coronary event dual-antiplatelet therapy (DAPT) protocol combined with maximum dosage Atorvastatin to stabilize coronary plaque.'
        }
      ],
      industryDetails: {
        medical: {
          patientTimeline: ['Admission: April 12, 2026', 'Angiography: April 13, 2026', 'Discharge: April 15, 2026'],
          medications: ['Aspirin 81mg QD', 'Clopidogrel 75mg QD', 'Atorvastatin 80mg QD', 'Metoprolol 50mg QD'],
          allergies: ['Penicillin (Anaphylaxis: swelling, breathing issues)'],
          diagnoses: ['Acute Hypertensive Crisis (ICD-10 I16.9)', 'Coronary Artery Disease (ICD-10 I25.1)'],
          treatmentHistory: ['Sublingual nitroglycerin, IV Labetalol titration, Diagnostic Cardiac Catheterization showing 65% mid-LAD obstruction. Conservative medical management selected.']
        }
      },
      missingInformation: [
        { item: 'Serum Potassium & Kidney Panel Update', severity: 'warning', description: 'Metoprolol and cardiac therapies require stable renal clearance; lab logs mention a blood panel on April 12, but missing the final discharge electrolyte audit values.' }
      ]
    }
  },
  {
    id: 'fin-report',
    name: 'Q4_Earnings_Financial_Statement.pdf',
    mimeType: 'application/pdf',
    size: 512300,
    uploadedAt: '2026-06-24T10:15:00Z',
    isTemplate: true,
    textLength: 18600,
    analysis: {
      classification: 'financial',
      executiveSummary: {
        purpose: 'Unaudited quarterly earnings report and financial disclosures for RetrievAI Corp covering Q4 of Fiscal Year 2025.',
        mainFindings: [
          'Total Revenue reached $42.5M, representing a 28% Year-over-Year (YoY) increase.',
          'Gross Profit margins expanded to 74.2%, driven by scalable SaaS product distribution.',
          'Net Income rose to $8.6M, representing a net profit margin of 20.2%.',
          'Cash and cash equivalents grew to a comfortable $64.2M.'
        ],
        conclusions: [
          'Corporate financial health is stellar, with high recurring software gross margins and healthy operational cash flow covering all upcoming debts.',
          'Board of directors approved a $10M share repurchase program for FY2026.'
        ],
        shortSummary: 'RetrievAI Corp reported spectacular Q4 FY2025 results with $42.5M in revenue (up 28% YoY), healthy 74.2% gross margins, and $8.6M in net profit.',
        detailedSummary: 'Financial disclosures for the quarter ended December 31, 2025. RetrievAI Corp exhibited strong operational metrics. Revenue of $42,500,000 exceeded consensus estimates of $40.8M, spearheaded by 42% growth in AI Platform subscriptions. Research and Development costs were $12.4M (29% of revenue), emphasizing strong continuous model enhancement. Sales and Marketing was managed efficiently at $11.5M. Income from operations was $9.8M, offset by minor income tax provisions of $1.2M, yielding net income of $8.6M. Capital expenditures remained modest at $1.8M.'
      },
      keyInsights: [
        { category: 'SaaS Growth', label: 'Quarterly Revenue', value: '$42,500,000 (28% YoY)', citation: 'Consolidated Earnings Statement, Page 1' },
        { category: 'Profitability', label: 'Net Income', value: '$8,600,000 (20.2% Net Margin)', citation: 'Income Statement, Page 2' },
        { category: 'Liquidity', label: 'Cash Equivalents', value: '$64,200,000', citation: 'Balance Sheet, Page 3' },
        { category: 'Investment', label: 'R&D Allocation', value: '$12,400,000 (29% of Sales)', citation: 'Operational Breakout, Page 2' }
      ],
      riskAssessment: {
        score: 18,
        category: 'low',
        risks: [
          {
            risk: 'Concentration of Customer Base',
            impact: 'medium',
            description: 'Three enterprise contracts comprise 32% of current total platform subscription revenue, leaving some exposure if one churns.',
            recommendation: 'Accelerate mid-market sales outreach to diversify customer ARR portfolio and lower specific account concentration.',
            citation: 'Disclosures, Footnote 4, Page 5'
          }
        ]
      },
      timeline: [
        { date: '2025-12-31', event: 'Fiscal Q4 Accounting Period Closes', type: 'Administrative', status: 'Completed', citation: 'Header, Page 1' },
        { date: '2026-02-15', event: 'Earnings Webcast Presentation and Audit Release', type: 'Milestone', status: 'Completed', citation: 'Corporate Calendar, Page 1' },
        { date: '2026-07-15', event: 'Commencement of Approved Share Repurchase Program', type: 'Milestone', status: 'Upcoming', citation: 'Notes to Financials, Page 4' }
      ],
      knowledgeGraph: {
        nodes: [
          { id: 'retrievai', label: 'RetrievAI Corp', type: 'organization' },
          { id: 'revenue', label: '$42.5M Revenue', type: 'payment' },
          { id: 'netincome', label: '$8.6M Net Income', type: 'payment' },
          { id: 'board', label: 'Board of Directors', type: 'organization' },
          { id: 'buyback', label: '$10M Share Repurchase', type: 'contract' }
        ],
        links: [
          { source: 'retrievai', target: 'revenue', relationship: 'generated' },
          { source: 'retrievai', target: 'netincome', relationship: 'retained' },
          { source: 'board', target: 'buyback', relationship: 'authorized' },
          { source: 'retrievai', target: 'buyback', relationship: 'executes' }
        ]
      },
      actionItems: [
        { title: 'Deploy Q1 Sales Expansion Plan', priority: 'medium', deadline: '2026-01-15', description: 'Recruit 3 regional account executives to target healthcare vertical and mitigate subscription concentration risk.', status: 'In Progress' }
      ],
      tables: [
        {
          title: 'Condensed Statement of Operations (USD)',
          headers: ['Metric', 'Q4 FY2025', 'Q4 FY2024', 'YoY Change (%)'],
          rows: [
            ['AI Platform ARR Subscriptions', '31,500,000', '22,187,500', '42% Growth'],
            ['Professional Consulting', '11,000,000', '11,000,000', 'Flat (0%)'],
            ['Total Consolidated Revenue', '42,500,000', '33,187,500', '28.1% Increase'],
            ['Cost of Revenue (SaaS delivery)', '10,965,000', '9,500,000', '15.4% Increase'],
            ['Gross Profit Margin', '31,535,000 (74.2%)', '23,687,500 (71.3%)', '2.9% Expansion'],
            ['R&D Expenses', '12,400,000', '9,800,000', '26.5% Increase'],
            ['Sales & Marketing Expenses', '11,500,000', '10,200,000', '12.7% Increase'],
            ['Net Income', '8,600,000', '6,200,000', '38.7% Increase']
          ],
          analysis: 'This shows spectacular operational leverage. Standard SaaS Gross Profit expanded by almost 300 basis points while net income grew at a blistering 38.7% YoY, significantly outperforming total revenue growth.'
        }
      ],
      industryDetails: {
        financial: {
          hiddenFees: ['None detected. All third-party merchant service and licensing fee breakouts conform strictly to GAAP standard declarations.'],
          obligations: ['Current short-term operating lease commitments of $420,000 due over next 12 months.'],
          revenueTrends: ['Blistering 42% SaaS subscription ARR trajectory, offset by a flat professional services segment indicating transition to a high-margin product-first model.'],
          interestCalculations: ['Cash deposits in institutional money markets earned an average effective interest yield of 4.85% during Q4, generating $770,000 in non-operating interest income.']
        }
      },
      missingInformation: [
        { item: 'Independent Auditor Sign-off Signature', severity: 'info', description: 'This statement is unaudited. Formal independent public auditor sign-off will occur during the annual 10-K filing in March.' }
      ]
    }
  },
  {
    id: 'iso-audit',
    name: 'ISO_27001_Compliance_Audit.pdf',
    mimeType: 'application/pdf',
    size: 289400,
    uploadedAt: '2026-06-24T10:20:00Z',
    isTemplate: true,
    textLength: 11200,
    analysis: {
      classification: 'compliance',
      executiveSummary: {
        purpose: 'Official external information security management system (ISMS) compliance audit check for RetrievAI Corp according to ISO/IEC 27001:2022 guidelines.',
        mainFindings: [
          'Audit evaluated 14 security control groups (Annex A controls).',
          'Access controls, cryptography, and cloud operations displayed 100% compliance with strict enforcement.',
          'Detected 1 minor non-conformity in Annex A.12 (Operations Security) related to stale backup test logs.',
          'Identified 2 opportunities for improvement in employee phish training frequency.'
        ],
        conclusions: [
          'RetrievAI Corp\'s Information Security Management System continues to meet all primary criteria. ISO/IEC 27001:2022 Certification is recommended for renewal.',
          'Correction plan for the minor non-conformity must be submitted within 60 days.'
        ],
        shortSummary: 'ISO 27001:2022 compliance audit recommended certification renewal, scoring an excellent 92/100, with only one minor non-conformity in log retention.',
        detailedSummary: 'External ISMS surveillance audit of RetrievAI Corp. Primary objective was confirming continuous adherence to ISO/IEC 27001 standard. Audit examined cloud network infrastructure, key management, developer workspace setups, HR onboarding procedures, and physical security. Overall compliance is extremely high. The single minor non-conformity resides in A.12.4.1 (Logging and Monitoring), where SQL database restore tests had a 2-month delay in log archival review documentation. Recommendations include automating logging alerts for cron-jobs.'
      },
      keyInsights: [
        { category: 'Audit Metrics', label: 'Compliance Score', value: '92 / 100', citation: 'Audit Scorecard, Page 1' },
        { category: 'Control Group', label: 'Primary Recommendation', value: 'Renew ISO 27001:2022 Certification', citation: 'Executive Verdict, Page 1' },
        { category: 'Non-Conformity', label: 'Minor Discrepancy Found', value: 'Annex A.12.4 (Logging Restore Delay)', citation: 'Findings Register, Page 2' },
        { category: 'Policy Review', label: 'Employee Training Rate', value: '94% Compliance Participation', citation: 'Annex A.7.2, Page 2' }
      ],
      riskAssessment: {
        score: 30,
        category: 'medium',
        risks: [
          {
            risk: 'Missing Database Backup Restoration Log Review',
            impact: 'medium',
            description: 'While backups are executed daily, the documentation confirming manual quarterly restoration test reviews was missing 2 consecutive months of audits. This exposes the system to potential recovery failures during an active disaster scenario.',
            recommendation: 'Implement an automated recovery test harness in the CI/CD pipeline that runs monthly and logs output to a central security bucket.',
            citation: 'Annex A.12.4.1, Page 2'
          },
          {
            risk: 'Stale Offboarding Access Revocation',
            impact: 'medium',
            description: 'One terminated contractor retained non-production Slack access for 4 days post-agreement termination, violating immediate access revocation policy.',
            recommendation: 'Integrate the HR database directly with OAuth (Okta) provisioning to automatically lock all linked accounts upon contractor offboarding status.',
            citation: 'Annex A.8.1.3, Page 3'
          }
        ]
      },
      timeline: [
        { date: '2026-05-10', event: 'ISO 27001 External Audit Kickoff', type: 'Administrative', status: 'Completed', citation: 'Audit Briefing, Page 1' },
        { date: '2026-05-14', event: 'Completion of On-Site Control Assessments', type: 'Administrative', status: 'Completed', citation: 'Field Log, Page 2' },
        { date: '2026-07-14', event: 'Deadline to Submit Corrective Action Plan', type: 'Milestone', status: 'Upcoming', citation: 'Notice of Findings, Page 2' },
        { date: '2026-11-10', event: 'Annual Surveillance Follow-up Audit Check', type: 'Review', status: 'Scheduled', citation: 'Contract Schedule, Page 3' }
      ],
      knowledgeGraph: {
        nodes: [
          { id: 'retrievai', label: 'RetrievAI Corp', type: 'organization' },
          { id: 'iso', label: 'ISO/IEC 27001 Standard', type: 'regulation' },
          { id: 'audit1', label: 'Surveillance Audit 2026', type: 'contract' },
          { id: 'backup', label: 'Restore Test Delay Finding', type: 'policy' }
        ],
        links: [
          { source: 'audit1', target: 'retrievai', relationship: 'audits' },
          { source: 'audit1', target: 'iso', relationship: 'evaluates_against' },
          { source: 'audit1', target: 'backup', relationship: 'uncovers' },
          { source: 'retrievai', target: 'backup', relationship: 'violates_policy' }
        ]
      },
      actionItems: [
        { title: 'Submit Corrective Action for A.12.4 Log restores', priority: 'high', deadline: '2026-07-14', description: 'Write and send response detailing automated backup restore test alerts to external auditor.', status: 'Pending' },
        { title: 'Okta Slack Integration Hook', priority: 'medium', deadline: '2026-08-01', description: 'Script API hooks between HR payroll system and identity provider to enforce instant account deprovisioning.', status: 'In Progress' }
      ],
      tables: [
        {
          title: 'ISO Control Domain Compliance Checklist',
          headers: ['Annex A Control Group', 'Assessment Verdict', 'Score (%)', 'Action Required'],
          rows: [
            ['A.5: Information Security Policies', 'Fully Compliant', '100%', 'None'],
            ['A.6: Organization of InfoSec', 'Fully Compliant', '100%', 'None'],
            ['A.7: Human Resource Security', 'Compliant with Notes', '95%', 'Automate Okta offboarding hooks'],
            ['A.8: Asset Management', 'Fully Compliant', '100%', 'None'],
            ['A.9: Access Control', 'Fully Compliant', '100%', 'None'],
            ['A.10: Cryptography & Key Management', 'Fully Compliant', '100%', 'None'],
            ['A.12: Operations Security', 'Minor Non-Conformity', '78%', 'Address backup restore log reviews'],
            ['A.18: Compliance Standards', 'Fully Compliant', '100%', 'None']
          ],
          analysis: 'Out of 8 reviewed active Annex domains, 7 are 100% compliant. Domain A.12 contains the lone discrepancy pulling the cumulative rating down to 92%.'
        }
      ],
      industryDetails: {
        compliance: {
          complianceScore: 92,
          standardViolations: ['Annex A.12.4.1 (Logging Delay): Stale review records for quarterly database restoration verification.'],
          industryRegulations: ['ISO/IEC 27001:2022', 'SOC 2 Type II Alignment', 'GDPR Article 32 (Data restoration capabilities)'],
          auditFindings: ['Information security management system is mature, with strong executive sponsorship and active logging, except for the unarchived backup verification logs.']
        }
      },
      missingInformation: [
        { item: 'April 2026 Database Restore Log Signature', severity: 'warning', description: 'Backup restore run occurred on April 12, but database administrator signature confirming completion is missing.' }
      ]
    }
  }
];
