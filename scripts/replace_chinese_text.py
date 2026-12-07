#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
批量替换硬编码中文字符串为t()调用
"""

import re
from pathlib import Path

# 常见的文本替换映射（中文 -> 翻译键）
COMMON_REPLACEMENTS = {
    # 通用操作
    '"保存"': "t('common.actions.save')",
    '"取消"': "t('common.actions.cancel')",
    '"确认"': "t('common.actions.confirm')",
    '"删除"': "t('common.actions.delete')",
    '"编辑"': "t('common.actions.edit')",
    '"关闭"': "t('common.actions.close')",
    '"导出"': "t('common.actions.export')",
    '"导入"': "t('common.actions.import')",

    # 搜索和筛选
    '"搜索"': "t('common.search')",
    '"全部"': "t('common.filters.all')",
    '"筛选"': "t('common.filters.filter')",

    # 状态
    '"加载中"': "t('common.states.loading')",
    '"暂无数据"': "t('common.states.empty')",
    '"保存中"': "t('common.states.saving')",
    '"已保存"': "t('common.states.saved')",

    # Placeholder
    'placeholder="搜索清单项、规格型号、中法文描述..."': 'placeholder={t(\'workbench.filters.search\')}',
    'placeholder="搜索"': 'placeholder={t(\'common.search\')}',
    'title="查看详情"': 'title={t(\'common.actions.viewDetail\')}',
    'title="编辑"': 'title={t(\'common.actions.edit\')}',
    'title="删除"': 'title={t(\'common.actions.delete\')}',
}

# 需要处理的组件列表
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
]

def process_file(file_path: Path) -> int:
    """处理单个文件，返回替换次数"""
    try:
        with open(file_path, 'r', encoding='utf-8') as f:
            content = f.read()

        original_content = content
        replacements = 0

        for chinese, translation in COMMON_REPLACEMENTS.items():
            if chinese in content:
                count = content.count(chinese)
                content = content.replace(chinese, translation)
                replacements += count

        if content != original_content:
            with open(file_path, 'w', encoding='utf-8') as f:
                f.write(content)
            return replacements

        return 0

    except Exception as e:
        print(f"Error processing {file_path.name}: {e}")
        return 0

def main():
    components_dir = Path('src/components')
    total_replacements = 0

    print("Starting batch text replacement...\n")

    for component_name in COMPONENTS:
        file_path = components_dir / component_name

        if not file_path.exists():
            print(f"Warning: {component_name} not found")
            continue

        count = process_file(file_path)
        if count > 0:
            print(f"OK {component_name}: {count} replacements")
            total_replacements += count
        else:
            print(f"-- {component_name}: no changes")

    print(f"\nTotal replacements: {total_replacements}")
    print("\nNext: Review the changes and add missing translation keys")

if __name__ == '__main__':
    main()
