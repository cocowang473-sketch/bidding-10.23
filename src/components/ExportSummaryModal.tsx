import React, { useState } from 'react';
import { BoqItem, GlobalPricingParams } from '../types/pricing';
import { ProposalSection, VariableValues } from '../types/proposalVariables';
import { X, Download, Copy, Check, FileSpreadsheet, FileText, Layers } from 'lucide-react';
import { NoticeAnalysisResult, InstructionsRecord } from '../types/bidding';
import { useT } from '../i18n';

interface ExportSummaryModalProps {
  isOpen: boolean;
  items: BoqItem[];
  globalParams: GlobalPricingParams;
  proposalSections?: ProposalSection[];
  variableValues?: VariableValues;
  noticeAnalysis?: NoticeAnalysisResult | null;
  instructionsRecord?: InstructionsRecord | null;
  onClose: () => void;
}

export const ExportSummaryModal: React.FC<ExportSummaryModalProps> = ({
  isOpen,
  items,
  globalParams,
  proposalSections = [],
  variableValues = {},
  noticeAnalysis = null,
  instructionsRecord = null,
  onClose,
}) => {
  const t = useT();
  const [activeTab, setActiveTab] = useState<
    'boq' | 'proposal' | 'notice-summary' | 'instructions-summary'
  >('boq');
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const totalBidAmountDzd = items.reduce((sum, item) => sum + item.totalPriceDzd, 0);
  const totalDirectCostDzd = items.reduce((sum, item) => sum + item.directCostDzd * item.quantity, 0);

  const getFullResolvedProposalText = () => {
    return proposalSections
      .map((sec, idx) => {
        const resolvedBody = sec.templateContent.replace(/\[([^\]]+)\]/g, (_, key) => {
          return variableValues[key] || `[${key}]`;
        });
        return `${t('modals.export.chapterPrefix' as any) || 'Chapter'} ${idx + 1}: ${sec.title}\n\n${resolvedBody}\n\n${'='.repeat(40)}\n`;
      })
      .join('\n');
  };

  const handleCopyProposal = () => {
    const text = getFullResolvedProposalText();
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleDownloadProposalText = () => {
    const text = getFullResolvedProposalText();
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'Bid_Proposal_Complete.txt');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleCopyCsv = () => {
    const headers = [
      t('workbench.table.itemNo'),
      t('modals.export.nameZh' as any) || 'Name (ZH)',
      t('modals.export.nameFr' as any) || 'Name (FR)',
      t('workbench.table.spec'),
      t('workbench.table.unit'),
      t('workbench.table.quantity'),
      t('config.labor.unit'),
      t('modals.export.installCost' as any) || 'Install Cost (DZD)',
      t('modals.export.materialPrice' as any) || 'Material Price (orig)',
      t('modals.itemDetail.currency' as any) || 'Currency',
      t('modals.itemDetail.origin' as any) || 'Origin',
      t('modals.export.tariffStatus' as any) || 'Tariff',
      t('modals.export.materialCost' as any) || 'Material Cost (DZD)',
      t('workbench.table.unitPrice'),
      t('workbench.table.totalPrice'),
    ];

    const rows = items.map((i) => [
      i.itemNo,
      `"${i.descriptionZh}"`,
      `"${i.descriptionFr}"`,
      `"${i.spec}"`,
      i.unit,
      i.quantity,
      i.laborDays,
      i.installationCostDzd,
      i.materialPriceOriginal,
      i.materialCurrency,
      i.materialOrigin,
      i.applyTariff ? '+30%' : (t('config.exchange.tariffNote') || 'Exempt'),
      i.materialCostDzd,
      i.unitPriceDzd,
      i.totalPriceDzd,
    ]);

    const csvContent = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    navigator.clipboard.writeText(csvContent);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleDownloadCsv = () => {
    const headers = [
      t('workbench.table.itemNo'),
      t('modals.export.nameZh' as any) || 'Name (ZH)',
      t('modals.export.nameFr' as any) || 'Name (FR)',
      t('workbench.table.spec'),
      t('workbench.table.unit'),
      t('workbench.table.quantity'),
      t('config.labor.unit'),
      t('modals.export.installCost' as any) || 'Install Cost (DZD)',
      t('modals.export.materialPrice' as any) || 'Material Price (orig)',
      t('modals.itemDetail.currency' as any) || 'Currency',
      t('modals.itemDetail.origin' as any) || 'Origin',
      t('modals.export.tariffStatus' as any) || 'Tariff',
      t('modals.export.materialCost' as any) || 'Material Cost (DZD)',
      t('workbench.table.unitPrice'),
      t('workbench.table.totalPrice'),
    ];

    const rows = items.map((i) => [
      i.itemNo,
      `"${i.descriptionZh}"`,
      `"${i.descriptionFr}"`,
      `"${i.spec}"`,
      i.unit,
      i.quantity,
      i.laborDays,
      i.installationCostDzd,
      i.materialPriceOriginal,
      i.materialCurrency,
      i.materialOrigin,
      i.applyTariff ? '+30%' : (t('config.exchange.tariffNote') || 'Exempt'),
      i.materialCostDzd,
      i.unitPriceDzd,
      i.totalPriceDzd,
    ]);

    const csvContent = '﻿' + [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'BOQ_Pricing_Summary_Export.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4">
      <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full border border-slate-200 overflow-hidden text-xs">
        <div className="p-4 border-b border-slate-150 flex items-center justify-between bg-slate-50">
          <div className="flex items-center gap-2">
            <Layers className="w-4 h-4 text-blue-700" />
            <h3 className="text-sm font-bold text-slate-900">
              {t('modals.export.title' as any) || 'Bid Document Export (Phoenix Medical Complex)'}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Tab Selector */}
        <div className="px-6 pt-4 flex items-center gap-2 flex-wrap">
          <button
            onClick={() => setActiveTab('boq')}
            className={`px-3 py-1.5 rounded-lg font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'boq'
                ? 'bg-blue-50 text-blue-800 border border-blue-200'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <FileSpreadsheet className="w-3.5 h-3.5 text-blue-700" />
            <span>{t('modals.export.tab1' as any) || '1. BOQ Pricing Table (CSV/Excel)'}</span>
          </button>

          <button
            onClick={() => setActiveTab('proposal')}
            className={`px-3 py-1.5 rounded-lg font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'proposal'
                ? 'bg-blue-50 text-blue-800 border border-blue-200'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <FileText className="w-3.5 h-3.5 text-blue-700" />
            <span>{t('modals.export.tab2' as any) || '2. Proposal Text (w/ Variables)'}</span>
          </button>

          {noticeAnalysis && (
            <button
              onClick={() => setActiveTab('notice-summary')}
              className={`px-3 py-1.5 rounded-lg font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
                activeTab === 'notice-summary'
                  ? 'bg-sky-50 text-sky-800 border border-sky-200'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <FileText className="w-3.5 h-3.5 text-sky-700" />
              <span>{t('modals.export.tab3' as any) || '3. Notice Analysis Summary'}</span>
            </button>
          )}

          {instructionsRecord && (
            <button
              onClick={() => setActiveTab('instructions-summary')}
              className={`px-3 py-1.5 rounded-lg font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
                activeTab === 'instructions-summary'
                  ? 'bg-indigo-50 text-indigo-800 border border-indigo-200'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <Layers className="w-3.5 h-3.5 text-indigo-700" />
              <span>{t('modals.export.tab4' as any) || '4. Instructions & Attachments'}</span>
            </button>
          )}
        </div>

        {/* Tab Content */}
        {activeTab === 'boq' && (
          <div className="p-6 space-y-4">
            <div className="grid grid-cols-2 gap-3 bg-slate-50 p-4 rounded-lg border border-slate-200">
              <div>
                <span className="text-slate-500 block">{t('modals.export.totalItems' as any) || 'Total Items'}</span>
                <span className="text-base font-bold text-slate-900">{items.length} {t('modals.export.items' as any) || 'items'}</span>
              </div>
              <div>
                <span className="text-slate-500 block">{t('workbench.stats.totalBidAmount')}</span>
                <span className="text-base font-bold text-blue-700 font-mono tabular-nums">
                  {totalBidAmountDzd.toLocaleString()} DZD
                </span>
              </div>
            </div>

            <div className="border border-slate-200 rounded-lg overflow-hidden p-3 bg-white space-y-1 text-slate-600">
              <p>• {t('modals.export.includesLaborNorms' as any) || 'Includes labor norms, base rate, aux & machinery coefficients'} ({globalParams.laborBaseRate} DZD)</p>
              <p>• {t('modals.export.includesMaterialFX' as any) || 'Includes material pricing, FX conversion, 30% tariff for CNY origin'}</p>
            </div>
          </div>
        )}

        {activeTab === 'proposal' && (
          <div className="p-6 space-y-3">
            <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
              <span className="font-semibold text-slate-800 block mb-1">
                {t('modals.export.assembledChapters' as any, { count: proposalSections.length }) || `Assembled ${proposalSections.length} chapters`}:
              </span>
              <p className="text-slate-600">
                {t('modals.export.variablesResolved' as any) || 'All variables have been resolved and embedded in the full text.'}
              </p>
            </div>

            <div className="max-h-48 overflow-y-auto p-3 bg-slate-100/60 rounded border border-slate-200 font-mono text-[11px] text-slate-700 whitespace-pre-wrap">
              {getFullResolvedProposalText().slice(0, 450)}...
            </div>
          </div>
        )}

        {activeTab === 'notice-summary' && noticeAnalysis && (
          <div className="p-6 space-y-3 text-xs text-slate-700">
            <div className="p-3 bg-sky-50 rounded-lg border border-sky-200">
              <span className="font-semibold text-slate-800 block mb-1">
                {t('modals.export.noticeStats' as any) ||
                  `${noticeAnalysis.fields?.length ?? 0} fields, ${noticeAnalysis.atomic_requirements?.length ?? 0} requirements, ${noticeAnalysis.open_questions?.length ?? 0} pending`}
              </span>
              <p className="text-slate-600">
                {t('modals.export.templateMode' as any) || 'Template'}: {noticeAnalysis.template_mode === 'llm_general' ? (t('modals.export.generalTemplate' as any) || 'General fields') : (t('modals.export.basicTemplate' as any) || 'Basic fields')}
              </p>
            </div>
            <div className="max-h-64 overflow-y-auto border border-slate-200 rounded-lg p-3 bg-white space-y-1.5">
              {(noticeAnalysis.fields || []).map((f) => (
                <div key={f.key} className="grid grid-cols-[180px_1fr] gap-3">
                  <span className="text-slate-500">{f.label || f.key}</span>
                  <span className="text-slate-900 font-medium break-words">
                    {f.missing || !f.value ? (
                      <span className="text-amber-600">{t('modals.export.pending' as any) || 'Pending'}</span>
                    ) : (
                      f.value
                    )}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'instructions-summary' && instructionsRecord?.result && (
          <div className="p-6 space-y-3 text-xs text-slate-700">
            <div className="p-3 bg-indigo-50 rounded-lg border border-indigo-200">
              <span className="font-semibold text-slate-800 block mb-1">
                {t('modals.export.attachmentStats' as any) ||
                  `${instructionsRecord.result.attachments.length} attachments, ${instructionsRecord.result.attachments.filter((a) => a.status === 'done').length} completed`}
              </span>
              {instructionsRecord.result.instruction_brief?.summary && (
                <p className="text-slate-600 line-clamp-3">
                  {instructionsRecord.result.instruction_brief.summary}
                </p>
              )}
            </div>
            <div className="max-h-64 overflow-y-auto border border-slate-200 rounded-lg bg-white divide-y divide-slate-100">
              {instructionsRecord.result.attachments.map((a) => (
                <div key={a.code} className="px-3 py-2 flex items-center gap-2">
                  <span className="font-mono text-[10px] text-slate-400">{a.code}</span>
                  <span className="flex-1 text-slate-900 font-medium">{a.title}</span>
                  <span className="text-[11px] text-slate-500">{a.status_label || a.status || '—'}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-150 flex items-center justify-between">
          <span className="text-slate-500">
            {activeTab === 'boq'
              ? (t('modals.export.formatCSV' as any) || 'Format: UTF-8 with BOM CSV')
              : activeTab === 'proposal'
              ? (t('modals.export.formatTXT' as any) || 'Format: Plain text / Official proposal')
              : activeTab === 'notice-summary'
              ? (t('modals.export.noticeSummaryHint' as any) || 'Summary for preview; details in Notice Analysis view')
              : (t('modals.export.instructionsSummaryHint' as any) || 'Summary for preview; editing in Instructions Workbench')}
          </span>

          {(activeTab === 'boq' || activeTab === 'proposal') && (
            <div className="flex items-center gap-2">
              <button
                onClick={activeTab === 'boq' ? handleCopyCsv : handleCopyProposal}
                className="px-3 py-1.5 border border-slate-300 rounded bg-white hover:bg-slate-50 transition-colors cursor-pointer flex items-center gap-1.5"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? (t('modals.export.copied' as any) || 'Copied to clipboard') : (t('modals.export.copyData' as any) || 'Copy Data')}</span>
              </button>

              <button
                onClick={activeTab === 'boq' ? handleDownloadCsv : handleDownloadProposalText}
                className="px-4 py-1.5 bg-blue-700 hover:bg-blue-800 text-white rounded font-medium transition-colors cursor-pointer flex items-center gap-1.5 shadow-xs"
              >
                <Download className="w-3.5 h-3.5" />
                <span>{activeTab === 'boq' ? (t('modals.export.downloadCSV' as any) || 'Download CSV') : (t('modals.export.downloadTXT' as any) || 'Download Text')}</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
