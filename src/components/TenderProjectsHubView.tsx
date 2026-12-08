import React, { useState, useMemo } from 'react';
import { TenderProject, TenderStage } from '../types/tenderProject';
import { BiddingFilesModal } from './BiddingFilesModal';
import {
  FolderArchive,
  Plus,
  Search,
  Building2,
  Calendar,
  Clock,
  CheckCircle2,
  Check,
  AlertCircle,
  FileText,
  Calculator,
  ArrowRight,
  Globe2,
  Sparkles,
  Layers,
  Trash2,
  ExternalLink,
  FolderOpen,
} from 'lucide-react';
import { useT } from '../i18n';

interface TenderProjectsHubViewProps {
  tenders: TenderProject[];
  activeTenderId: string;
  onSelectTender: (tenderId: string, targetStep?: TenderStage) => void;
  onOpenCreateModal: () => void;
  onDeleteTender: (tenderId: string) => void;
}

export const TenderProjectsHubView: React.FC<TenderProjectsHubViewProps> = ({
  tenders,
  activeTenderId,
  onSelectTender,
  onOpenCreateModal,
  onDeleteTender,
}) => {
  const t = useT();
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'in_progress' | 'ready' | 'draft'>('all');
  const [filesModalOpen, setFilesModalOpen] = useState(false);
  const [selectedTenderForFiles, setSelectedTenderForFiles] = useState<TenderProject | null>(null);

  const handleOpenFilesModal = (tender: TenderProject, e: React.MouseEvent) => {
    e.stopPropagation();
    setSelectedTenderForFiles(tender);
    setFilesModalOpen(true);
  };

  const handleCloseFilesModal = () => {
    setFilesModalOpen(false);
    setSelectedTenderForFiles(null);
  };

  const filteredTenders = useMemo(() => {
    return tenders.filter((t) => {
      if (statusFilter !== 'all' && t.status !== statusFilter) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        return (
          t.name.toLowerCase().includes(q) ||
          (t.nameFr && t.nameFr.toLowerCase().includes(q)) ||
          t.code.toLowerCase().includes(q) ||
          t.client.toLowerCase().includes(q) ||
          t.country.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [tenders, statusFilter, searchQuery]);

  return (
    <div className="space-y-5">
      {/* 顶部总览看板与建标引导栏 */}
      <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-150">
          <div>
            <div className="flex items-center gap-2">
              <span className="p-2 rounded-lg bg-blue-50 text-blue-700">
                <FolderArchive className="w-5 h-5" />
              </span>
              <h2 className="text-base sm:text-lg font-bold text-slate-900 tracking-tight">
                {t('tenderHub.title')}
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              {t('tenderHub.subtitle')}
            </p>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              onClick={onOpenCreateModal}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-sm transition-all cursor-pointer active:scale-95"
            >
              <Plus className="w-4 h-4" />
              <span>{t('tenderHub.createBtn')}</span>
            </button>
          </div>
        </div>

        {/* 核心指标微看板 */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4">
          <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
            <span className="text-xs text-slate-500 block">{t('tenderHub.stats.total')}</span>
            <div className="text-xl font-bold font-mono text-slate-900 mt-0.5">
              {tenders.length} <span className="text-xs font-normal text-slate-500">{t('tenderHub.stats.totalUnit')}</span>
            </div>
          </div>

          <div className="p-3 bg-emerald-50/50 rounded-lg border border-emerald-200">
            <span className="text-xs text-emerald-800 block">{t('tenderHub.stats.pricing')}</span>
            <div className="text-xl font-bold font-mono text-emerald-700 mt-0.5">
              {tenders.filter((t) => t.boqItems.length > 0).length} <span className="text-xs font-normal text-slate-500">{t('tenderHub.stats.pricingUnit')}</span>
            </div>
          </div>

          <div className="p-3 bg-blue-50/50 rounded-lg border border-blue-200">
            <span className="text-xs text-blue-800 block">{t('tenderHub.stats.variables')}</span>
            <div className="text-xl font-bold font-mono text-blue-700 mt-0.5">
              {tenders.reduce((sum, t) => sum + Object.keys(t.variableValues).length, 0)} <span className="text-xs font-normal text-slate-500">{t('tenderHub.stats.variablesUnit')}</span>
            </div>
          </div>

          <div className="p-3 bg-amber-50/50 rounded-lg border border-amber-200">
            <span className="text-xs text-amber-800 block">{t('tenderHub.stats.nearDeadline')}</span>
            <div className="text-xl font-bold font-mono text-amber-800 mt-0.5">
              {tenders.filter((t) => t.status !== 'submitted').length} <span className="text-xs font-normal text-slate-500">{t('tenderHub.stats.nearDeadlineUnit')}</span>
            </div>
          </div>
        </div>
      </div>

      {/* 搜索与状态过滤器 */}
      <div className="bg-white rounded-xl border border-slate-200 p-3.5 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t('tenderHub.search')}
            className="w-full pl-9 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-600"
          />
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto text-xs">
          <button
            onClick={() => setStatusFilter('all')}
            className={`px-3 py-1 rounded-full cursor-pointer transition-colors font-medium ${
              statusFilter === 'all'
                ? 'bg-slate-900 text-white'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            {t('tenderHub.filters.all')} ({tenders.length})
          </button>
          <button
            onClick={() => setStatusFilter('in_progress')}
            className={`px-3 py-1 rounded-full cursor-pointer transition-colors font-medium ${
              statusFilter === 'in_progress'
                ? 'bg-blue-600 text-white'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            {t('tenderHub.filters.inProgress')} ({tenders.filter((t) => t.status === 'in_progress').length})
          </button>
          <button
            onClick={() => setStatusFilter('ready')}
            className={`px-3 py-1 rounded-full cursor-pointer transition-colors font-medium ${
              statusFilter === 'ready'
                ? 'bg-emerald-600 text-white'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            {t('tenderHub.filters.ready')} ({tenders.filter((t) => t.status === 'ready').length})
          </button>
          <button
            onClick={() => setStatusFilter('draft')}
            className={`px-3 py-1 rounded-full cursor-pointer transition-colors font-medium ${
              statusFilter === 'draft'
                ? 'bg-amber-600 text-white'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            {t('tenderHub.filters.draft')} ({tenders.filter((t) => t.status === 'draft').length})
          </button>
        </div>
      </div>

      {/* 标段卡片列表 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {filteredTenders.map((tender) => {
          const isActive = tender.id === activeTenderId;
          const attCount = tender.attachments?.length || 0;
          const varCount = Object.keys(tender.variableValues).length;
          const hasBoq = tender.boqItems.length > 0;

          return (
            <div
              key={tender.id}
              className={`bg-white rounded-xl border shadow-sm hover:shadow-md transition-all overflow-hidden ${
                isActive ? 'border-blue-500 ring-2 ring-blue-500/20' : 'border-slate-200'
              }`}
            >
              {/* 卡片头部 */}
              <div className="p-4 border-b border-slate-100 bg-slate-50/50">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap text-xs">
                      <span className="font-mono font-bold px-2 py-0.5 rounded bg-blue-100 text-blue-800 text-[11px]">
                        {tender.code}
                      </span>
                      <span className="px-2 py-0.5 rounded bg-slate-200/80 text-slate-700 font-medium text-[10px]">
                        {tender.country}
                      </span>
                      <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-medium text-[10px]">
                        {t('tenderHub.card.currency')}: {tender.currency}
                      </span>
                      {isActive && (
                        <span className="px-2 py-0.5 rounded-full bg-blue-600 text-white font-semibold text-[10px] flex items-center gap-1">
                          <Check className="w-2.5 h-2.5" />
                          {t('tenderHub.card.active')}
                        </span>
                      )}
                    </div>

                    <button
                      onClick={(e) => handleOpenFilesModal(tender, e)}
                      className="text-sm sm:text-base font-bold text-slate-900 mt-2 hover:text-blue-600 cursor-pointer line-clamp-1 text-left flex items-center gap-2 group transition-all"
                      title={t('tenderHub.card.viewFiles')}
                    >
                      {tender.name}
                      <FolderOpen className="w-4 h-4 text-slate-400 group-hover:text-blue-600 transition-colors" />
                    </button>

                    {tender.nameFr && (
                      <p className="text-xs text-slate-500 italic truncate mt-0.5">
                        {tender.nameFr}
                      </p>
                    )}

                    <div className="flex items-center gap-3 mt-1.5 text-xs text-slate-500">
                      <span>{t('tenderHub.card.client')}: <strong className="text-slate-700">{tender.client}</strong></span>
                      <span className="text-slate-300">|</span>
                      <span className="flex items-center gap-1 text-amber-800 font-medium">
                        <Clock className="w-3.5 h-3.5 text-amber-600" />
                        {t('tenderHub.card.deadline')}: {tender.deadline}
                      </span>
                    </div>
                  </div>

                  {tenders.length > 1 && (
                    <button
                      onClick={() => {
                        if (confirm(t('tenderHub.card.deleteConfirm', { name: tender.name }))) {
                          onDeleteTender(tender.id);
                        }
                      }}
                      className="p-1.5 text-slate-300 hover:text-red-600 rounded cursor-pointer transition-colors"
                      title={t('tenderHub.card.delete')}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>

              {/* 标段作业流程模块 */}
              <div className="p-4 bg-white space-y-3">
                <div className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                  {t('tenderHub.card.workflow')}
                </div>

                <div className="grid grid-cols-3 gap-2 text-xs">
                  {/* 板块 1: 招标公告 */}
                  <div
                    onClick={() => onSelectTender(tender.id, 'notice')}
                    className="p-2.5 rounded-lg border border-slate-200 hover:border-blue-500 bg-slate-50 hover:bg-blue-50/50 cursor-pointer transition-all"
                  >
                    <div className="flex items-center justify-between text-[11px] mb-1">
                      <span className="font-semibold text-slate-700">{t('tenderHub.card.step1')}</span>
                      <FolderArchive className="w-3.5 h-3.5 text-blue-600" />
                    </div>
                    <div className="text-[11px] text-slate-500">
                      {attCount > 0 ? (
                        <span className="text-emerald-700 font-medium">{t('tenderHub.card.attachmentsDone', { count: attCount })}</span>
                      ) : (
                        <span className="text-amber-700">{t('tenderHub.card.attachmentsPending')}</span>
                      )}
                    </div>
                  </div>

                  {/* 板块 2: 投标须知与组件 */}
                  <div
                    onClick={() => onSelectTender(tender.id, 'instructions')}
                    className="p-2.5 rounded-lg border border-slate-200 hover:border-blue-500 bg-slate-50 hover:bg-blue-50/50 cursor-pointer transition-all"
                  >
                    <div className="flex items-center justify-between text-[11px] mb-1">
                      <span className="font-semibold text-slate-700">{t('tenderHub.card.step2')}</span>
                      <FileText className="w-3.5 h-3.5 text-blue-600" />
                    </div>
                    <div className="text-[11px] text-slate-500">
                      <span className="text-blue-700 font-medium">{t('tenderHub.card.variablesLocked', { count: varCount })}</span>
                    </div>
                  </div>

                  {/* 板块 3: 清单组价 */}
                  <div
                    onClick={() => onSelectTender(tender.id, 'pricing')}
                    className="p-2.5 rounded-lg border border-slate-200 hover:border-blue-500 bg-slate-50 hover:bg-blue-50/50 cursor-pointer transition-all"
                  >
                    <div className="flex items-center justify-between text-[11px] mb-1">
                      <span className="font-semibold text-slate-700">{t('tenderHub.card.step3')}</span>
                      <Calculator className="w-3.5 h-3.5 text-emerald-600" />
                    </div>
                    <div className="text-[11px] text-slate-500">
                      {hasBoq ? (
                        <span className="text-emerald-700 font-medium">{t('tenderHub.card.boqDone', { count: tender.boqItems.length })}</span>
                      ) : (
                        <span className="text-slate-400">{t('tenderHub.card.boqPending')}</span>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* 卡片底部操作栏 */}
              <div className="px-4 py-3 border-t border-slate-100 bg-slate-50 flex items-center justify-between">
                <span className="text-[11px] text-slate-400">
                  {t('tenderHub.card.updatedAt')}: {tender.updatedAt}
                </span>

                <button
                  onClick={() => onSelectTender(tender.id)}
                  className="px-3.5 py-1.5 text-xs font-semibold rounded-lg bg-blue-600 hover:bg-blue-700 text-white transition-all flex items-center gap-1.5 cursor-pointer shadow-2xs active:scale-95"
                >
                  <span>{t('tenderHub.card.enterWorkbench')}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* 招标文件详情弹窗 */}
      {selectedTenderForFiles && (
        <BiddingFilesModal
          isOpen={filesModalOpen}
          onClose={handleCloseFilesModal}
          projectId={selectedTenderForFiles.aivlProjectId}
          mockTenderId={selectedTenderForFiles.id}
          projectName={selectedTenderForFiles.name}
        />
      )}
    </div>
  );
};
