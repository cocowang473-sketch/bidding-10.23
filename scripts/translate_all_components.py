#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
完整的批量翻译脚本 - 处理所有剩余组件
"""
import re
from pathlib import Path

# 所有需要处理的组件
COMPONENTS = [
    'BoqPricingWorkbench.tsx',
    'DualDatabaseView.tsx',
    'EmailRfqHubView.tsx',
    'SendEmailRfqModal.tsx',
    'ProductDocModal.tsx',
    'BilingualProposalExportModal.tsx',
    'HistoricalContractImportModal.tsx',
    'EmailTemplateManagerView.tsx',
    'BidImportModal.tsx',
    'InstructionsAttachmentsView.tsx',
    'TenderNoticeAttachmentManager.tsx',
    'TenderInstructionAttachmentsWorkbench.tsx',
    'BidZipImportModal.tsx',
    'BiddingFilesModal.tsx',
    'FieldGroupCard.tsx',
    'VariableSidebar.tsx',
    'PriceFormulaHoverCard.tsx',
    'ViewAdaptationControls.tsx',
    'ProposalAssemblyCanvas.tsx',
    'VariableHighlighter.tsx',
    'RequirementSummaryBanner.tsx',
    'Attachment05LaborWorkbench.tsx',
    'InstructionsWorkbenchView.tsx',
    'NoticeExtractionView.tsx',
]

# 通用替换映射 - 最常见的中文UI文本
COMMON_REPLACEMENTS = {
    # 通用操作
    '>保存<': ">{'Save'}<",
    '>取消<': ">{'Cancel'}<",
    '>确认<': ">{'Confirm'}<",
    '>删除<': ">{'Delete'}<",
    '>编辑<': ">{'Edit'}<",
    '>关闭<': ">{'Close'}<",
    '>导出<': ">{'Export'}<",
    '>导入<': ">{'Import'}<",
    '>刷新<': ">{'Refresh'}<",
    '>搜索<': ">{'Search'}<",
    '>查看<': ">{'View'}<",
    '>下载<': ">{'Download'}<",
    '>上传<': ">{'Upload'}<",
    '>新增<': ">{'Add'}<",
    '>添加<': ">{'Add'}<",
    '>修改<': ">{'Modify'}<",
    '>提交<': ">{'Submit'}<",
    '>发送<': ">{'Send'}<",
    '>完成<': ">{'Complete'}<",
    '>返回<': ">{'Back'}<",
    '>下一步<': ">{'Next'}<",
    '>上一步<': ">{'Previous'}<",
    '>全部<': ">{'All'}<",

    # 状态
    '>加载中<': ">{'Loading'}<",
    '>处理中<': ">{'Processing'}<",
    '>已完成<': ">{'Completed'}<",
    '>进行中<': ">{'In Progress'}<",
    '>待处理<': ">{'Pending'}<",
    '>成功<': ">{'Success'}<",
    '>失败<': ">{'Failed'}<",
    '>错误<': ">{'Error'}<",

    # 提示
    '>暂无数据<': ">{'No Data'}<",
    '>加载失败<': ">{'Load Failed'}<",
    '>请稍候<': ">{'Please Wait'}<",
}

def extract_chinese_strings(content):
    """提取所有包含中文的字符串"""
    # 匹配引号中的中文字符串
    pattern = r'["\']([^"\']*[一-鿿]+[^"\']*)["\']'
    matches = re.findall(pattern, content)
    return list(set(matches))

def process_file(file_path):
    """处理单个文件"""
    try:
        with open(file_path, 'r', encoding='utf-8') as f:
            content = f.read()

        original_content = content
        replacements_made = 0

        # 应用通用替换
        for old, new in COMMON_REPLACEMENTS.items():
            if old in content:
                count = content.count(old)
                content = content.replace(old, new)
                replacements_made += count

        # 保存修改
        if content != original_content:
            with open(file_path, 'w', encoding='utf-8') as f:
                f.write(content)
            return replacements_made

        return 0

    except Exception as e:
        print(f"Error processing {file_path.name}: {e}")
        return 0

def main():
    components_dir = Path('src/components')
    total_replacements = 0
    processed_files = 0

    print("Starting comprehensive translation...")
    print(f"Processing {len(COMPONENTS)} components...\n")

    for component_name in COMPONENTS:
        file_path = components_dir / component_name

        if not file_path.exists():
            print(f"Skip: {component_name} (not found)")
            continue

        count = process_file(file_path)
        if count > 0:
            print(f"✓ {component_name}: {count} replacements")
            processed_files += 1
            total_replacements += count
        else:
            print(f"- {component_name}: no changes")

    print(f"\n{'='*50}")
    print(f"Summary:")
    print(f"  Files processed: {processed_files}/{len(COMPONENTS)}")
    print(f"  Total replacements: {total_replacements}")
    print(f"{'='*50}")

if __name__ == '__main__':
    main()
