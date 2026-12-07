export const attachmentManagerZh = {
  // 主标签页
  tabUpload: '文件上传',
  tabVault: '文档库',
  tabMatrix: '提取矩阵',

  // 上传区
  uploadTitle: '招标文件包智能解析',
  uploadDesc: '上传 ZIP 压缩包或单个文件，系统将自动识别并提取关键信息',
  selectFiles: '选择文件',
  dragDrop: '或拖拽文件到此处',
  supportedFormats: '支持 ZIP、PDF、DOCX、XLSX 格式',
  startProcessing: '开始处理',
  processing: '处理中...',
  readingStructure: '正在读取文件结构...',
  extractingInfo: '正在提取关键信息...',
  analyzingDocs: '正在分析文档内容...',
  completing: '即将完成...',

  // 暂存文件列表
  stagedFiles: '待处理文件',
  filesCount: '{{count}} 个文件',
  fileReady: '就绪',
  fileProcessing: '处理中',
  fileDone: '完成',
  removeFile: '移除',

  // 文件分类
  categoryLegal: '法律文件',
  categorySpecs: '技术规范',
  categoryFinancial: '财务文件',
  categoryDrawings: '图纸',
  categoryOther: '其他',

  // 语言模式
  langModeBilingual: '中法双语',
  langModeZh: '仅中文',
  langModeFr: '仅法文',

  // 文档库视图
  vaultTitle: '官方文件档案库',
  vaultDesc: '查看和管理已解析的招标文件',
  searchPlaceholder: '搜索文件名、文档编号、变量...',
  filterAll: '全部',

  // 文件卡片
  viewDocument: '查看文档',
  viewVariables: '查看变量',
  downloadOriginal: '下载原件',
  deleteDocument: '删除',
  documentNumber: '文档编号',
  uploadedAt: '上传时间',
  parsedVariables: '已提取变量',
  linkedVariables: '关联变量',

  // 解析结果
  parseComplete: '解析完成',
  extractedVariables: '已提取 {{count}} 个变量',
  confirmAndSave: '确认并保存',
  backToStaging: '返回上传区',
  editVariable: '编辑',
  adoptAll: '全部采纳',

  // 消息提示
  uploadSuccess: '上传成功',
  parseSuccess: '解析完成',
  parseError: '解析失败',
  saveSuccess: '保存成功',
  deleteConfirm: '确认删除此文档？',
  noFilesStaged: '未选择文件',
  pleaseUploadFirst: '请先上传文件',
} as const;
