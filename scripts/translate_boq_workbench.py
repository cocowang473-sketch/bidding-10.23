#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
完整的批量替换脚本 - BoqPricingWorkbench
"""
import re
from pathlib import Path

FILE_PATH = Path('src/components/BoqPricingWorkbench.tsx')

# 完整的替换映射
REPLACEMENTS = {
    # 按钮和操作
    '"全部 "': "t('workbench.filters.all') + ' '",
    '"双库已匹配 "': "t('workbench.filters.matched') + ' '",
    '"部分匹配 "': "t('workbench.filters.partial') + ' '",
    '"收到供应商回函 "': "t('workbench.filters.hasRfq') + ' '",

    # 标签
    '"语言:"': "t('workbench.language')",
    '"公式"': "t('workbench.formula')",
    '"人工: "': "t('workbench.laborLabel') + ' '",
    '"工日"': "t('workbench.labor.days')",

    # 提示文本
    'title="横向比选回函并一键采纳回填"': "title={t('workbench.tooltips.compareAndAdopt')}",
    'title="鼠标悬停查看计算推导，点击查看完整数据血统"': "title={t('workbench.tooltips.viewFormula')}",
    'title="展开该项价格推导全过程"': "title={t('workbench.tooltips.expandFormula')}",
    'title="查看/调整双库测算明细"': "title={t('workbench.tooltips.viewDetail')}",
    'title="比选各家回函并一键采纳"': "title={t('workbench.tooltips.compareQuotes')}",
    'title="向供应商发送正式询价邮件"': "title={t('workbench.tooltips.sendRfq')}",
}

def process_file():
    """处理文件"""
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
                print(f"  Replaced '{old[:30]}...' -> {count} times")

        if content != original_content:
            with open(FILE_PATH, 'w', encoding='utf-8') as f:
                f.write(content)
            print(f"\nTotal replacements: {replacements_made}")
            return True
        else:
            print("No changes needed")
            return False

    except Exception as e:
        print(f"Error: {e}")
        return False

if __name__ == '__main__':
    print("Processing BoqPricingWorkbench.tsx...")
    process_file()
    print("\nDone!")
