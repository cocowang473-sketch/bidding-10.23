import React, { useState } from 'react';
import { BoqItem, GlobalPricingParams } from '../types/pricing';
import {
  Calculator,
  ShieldCheck,
  Building2,
  FileText,
  Copy,
  Check,
  X,
  ExternalLink,
  ChevronRight,
  TrendingDown,
  Info,
  Layers,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import { useT } from '../i18n';

interface PriceFormulaInspectorModalProps {
  isOpen: boolean;
  item: BoqItem | null;
  globalParams: GlobalPricingParams;
  onClose: () => void;
  onNavigateToContract?: (contractName: string) => void;
  onNavigateToRfq?: (materialName: string) => void;
}

export const PriceFormulaInspectorModal: React.FC<PriceFormulaInspectorModalProps> = ({
  isOpen,
  item,
  globalParams,
  onClose,
  onNavigateToContract,
  onNavigateToRfq,
}) => {
  const t = useT();
  const [copied, setCopied] = useState(false);

  if (!isOpen || !item) return null;

  // 1. Labor, Aux, Machinery breakdown
  const laborBase = item.customLaborBase ?? globalParams.laborBaseRate;
  const laborCost = Math.round(item.laborDays * laborBase * 100) / 100;

  const auxCoeff = item.customAuxCoeff ?? globalParams.auxCoefficient;
  const auxCost = Math.round(item.auxContent * globalParams.auxBaseValue * auxCoeff * 100) / 100;

  const machCoeff = item.customMachCoeff ?? globalParams.machineryCoefficient;
  const machCost = Math.round(item.machContent * globalParams.machineryBaseValue * machCoeff * 100) / 100;

  const installSubtotal = Math.round((laborCost + auxCost + machCost) * 100) / 100;

  // 2. Material cost with freight and tariff
  const origPrice = item.materialPriceOriginal;
  const currency = item.materialCurrency;
  const freightRate = globalParams.freightRate;
  const portRate = globalParams.portMiscRate;
  const freightMultiplier = 1 + freightRate + portRate;
  const tariffRate = item.applyTariff ? globalParams.cnyTariffRate : 0;

  let rateToDzd = 1;
  if (currency === 'EUR') rateToDzd = globalParams.exchangeRates.EUR_TO_DZD;
  else if (currency === 'USD') rateToDzd = globalParams.exchangeRates.USD_TO_DZD;
  else if (currency === 'CNY') rateToDzd = globalParams.exchangeRates.CNY_TO_DZD;

  const basePurchaseDzd = Math.round(origPrice * rateToDzd * 100) / 100;
  const freightDzd = Math.round(basePurchaseDzd * (freightRate + portRate) * 100) / 100;
  const tariffDzd = item.applyTariff
    ? Math.round(basePurchaseDzd * tariffRate * freightMultiplier * 100) / 100
    : 0;

  const materialSubtotal = item.materialCostDzd;
  const directCost = item.directCostDzd;
  const managementRate = globalParams.managementRate;
  const managementCost = item.managementCostDzd;
  const unitPrice = item.unitPriceDzd;
  const totalPrice = item.totalPriceDzd;

  const pctMaterialBase = Math.max(1, Math.round((basePurchaseDzd / unitPrice) * 100));
  const pctTariffFreight = Math.max(1, Math.round(((freightDzd + tariffDzd) / unitPrice) * 100));
  const pctLabor = Math.max(1, Math.round((laborCost / unitPrice) * 100));
  const pctAuxMach = Math.max(1, Math.round(((auxCost + machCost) / unitPrice) * 100));
  const pctMgmt = Math.max(1, Math.round((managementCost / unitPrice) * 100));

  const formulaText = `[${item.itemNo} ${item.descriptionZh} Unit Price Derivation]
1. Material Purchase & Customs:
   Ex-works price: ${origPrice.toLocaleString()} ${currency} (FX rate: ${rateToDzd} DZD)
   Base price: ${basePurchaseDzd.toLocaleString()} DZD
   Freight & port (2%+7%): +${freightDzd.toLocaleString()} DZD
   Import tariff (${item.applyTariff ? '30%' : 'Exempt'}): +${tariffDzd.toLocaleString()} DZD
   Landed material cost: ${materialSubtotal.toLocaleString()} DZD
2. Installation Norm:
   Labor: ${item.laborDays} days × ${laborBase} = ${laborCost.toLocaleString()} DZD
   Auxiliary: ${item.auxContent} × 35 × ${auxCoeff} = ${auxCost.toLocaleString()} DZD
   Machinery: ${item.machContent} × 45 × ${machCoeff} = ${machCost.toLocaleString()} DZD
   Installation subtotal: ${installSubtotal.toLocaleString()} DZD
3. Direct cost = Material(${materialSubtotal.toLocaleString()}) + Install(${installSubtotal.toLocaleString()}) = ${directCost.toLocaleString()} DZD
4. Overhead = Direct × ${managementRate * 100}% = ${managementCost.toLocaleString()} DZD
5. Final unit price = Direct + Overhead = ${unitPrice.toLocaleString()} DZD/unit (Total: ${totalPrice.toLocaleString()} DZD)`;

  const handleCopyFormula = () => {
    navigator.clipboard.writeText(formulaText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4 animate-in fade-in duration-150">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-3xl max-h-[92vh] flex flex-col overflow-hidden">
        {/* Header */}
        <div className="px-6 py-4 bg-gradient-to-r from-slate-900 via-slate-800 to-blue-950 text-white flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-500/20 border border-blue-400/30 rounded-xl text-blue-300">
              <Calculator className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs px-2 py-0.5 rounded bg-blue-500/30 text-blue-200 border border-blue-400/30 font-semibold">
                  {item.itemNo}
                </span>
                <span className="text-xs text-blue-200/80">{t('modals.priceFormula.title')}</span>
              </div>
              <h2 className="text-base font-bold text-white mt-0.5 flex items-center gap-2">
                {item.descriptionZh}
                <span className="text-xs font-normal text-slate-300 italic hidden sm:inline">
                  ({item.descriptionFr})
                </span>
              </h2>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handleCopyFormula}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-medium text-white transition-colors border border-white/15 cursor-pointer"
              title={t('modals.priceFormula.copyHint' as any) || 'Copy formula for bid report'}
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-300" />
                  <span className="text-emerald-300">{t('modals.priceFormula.copied' as any) || 'Copied'}</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-slate-300" />
                  <span>{t('modals.priceFormula.copy' as any) || 'Copy Formula'}</span>
                </>
              )}
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg hover:bg-white/10 text-slate-400 hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1 text-slate-800 text-xs">
          {/* Final Unit Price Summary */}
          <div className="bg-gradient-to-br from-blue-50/70 via-slate-50 to-indigo-50/40 border border-blue-200/70 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <span className="text-slate-500 text-xs block">{t('modals.priceFormula.finalUnitPrice' as any) || 'Final Composite Unit Price (Audited)'}</span>
              <div className="text-2xl font-bold text-slate-900 font-mono mt-1 flex items-baseline gap-2">
                {unitPrice.toLocaleString()}
                <span className="text-base font-normal text-slate-600">DZD / {item.unit}</span>
              </div>
              <div className="text-[11px] text-slate-500 mt-1">
                {t('workbench.table.quantity')}: {item.quantity} {item.unit} × {unitPrice.toLocaleString()} = <strong className="font-mono text-slate-800">{totalPrice.toLocaleString()} DZD</strong>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="px-3 py-1.5 rounded-lg bg-emerald-100 text-emerald-800 font-bold text-xs inline-flex items-center gap-1 border border-emerald-200">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                {t('modals.priceFormula.auditable' as any) || 'Auditable & Traceable'}
              </span>
            </div>
          </div>

          {/* Cost Breakdown Pie Chart (Text-based) */}
          <div>
            <h3 className="text-xs font-bold text-slate-900 mb-3 flex items-center gap-2">
              <Layers className="w-4 h-4 text-blue-600" />
              {t('modals.priceFormula.breakdown' as any) || 'Cost Breakdown (% of Unit Price)'}
            </h3>

            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <div className="w-full bg-slate-200 rounded-full h-6 overflow-hidden flex">
                  <div
                    className="bg-emerald-500 flex items-center justify-center text-white text-[10px] font-bold"
                    style={{ width: `${pctMaterialBase}%` }}
                  >
                    {pctMaterialBase}%
                  </div>
                  <div
                    className="bg-amber-500 flex items-center justify-center text-white text-[10px] font-bold"
                    style={{ width: `${pctTariffFreight}%` }}
                  >
                    {pctTariffFreight}%
                  </div>
                  <div
                    className="bg-blue-500 flex items-center justify-center text-white text-[10px] font-bold"
                    style={{ width: `${pctLabor}%` }}
                  >
                    {pctLabor}%
                  </div>
                  <div
                    className="bg-indigo-500 flex items-center justify-center text-white text-[10px] font-bold"
                    style={{ width: `${pctAuxMach}%` }}
                  >
                    {pctAuxMach}%
                  </div>
                  <div
                    className="bg-slate-600 flex items-center justify-center text-white text-[10px] font-bold"
                    style={{ width: `${pctMgmt}%` }}
                  >
                    {pctMgmt}%
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-5 gap-2 text-[11px]">
                <div className="flex items-center gap-1">
                  <span className="w-3 h-3 rounded bg-emerald-500"></span>
                  <span className="text-slate-700">{t('modals.priceFormula.materialBase' as any) || 'Material Base'} {pctMaterialBase}%</span>
                </div>
                <div className="flex items-center gap-1">
                  <span className="w-3 h-3 rounded bg-amber-500"></span>
                  <span className="text-slate-700">{t('modals.priceFormula.tariff')} {pctTariffFreight}%</span>
                </div>
                <div className="flex items-center gap-1">
                  <span className="w-3 h-3 rounded bg-blue-500"></span>
                  <span className="text-slate-700">{t('modals.priceFormula.labor')} {pctLabor}%</span>
                </div>
                <div className="flex items-center gap-1">
                  <span className="w-3 h-3 rounded bg-indigo-500"></span>
                  <span className="text-slate-700">{t('modals.priceFormula.auxiliary')}+{t('modals.priceFormula.machinery')} {pctAuxMach}%</span>
                </div>
                <div className="flex items-center gap-1">
                  <span className="w-3 h-3 rounded bg-slate-600"></span>
                  <span className="text-slate-700">{t('modals.priceFormula.management')} {pctMgmt}%</span>
                </div>
              </div>
            </div>
          </div>

          {/* Step-by-Step Derivation */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold text-slate-900 flex items-center gap-2">
              <Calculator className="w-4 h-4 text-emerald-700" />
              {t('modals.priceFormula.stepByStep' as any) || 'Step-by-Step Mathematical Derivation'}
            </h3>

            {/* Step 1: Material Landed Cost */}
            <div className="border border-slate-200 rounded-xl p-3 bg-slate-50/50">
              <div className="flex items-center justify-between font-semibold text-slate-900 pb-1.5 border-b border-slate-200">
                <span className="flex items-center gap-1.5 text-emerald-800">
                  <span className="w-4 h-4 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center text-[10px]">
                    1
                  </span>
                  {t('modals.priceFormula.step1' as any) || 'Material Landed Cost (w/ freight & tariff)'}
                </span>
                <span className="font-mono font-bold text-emerald-800">
                  {materialSubtotal.toLocaleString()} DZD
                </span>
              </div>
              <div className="mt-2 space-y-1 text-slate-600 font-mono text-[11px]">
                <div className="flex items-center justify-between">
                  <span>• {t('modals.priceFormula.fxConversion' as any) || 'FX conversion'}:</span>
                  <span>
                    {origPrice.toLocaleString()} {currency} × {rateToDzd} ={' '}
                    <strong>{basePurchaseDzd.toLocaleString()} DZD</strong>
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span>• {t('modals.priceFormula.freightPort' as any) || 'Freight & port (2%+7%=9%)'}:</span>
                  <span>
                    {basePurchaseDzd.toLocaleString()} × 9% ={' '}
                    <strong className="text-amber-700">+{freightDzd.toLocaleString()} DZD</strong>
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span>
                    • {t('modals.priceFormula.customsTariff' as any) || 'Customs tariff'} (
                    {item.applyTariff ? 'CNY 30%' : t('config.exchange.tariffNote')}):
                  </span>
                  <span>
                    {item.applyTariff ? (
                      <strong className="text-amber-800">+{tariffDzd.toLocaleString()} DZD</strong>
                    ) : (
                      <strong className="text-emerald-700">0 DZD ({t('config.exchange.tariffNote')})</strong>
                    )}
                  </span>
                </div>
              </div>
            </div>

            {/* Step 2: Installation Norm */}
            <div className="border border-slate-200 rounded-xl p-3 bg-slate-50/50">
              <div className="flex items-center justify-between font-semibold text-slate-900 pb-1.5 border-b border-slate-200">
                <span className="flex items-center gap-1.5 text-blue-800">
                  <span className="w-4 h-4 rounded-full bg-blue-100 text-blue-800 flex items-center justify-center text-[10px]">
                    2
                  </span>
                  {t('modals.priceFormula.step2' as any) || 'Installation Norm (labor + aux + machinery)'}
                </span>
                <span className="font-mono font-bold text-blue-800">
                  {installSubtotal.toLocaleString()} DZD
                </span>
              </div>
              <div className="mt-2 space-y-1 text-slate-600 font-mono text-[11px]">
                <div className="flex items-center justify-between">
                  <span>• {t('modals.priceFormula.labor')} ({item.laborDays} {t('config.labor.unit')} × 6,500 DZD):</span>
                  <span>
                    {item.laborDays} × {laborBase} ={' '}
                    <strong>{laborCost.toLocaleString()} DZD</strong>
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span>• {t('modals.priceFormula.auxiliary')} (35 × {auxCoeff}):</span>
                  <span>
                    {item.auxContent} × 35 × {auxCoeff} ={' '}
                    <strong>{auxCost.toLocaleString()} DZD</strong>
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span>• {t('modals.priceFormula.machinery')} (45 × {machCoeff}):</span>
                  <span>
                    {item.machContent} × 45 × {machCoeff} ={' '}
                    <strong>{machCost.toLocaleString()} DZD</strong>
                  </span>
                </div>
              </div>
            </div>

            {/* Step 3: Direct Cost + Overhead */}
            <div className="border border-slate-200 rounded-xl p-3 bg-slate-50/50">
              <div className="flex items-center justify-between font-semibold text-slate-900 pb-1.5 border-b border-slate-200">
                <span className="flex items-center gap-1.5 text-slate-800">
                  <span className="w-4 h-4 rounded-full bg-slate-200 text-slate-800 flex items-center justify-center text-[10px]">
                    3
                  </span>
                  {t('modals.priceFormula.step3' as any) || 'Direct Cost + Overhead (10%)'}
                </span>
                <span className="font-mono font-bold text-slate-900">
                  {unitPrice.toLocaleString()} DZD
                </span>
              </div>
              <div className="mt-2 space-y-1 text-slate-600 font-mono text-[11px]">
                <div className="flex items-center justify-between">
                  <span>• {t('modals.priceFormula.directCost')}:</span>
                  <span>
                    {materialSubtotal.toLocaleString()} + {installSubtotal.toLocaleString()} ={' '}
                    <strong>{directCost.toLocaleString()} DZD</strong>
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span>• {t('modals.priceFormula.management')} ({managementRate * 100}%):</span>
                  <span>
                    {directCost.toLocaleString()} × 10% ={' '}
                    <strong className="text-slate-800">+{managementCost.toLocaleString()} DZD</strong>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-3 bg-slate-50 border-t border-slate-200 flex items-center justify-between shrink-0">
          <div className="text-[11px] text-slate-500">
            {t('modals.priceFormula.disclaimer' as any) || 'Formula driven by real-time parsing engine, all calculations auditable.'}
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handleCopyFormula}
              className="px-3.5 py-1.5 rounded-lg border border-slate-300 text-slate-700 bg-white hover:bg-slate-50 text-xs font-semibold cursor-pointer"
            >
              {t('modals.priceFormula.copy' as any) || 'Copy Formula'}
            </button>
            <button
              onClick={onClose}
              className="px-4 py-1.5 rounded-lg bg-slate-900 text-white hover:bg-slate-800 text-xs font-semibold cursor-pointer"
            >
              {t('common.actions.close' as any) || 'Close'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
