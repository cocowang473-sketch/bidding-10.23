export const configZh = {
  title: '国际汇率与综合费率',
  sections: {
    labor: '人工费定额',
    rates: '综合费率',
    exchange: '外币汇率',
  },
  labor: {
    title: '人工费定额基数',
    baseRate: '基准工日单价',
    unit: 'DZD/工日',
    description: '用于计算所有清单项的人工费成本',
    confirm: '确认修改',
    warning: '修改后将重算全部 BOQ 清单',
  },
  rates: {
    title: '综合费率',
    management: '管理费率',
    freight: '运费率',
    portMisc: '出口港杂费率',
    cnyTariff: '人民币产地关税',
    description: '叠加在直接成本之上的综合费用',
  },
  exchange: {
    title: '外币折算汇率',
    eurToDzd: '欧元 → 迪纳尔',
    usdToDzd: '美元 → 迪纳尔',
    cnyToDzd: '人民币 → 迪纳尔',
    tariffNote: '免关税',
    tariffApplied: '加收30%关税',
    lastUpdated: '最后更新',
  },
  actions: {
    save: '保存配置',
    reset: '恢复默认',
    recalculate: '重算清单',
  },
  messages: {
    saved: '配置已保存',
    recalculating: '正在重算全部清单...',
    recalculated: '重算完成',
  },
} as const;
