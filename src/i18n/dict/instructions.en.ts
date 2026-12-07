export const instructionsEn = {
  title: 'Tender Instructions Attachments Workbench',
  subtitle: 'Intelligent parsing and configuration of tender instruction documents',

  // Tabs
  tabUpload: 'Upload Zone',
  tabVault: 'Document Vault',
  tabMatrix: 'Extraction Matrix',

  // Upload zone
  uploadTitle: 'Tender Package Upload',
  uploadDesc: 'Upload tender document ZIP package for intelligent parsing',
  selectFiles: 'Select Files',
  dragDrop: 'or drag and drop ZIP files here',
  processing: 'Processing...',
  parseComplete: 'Parsing Complete',

  // Document vault
  vaultTitle: 'Parsed Documents Vault',
  vaultDesc: 'View and manage all parsed tender documents',

  // Categories
  categoryLegal: 'Legal Documents',
  categorySpecs: 'Technical Specifications',
  categoryFinancial: 'Financial Documents',
  categoryDrawings: 'Drawings',
  categoryOther: 'Other Documents',

  // Document status
  statusReady: 'Ready',
  statusProcessing: 'Processing',
  statusDone: 'Done',
  statusError: 'Error',

  // Actions
  viewDocument: 'View',
  downloadDocument: 'Download',
  deleteDocument: 'Delete',
  parseDocument: 'Parse',
  refreshList: 'Refresh',

  // Matrix
  matrixTitle: 'Information Extraction Matrix',
  matrixDesc: 'Structured extraction of key information from tender instructions',

  // Field categories
  categoryProject: 'Project Information',
  categorySchedule: 'Schedule',
  categoryFinancialInfo: 'Financial Terms',
  categoryQualification: 'Qualification',
  categoryTechnical: 'Technical Requirements',
  categoryLegalTerms: 'Legal Terms',

  // Field status
  extracted: 'Extracted',
  suggested: 'Suggested',
  missing: 'Missing',
  confirmed: 'Confirmed',

  // Statistics
  totalFields: 'Total Fields',
  extractedFields: 'Extracted',
  suggestedFields: 'Suggested',
  extractionRate: 'Extraction Rate',

  // Navigation
  nextStep: 'Next: BOQ Pricing',
  backToNotice: 'Back to Notice',
  jumpToBoq: 'Jump to BOQ',

  // Messages
  noDocuments: 'No documents uploaded yet',
  uploadSuccess: 'Upload successful',
  parseSuccess: 'Parsing complete',
  parseError: 'Parsing failed',
  deleteConfirm: 'Are you sure to delete this document?',
} as const;
