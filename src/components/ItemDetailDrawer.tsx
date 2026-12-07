import React, { useState } from 'react';
import { BoqItem, GlobalPricingParams, MaterialComponent, InstallationQuotaComponent } from '../types/pricing';
import { X, Check, Calculator, Building2, Truck, RefreshCw, AlertTriangle, Layers } from 'lucide-react';
import { useT } from '../i18n';

interface ItemDetailDrawerProps {
  item: BoqItem | null;
  globalParams: GlobalPricingParams;
  allMaterials: MaterialComponent[];
  allQuotas: InstallationQuotaComponent[];
  onClose: () => void;
  onUpdateItem: (updated: BoqItem) => void;
}

export const ItemDetailDrawer: React.FC<ItemDetailDrawerProps> = ({
  item,
  globalParams,
  allMaterials,
  allQuotas,
  onClose,
  onUpdateItem,
}) => {
  const t = useT();

  if (!item) return null;

  const [laborDays, setLaborDays] = useState(item.laborDays);
  const [auxContent, setAuxContent] = useState(item.auxContent);
  const [machContent, setMachContent] = useState(item.machContent);
  const [customAuxCoeff, setCustomAuxCoeff] = useState(item.customAuxCoeff ?? globalParams.auxCoefficient);
  const [customMachCoeff, setCustomMachCoeff] = useState(item.customMachCoeff ?? globalParams.machineryCoefficient);
  const [selectedMaterialId, setSelectedMaterialId] = useState(item.matchedMaterialId || '');
  const [currency, setCurrency] = useState(item.materialCurrency);
  const [origin, setOrigin] = useState(item.materialOrigin);
  const [priceOriginal, setPriceOriginal] = useState(item.materialPriceOriginal);
  const [applyTariff, setApplyTariff] = useState(item.applyTariff);

  const matchedMaterial = allMaterials.find((m) => m.id === selectedMaterialId);
  const matchedQuota = allQuotas.find((q) => q.id === item.matchedQuotaId);

  const handleMaterialChange = (matId: string) => {
    setSelectedMaterialId(matId);
    const found = allMaterials.find((m) => m.id === matId);
    if (found) {
      setCurrency(found.currency);
      setOrigin(found.defaultOrigin);
      setPriceOriginal(found.basePrice);
      setApplyTariff(found.currency === 'CNY');
    }
  };

  const handleSupplierSelect = (supplier: any) => {
    setPriceOriginal(supplier.unitPrice);
    setCurrency(supplier.currency);
    setOrigin(supplier.originCountry);
    setApplyTariff(supplier.currency === 'CNY');
  };

  const handleSave = () => {
    const updated: BoqItem = {
      ...item,
      laborDays,
      auxContent,
      machContent,
      customAuxCoeff,
      customMachCoeff,
      matchedMaterialId: selectedMaterialId,
      materialPriceOriginal: priceOriginal,
      materialCurrency: currency,
      materialOrigin: origin,
      applyTariff: currency === 'CNY',
    };
    onUpdateItem(updated);
    onClose();
  };

  return (
    <div className="fixed inset-y-0 right-0 z-50 w-full max-w-xl bg-white shadow-2xl border-l border-slate-200 flex flex-col">
      {/* Header */}
      <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between bg-slate-50">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono font-semibold px-2 py-0.5 rounded bg-blue-100 text-blue-800">
              {item.itemNo}
            </span>
            <span className="text-xs text-slate-500 font-medium">{t('modals.itemDetail.subtitle' as any) || 'Dual-DB Match & Pricing Details'}</span>
          </div>
          <h3 className="text-sm font-bold text-slate-900 mt-1">
            {item.descriptionZh}
          </h3>
          <p className="text-xs text-slate-500 italic mt-0.5">
            {item.descriptionFr}
          </p>
        </div>
        <button
          onClick={onClose}
          className="p-1 rounded-lg hover:bg-slate-200 text-slate-400 hover:text-slate-600 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6 text-xs">
        {/* Basic Info */}
        <div className="bg-slate-50 p-3.5 rounded-lg border border-slate-200 grid grid-cols-3 gap-3">
          <div>
            <span className="text-slate-500 block">{t('workbench.table.spec')}</span>
            <span className="font-semibold text-slate-800">{item.spec}</span>
          </div>
          <div>
            <span className="text-slate-500 block">{t('workbench.table.quantity')}</span>
            <span className="font-semibold text-slate-800 font-mono tabular-nums">{item.quantity} {item.unit}</span>
          </div>
          <div>
            <span className="text-slate-500 block">AI {t('workbench.matchStatus.matched')}</span>
            <span className="font-semibold text-emerald-700 font-mono tabular-nums">{item.matchConfidence}% {t('modals.itemDetail.semanticMatch' as any) || 'semantic'}</span>
          </div>
        </div>

        {/* 1. Installation Cost (Quota Library) */}
        <div className="space-y-3">
          <div className="flex items-center justify-between border-b border-slate-200 pb-2">
            <div className="flex items-center gap-1.5 font-bold text-slate-900">
              <Calculator className="w-4 h-4 text-blue-600" />
              <span>{t('modals.itemDetail.installationCost' as any) || '1. Installation Cost (Quota Details)'}</span>
            </div>
            <span className="text-slate-500">
              {t('modals.itemDetail.linkedQuota' as any) || 'Quota'}: {matchedQuota ? matchedQuota.quotaCode : t('modals.itemDetail.notLinked' as any) || 'N/A'}
            </span>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between p-2.5 bg-blue-50/50 rounded border border-blue-100">
              <div>
                <span className="font-semibold text-slate-800">{t('modals.priceFormula.labor')} ({t('config.labor.baseRate')} 6500)</span>
                <p className="text-slate-500 text-[11px]">
                  {t('modals.itemDetail.laborFormula' as any) || 'Formula'}: {laborDays} {t('config.labor.unit')} × {globalParams.laborBaseRate} DZD = <span className="font-bold text-blue-700 font-mono tabular-nums">{item.laborCostDzd.toLocaleString()} DZD</span>
                </p>
              </div>
              <div className="flex items-center gap-1">
                <input
                  type="number"
                  step="0.01"
                  value={laborDays}
                  onChange={(e) => setLaborDays(Number(e.target.value) || 0)}
                  className="w-20 px-2 py-1 text-right font-mono border rounded bg-white"
                />
                <span className="text-slate-500">{t('config.labor.unit')}</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="p-2.5 bg-slate-50 rounded border border-slate-200">
                <span className="font-semibold text-slate-800 block">{t('modals.priceFormula.auxiliary')} {t('modals.itemDetail.params' as any) || 'Params'}</span>
                <div className="mt-1 flex items-center justify-between">
                  <span className="text-slate-500">{t('modals.itemDetail.baseValue' as any) || 'Base'}(35)</span>
                  <input
                    type="number"
                    value={auxContent}
                    onChange={(e) => setAuxContent(Number(e.target.value) || 0)}
                    className="w-16 px-1.5 py-0.5 text-right font-mono border rounded bg-white"
                  />
                </div>
                <div className="mt-1 flex items-center justify-between">
                  <span className="text-slate-500">{t('modals.itemDetail.coeff' as any) || 'Coeff'}(1.1)</span>
                  <input
                    type="number"
                    step="0.05"
                    value={customAuxCoeff}
                    onChange={(e) => setCustomAuxCoeff(Number(e.target.value) || 0)}
                    className="w-16 px-1.5 py-0.5 text-right font-mono border rounded bg-white"
                  />
                </div>
                <div className="mt-1 pt-1 border-t text-right text-slate-700 font-mono">
                  {t('modals.itemDetail.subtotal' as any) || 'Subtotal'}: {item.auxCostDzd} DZD
                </div>
              </div>

              <div className="p-2.5 bg-slate-50 rounded border border-slate-200">
                <span className="font-semibold text-slate-800 block">{t('modals.priceFormula.machinery')} {t('modals.itemDetail.params' as any) || 'Params'}</span>
                <div className="mt-1 flex items-center justify-between">
                  <span className="text-slate-500">{t('modals.itemDetail.baseValue' as any) || 'Base'}(45)</span>
                  <input
                    type="number"
                    value={machContent}
                    onChange={(e) => setMachContent(Number(e.target.value) || 0)}
                    className="w-16 px-1.5 py-0.5 text-right font-mono border rounded bg-white"
                  />
                </div>
                <div className="mt-1 flex items-center justify-between">
                  <span className="text-slate-500">{t('modals.itemDetail.coeff' as any) || 'Coeff'}(0.9)</span>
                  <input
                    type="number"
                    step="0.05"
                    value={customMachCoeff}
                    onChange={(e) => setCustomMachCoeff(Number(e.target.value) || 0)}
                    className="w-16 px-1.5 py-0.5 text-right font-mono border rounded bg-white"
                  />
                </div>
                <div className="mt-1 pt-1 border-t text-right text-slate-700 font-mono">
                  {t('modals.itemDetail.subtotal' as any) || 'Subtotal'}: {item.machCostDzd} DZD
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 2. Material Cost */}
        <div className="space-y-3">
          <div className="flex items-center justify-between border-b border-slate-200 pb-2">
            <div className="flex items-center gap-1.5 font-bold text-slate-900">
              <Building2 className="w-4 h-4 text-emerald-600" />
              <span>{t('modals.itemDetail.materialCost' as any) || '2. Material Cost (Material Library)'}</span>
            </div>
          </div>

          <div className="space-y-2">
            <div>
              <span className="font-semibold text-slate-800 block mb-1.5">{t('modals.itemDetail.selectMaterial' as any) || 'Select Material from Library'}:</span>
              <select
                value={selectedMaterialId}
                onChange={(e) => handleMaterialChange(e.target.value)}
                className="w-full px-2.5 py-1.5 border rounded bg-white"
              >
                <option value="">{t('modals.itemDetail.notSelected' as any) || '-- Not Selected --'}</option>
                {allMaterials.map((mat) => (
                  <option key={mat.id} value={mat.id}>
                    {mat.standardNameZh} | {mat.standardNameFr} ({mat.code})
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-3 gap-2">
              <div>
                <span className="text-slate-500 block">{t('modals.itemDetail.unitPrice' as any) || 'Unit Price'}</span>
                <input
                  type="number"
                  value={priceOriginal}
                  onChange={(e) => setPriceOriginal(Number(e.target.value) || 0)}
                  className="w-full px-2 py-1 border rounded bg-white font-mono"
                />
              </div>
              <div>
                <span className="text-slate-500 block">{t('modals.itemDetail.currency' as any) || 'Currency'}</span>
                <select
                  value={currency}
                  onChange={(e) => setCurrency(e.target.value as any)}
                  className="w-full px-2 py-1 border rounded bg-white"
                >
                  <option value="CNY">CNY ({t('modals.itemDetail.cny' as any) || 'RMB'})</option>
                  <option value="EUR">EUR ({t('modals.itemDetail.eur' as any) || 'Euro'})</option>
                  <option value="USD">USD ({t('modals.itemDetail.usd' as any) || 'Dollar'})</option>
                  <option value="DZD">DZD ({t('modals.itemDetail.dzd' as any) || 'Dinar'})</option>
                </select>
              </div>
              <div>
                <span className="text-slate-500 block">{t('modals.itemDetail.origin' as any) || 'Origin'}</span>
                <input
                  type="text"
                  value={origin}
                  onChange={(e) => setOrigin(e.target.value)}
                  className="w-full px-2 py-1 border rounded bg-white"
                />
              </div>
            </div>

            {/* Tariff Rules */}
            <div className={`p-3 rounded-lg border text-xs ${
              currency === 'CNY'
                ? 'bg-amber-50/80 border-amber-200 text-amber-900'
                : 'bg-emerald-50/80 border-emerald-200 text-emerald-900'
            }`}>
              <div className="flex items-center gap-1.5 font-semibold">
                {currency === 'CNY' ? (
                  <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
                ) : (
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                )}
                <span>
                  {currency === 'CNY'
                    ? (t('modals.itemDetail.tariffCNY' as any) || 'CNY origin: 30% import tariff')
                    : (t('modals.itemDetail.tariffFree' as any) || 'EUR/USD origin: tariff-free (0%)')}
                </span>
              </div>
              <p className="mt-1 text-[11px] opacity-90">
                {t('modals.itemDetail.freightNote' as any) || 'Freight: Sea 2% + Port 7%. FX'}: 1 {currency} = {
                  currency === 'CNY'
                    ? globalParams.exchangeRates.CNY_TO_DZD
                    : currency === 'EUR'
                    ? globalParams.exchangeRates.EUR_TO_DZD
                    : currency === 'USD'
                    ? globalParams.exchangeRates.USD_TO_DZD
                    : 1
                } DZD
              </p>
            </div>

            {/* Supplier Quotes */}
            {matchedMaterial && matchedMaterial.supplierQuotes.length > 0 && (
              <div>
                <span className="font-semibold text-slate-800 block mb-1.5">
                  {t('modals.itemDetail.supplierQuotes' as any) || 'Available Supplier Quotes (lowest recommended)'}:
                </span>
                <div className="space-y-1.5">
                  {matchedMaterial.supplierQuotes.map((sq) => {
                    const isSelected = sq.unitPrice === priceOriginal && sq.currency === currency;
                    return (
                      <div
                        key={sq.supplierId}
                        onClick={() => handleSupplierSelect(sq)}
                        className={`p-2 rounded border cursor-pointer flex items-center justify-between transition-colors ${
                          isSelected
                            ? 'bg-blue-50 border-blue-400 font-medium'
                            : 'bg-white border-slate-200 hover:bg-slate-50'
                        }`}
                      >
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-slate-900">{sq.supplierName}</span>
                            {sq.isLowestPrice && (
                              <span className="px-1.5 py-0.2 rounded text-[10px] bg-emerald-100 text-emerald-800">
                                {t('rfq.compare.lowestPrice')}
                              </span>
                            )}
                          </div>
                          <span className="text-slate-400 text-[11px]">
                            {t('modals.itemDetail.origin' as any) || 'Origin'}: {sq.originCountry} · {t('rfq.compare.table.deliveryTime')}: {sq.leadTimeDays}{t('modals.itemDetail.days' as any) || 'd'} · {t('modals.itemDetail.quoteDate' as any) || 'Date'}: {sq.quotedDate}
                          </span>
                        </div>
                        <div className="text-right">
                          <span className="font-mono text-sm font-bold text-slate-800 tabular-nums">
                            {sq.unitPrice.toLocaleString()} {sq.currency}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* 3. Final Summary */}
        <div className="bg-slate-900 text-white p-4 rounded-xl space-y-2">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="text-slate-400">{t('modals.itemDetail.installationSubtotal' as any) || 'Installation Subtotal'}:</span>
            <span className="font-mono font-semibold tabular-nums">{item.installationCostDzd.toLocaleString()} DZD</span>
          </div>
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="text-slate-400">{t('modals.itemDetail.materialSubtotal' as any) || 'Material Subtotal (w/ tariff & freight)'}:</span>
            <span className="font-mono font-semibold tabular-nums">{item.materialCostDzd.toLocaleString()} DZD</span>
          </div>
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="text-slate-400">{t('modals.itemDetail.overhead' as any) || 'Overhead (10% mgmt)'}:</span>
            <span className="font-mono font-semibold tabular-nums">{item.managementCostDzd.toLocaleString()} DZD</span>
          </div>
          <div className="flex items-center justify-between pt-1">
            <span className="text-sm font-bold text-amber-400">{t('workbench.table.unitPrice')}:</span>
            <span className="text-lg font-bold font-mono text-amber-400 tabular-nums">
              {item.unitPriceDzd.toLocaleString()} DZD / {item.unit}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-400">{t('workbench.table.totalPrice')} (× {item.quantity} {item.unit}):</span>
            <span className="text-base font-bold font-mono text-white tabular-nums">
              {item.totalPriceDzd.toLocaleString()} DZD
            </span>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="px-6 py-4 border-t border-slate-200 bg-slate-50 flex items-center justify-end gap-3">
        <button
          onClick={onClose}
          className="px-4 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer"
        >
          {t('common.actions.cancel')}
        </button>
        <button
          onClick={handleSave}
          className="px-4 py-2 text-xs font-medium text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors shadow-xs cursor-pointer flex items-center gap-1.5"
        >
          <Check className="w-3.5 h-3.5" />
          <span>{t('modals.itemDetail.saveAndRecalc' as any) || 'Save & Recalculate'}</span>
        </button>
      </div>
    </div>
  );
};
