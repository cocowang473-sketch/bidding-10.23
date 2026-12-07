export const configEn = {
  title: 'FX Rates & Overhead',
  sections: {
    labor: 'Labor Cost Base',
    rates: 'Overhead Rates',
    exchange: 'FX Rates',
  },
  labor: {
    title: 'Labor Cost Base',
    baseRate: 'Base Labor Rate',
    unit: 'DZD/day',
    description: 'Used to calculate labor cost for all BOQ items',
    confirm: 'Confirm Change',
    warning: 'All BOQ items will be recalculated',
  },
  rates: {
    title: 'Overhead Rates',
    management: 'Management',
    freight: 'Freight',
    portMisc: 'Port Misc.',
    cnyTariff: 'CNY Origin Tariff',
    description: 'Applied on top of direct cost',
  },
  exchange: {
    title: 'Foreign Exchange Rates',
    eurToDzd: 'EUR → DZD',
    usdToDzd: 'USD → DZD',
    cnyToDzd: 'CNY → DZD',
    tariffNote: 'Tariff-free',
    tariffApplied: '30% tariff applied',
    lastUpdated: 'Last Updated',
  },
  actions: {
    save: 'Save Config',
    reset: 'Reset Defaults',
    recalculate: 'Recalculate BOQ',
  },
  messages: {
    saved: 'Config Saved',
    recalculating: 'Recalculating all items...',
    recalculated: 'Recalculation Complete',
  },
} as const;
