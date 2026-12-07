export const matrixZh = {
  title: '结构化招标信息提取矩阵',
  subtitle: '8 大板块 × 官方原件结构化字段提取',

  // View controls
  viewTable: '表格视图',
  viewCards: '卡片视图',
  search: '搜索字段名、取值、证据文本...',

  // Filters
  filterAll: '全部字段',
  filterExtracted: '仅已提取',
  filterSuggested: '仅建议值',

  // Categories
  categoryProject: '项目基本信息',
  categorySchedule: '时间进度安排',
  categoryFinancial: '资金与报价',
  categoryQualification: '资质要求',
  categoryTechnical: '技术规格',
  categoryLegal: '法律条款与合规',
  categoryDelivery: '交付与履约',
  categoryOther: '其他信息',

  // Table headers
  fieldName: '字段名称',
  extractedValue: '提取值',
  status: '状态',
  source: '来源文档',
  evidence: '证据',
  actions: '操作',

  // Status labels
  statusExtracted: '已提取',
  statusSuggested: '建议值',
  statusMissing: '缺失',
  statusConfirmed: '已确认',

  // Document sources
  sourceNotice: '招标公告',
  sourceInstructions: '投标须知 (RC)',
  sourceSpecs: '技术规格书 (CCTP)',
  sourceBoq: '清单模版 (BQE)',
  sourceDrawings: '图纸',
  sourceOther: '其他文档',

  // Statistics
  totalFields: '总数',
  extractedCount: '已提取',
  suggestedCount: '建议值',
  extractionRate: '提取率',
  categoryProgress: '已提取 {{extracted}} / {{total}}',

  // Actions
  adoptSuggestion: '采纳',
  editValue: '编辑',
  viewEvidence: '查看证据',
  copyValue: '复制',
  exportAll: '导出全部',
  adoptAllSuggestions: '采纳全部建议',

  // Evidence drawer
  evidenceTitle: '原文证据',
  originalText: '原文',
  chineseTranslation: '中文',
  frenchOriginal: '法文原文',
  documentLocation: '文档',
  pageLocation: '页码',
  clauseReference: '条款',
  copySnippet: '复制片段',
  copyCitation: '复制引用',
  copied: '已复制',

  // Edit modal
  editFieldTitle: '编辑字段取值',
  fieldNameLabel: '字段名称',
  currentValue: '当前值',
  newValue: '新值',
  saveChanges: '保存',
  cancel: '取消',

  // Messages
  adoptSuccess: '已采纳建议值',
  updateSuccess: '更新成功',
  exportSuccess: '导出成功',
  noEvidence: '无原文证据',
  noResults: '当前筛选条件下无匹配字段',

  // Navigation
  nextToBoq: '下一步：清单组价',
  backToVault: '返回文档库',
  jumpToVariable: '跳转到变量',

  // Sidebar
  sidebarTitle: '板块总览',
  sidebarCollapse: '收起',
  sidebarExpand: '展开',

  // Confirmed by messages
  confirmedByManager: '造价项目经理 (已人工复核确认)',
  confirmedByManagerManual: '造价项目经理 (手动修订)',
  confirmedByBatch: '造价项目经理 (板块批量核验采纳)',

  // Button labels
  exportReport: '导出标书',
  goToInstructions: '进入投标须知',
  adoptAllInCategory: '采纳本板块全部建议',

  // Sidebar section
  eightCategories: '八大业务板块',
  clickToSwitch: '点击板块切换专属参数列表',
  expandSidebar: '展开八大板块侧边栏',
  collapseSidebar: '收起侧边栏',

  // Category stats
  itemsCount: '{{count}} 项',
  extractedOf: '{{extracted}}/{{total}} 项',

  // Doc sources
  rcVolume: 'RC卷册',
  cctpVolume: 'CCTP卷册',
  bqeVolume: 'BQE卷册',

  // Language modes
  chineseView: '全中文视图',
  frenchView: '法文原件模式',
  bilingualView: '中法双语对照',
} as const;
