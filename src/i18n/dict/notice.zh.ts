export const noticeZh = {
  title: '招标公告智能解读',
  subtitle: '自动提取招标公告中的关键信息字段',

  // Empty state
  noProject: '尚未导入招标文件包',
  noProjectDesc: '请先上传招标文件 ZIP 压缩包以开始智能解读',
  uploadBtn: '上传招标文件包',

  // Mode selection
  modeLabel: '解析模板',
  greenTemplate: '绿色建筑项目',
  infrastructureTemplate: '基础设施工程',
  medicalTemplate: '医疗建筑综合体',

  // Controls
  focusKeywords: '关注关键词',
  focusKeywordsPlaceholder: '输入特别关注的关键词...',
  runAnalysis: '运行智能解读',
  reAnalyze: '重新解读',
  analyzing: '正在智能解读...',

  // Stats
  totalFields: '字段总数',
  extractedFields: '已提取',
  missingFields: '待补充',

  // Section labels
  projectInfo: '项目基本信息',
  scheduleInfo: '时间进度安排',
  financialInfo: '资金与报价',
  qualificationInfo: '资质要求',
  technicalInfo: '技术规格',
  legalInfo: '法律条款',
  otherFields: '其他字段',

  // Field status
  extracted: '已提取',
  missing: '缺失',
  suggested: '建议值',

  // Actions
  writeToVariables: '回填到标书变量库',
  writeSuccess: '已成功回填变量',
  resetProject: '重置项目',
  viewSource: '查看原文',
  editValue: '编辑',
  confirmValue: '确认',

  // Messages
  analysisFailed: '解读失败',
  backendNotReady: 'aivl 后端未就绪',
  templateLocked: '模板已锁定',

  // Backend alert
  backendAlert: 'aivl 后端未就绪(默认 http://127.0.0.1:8000),招标文件智能解读功能将不可用,请参考 README 启动后端。',
} as const;
