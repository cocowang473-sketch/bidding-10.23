#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
DualDatabaseView 批量替换脚本
"""
from pathlib import Path

FILE_PATH = Path('src/components/DualDatabaseView.tsx')

REPLACEMENTS = {
    # 分类
    '"全部分类"': "t('dualDb.materials.filters.all')",
    '"电气设备"': "t('dualDb.materials.filters.electrical')",
    '"电缆母线"': "t('dualDb.materials.filters.cable')",
    '"辅材管道"': "t('dualDb.materials.filters.auxiliary')",

    # 按钮和操作
    '"新增定额"': "t('dualDb.materials.actions.addQuota')",
    '"新增主材"': "t('dualDb.materials.actions.addMaterial')",
    '"新增主材组件"': "t('dualDb.materials.actions.addMaterial')",
    '"新增工序定额"': "t('dualDb.materials.actions.addQuota')",
    '"编辑"': "t('dualDb.materials.actions.edit')",
    '"删除"': "t('dualDb.materials.actions.delete')",

    # 标签
    '"导入历史签单 (Excel/CSV)"': "t('dualDb.contracts.actions.import')",
    '"批量导入更新"': "t('dualDb.contracts.actions.batchImport')",
    '"1年内历史签单 (优先匹配)"': "t('dualDb.contracts.filters.recentYear')",

    # 搜索
    'placeholder="搜索物资名称、规格、代码..."': "placeholder={t('dualDb.materials.search')}",
    'placeholder="搜索历史签单：项目名、物资名、供应商..."': "placeholder={t('dualDb.contracts.search')}",
}

def process_file():
    try:
        with open(FILE_PATH, 'r', encoding='utf-8') as f:
            content = f.read()

        original_content = content
        replacements_made = 0

        for old, new in REPLACEMENTS.items():
            if old in content:
                count = content.count(old)
                content = content.replace(old, new)
                replacements_made += count
                print(f"  Replaced: {count} occurrences")

        if content != original_content:
            with open(FILE_PATH, 'w', encoding='utf-8') as f:
                f.write(content)
            print(f"\nTotal: {replacements_made} replacements")
            return True
        else:
            print("No changes")
            return False

    except Exception as e:
        print(f"Error: {e}")
        return False

if __name__ == '__main__':
    print("Processing DualDatabaseView.tsx...")
    process_file()
