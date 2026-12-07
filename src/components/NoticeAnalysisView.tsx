import React, { useMemo, useState } from 'react';
import {
  FileSearch,
  Sparkles,
  RefreshCw,
  Lock,
  Loader2,
  AlertTriangle,
  Target,
  CheckCircle2,
  HelpCircle,
  Upload,
  Variable,
  Trash2,
  FileText,
} from 'lucide-react';
import {
  AivlApiError,
  analyzeNotice,
} from '../utils/aivlApi';
import {
  AivlProject,
  NoticeAnalysisResult,
  NoticeFieldValue,
  NoticeTemplateMode,
} from '../types/bidding';
import { NOTICE_SECTION_LABEL } from '../utils/aivlAdapters';
import { FieldGroupCard } from './FieldGroupCard';
import { useT } from '../i18n';

interface NoticeAnalysisViewProps {
  project: AivlProject | null;
  zipFileName: string | null;
  backendAlert: string | null;
  result: NoticeAnalysisResult | null;
  onResultChange: (res: NoticeAnalysisResult | null) => void;
  onRequestImport: () => void;
  onWriteToVariables: (res: NoticeAnalysisResult) => void;
  onResetProject: () => void;
}

export const NoticeAnalysisView: React.FC<NoticeAnalysisViewProps> = ({
  project,
  zipFileName,
  backendAlert,
  result,
  onResultChange,
  onRequestImport,
  onWriteToVariables,
  onResetProject,
}) => {
  const t = useT();
  const [mode, setMode] = useState<NoticeTemplateMode>(
    (result?.template_mode as NoticeTemplateMode) || 'green_template'
  );
  const [focusKeywords, setFocusKeywords] = useState('');
  const [running, setRunning] = useState(false);
  const [runError, setRunError] = useState<string | null>(null);

  const locked = Boolean(result?.template_locked);

  const grouped = useMemo(() => {
    const map = new Map<string, { title: string; fields: NoticeFieldValue[] }>();
    for (const f of result?.fields || []) {
      const sectionKey = f.section || 'other';
      const sectionTitle =
        f.section_title ||
        NOTICE_SECTION_LABEL[sectionKey] ||
        (sectionKey === 'other' ? (t('notice.otherFields' as any) || 'Other Fields') : sectionKey);
      if (!map.has(sectionKey)) map.set(sectionKey, { title: sectionTitle, fields: [] });
      map.get(sectionKey)!.fields.push(f);
    }
    return Array.from(map.values());
  }, [result, t]);

  const totalFields = result?.fields?.length || 0;
  const missingCount = result?.fields?.filter((f) => f.missing || !f.value).length || 0;
  const filledCount = totalFields - missingCount;

  const canRun = Boolean(project && !running);

  const runAnalyze = async () => {
    if (!project) return;
    setRunning(true);
    setRunError(null);
    try {
      const res = await analyzeNotice(project.id, {
        template_mode: mode,
        focus_keywords: focusKeywords.trim() || undefined,
      });
      onResultChange(res);
      if (res.template_mode) setMode(res.template_mode as NoticeTemplateMode);
    } catch (e) {
      setRunError(e instanceof AivlApiError ? e.message : (e as Error).message || (t('notice.analysisFailed' as any) || 'Analysis failed'));
    } finally {
      setRunning(false);
    }
  };

  // Empty state: No ZIP imported yet
  if (!project) {
    return (
      <div className="space-y-4">
        {backendAlert && <BackendBanner message={backendAlert} t={t} />}
        <div className="bg-white rounded-xl border border-slate-200 p-10 flex flex-col items-center gap-4 text-center shadow-sm">
          <div className="w-14 h-14 rounded-2xl bg-blue-50 flex items-center justify-center">
            <FileSearch className="w-7 h-7 text-blue-600" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              {t('notice.title' as any) || 'Tender Notice AI Analysis'}
            </h2>
            <p className="mt-1 text-sm text-slate-500 max-w-md">
              {t('notice.subtitle' as any) ||
                'Import M&E tender ZIP. System will auto-extract 20+ structured fields using green template or general template, and sync to bid variables.'}
            </p>
          </div>
          <button
            onClick={onRequestImport}
            className="inline-flex items-center gap-2 px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-lg shadow-sm"
          >
            <Upload className="w-4 h-4" />
            {t('notice.importZip' as any) || 'Import Tender ZIP'}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {backendAlert && <BackendBanner message={backendAlert} t={t} />}

      {/* Top: Context + Template Switcher + Actions */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-5 py-4 flex items-start justify-between gap-4 flex-wrap">
          <div className="flex items-start gap-3 min-w-0">
            <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center shrink-0">
              <FileText className="w-5 h-5 text-blue-600" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-sm font-semibold text-slate-900 truncate">
                  {project.name}
                </span>
                <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-100 text-slate-500">
                  #{project.id}
                </span>
                {result ? (
                  <span className="inline-flex items-center gap-1 text-[11px] px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                    <CheckCircle2 className="w-3 h-3" />
                    {t('notice.analyzed' as any) || 'Analyzed'} · {filledCount}/{totalFields} {t('notice.fields' as any) || 'fields'}
                    {missingCount > 0 && ` · ${t('notice.pending' as any) || 'Pending'} ${missingCount}`}
                  </span>
                ) : (
                  <span className="text-[11px] px-2 py-0.5 rounded-full bg-amber-50 text-amber-700 border border-amber-200">
                    {t('notice.pending' as any) || 'Pending analysis'}
                  </span>
                )}
              </div>
              <div className="mt-1 text-[11px] text-slate-500 truncate">
                {zipFileName
                  ? `${t('notice.imported' as any) || 'Imported'} ${zipFileName}`
                  : result?.source
                  ? `${t('notice.source' as any) || 'Notice source'}: ${result.source}`
                  : (t('notice.noZipYet' as any) || 'No ZIP imported yet (project from previous session)')}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <button
              onClick={onRequestImport}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700"
              title={t('notice.reimportHint' as any) || 'Re-import or switch tender ZIP'}
            >
              <Upload className="w-3.5 h-3.5" />
              {t('notice.reimport' as any) || 'Re-import'}
            </button>
            <button
              onClick={() => {
                if (window.confirm(t('notice.clearConfirm' as any) || 'Confirm clear current project? Local projectId will be removed, but backend project retained.')) {
                  onResetProject();
                }
              }}
              className="inline-flex items-center gap-1.5 px-2 py-1.5 text-xs font-medium rounded-lg border border-slate-200 bg-white hover:bg-rose-50 hover:text-rose-700 text-slate-500"
              title={t('notice.clearProject' as any) || 'Clear current project binding'}
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Template Switcher + Keywords + Start Analysis */}
        <div className="px-5 py-3 border-t border-slate-100 bg-slate-50/50 flex items-center justify-between gap-3 flex-wrap">
          <div className="flex items-center gap-3 flex-wrap">
            <div className="inline-flex rounded-lg bg-slate-100 p-0.5 text-xs font-medium">
              <ModeButton
                active={mode === 'green_template'}
                disabled={locked}
                onClick={() => setMode('green_template')}
                label={t('notice.greenTemplate' as any) || 'Green Template'}
                hint={t('notice.greenTemplateHint' as any) || 'M&E MEP standard green template (20+ fields)'}
              />
              <ModeButton
                active={mode === 'llm_general'}
                disabled={locked}
                onClick={() => setMode('llm_general')}
                label={t('notice.generalTemplate' as any) || 'General Fields'}
                hint={t('notice.generalTemplateHint' as any) || 'LLM general extraction (basic fields)'}
              />
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs text-slate-500 shrink-0">{t('notice.keywords' as any) || 'Focus keywords'}:</span>
              <input
                type="text"
                disabled={locked}
                value={focusKeywords}
                onChange={(e) => setFocusKeywords(e.target.value)}
                placeholder={t('notice.keywordsPlaceholder' as any) || 'e.g., photovoltaic, intelligent, BIM'}
                className="px-2.5 py-1 border border-slate-200 rounded text-xs bg-white min-w-[180px] disabled:bg-slate-100 disabled:text-slate-400"
              />
            </div>

            {locked && (
              <span className="inline-flex items-center gap-1 text-[11px] px-2 py-0.5 rounded bg-slate-200 text-slate-600">
                <Lock className="w-3 h-3" />
                {t('notice.locked' as any) || 'Template locked'}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            {result && (
              <button
                onClick={() => onWriteToVariables(result)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border border-blue-200 bg-blue-50 hover:bg-blue-100 text-blue-700"
              >
                <Variable className="w-3.5 h-3.5" />
                {t('notice.syncToVariables' as any) || 'Sync to Bid Variables'}
              </button>
            )}
            <button
              onClick={runAnalyze}
              disabled={!canRun}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-blue-600 hover:bg-blue-700 text-white shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {running ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : result ? (
                <RefreshCw className="w-3.5 h-3.5" />
              ) : (
                <Sparkles className="w-3.5 h-3.5" />
              )}
              {running ? (t('notice.analyzing' as any) || 'Analyzing...') : result ? (t('notice.reanalyze' as any) || 'Re-analyze') : (t('notice.startAnalysis' as any) || 'Start Analysis')}
            </button>
          </div>
        </div>

        {runError && (
          <div className="px-5 py-2.5 border-t border-rose-200 bg-rose-50 text-xs text-rose-700 flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 shrink-0" />
            <span className="min-w-0">
              <span className="font-semibold">{t('notice.analysisFailed' as any) || 'Analysis failed'}:</span> {runError}
            </span>
          </div>
        )}
      </div>

      {/* Placeholder when no result */}
      {!result && !running && (
        <div className="bg-white rounded-xl border border-dashed border-slate-300 p-12 flex flex-col items-center gap-3 text-center text-slate-500">
          <Sparkles className="w-8 h-8 text-slate-300" />
          <div className="text-sm">
            {t('notice.noResultHint' as any) ||
              'Click "Start Analysis" above. Backend will invoke LLM to parse tender notice .doc and extract structured fields.'}
          </div>
        </div>
      )}

      {/* Main Two-Column Layout */}
      {result && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2 space-y-4">
            {grouped.length === 0 ? (
              <div className="bg-white rounded-xl border border-slate-200 p-8 text-center text-sm text-slate-500">
                {t('notice.noFieldsReturned' as any) ||
                  'Backend returned no fields (document might not match template, try switching to "General Fields" and re-analyze)'}
              </div>
            ) : (
              grouped.map((g) => <FieldGroupCard key={g.title} title={g.title} fields={g.fields} />)
            )}
          </div>

          <div className="space-y-4">
            {/* Keyword Hits */}
            {result.focus_hits && result.focus_hits.length > 0 && (
              <div className="bg-white rounded-xl border border-slate-200 shadow-sm">
                <div className="px-4 py-2.5 bg-slate-50 border-b border-slate-200 flex items-center gap-2">
                  <Target className="w-3.5 h-3.5 text-blue-600" />
                  <h3 className="text-xs font-bold text-slate-700 tracking-wide uppercase">
                    {t('notice.keywordHits' as any) || 'Focus Keyword Hits'} · {result.focus_hits.length}
                  </h3>
                </div>
                <ul className="p-3 space-y-2">
                  {result.focus_hits.map((h, idx) => (
                    <li key={idx} className="text-[11px] bg-blue-50/50 border border-blue-100 rounded-lg px-2.5 py-1.5">
                      <div className="font-semibold text-blue-800">{h.keyword}</div>
                      <div className="mt-0.5 text-slate-700 line-clamp-3" title={h.snippet}>
                        {h.snippet}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Atomic Requirements */}
            {result.atomic_requirements && result.atomic_requirements.length > 0 && (
              <div className="bg-white rounded-xl border border-slate-200 shadow-sm">
                <div className="px-4 py-2.5 bg-slate-50 border-b border-slate-200 flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  <h3 className="text-xs font-bold text-slate-700 tracking-wide uppercase">
                    {t('notice.atomicRequirements' as any) || 'Atomic Requirements'} · {result.atomic_requirements.length}
                  </h3>
                </div>
                <ul className="p-3 space-y-2">
                  {result.atomic_requirements.map((a, idx) => (
                    <li
                      key={idx}
                      className="text-[11px] border border-slate-100 rounded-lg px-2.5 py-1.5"
                    >
                      <div className="text-slate-900 leading-relaxed">{a.text}</div>
                      {a.evidence && (
                        <div className="mt-1 text-[10px] text-slate-400 italic line-clamp-2">
                          {t('notice.evidence' as any) || 'Evidence'}: {a.evidence}
                        </div>
                      )}
                      {a.category && (
                        <span className="mt-1 inline-block text-[10px] px-1.5 py-0.5 rounded bg-slate-100 text-slate-500">
                          {a.category}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Open Questions */}
            {result.open_questions && result.open_questions.length > 0 && (
              <div className="bg-white rounded-xl border border-slate-200 shadow-sm">
                <div className="px-4 py-2.5 bg-slate-50 border-b border-slate-200 flex items-center gap-2">
                  <HelpCircle className="w-3.5 h-3.5 text-amber-600" />
                  <h3 className="text-xs font-bold text-slate-700 tracking-wide uppercase">
                    {t('notice.openQuestions' as any) || 'Open Questions'} · {result.open_questions.length}
                  </h3>
                </div>
                <ul className="p-3 space-y-2">
                  {result.open_questions.map((q, idx) => (
                    <li
                      key={idx}
                      className="text-[11px] bg-amber-50/40 border border-amber-100 rounded-lg px-2.5 py-1.5"
                    >
                      <div className="text-slate-900">{q.text}</div>
                      {q.reason && (
                        <div className="mt-0.5 text-[10px] text-amber-700/80">{q.reason}</div>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

interface ModeButtonProps {
  active: boolean;
  disabled?: boolean;
  onClick: () => void;
  label: string;
  hint?: string;
}

const ModeButton: React.FC<ModeButtonProps> = ({ active, disabled, onClick, label, hint }) => (
  <button
    onClick={onClick}
    disabled={disabled}
    title={hint}
    className={`px-3 py-1 rounded-md transition-colors text-xs ${
      active
        ? 'bg-white text-blue-700 shadow-sm font-semibold'
        : 'text-slate-500 hover:text-slate-700'
    } disabled:cursor-not-allowed disabled:opacity-60`}
  >
    {label}
  </button>
);

const BackendBanner: React.FC<{ message: string; t: any }> = ({ message, t }) => (
  <div className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-800 flex items-start gap-2">
    <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
    <span>{message}</span>
  </div>
);
