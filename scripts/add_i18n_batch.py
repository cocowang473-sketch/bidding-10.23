#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
自动化国际化脚本
批量为组件添加 useT 钩子和 i18n 导入
"""

import os
import re
from pathlib import Path

# 需要处理的组件列表
COMPONENTS_TO_PROCESS = [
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
]

COMPONENTS_DIR = Path('src/components')

def has_i18n_import(content: str) -> bool:
    """检查文件是否已导入 useT"""
    return "import { useT }" in content or "import { useT," in content or "from '../i18n'" in content

def add_i18n_import(content: str) -> str:
    """在导入区域添加 i18n 导入"""
    # 查找最后一个 import 语句的位置
    import_pattern = r"^import\s+.*?;$"
    imports = list(re.finditer(import_pattern, content, re.MULTILINE))

    if not imports:
        return content

    last_import = imports[-1]
    insert_pos = last_import.end()

    # 添加 i18n 导入
    i18n_import = "\nimport { useT } from '../i18n';"

    return content[:insert_pos] + i18n_import + content[insert_pos:]

def add_use_t_hook(content: str) -> str:
    """在组件函数中添加 useT 钩子"""
    # 查找组件函数定义
    component_pattern = r"(export const \w+[^{]*= \([^)]*\) => \{)"

    match = re.search(component_pattern, content)
    if not match:
        return content

    insert_pos = match.end()
    use_t_line = "\n  const t = useT();"

    return content[:insert_pos] + use_t_line + content[insert_pos:]

def process_component(file_path: Path) -> bool:
    """处理单个组件文件"""
    try:
        with open(file_path, 'r', encoding='utf-8') as f:
            content = f.read()

        # 检查是否已处理
        if has_i18n_import(content):
            print(f"OK {file_path.name} - Already has i18n import")
            return False

        # 添加导入
        content = add_i18n_import(content)

        # 添加钩子
        content = add_use_t_hook(content)

        # 写回文件
        with open(file_path, 'w', encoding='utf-8') as f:
            f.write(content)

        print(f"OK {file_path.name} - Added i18n support")
        return True

    except Exception as e:
        print(f"ERROR {file_path.name} - Error: {e}")
        return False

def main():
    """主函数"""
    print("Starting batch i18n support addition...\n")

    processed = 0
    skipped = 0
    errors = 0

    for component_name in COMPONENTS_TO_PROCESS:
        file_path = COMPONENTS_DIR / component_name

        if not file_path.exists():
            print(f"Warning: {component_name} - File not found")
            errors += 1
            continue

        if process_component(file_path):
            processed += 1
        else:
            skipped += 1

    print(f"\nProcessing complete:")
    print(f"  Processed: {processed}")
    print(f"  Skipped: {skipped}")
    print(f"  Errors: {errors}")
    print(f"\nNext step: Manually replace hardcoded Chinese strings with t() calls")

if __name__ == '__main__':
    main()
