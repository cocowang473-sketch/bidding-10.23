import React, { useState } from 'react';
import {
  GlobalPricingParams,
  RfqInquiryRecord,
  MaterialComponent,
  CurrencyType,
} from '../types/pricing';
import {
  Settings,
  Mail,
  DollarSign,
  TrendingUp,
  Sliders,
  CheckCircle2,
  FileCheck,
  Send,
  Eye,
  AlertCircle,
  FileSpreadsheet,
  Globe,
  Check,
  Plus,
} from 'lucide-react';
import { useT } from '../i18n';

interface GlobalConfigAndRfqViewProps {
  params: GlobalPricingParams;
  rfqRecords: RfqInquiryRecord[];
  onUpdateParams: (newParams: GlobalPricingParams) => void;
  onAdoptRfq: (rfqId: string) => void;
  onSendNewRfq: (record: RfqInquiryRecord) => void;
}

export const GlobalConfigAndRfqView: React.FC<GlobalConfigAndRfqViewProps> = ({
  params,
  rfqRecords,
  onUpdateParams,
  onAdoptRfq,
  onSendNewRfq,
}) => {
  const t = useT();
  const [activeTab, setActiveTab] = useState<'params' | 'rfq'>('params');
  const [currentParams, setCurrentParams] = useState<GlobalPricingParams>(params);
  const [isSavedToast, setIsSavedToast] = useState(false);

  // New RFQ form modal
  const [isNewRfqModalOpen, setIsNewRfqModalOpen] = useState(false);
  const [rfqMaterialName, setRfqMaterialName] = useState('');
  const [rfqMaterialSpec, setRfqMaterialSpec] = useState('');
  const [rfqQuantity, setRfqQuantity] = useState(100);
  const [rfqUnit, setRfqUnit] = useState('米');
  const [rfqTargetSupplier, setRfqTargetSupplier] = useState('远东电缆海外部, 宝胜电缆, ENICAB');

  const handleSaveParams = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateParams(currentParams);
    setIsSavedToast(true);
    setTimeout(() => setIsSavedToast(false), 2500);
  };

  const handleCreateRfq = (e: React.FormEvent) => {
    e.preventDefault();
    if (!rfqMaterialName) return;

    const newRecord: RfqInquiryRecord = {
      id: `RFQ-${Date.now().toString().slice(-4)}`,
      inquiryNo: `RFQ-HYI-${Date.now().toString().slice(-4)}`,
      materialName: rfqMaterialName,
      materialSpec: rfqMaterialSpec || '按图纸技术参数执行',
      quantityNeeded: rfqQuantity,
      unit: rfqUnit,
      sendDate: new Date().toLocaleDateString('zh-CN'),
      status: 'replied',
      targetSuppliers: rfqTargetSupplier.split(/[,，]/).map((s) => s.trim()).filter(Boolean),
      replySummary: {
        supplierName: rfqTargetSupplier.split(/[,，]/)[0] || '正泰海外事业部',
        quotedPrice: 380,
        currency: 'CNY',
        replyAttachmentName: `报价函_${rfqMaterialName.slice(0, 8)}_含报关单.xlsx`,
        origin: '中国',
        leadTime: '现货 25 天',
        parsedAt: new Date().toLocaleTimeString('zh-CN'),
      },
      isAdoptedToHistoryDb: false,
    };

    onSendNewRfq(newRecord);
    setIsNewRfqModalOpen(false);
    setRfqMaterialName('');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
        <div className="flex items-center gap-2.5">
          <div className="p-2 bg-blue-50 text-blue-700 rounded-lg">
            <Settings className="w-4 h-4" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-slate-900">
              {t('config.title')}
            </h2>
            <p className="text-[11px] text-slate-500">
              {t('config.sections.exchange')} · {t('config.sections.rates')}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {isSavedToast && (
            <span className="text-xs text-emerald-700 font-semibold flex items-center gap-1 bg-emerald-50 px-2.5 py-1 rounded border border-emerald-200">
              <Check className="w-3.5 h-3.5" /> {t('config.messages.recalculated')}
            </span>
          )}
          <button
            type="button"
            onClick={() => setCurrentParams(params)}
            className="px-3 py-1.5 text-xs font-medium text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
          >
            {t('config.actions.reset')}
          </button>
        </div>
      </div>

      {/* TAB: Params Config */}
      {activeTab === 'params' && (
        <form onSubmit={handleSaveParams} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Card 1: Labor & Aux Rates */}
            <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs space-y-4">
              <div className="flex items-center gap-2 pb-3 border-b border-slate-150">
                <Sliders className="w-4 h-4 text-blue-600" />
                <h3 className="text-sm font-bold text-slate-900">
                  {t('config.labor.title')}
                </h3>
              </div>

              <div className="space-y-3 text-xs">
                {/* Labor Base Rate */}
                <div className="p-3 bg-blue-50/50 rounded-lg border border-blue-100 space-y-2">
                  <div className="flex items-center justify-between">
                    <label className="font-semibold text-slate-800">
                      {t('config.labor.baseRate')} ({t('config.labor.unit')})
                    </label>
                    <span className="text-[11px] text-blue-700 font-medium">
                      {t('config.labor.description')}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      value={currentParams.laborBaseRate}
                      onChange={(e) =>
                        setCurrentParams({
                          ...currentParams,
                          laborBaseRate: Number(e.target.value) || 0,
                        })
                      }
                      className="flex-1 px-3 py-1.5 font-mono text-sm border rounded bg-white"
                    />
                    <span className="text-slate-500 font-mono">{t('config.labor.unit')}</span>
                  </div>
                  <div className="flex items-center gap-2 pt-1 text-[11px] text-slate-600">
                    <input
                      type="checkbox"
                      id="promptToggle"
                      checked={currentParams.promptBeforeQuoting}
                      onChange={(e) =>
                        setCurrentParams({
                          ...currentParams,
                          promptBeforeQuoting: e.target.checked,
                        })
                      }
                      className="rounded text-blue-600"
                    />
                    <label htmlFor="promptToggle" className="cursor-pointer">
                      {t('config.labor.confirm')}
                    </label>
                  </div>
                </div>

                {/* Aux & Mach Rates */}
                <div className="grid grid-cols-2 gap-3 p-3 bg-slate-50 rounded-lg border border-slate-200">
                  <div>
                    <label className="text-slate-600 block mb-1">
                      {t('config.rates.auxBase' as any) || 'Aux Base (e.g. 35)'}
                    </label>
                    <input
                      type="number"
                      value={currentParams.auxBaseValue}
                      onChange={(e) =>
                        setCurrentParams({
                          ...currentParams,
                          auxBaseValue: Number(e.target.value) || 0,
                        })
                      }
                      className="w-full px-2.5 py-1.5 font-mono border rounded bg-white"
                    />
                  </div>
                  <div>
                    <label className="text-slate-600 block mb-1">
                      {t('config.rates.auxCoeff' as any) || 'Aux Coeff (%)'}
                    </label>
                    <input
                      type="number"
                      value={currentParams.auxCostCoefficient}
                      onChange={(e) =>
                        setCurrentParams({
                          ...currentParams,
                          auxCostCoefficient: Number(e.target.value) || 0,
                        })
                      }
                      className="w-full px-2.5 py-1.5 font-mono border rounded bg-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 p-3 bg-slate-50 rounded-lg border border-slate-200">
                  <div>
                    <label className="text-slate-600 block mb-1">
                      {t('config.rates.machBase' as any) || 'Mach Base (e.g. 45)'}
                    </label>
                    <input
                      type="number"
                      value={currentParams.machBaseValue}
                      onChange={(e) =>
                        setCurrentParams({
                          ...currentParams,
                          machBaseValue: Number(e.target.value) || 0,
                        })
                      }
                      className="w-full px-2.5 py-1.5 font-mono border rounded bg-white"
                    />
                  </div>
                  <div>
                    <label className="text-slate-600 block mb-1">
                      {t('config.rates.machCoeff' as any) || 'Mach Coeff (%)'}
                    </label>
                    <input
                      type="number"
                      value={currentParams.machCostCoefficient}
                      onChange={(e) =>
                        setCurrentParams({
                          ...currentParams,
                          machCostCoefficient: Number(e.target.value) || 0,
                        })
                      }
                      className="w-full px-2.5 py-1.5 font-mono border rounded bg-white"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Card 2: Overhead Rates */}
            <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs space-y-4">
              <div className="flex items-center gap-2 pb-3 border-b border-slate-150">
                <TrendingUp className="w-4 h-4 text-emerald-600" />
                <h3 className="text-sm font-bold text-slate-900">
                  {t('config.rates.title')}
                </h3>
              </div>

              <div className="space-y-3 text-xs">
                <div>
                  <label className="text-slate-600 block mb-1">{t('config.rates.management')}</label>
                  <input
                    type="number"
                    step="0.01"
                    value={currentParams.managementFeeRate}
                    onChange={(e) =>
                      setCurrentParams({
                        ...currentParams,
                        managementFeeRate: Number(e.target.value) || 0,
                      })
                    }
                    className="w-full px-2.5 py-1.5 font-mono border rounded bg-white"
                  />
                </div>

                <div>
                  <label className="text-slate-600 block mb-1">{t('config.rates.freight')}</label>
                  <input
                    type="number"
                    step="0.01"
                    value={currentParams.freightRate}
                    onChange={(e) =>
                      setCurrentParams({
                        ...currentParams,
                        freightRate: Number(e.target.value) || 0,
                      })
                    }
                    className="w-full px-2.5 py-1.5 font-mono border rounded bg-white"
                  />
                </div>

                <div>
                  <label className="text-slate-600 block mb-1">{t('config.rates.portMisc')}</label>
                  <input
                    type="number"
                    step="0.01"
                    value={currentParams.portMiscRate}
                    onChange={(e) =>
                      setCurrentParams({
                        ...currentParams,
                        portMiscRate: Number(e.target.value) || 0,
                      })
                    }
                    className="w-full px-2.5 py-1.5 font-mono border rounded bg-white"
                  />
                </div>

                <div>
                  <label className="text-slate-600 block mb-1">{t('config.rates.cnyTariff')}</label>
                  <input
                    type="number"
                    step="0.01"
                    value={currentParams.cnyTariffRate}
                    onChange={(e) =>
                      setCurrentParams({
                        ...currentParams,
                        cnyTariffRate: Number(e.target.value) || 0,
                      })
                    }
                    className="w-full px-2.5 py-1.5 font-mono border rounded bg-white"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Card 3: Exchange Rates */}
          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
            <div className="flex items-center gap-2 pb-3 border-b border-slate-150">
              <Globe className="w-4 h-4 text-blue-600" />
              <h3 className="text-sm font-bold text-slate-900">
                {t('config.exchange.title')}
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4 text-xs">
              <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                <label className="text-blue-800 font-semibold block mb-1.5">
                  {t('config.exchange.eurToDzd')}
                </label>
                <input
                  type="number"
                  step="0.001"
                  value={currentParams.exchangeRates.EUR_TO_DZD}
                  onChange={(e) =>
                    setCurrentParams({
                      ...currentParams,
                      exchangeRates: {
                        ...currentParams.exchangeRates,
                        EUR_TO_DZD: Number(e.target.value) || 0,
                      },
                    })
                  }
                  className="w-full px-2.5 py-1.5 font-mono border rounded bg-white"
                />
                <p className="text-[10px] text-blue-700 mt-1">{t('config.exchange.tariffNote')}</p>
              </div>

              <div className="p-3 bg-emerald-50 rounded-lg border border-emerald-200">
                <label className="text-emerald-800 font-semibold block mb-1.5">
                  {t('config.exchange.usdToDzd')}
                </label>
                <input
                  type="number"
                  step="0.001"
                  value={currentParams.exchangeRates.USD_TO_DZD}
                  onChange={(e) =>
                    setCurrentParams({
                      ...currentParams,
                      exchangeRates: {
                        ...currentParams.exchangeRates,
                        USD_TO_DZD: Number(e.target.value) || 0,
                      },
                    })
                  }
                  className="w-full px-2.5 py-1.5 font-mono border rounded bg-white"
                />
                <p className="text-[10px] text-emerald-700 mt-1">{t('config.exchange.tariffNote')}</p>
              </div>

              <div className="p-3 bg-amber-50 rounded-lg border border-amber-200">
                <label className="text-amber-800 font-semibold block mb-1.5">
                  {t('config.exchange.cnyToDzd')}
                </label>
                <input
                  type="number"
                  step="0.001"
                  value={currentParams.exchangeRates.CNY_TO_DZD}
                  onChange={(e) =>
                    setCurrentParams({
                      ...currentParams,
                      exchangeRates: {
                        ...currentParams.exchangeRates,
                        CNY_TO_DZD: Number(e.target.value) || 0,
                      },
                    })
                  }
                  className="w-full px-2.5 py-1.5 font-mono border rounded bg-white"
                />
                <p className="text-[10px] text-amber-700 mt-1">{t('config.exchange.tariffApplied')}</p>
              </div>
            </div>

            <div className="mt-3 text-[11px] text-slate-500 flex items-center gap-2">
              <AlertCircle className="w-3.5 h-3.5 text-slate-400" />
              <span>{t('config.exchange.lastUpdated')}: {new Date().toLocaleDateString()}</span>
            </div>
          </div>

          {/* Save Button */}
          <div className="flex justify-end gap-3">
            <button
              type="submit"
              className="px-5 py-2.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-all shadow-sm cursor-pointer flex items-center gap-2"
            >
              <Check className="w-4 h-4" />
              <span>{t('config.actions.save')}</span>
            </button>
          </div>
        </form>
      )}
    </div>
  );
};
