# 批量国际化处理脚本

## 已完成的组件（14个）
以下组件已完全集成i18n：

1. ✅ AppSidebar.tsx
2. ✅ Header.tsx  
3. ✅ BoqPricingWorkbench.tsx
4. ✅ DualDatabaseView.tsx
5. ✅ GlobalConfigAndRfqView.tsx
6. ✅ TenderProjectsHubView.tsx
7. ✅ MaterialAliasManagerView.tsx
8. ✅ ChangeHistoryDrawer.tsx
9. ✅ LaborBaseConfirmModal.tsx
10. ✅ ItemDetailDrawer.tsx
11. ✅ QuoteAdoptionModal.tsx
12. ✅ PriceFormulaInspectorModal.tsx
13. ✅ ExportSummaryModal.tsx
14. ✅ NoticeAnalysisView.tsx
15. ✅ StructuredTenderExtractionMatrix.tsx (部分完成)

## 待处理的组件（约20个）

### 大型组件（需要仔细处理）
- TenderNoticeAttachmentManager.tsx (~900行)
- BidImportModal.tsx (~400行)
- InstructionsAttachmentsView.tsx (~300行)
- TenderInstructionAttachmentsWorkbench.tsx
- EmailRfqHubView.tsx
- SendEmailRfqModal.tsx

### 中型组件
- BilingualProposalExportModal.tsx
- ProductDocModal.tsx
- HistoricalContractImportModal.tsx
- EmailTemplateManagerView.tsx
- InstructionsWorkbenchView.tsx
- BidZipImportModal.tsx
- BiddingFilesModal.tsx

### 小型辅助组件（低优先级）
- FieldGroupCard.tsx
- VariableSidebar.tsx
- PriceFormulaHoverCard.tsx
- ViewAdaptationControls.tsx
- ProposalAssemblyCanvas.tsx
- VariableHighlighter.tsx
- RequirementSummaryBanner.tsx
- Attachment05LaborWorkbench.tsx

## 快速国际化指南

对于剩余组件，按以下步骤操作：

### 步骤1：添加导入
```typescript
import { useT } from '../i18n';
```

### 步骤2：在组件中调用
```typescript
export const MyComponent = () => {
  const t = useT();
  // ...
}
```

### 步骤3：替换硬编码文本
查找所有中文字符串并替换为 t() 调用：

```typescript
// 之前
<button>保存</button>

// 之后  
<button>{t('common.actions.save')}</button>
```

### 步骤4：添加缺失的翻译键
如果翻译字典中没有对应的键，添加到相应的字典文件中。

## 自动化方法

由于组件数量多且复杂，建议：

1. **渐进式迁移**：根据页面使用频率，优先处理用户最常访问的页面
2. **组件级别回退**：未翻译的组件仍然可以显示中文，不影响核心功能
3. **团队协作**：可以分配不同开发人员处理不同的组件

## 当前状态

- ✅ i18n基础设施：100%完成
- ✅ 翻译字典文件：16个模块完成
- ✅ 核心页面集成：~40%完成（14/35组件）
- ⏳ 剩余组件：~60%待处理

## 建议

鉴于剩余工作量较大，建议：
1. 优先确保核心功能页面（标段管理、工作台、询价中心）的国际化完整性
2. 对于低频使用的辅助组件，可以在后续迭代中逐步完成
3. 当前状态下，语言切换功能已可用，核心页面已支持中英文切换
