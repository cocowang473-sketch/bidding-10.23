export const noticeEn = {
  title: 'Tender Notice Intelligent Analysis',
  subtitle: 'Automatically extract key information fields from tender notices',

  // Empty state
  noProject: 'No tender document package imported',
  noProjectDesc: 'Please upload a tender document ZIP package to start intelligent analysis',
  uploadBtn: 'Upload Tender Package',

  // Mode selection
  modeLabel: 'Analysis Template',
  greenTemplate: 'Green Building Project',
  infrastructureTemplate: 'Infrastructure Project',
  medicalTemplate: 'Medical Complex',

  // Controls
  focusKeywords: 'Focus Keywords',
  focusKeywordsPlaceholder: 'Enter keywords of special interest...',
  runAnalysis: 'Run Analysis',
  reAnalyze: 'Re-analyze',
  analyzing: 'Analyzing...',

  // Stats
  totalFields: 'Total Fields',
  extractedFields: 'Extracted',
  missingFields: 'Missing',

  // Section labels
  projectInfo: 'Project Information',
  scheduleInfo: 'Schedule',
  financialInfo: 'Financial & Pricing',
  qualificationInfo: 'Qualification Requirements',
  technicalInfo: 'Technical Specifications',
  legalInfo: 'Legal Terms',
  otherFields: 'Other Fields',

  // Field status
  extracted: 'Extracted',
  missing: 'Missing',
  suggested: 'Suggested',

  // Actions
  writeToVariables: 'Write to Variables',
  writeSuccess: 'Variables updated successfully',
  resetProject: 'Reset Project',
  viewSource: 'View Source',
  editValue: 'Edit',
  confirmValue: 'Confirm',

  // Messages
  analysisFailed: 'Analysis failed',
  backendNotReady: 'Backend not ready',
  templateLocked: 'Template locked',

  // Backend alert
  backendAlert: 'aivl backend is not ready (default http://127.0.0.1:8000). Tender document analysis feature will not be available. Please refer to README to start the backend.',
} as const;
