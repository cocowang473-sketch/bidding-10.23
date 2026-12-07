import React, { useState } from 'react';
import {
  BoqItem,
  GlobalPricingParams,
  RfqInquiryRecord,
  SupplierReplyDetail,
  CurrencyType,
} from '../types/pricing';
import {
  Sparkles,
  Check,
  CheckCircle2,
  TrendingDown,
  Building2,
  Clock,
  Truck,
  ShieldCheck,
  X,
  FileSpreadsheet,
  AlertCircle,
  ArrowRight,
  Award,
  Zap,
} from 'lucide-react';
import { useT } from '../i18n';

interface QuoteAdoptionModalProps {
  isOpen: boolean;
  item: BoqItem | null;
  rfqRecord: RfqInquiryRecord | null;
  globalParams: GlobalPricingParams;
  onClose: () => void;
  onAdoptQuote: (rfqId: string, quote: SupplierReplyDetail, targetBoqItem: BoqItem) => void;
}

export const QuoteAdoptionModal: React.FC<QuoteAdoptionModalProps> = ({
  isOpen,
  item,
  rfqRecord,
  globalParams,
  onClose,
  onAdoptQuote,
}) => {
  const t = useT();
  const [selectedQuoteIndex, setSelectedQuoteIndex] = useState<number>(0);
  const [isAdopting, setIsAdopting] = useState(false);

  if (!isOpen || !item || !rfqRecord) return null;

  const replies = rfqRecord.supplierReplies || [];

  // Calculate landed material cost in DZD (includes FX, freight 2%, port 7%, tariff 30% for CNY)
  const calculateLandedMaterialCostDzd = (price: number, currency: CurrencyType): number => {
    const freightAndPort = 1 + globalParams.freightRate + globalParams.portMiscRate;
    if (currency === 'EUR') {
      return Math.round(price * globalParams.exchangeRates.EUR_TO_DZD * freightAndPort);
    }
    if (currency === 'USD') {
      return Math.round(price * globalParams.exchangeRates.USD_TO_DZD * freightAndPort);
    }
    if (currency === 'CNY') {
      const tariff = 1 + globalParams.cnyTariffRate;
      return Math.round(price * globalParams.exchangeRates.CNY_TO_DZD * tariff * freightAndPort);
    }
    return price;
  };

  // Preview new unit price if this quote is adopted
  const previewNewUnitPriceDzd = (quote: SupplierReplyDetail): number => {
    const landedMaterial = calculateLandedMaterialCostDzd(quote.quotedPrice, quote.currency);
    const directCost = item.installationCostDzd + landedMaterial;
    const mgmt = directCost * globalParams.managementRate;
    return Math.round(directCost + mgmt);
  };

  const handleSelectAndAdopt = (quote: SupplierReplyDetail) => {
    setIsAdopting(true);
    setTimeout(() => {
      onAdoptQuote(rfqRecord.id, quote, item);
      setIsAdopting(false);
      onClose();
    }, 400);
  };

  // Find lowest landed price
  const lowestLandedPrice = Math.min(
    ...replies.map((r) => calculateLandedMaterialCostDzd(r.quotedPrice, r.currency))
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4 animate-in fade-in duration-150">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-4xl max-h-[92vh] flex flex-col overflow-hidden">
        {/* Header */}
        <div className="px-6 py-4 bg-gradient-to-r from-emerald-900 via-teal-900 to-slate-900 text-white flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-emerald-500/20 border border-emerald-400/30 rounded-xl text-emerald-300">
              <Zap className="w-5 h-5 text-amber-300" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs px-2 py-0.5 rounded bg-emerald-500/30 text-emerald-200 border border-emerald-400/30 font-semibold">
                  {item.itemNo}
                </span>
                <span className="text-xs text-emerald-200/80">{t('modals.rfqAdoption.title')}</span>
              </div>
              <h2 className="text-base font-bold text-white mt-0.5 flex items-center gap-2">
                {item.descriptionZh}
                <span className="text-xs font-normal text-emerald-200/70">
                  ({t('modals.rfqAdoption.linkedRfq' as any) || 'RFQ'}: {rfqRecord.inquiryNo})
                </span>
              </h2>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-white/10 text-slate-400 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto space-y-5 flex-1 text-xs text-slate-800">
          {/* Current BOQ baseline vs RFQ status */}
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-slate-500 block text-xs">{t('modals.rfqAdoption.currentBaseline' as any) || 'Current BOQ Baseline Price'}</span>
              <div className="flex items-baseline gap-2 mt-0.5">
                <span className="text-xl font-bold text-slate-900 font-mono">
                  {item.materialPriceOriginal.toLocaleString()} {item.materialCurrency}
                </span>
                <span className="text-slate-500 text-xs">
                  ({t('modals.rfqAdoption.currentSupplier' as any) || 'Supplier'}: {item.selectedSupplierName || t('modals.rfqAdoption.notSelected' as any) || 'N/A'})
                </span>
              </div>
              <div className="text-slate-500 text-[11px] mt-1">
                {t('modals.rfqAdoption.currentUnitPrice' as any) || 'Current unit price'}: <strong className="font-mono text-slate-800">{item.unitPriceDzd.toLocaleString()} DZD</strong> ·
                {t('workbench.table.quantity')}: <strong className="font-mono text-slate-800">{item.quantity} {item.unit}</strong>
              </div>
            </div>

            <div className="sm:border-l sm:border-slate-200 sm:pl-4">
              <span className="text-[11px] text-slate-500 block">{t('modals.rfqAdoption.replyProgress' as any) || 'Reply Progress'}</span>
              <div className="flex items-center gap-2 mt-0.5">
                <span className="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 font-bold text-xs inline-flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  {t('modals.rfqAdoption.receivedReplies' as any, { count: replies.length }) || `${replies.length} supplier replies received`}
                </span>
              </div>
              <span className="text-[10px] text-slate-400 block mt-1">
                {t('modals.rfqAdoption.adoptHint' as any) || 'Click "Adopt" below to auto-update BOQ pricing'}
              </span>
            </div>
          </div>

          {/* Supplier quote comparison cards */}
          <div>
            <h3 className="text-xs font-bold text-slate-900 mb-3 flex items-center justify-between">
              <span>{t('modals.rfqAdoption.comparisonTitle' as any) || 'Supplier Quote Comparison (Normalized to DZD)'}</span>
              <span className="text-[11px] text-slate-500 font-normal">
                {t('modals.rfqAdoption.sortRule' as any) || 'Sorted by landed cost (ascending)'}
              </span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {replies.map((quote, idx) => {
                const landedCost = calculateLandedMaterialCostDzd(quote.quotedPrice, quote.currency);
                const isLowest = landedCost === lowestLandedPrice;
                const newUnitDzd = previewNewUnitPriceDzd(quote);
                const priceDiffPct = Math.round(
                  ((newUnitDzd - item.unitPriceDzd) / item.unitPriceDzd) * 100
                );
                const isCurrentActive =
                  item.selectedSupplierName?.includes(quote.supplierName) ||
                  (item.materialPriceOriginal === quote.quotedPrice &&
                    item.materialCurrency === quote.currency);

                return (
                  <div
                    key={quote.supplierName}
                    className={`rounded-xl border p-4 transition-all relative flex flex-col justify-between ${
                      isLowest
                        ? 'border-emerald-300 bg-emerald-50/30 ring-1 ring-emerald-400/40'
                        : 'border-slate-200 bg-white hover:border-slate-300'
                    }`}
                  >
                    {/* Badges */}
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="font-bold text-slate-900 text-sm">{quote.supplierName}</span>
                        {isLowest && (
                          <span className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold border border-emerald-200">
                            <Award className="w-3 h-3 text-emerald-600" />
                            {t('modals.rfqAdoption.bestPrice' as any) || 'Best Price'}
                          </span>
                        )}
                        {isCurrentActive && (
                          <span className="px-2 py-0.5 rounded-full bg-blue-100 text-blue-800 text-[10px] font-bold">
                            {t('modals.rfqAdoption.currentlyUsed' as any) || 'Currently Used'}
                          </span>
                        )}
                      </div>
                      <span className="text-[10px] text-slate-400 font-mono">#{idx + 1}</span>
                    </div>

                    {/* Price & Calculation */}
                    <div className="bg-slate-50 rounded-lg p-2.5 border border-slate-150 mb-3 space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="text-slate-500">{t('modals.rfqAdoption.exWorksPrice' as any) || 'Ex-works price'}:</span>
                        <strong className="text-slate-900 font-mono text-sm">
                          {quote.quotedPrice.toLocaleString()} {quote.currency}
                        </strong>
                      </div>
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="text-slate-500">{t('modals.rfqAdoption.landedCost' as any) || 'Landed cost (w/ tariff & freight)'}:</span>
                        <strong className="font-mono text-emerald-700">
                          {landedCost.toLocaleString()} DZD
                        </strong>
                      </div>
                      <div className="flex items-center justify-between text-[11px] pt-1 border-t border-slate-200">
                        <span className="text-slate-600">{t('modals.rfqAdoption.projectedUnitPrice' as any) || 'Projected unit price after adoption'}:</span>
                        <span className="font-mono font-bold text-slate-900 flex items-center gap-1">
                          {newUnitDzd.toLocaleString()} DZD
                          {priceDiffPct < 0 ? (
                            <span className="text-emerald-700 text-[10px] font-bold">
                              ({priceDiffPct}%)
                            </span>
                          ) : priceDiffPct > 0 ? (
                            <span className="text-amber-700 text-[10px] font-bold">
                              (+{priceDiffPct}%)
                            </span>
                          ) : (
                            <span className="text-slate-400 text-[10px]">({t('modals.rfqAdoption.unchanged' as any) || 'No change'})</span>
                          )}
                        </span>
                      </div>
                    </div>

                    {/* Attributes & Lead Time */}
                    <div className="space-y-1 text-slate-600 text-[11px] mb-3">
                      <div className="flex items-center gap-1">
                        <Truck className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        <span>
                          {t('modals.itemDetail.origin' as any) || 'Origin'}: <strong className="text-slate-700">{quote.origin}</strong> · {t('rfq.compare.table.deliveryTime')}: <strong className="text-slate-700">{quote.leadTime}</strong>
                        </span>
                      </div>
                      {quote.paymentTerms && (
                        <div className="text-[10px] text-slate-500">
                          {t('rfq.compare.table.paymentTerms')}: {quote.paymentTerms}
                        </div>
                      )}
                      {quote.quoteDetails && (
                        <div className="text-[10px] text-slate-500 italic bg-white/70 p-1 rounded border border-slate-100">
                          "{quote.quoteDetails}"
                        </div>
                      )}
                    </div>

                    {/* Adopt Button */}
                    <div className="pt-2 border-t border-slate-150 flex items-center justify-between">
                      <span className="text-[10px] text-slate-400">
                        {t('modals.rfqAdoption.attachment' as any) || 'Attachment'}: {quote.replyAttachmentName || 'quote.pdf'}
                      </span>

                      <button
                        onClick={() => handleSelectAndAdopt(quote)}
                        disabled={isAdopting}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                          isLowest
                            ? 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-xs'
                            : 'bg-slate-900 hover:bg-slate-800 text-white'
                        }`}
                      >
                        <Check className="w-3.5 h-3.5" />
                        <span>{t('modals.rfqAdoption.adoptQuote')}</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-3 bg-slate-50 border-t border-slate-200 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-1.5 text-[11px] text-slate-500">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>{t('modals.rfqAdoption.autoSyncNote' as any) || 'After adoption, system will auto-sync material library, historical contracts, and recalculate total bid amount'}</span>
          </div>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg border border-slate-300 text-slate-700 bg-white hover:bg-slate-50 text-xs font-semibold cursor-pointer"
          >
            {t('common.actions.cancel')}
          </button>
        </div>
      </div>
    </div>
  );
};
