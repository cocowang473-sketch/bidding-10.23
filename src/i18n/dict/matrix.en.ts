export const matrixEn = {
  title: 'Structured Tender Information Extraction Matrix',
  subtitle: '8 Major Categories × Structured Field Extraction from Official Documents',

  // View controls
  viewTable: 'Table View',
  viewCards: 'Card View',
  search: 'Search fields, values, evidence...',

  // Filters
  filterAll: 'All Fields',
  filterExtracted: 'Extracted Only',
  filterSuggested: 'Suggested Only',

  // Categories
  categoryProject: 'Project Information',
  categorySchedule: 'Schedule & Timeline',
  categoryFinancial: 'Financial & Pricing',
  categoryQualification: 'Qualification Requirements',
  categoryTechnical: 'Technical Specifications',
  categoryLegal: 'Legal Terms & Compliance',
  categoryDelivery: 'Delivery & Performance',
  categoryOther: 'Other Information',

  // Table headers
  fieldName: 'Field Name',
  extractedValue: 'Extracted Value',
  status: 'Status',
  source: 'Document Source',
  evidence: 'Evidence',
  actions: 'Actions',

  // Status labels
  statusExtracted: 'Extracted',
  statusSuggested: 'Suggested',
  statusMissing: 'Missing',
  statusConfirmed: 'Confirmed',

  // Document sources
  sourceNotice: 'Tender Notice',
  sourceInstructions: 'Instructions (RC)',
  sourceSpecs: 'Technical Specs (CCTP)',
  sourceBoq: 'BOQ Template (BQE)',
  sourceDrawings: 'Drawings',
  sourceOther: 'Other Documents',

  // Statistics
  totalFields: 'Total',
  extractedCount: 'Extracted',
  suggestedCount: 'Suggested',
  extractionRate: 'Extraction Rate',
  categoryProgress: '{{extracted}} / {{total}} extracted',

  // Actions
  adoptSuggestion: 'Adopt',
  editValue: 'Edit',
  viewEvidence: 'View Evidence',
  copyValue: 'Copy',
  exportAll: 'Export All',
  adoptAllSuggestions: 'Adopt All Suggestions',

  // Evidence drawer
  evidenceTitle: 'Source Evidence',
  originalText: 'Original Text',
  chineseTranslation: 'Chinese',
  frenchOriginal: 'French Original',
  documentLocation: 'Document',
  pageLocation: 'Page',
  clauseReference: 'Clause',
  copySnippet: 'Copy Snippet',
  copyCitation: 'Copy Citation',
  copied: 'Copied',

  // Edit modal
  editFieldTitle: 'Edit Field Value',
  fieldNameLabel: 'Field Name',
  currentValue: 'Current Value',
  newValue: 'New Value',
  saveChanges: 'Save',
  cancel: 'Cancel',

  // Messages
  adoptSuccess: 'Suggestion adopted',
  updateSuccess: 'Value updated',
  exportSuccess: 'Exported successfully',
  noEvidence: 'No source evidence available',
  noResults: 'No fields match current filters',

  // Navigation
  nextToBoq: 'Next: BOQ Pricing',
  backToVault: 'Back to Document Vault',
  jumpToVariable: 'Jump to Variable',

  // Sidebar
  sidebarTitle: 'Category Overview',
  sidebarCollapse: 'Collapse',
  sidebarExpand: 'Expand',

  // Confirmed by messages
  confirmedByManager: 'Project Manager (Manual Verification)',
  confirmedByManagerManual: 'Project Manager (Manual Edit)',
  confirmedByBatch: 'Project Manager (Batch Approval)',

  // Button labels
  exportReport: 'Export Proposal',
  goToInstructions: 'Go to Instructions',
  adoptAllInCategory: 'Adopt All Suggestions in Category',

  // Sidebar section
  eightCategories: 'Eight Business Categories',
  clickToSwitch: 'Click category to view its parameters',
  expandSidebar: 'Expand category sidebar',
  collapseSidebar: 'Collapse sidebar',

  // Category stats
  itemsCount: '{{count}} items',
  extractedOf: '{{extracted}}/{{total}} items',

  // Doc sources
  rcVolume: 'RC Volume',
  cctpVolume: 'CCTP Volume',
  bqeVolume: 'BQE Volume',

  // Language modes
  chineseView: 'Chinese view',
  frenchView: 'French original mode',
  bilingualView: 'Bilingual mode',
} as const;
