#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
大规模批量翻译 - 处理BoqPricingWorkbench剩余所有中文
"""
import re
from pathlib import Path

FILE = Path('src/components/BoqPricingWorkbench.tsx')

# BoqPricingWorkbench 完整替换映射
REPLACEMENTS = {
    # 筛选器
    '"全部 ({items.length})"': "{t('workbench.filters.all')} ({items.length})",
    '"双库已匹配 ({matchedCount})"': "{t('workbench.filters.matched')} ({matchedCount})",
    '"部分匹配 ({partialCount})"': "{t('workbench.filters.partial')} ({partialCount})",
    '"收到供应商回函 ({rfqCount})"': "{t('workbench.filters.hasRfq')} ({rfqCount})",

    # 语言和标签
    'className="text-xs text-slate-500 hidden sm:inline">语言:': 'className="text-xs text-slate-500 hidden sm:inline">{t(\'workbench.language\')}:',
    '<span className="text-[9px] hidden lg:inline">公式</span>': '<span className="text-[9px] hidden lg:inline">{t(\'workbench.formula\')}</span>',

    # 工日和单位
    ' 工日': ' {t(\'workbench.labor.days\')}',

    # 汇总统计
    '已统计 <strong': '{t(\'workbench.summary.itemsCount\')} <strong',
    '> 项工程量清单': '> {t(\'workbench.summary.itemsCountSuffix\')}',
    '<span className="text-slate-500 block">清单综合投标合价总计:': '<span className="text-slate-500 block">{t(\'workbench.summary.totalLabel\')}:',
}

def process():
    try:
        with open(FILE, 'r', encoding='utf-8') as f:
            content = f.read()

        original = content
        count = 0

        for old, new in REPLACEMENTS.items():
            if old in content:
                content = content.replace(old, new)
                count += 1
                print(f"  Replaced: {old[:40]}...")

        if content != original:
            with open(FILE, 'w', encoding='utf-8') as f:
                f.write(content)
            print(f"\nTotal: {count} replacements")
            return True
        return False

    except Exception as e:
        print(f"Error: {e}")
        return False

if __name__ == '__main__':
    print("Processing BoqPricingWorkbench.tsx (remaining items)...")
    process()
