export const instructionsZh = {
  title: '投标须知附件编制工作台',
  subtitle: '智能解析与配置投标须知文件',

  // Tabs
  tabUpload: '上传区',
  tabVault: '文档库',
  tabMatrix: '提取矩阵',

  // Upload zone
  uploadTitle: '招标文件包上传',
  uploadDesc: '上传招标文件 ZIP 压缩包进行智能解析',
  selectFiles: '选择文件',
  dragDrop: '或拖拽 ZIP 文件到此处',
  processing: '处理中...',
  parseComplete: '解析完成',

  // Document vault
  vaultTitle: '已解析文档库',
  vaultDesc: '查看和管理所有已解析的招标文件',

  // Categories
  categoryLegal: '法律文件',
  categorySpecs: '技术规范',
  categoryFinancial: '财务文件',
  categoryDrawings: '图纸',
  categoryOther: '其他文档',

  // Document status
  statusReady: '就绪',
  statusProcessing: '处理中',
  statusDone: '完成',
  statusError: '错误',

  // Actions
  viewDocument: '查看',
  downloadDocument: '下载',
  deleteDocument: '删除',
  parseDocument: '解析',
  refreshList: '刷新',

  // Matrix
  matrixTitle: '信息提取矩阵',
  matrixDesc: '从投标须知中结构化提取关键信息',

  // Field categories
  categoryProject: '项目基本信息',
  categorySchedule: '时间进度',
  categoryFinancialInfo: '资金条款',
  categoryQualification: '资质要求',
  categoryTechnical: '技术要求',
  categoryLegalTerms: '法律条款',

  // Field status
  extracted: '已提取',
  suggested: '建议值',
  missing: '缺失',
  confirmed: '已确认',

  // Statistics
  totalFields: '字段总数',
  extractedFields: '已提取',
  suggestedFields: '建议值',
  extractionRate: '提取率',

  // Navigation
  nextStep: '下一步：清单组价',
  backToNotice: '返回公告',
  jumpToBoq: '跳转到清单',

  // Messages
  noDocuments: '尚未上传文档',
  uploadSuccess: '上传成功',
  parseSuccess: '解析完成',
  parseError: '解析失败',
  deleteConfirm: '确认删除此文档？',
} as const;
