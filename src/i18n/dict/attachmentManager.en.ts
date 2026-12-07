export const attachmentManagerEn = {
  // Main tabs
  tabUpload: 'Upload',
  tabVault: 'Document Vault',
  tabMatrix: 'Extraction Matrix',

  // Upload zone
  uploadTitle: 'Tender Document Package Intelligent Parsing',
  uploadDesc: 'Upload ZIP package or individual files, system will automatically identify and extract key information',
  selectFiles: 'Select Files',
  dragDrop: 'or drag & drop files here',
  supportedFormats: 'Supports ZIP, PDF, DOCX, XLSX formats',
  startProcessing: 'Start Processing',
  processing: 'Processing...',
  readingStructure: 'Reading file structure...',
  extractingInfo: 'Extracting key information...',
  analyzingDocs: 'Analyzing document content...',
  completing: 'Completing...',

  // Staged files list
  stagedFiles: 'Files to Process',
  filesCount: '{{count}} files',
  fileReady: 'Ready',
  fileProcessing: 'Processing',
  fileDone: 'Done',
  removeFile: 'Remove',

  // File categories
  categoryLegal: 'Legal Documents',
  categorySpecs: 'Technical Specifications',
  categoryFinancial: 'Financial Documents',
  categoryDrawings: 'Drawings',
  categoryOther: 'Other',

  // Language modes
  langModeBilingual: 'Bilingual (ZH/FR)',
  langModeZh: 'Chinese Only',
  langModeFr: 'French Only',

  // Vault view
  vaultTitle: 'Official Document Archive',
  vaultDesc: 'View and manage parsed tender documents',
  searchPlaceholder: 'Search filename, doc number, variables...',
  filterAll: 'All',

  // File cards
  viewDocument: 'View Document',
  viewVariables: 'View Variables',
  downloadOriginal: 'Download Original',
  deleteDocument: 'Delete',
  documentNumber: 'Document No.',
  uploadedAt: 'Uploaded',
  parsedVariables: 'Parsed Variables',
  linkedVariables: 'Linked Variables',

  // Parse results
  parseComplete: 'Parsing Complete',
  extractedVariables: '{{count}} variables extracted',
  confirmAndSave: 'Confirm & Save',
  backToStaging: 'Back to Upload',
  editVariable: 'Edit',
  adoptAll: 'Adopt All',

  // Messages
  uploadSuccess: 'Upload successful',
  parseSuccess: 'Parsing complete',
  parseError: 'Parsing failed',
  saveSuccess: 'Saved successfully',
  deleteConfirm: 'Confirm deletion of this document?',
  noFilesStaged: 'No files selected',
  pleaseUploadFirst: 'Please upload files first',
} as const;
