import React, { useState } from 'react';
import { HelpCircle, Check, X, AlertCircle } from 'lucide-react';
import { useT } from '../i18n';

interface LaborBaseConfirmModalProps {
  isOpen: boolean;
  currentBaseRate: number;
  onConfirm: (confirmedRate: number) => void;
  onCancel: () => void;
}

export const LaborBaseConfirmModal: React.FC<LaborBaseConfirmModalProps> = ({
  isOpen,
  currentBaseRate,
  onConfirm,
  onCancel,
}) => {
  const t = useT();
  const [rate, setRate] = useState<number>(currentBaseRate);
  const [useCustom, setUseCustom] = useState<boolean>(false);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4">
      <div className="bg-white rounded-xl shadow-xl max-w-md w-full overflow-hidden border border-slate-200 animate-in fade-in zoom-in-95 duration-150">
        <div className="px-6 py-4 border-b border-slate-150 flex items-center justify-between bg-slate-50">
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-blue-100 text-blue-700">
              <HelpCircle className="w-4 h-4" />
            </span>
            <h3 className="text-sm font-semibold text-slate-900">
              {t('modals.labor.title')}
            </h3>
          </div>
          <button
            onClick={onCancel}
            className="text-slate-400 hover:text-slate-600 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-4">
          <div className="bg-blue-50/70 border border-blue-100 rounded-lg p-3 text-xs text-blue-900 flex items-start gap-2.5">
            <AlertCircle className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
            <div>
              <p className="font-medium">{t('modals.labor.description')}</p>
              <p className="text-blue-700 mt-0.5">
                {t('modals.labor.warning')}
              </p>
            </div>
          </div>

          <div className="space-y-3">
            <label className="text-xs font-semibold text-slate-700 block">
              {t('modals.labor.currentBase')} ({t('modals.labor.unit')}):
            </label>

            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => {
                  setUseCustom(false);
                  setRate(6500);
                }}
                className={`p-3 text-left border rounded-lg transition-all cursor-pointer ${
                  !useCustom && rate === 6500
                    ? 'border-blue-600 bg-blue-50/50 ring-1 ring-blue-600'
                    : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-slate-600">{t('modals.labor.defaultBase' as any) || 'Default Base'}</span>
                  {!useCustom && rate === 6500 && (
                    <Check className="w-3.5 h-3.5 text-blue-600" />
                  )}
                </div>
                <div className="text-lg font-bold text-slate-900 mt-1 font-mono tabular-nums">
                  6,500 <span className="text-xs font-normal text-slate-500">DZD</span>
                </div>
                <span className="text-xs text-slate-400 mt-0.5 block">{t('modals.labor.referenceNote' as any) || 'Phoenix project reference'}</span>
              </button>

              <button
                type="button"
                onClick={() => setUseCustom(true)}
                className={`p-3 text-left border rounded-lg transition-all cursor-pointer ${
                  useCustom
                    ? 'border-blue-600 bg-blue-50/50 ring-1 ring-blue-600'
                    : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-slate-600">{t('modals.labor.customInput' as any) || 'Custom Input'}</span>
                  {useCustom && <Check className="w-3.5 h-3.5 text-blue-600" />}
                </div>
                <div className="text-lg font-bold text-slate-900 mt-1">
                  {t('modals.labor.customAdjust' as any) || 'Custom Adjust'}
                </div>
                <span className="text-xs text-slate-400 mt-0.5 block">{t('modals.labor.customHint' as any) || 'Based on recent FX/wage'}</span>
              </button>
            </div>

            {useCustom && (
              <div className="pt-2">
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    value={rate}
                    onChange={(e) => setRate(Number(e.target.value) || 0)}
                    className="flex-1 px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 font-mono tabular-nums"
                    placeholder={t('modals.labor.customPlaceholder' as any) || 'Enter new base rate, e.g. 6800'}
                  />
                  <span className="text-xs font-medium text-slate-600 shrink-0">
                    {t('modals.labor.unit')}
                  </span>
                </div>
                <p className="text-xs text-slate-500 mt-1">
                  {t('modals.labor.recalcNote' as any) || 'All items will be recalculated with'} <span className="font-semibold text-slate-800 font-mono tabular-nums">{rate} DZD</span>.
                </p>
              </div>
            )}
          </div>
        </div>

        <div className="px-6 py-3.5 bg-slate-50 border-t border-slate-150 flex items-center justify-end gap-2.5">
          <button
            onClick={onCancel}
            className="px-3.5 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer"
          >
            {t('common.actions.cancel')}
          </button>
          <button
            onClick={() => onConfirm(rate)}
            className="px-4 py-2 text-xs font-medium text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors shadow-xs cursor-pointer flex items-center gap-1.5"
          >
            <Check className="w-3.5 h-3.5" />
            <span>{t('modals.labor.confirmAndStart' as any) || 'Confirm & Start Matching'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
