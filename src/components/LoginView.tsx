import React, { useState, useEffect } from 'react';
import {
  Eye,
  EyeOff,
  Lock,
  User,
  AlertCircle,
  Loader2,
  ShieldCheck,
  ArrowRight,
  BadgeCheck,
} from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { useT } from '../i18n';
import { AuthUser, loginAccount, setupInitialAdmin } from '../utils/authApi';

const REMEMBERED_USERNAME_KEY = 'bidcraft.rememberedUsername';

interface LoginViewProps {
  requiresSetup: boolean;
  onLoginSuccess: (user: AuthUser) => void;
  onSetupCompleted: (user: AuthUser) => void;
}

const TenderVectorArtwork: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="relative w-full max-w-[560px] mx-auto flex items-center justify-center">
      <svg
        viewBox="0 0 580 380"
        className="w-full h-auto max-h-[min(380px,46vh)] select-none"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Engineering cost calculation outputting pricing tables and tender proposal documents"
      >
        <defs>
          <radialGradient id="pricing-glow" cx="45%" cy="50%" r="55%">
            <stop offset="0%" stopColor="#2563EB" stopOpacity="0.28" />
            <stop offset="65%" stopColor="#0EA5E9" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#090F1E" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="boq-surface" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#16233E" />
            <stop offset="100%" stopColor="#0E172B" />
          </linearGradient>
          <linearGradient id="output-surface" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1A2947" />
            <stop offset="100%" stopColor="#111C33" />
          </linearGradient>
          <linearGradient id="flow-line-blue" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.3" />
            <stop offset="55%" stopColor="#60A5FA" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.95" />
          </linearGradient>
          <linearGradient id="flow-line-emerald" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.3" />
            <stop offset="55%" stopColor="#34D399" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#10B981" stopOpacity="0.95" />
          </linearGradient>
        </defs>

        {/* Ambient radial backdrop */}
        <circle cx="285" cy="190" r="195" fill="url(#pricing-glow)" />

        {/* Precision orbital framing rings */}
        <circle
          cx="275"
          cy="190"
          r="156"
          stroke="#334155"
          strokeWidth="1"
          strokeDasharray="4 6"
          strokeOpacity="0.5"
        />
        <circle
          cx="275"
          cy="190"
          r="204"
          stroke="#1E293B"
          strokeWidth="1"
          strokeOpacity="0.65"
        />

        {/* LEFT: Cost Pricing Calculation Workbench (组价引擎与定额核算) */}
        <motion.g
          initial={shouldReduceMotion ? false : { opacity: 0, x: -8 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <rect
            x="28"
            y="60"
            width="244"
            height="258"
            rx="14"
            fill="url(#boq-surface)"
            stroke="#3B82F6"
            strokeOpacity="0.4"
            strokeWidth="1.2"
          />

          {/* Top header bar */}
          <rect x="46" y="78" width="54" height="14" rx="4" fill="#2563EB" fillOpacity="0.25" stroke="#3B82F6" strokeOpacity="0.45" />
          <circle cx="56" cy="85" r="2.5" fill="#60A5FA" />
          <rect x="63" y="83" width="28" height="4" rx="2" fill="#93C5FD" />
          <rect x="196" y="81" width="58" height="8" rx="4" fill="#1E293B" />

          {/* Table Header Row */}
          <rect x="46" y="106" width="208" height="20" rx="4" fill="#0B1324" />
          <rect x="54" y="114" width="38" height="4" rx="2" fill="#64748B" />
          <rect x="114" y="114" width="28" height="4" rx="2" fill="#64748B" />
          <rect x="164" y="114" width="32" height="4" rx="2" fill="#64748B" />
          <rect x="216" y="114" width="28" height="4" rx="2" fill="#60A5FA" fillOpacity="0.8" />

          {/* Animated BOQ Pricing Calculation Rows */}
          {[
            { y: 136, w1: 48, w2: 24, w3: 28, active: false, delay: 0 },
            { y: 162, w1: 54, w2: 20, w3: 32, active: true, delay: 0.4 },
            { y: 188, w1: 42, w2: 26, w3: 26, active: false, delay: 0.8 },
            { y: 214, w1: 50, w2: 22, w3: 30, active: false, delay: 1.2 },
          ].map((row, idx) => (
            <motion.g
              key={idx}
              animate={
                shouldReduceMotion
                  ? undefined
                  : { opacity: [0.65, 1, 0.65] }
              }
              transition={{
                duration: 3.2,
                repeat: Infinity,
                delay: row.delay,
                ease: 'easeInOut',
              }}
            >
              <rect
                x="46"
                y={row.y}
                width="208"
                height="20"
                rx="4"
                fill={row.active ? '#1E3A5F' : '#111C33'}
                fillOpacity={row.active ? 0.65 : 0.85}
                stroke={row.active ? '#3B82F6' : '#1E293B'}
                strokeOpacity={row.active ? 0.55 : 1}
              />
              <rect x="54" y={row.y + 8} width={row.w1} height="4" rx="2" fill="#CBD5E1" fillOpacity="0.7" />
              <rect x="114" y={row.y + 8} width={row.w2} height="4" rx="2" fill="#94A3B8" fillOpacity="0.6" />
              <rect x="164" y={row.y + 8} width={row.w3} height="4" rx="2" fill="#94A3B8" fillOpacity="0.6" />
              <rect
                x="214"
                y={row.y + 7}
                width="32"
                height="6"
                rx="3"
                fill={row.active ? '#34D399' : '#60A5FA'}
                fillOpacity={row.active ? 0.85 : 0.6}
              />
            </motion.g>
          ))}

          {/* Bottom Cost Breakdown Bars + Formula Summary */}
          <rect x="46" y="246" width="208" height="54" rx="8" fill="#0B1324" stroke="#1E293B" />
          {[
            { x: 60, h: 20, color: '#3B82F6', op: 0.6, delay: 0.1 },
            { x: 82, h: 32, color: '#60A5FA', op: 0.9, delay: 0.25 },
            { x: 104, h: 24, color: '#38BDF8', op: 0.7, delay: 0.4 },
            { x: 126, h: 36, color: '#34D399', op: 0.9, delay: 0.55 },
          ].map((bar, idx) => (
            <motion.rect
              key={idx}
              x={bar.x}
              y={290 - bar.h}
              width="12"
              height={bar.h}
              rx="3"
              fill={bar.color}
              fillOpacity={bar.op}
              animate={
                shouldReduceMotion
                  ? undefined
                  : { opacity: [0.55, 1, 0.55] }
              }
              transition={{
                duration: 2.8,
                repeat: Infinity,
                delay: bar.delay,
                ease: 'easeInOut',
              }}
            />
          ))}
          {/* Formula & Currency Exchange Output Pill inside summary */}
          <rect x="156" y="258" width="84" height="6" rx="3" fill="#94A3B8" fillOpacity="0.5" />
          <rect x="156" y="272" width="68" height="12" rx="4" fill="#10B981" fillOpacity="0.18" stroke="#34D399" strokeOpacity="0.5" />
          <rect x="164" y="276" width="52" height="4" rx="2" fill="#34D399" fillOpacity="0.9" />
        </motion.g>

        {/* Branching Data Flow Curves: Pricing Workbench -> Two Outputs */}
        <path
          d="M 272 152 C 318 152, 326 112, 368 112"
          stroke="url(#flow-line-emerald)"
          strokeWidth="1.75"
          strokeDasharray="5 5"
          strokeLinecap="round"
        />
        <path
          d="M 272 224 C 318 224, 326 266, 368 266"
          stroke="url(#flow-line-blue)"
          strokeWidth="1.75"
          strokeDasharray="5 5"
          strokeLinecap="round"
        />

        {/* Animated Output Pulses along both curves */}
        {!shouldReduceMotion && (
          <>
            <motion.g
              animate={{
                offsetDistance: ['0%', '100%'],
                opacity: [0, 1, 1, 0],
              }}
              transition={{
                duration: 2.4,
                repeat: Infinity,
                ease: 'easeInOut',
                repeatDelay: 0.4,
              }}
              style={{
                offsetPath: "path('M 272 152 C 318 152, 326 112, 368 112')",
              }}
            >
              <circle cx="0" cy="0" r="6" fill="#34D399" fillOpacity="0.28" />
              <circle cx="0" cy="0" r="3" fill="#6EE7B7" />
            </motion.g>

            <motion.g
              animate={{
                offsetDistance: ['0%', '100%'],
                opacity: [0, 1, 1, 0],
              }}
              transition={{
                duration: 2.4,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: 1.0,
                repeatDelay: 0.4,
              }}
              style={{
                offsetPath: "path('M 272 224 C 318 224, 326 266, 368 266')",
              }}
            >
              <circle cx="0" cy="0" r="6" fill="#60A5FA" fillOpacity="0.28" />
              <circle cx="0" cy="0" r="3" fill="#93C5FD" />
            </motion.g>
          </>
        )}

        {/* RIGHT TOP OUTPUT: Priced BOQ Table Export (组价表格输出) */}
        <motion.g
          initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
          animate={
            shouldReduceMotion
              ? { opacity: 1, y: 0 }
              : { opacity: 1, y: [0, -4, 0] }
          }
          transition={
            shouldReduceMotion
              ? { duration: 0.5 }
              : {
                  opacity: { duration: 0.6 },
                  y: { duration: 5, repeat: Infinity, ease: 'easeInOut' },
                }
          }
        >
          <rect
            x="368"
            y="46"
            width="184"
            height="132"
            rx="12"
            fill="url(#output-surface)"
            stroke="#34D399"
            strokeOpacity="0.45"
            strokeWidth="1.2"
          />
          {/* Spreadsheet Grid Icon & Title */}
          <rect x="386" y="64" width="24" height="24" rx="6" fill="#10B981" fillOpacity="0.18" stroke="#34D399" strokeOpacity="0.5" />
          <path d="M392 72 H404 M392 78 H404 M398 68 V84" stroke="#34D399" strokeWidth="1.3" strokeLinecap="round" />
          <rect x="420" y="68" width="76" height="7" rx="3.5" fill="#F8FAFC" fillOpacity="0.9" />
          <rect x="420" y="80" width="48" height="4" rx="2" fill="#34D399" fillOpacity="0.75" />

          {/* Mini Exported Spreadsheet Cells */}
          <rect x="386" y="102" width="148" height="58" rx="6" fill="#0B1324" stroke="#1E293B" />
          <line x1="386" y1="121" x2="534" y2="121" stroke="#1E293B" strokeWidth="1" />
          <line x1="386" y1="140" x2="534" y2="140" stroke="#1E293B" strokeWidth="1" />
          <line x1="448" y1="102" x2="448" y2="160" stroke="#1E293B" strokeWidth="1" />
          <line x1="494" y1="102" x2="494" y2="160" stroke="#1E293B" strokeWidth="1" />

          <rect x="394" y="109" width="38" height="4" rx="2" fill="#64748B" />
          <rect x="456" y="109" width="28" height="4" rx="2" fill="#64748B" />
          <rect x="502" y="109" width="24" height="4" rx="2" fill="#34D399" fillOpacity="0.85" />

          <rect x="394" y="128" width="44" height="4" rx="2" fill="#94A3B8" fillOpacity="0.7" />
          <rect x="456" y="128" width="24" height="4" rx="2" fill="#94A3B8" fillOpacity="0.7" />
          <rect x="502" y="128" width="24" height="4" rx="2" fill="#60A5FA" fillOpacity="0.8" />

          <rect x="394" y="147" width="34" height="4" rx="2" fill="#94A3B8" fillOpacity="0.7" />
          <rect x="456" y="147" width="26" height="4" rx="2" fill="#94A3B8" fillOpacity="0.7" />
          <rect x="502" y="147" width="24" height="4" rx="2" fill="#34D399" fillOpacity="0.9" />
        </motion.g>

        {/* RIGHT BOTTOM OUTPUT: Official Tender Proposal Document (投标文件输出) */}
        <motion.g
          initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
          animate={
            shouldReduceMotion
              ? { opacity: 1, y: 0 }
              : { opacity: 1, y: [0, 4, 0] }
          }
          transition={
            shouldReduceMotion
              ? { duration: 0.5 }
              : {
                  opacity: { duration: 0.6, delay: 0.15 },
                  y: { duration: 5.5, repeat: Infinity, ease: 'easeInOut' },
                }
          }
        >
          <rect
            x="368"
            y="198"
            width="184"
            height="136"
            rx="12"
            fill="url(#output-surface)"
            stroke="#60A5FA"
            strokeOpacity="0.45"
            strokeWidth="1.2"
          />
          {/* Document Badge */}
          <rect x="386" y="216" width="24" height="24" rx="6" fill="#2563EB" fillOpacity="0.22" stroke="#60A5FA" strokeOpacity="0.55" />
          <path d="M393 223 H403 M393 228 H403 M393 233 H399" stroke="#93C5FD" strokeWidth="1.4" strokeLinecap="round" />
          <rect x="420" y="220" width="84" height="7" rx="3.5" fill="#F8FAFC" fillOpacity="0.9" />
          <rect x="420" y="232" width="56" height="4" rx="2" fill="#60A5FA" fillOpacity="0.8" />

          {/* Clause Lines */}
          <rect x="386" y="256" width="100" height="5" rx="2.5" fill="#CBD5E1" fillOpacity="0.6" />
          <rect x="386" y="270" width="86" height="5" rx="2.5" fill="#94A3B8" fillOpacity="0.5" />
          <rect x="386" y="284" width="94" height="5" rx="2.5" fill="#94A3B8" fillOpacity="0.45" />

          {/* Signature & Official Seal */}
          <line x1="386" y1="312" x2="450" y2="312" stroke="#475569" strokeWidth="1" />
          <path
            d="M390 306 C398 297, 406 310, 416 301 C424 295, 432 308, 442 303"
            stroke="#60A5FA"
            strokeWidth="1.5"
            strokeLinecap="round"
          />

          <g transform="translate(514, 294)">
            <motion.circle
              cx="0"
              cy="0"
              r="20"
              stroke="#3B82F6"
              strokeWidth="1.4"
              strokeDasharray="3.5 2.5"
              fill="#0F172A"
              fillOpacity="0.9"
              animate={shouldReduceMotion ? undefined : { rotate: 360 }}
              transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
            />
            <circle cx="0" cy="0" r="14" stroke="#34D399" strokeOpacity="0.7" strokeWidth="1.1" />
            <path
              d="M-4.5 0.5 L-1 4 L5 -3.5"
              stroke="#34D399"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        </motion.g>
      </svg>
    </div>
  );
};

export const LoginView: React.FC<LoginViewProps> = ({
  requiresSetup,
  onLoginSuccess,
  onSetupCompleted,
}) => {
  const t = useT();

  const [username, setUsername] = useState<string>(() => {
    if (typeof localStorage !== 'undefined') {
      return localStorage.getItem(REMEMBERED_USERNAME_KEY) || '';
    }
    return '';
  });
  const [displayName, setDisplayName] = useState<string>('商务造价管理员');
  const [password, setPassword] = useState<string>('');
  const [confirmPassword, setConfirmPassword] = useState<string>('');
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [rememberUsername, setRememberUsername] = useState<boolean>(() => {
    if (typeof localStorage !== 'undefined') {
      return Boolean(localStorage.getItem(REMEMBERED_USERNAME_KEY));
    }
    return true;
  });
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    setErrorMessage(null);
    setPassword('');
    setConfirmPassword('');
  }, [requiresSetup]);

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    const trimmedUser = username.trim();
    if (!trimmedUser || !password) {
      setErrorMessage(t('auth.login.errors.emptyCredentials'));
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await loginAccount(trimmedUser, password);
      if (typeof localStorage !== 'undefined') {
        if (rememberUsername) {
          localStorage.setItem(REMEMBERED_USERNAME_KEY, trimmedUser);
        } else {
          localStorage.removeItem(REMEMBERED_USERNAME_KEY);
        }
      }
      onLoginSuccess(res.user);
    } catch (err) {
      setErrorMessage(
        err instanceof Error && err.message
          ? err.message
          : t('auth.login.errors.genericFailure')
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSetupSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    const trimmedUser = username.trim();
    if (trimmedUser.length < 3) {
      setErrorMessage(t('auth.setup.errors.usernameRequired'));
      return;
    }
    if (password.length < 8) {
      setErrorMessage(t('auth.setup.errors.passwordMin'));
      return;
    }
    if (password !== confirmPassword) {
      setErrorMessage(t('auth.setup.errors.passwordMismatch'));
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await setupInitialAdmin({
        username: trimmedUser,
        displayName: displayName.trim() || trimmedUser,
        password,
      });
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem(REMEMBERED_USERNAME_KEY, trimmedUser);
      }
      onSetupCompleted(res.user);
    } catch (err) {
      setErrorMessage(
        err instanceof Error && err.message
          ? err.message
          : t('auth.login.errors.genericFailure')
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen w-full grid grid-cols-1 lg:grid-cols-12 font-sans text-slate-900">
      {/* Left Showcase Column: Brand Lockup, 1-Line Platform Description & Cost-to-Tender Vector Animation */}
      <section className="relative hidden lg:flex lg:col-span-6 xl:col-span-7 flex-col justify-between bg-[#090F1E] text-white p-10 xl:p-14 overflow-hidden select-none">
        {/* Precision Architectural Grid Texture */}
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 w-full h-full opacity-[0.07]"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern
              id="login-panel-grid"
              width="40"
              height="40"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 40 0 L 0 0 0 40"
                fill="none"
                stroke="#CBD5E1"
                strokeWidth="0.75"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#login-panel-grid)" />
        </svg>

        {/* Top Brand Lockup + Single-Sentence Platform Description */}
        <div className="relative z-10 space-y-3">
          <div className="flex items-center gap-3.5">
            <img
              src="/iflytek.png"
              alt="iFLYTEK"
              referrerPolicy="no-referrer"
              className="h-5 w-auto object-contain brightness-0 invert"
            />
            <span aria-hidden="true" className="h-4 w-px bg-white/25" />
            <span className="text-lg font-bold tracking-tight text-white">
              {t('auth.brand.name')}
            </span>
          </div>
          <p className="text-sm text-slate-300 max-w-md leading-relaxed">
            {t('auth.brand.subtitle')}
          </p>
        </div>

        {/* Center Vector Animation: Cost Pricing -> Pricing Tables & Tender Proposal Outputs */}
        <div className="relative z-10 my-auto py-6">
          <TenderVectorArtwork />
        </div>

        {/* Quiet Copyright Footer */}
        <div className="relative z-10 text-xs text-slate-400">
          {t('auth.brand.footerNotice')}
        </div>
      </section>

      {/* Right Column: Soft Ice-Blue Tech Atmosphere + Frosted Glass Login Card */}
      <main className="relative lg:col-span-6 xl:col-span-5 flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#F4F8FF] via-[#EBF2FF] to-[#DFECFF] px-5 py-8 sm:px-8 lg:px-10 xl:px-14">
        {/* Soft Ambient Light & Vector Tech Grid Backdrop behind Glass Card */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-blue-400/20 blur-3xl" />
          <div className="absolute -bottom-24 -left-20 w-80 h-80 rounded-full bg-sky-300/25 blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[460px] h-[460px] rounded-full bg-indigo-400/10 blur-3xl" />
          <svg
            className="absolute inset-0 w-full h-full opacity-[0.35]"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <pattern
                id="right-tech-grid"
                width="36"
                height="36"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 36 0 L 0 0 0 36"
                  fill="none"
                  stroke="#BFDBFE"
                  strokeWidth="0.75"
                />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#right-tech-grid)" />
          </svg>
        </div>

        {/* Frosted Glassmorphic Card */}
        <div className="relative z-10 w-full max-w-[400px] rounded-2xl bg-white/75 backdrop-blur-xl border border-white/90 ring-1 ring-blue-200/50 shadow-[0_20px_50px_-15px_rgba(30,64,175,0.14)] p-7 sm:p-9 space-y-6">
          {/* Mobile Brand Lockup (only when left showcase column is hidden) */}
          <div className="lg:hidden space-y-2 pb-4 border-b border-slate-200/70">
            <div className="flex items-center gap-3">
              <img
                src="/iflytek.png"
                alt="iFLYTEK"
                referrerPolicy="no-referrer"
                className="h-5 w-auto object-contain"
              />
              <span aria-hidden="true" className="h-4 w-px bg-slate-300" />
              <span className="text-base font-bold tracking-tight text-slate-900">
                {t('auth.brand.name')}
              </span>
            </div>
            <p className="text-xs text-slate-500">{t('auth.brand.headline')}</p>
          </div>

          {requiresSetup ? (
            <div className="space-y-5">
              <div className="space-y-1.5">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-amber-700">
                  <ShieldCheck className="w-4 h-4 shrink-0" />
                  <span>{t('auth.setup.noticeTitle')}</span>
                </div>
                <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
                  {t('auth.setup.title')}
                </h1>
                <p className="text-sm text-slate-500">
                  {t('auth.setup.subtitle')}
                </p>
              </div>

              <form onSubmit={handleSetupSubmit} className="space-y-4">
                <div>
                  <label
                    htmlFor="setup-username"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    {t('auth.setup.usernameLabel')}
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="setup-username"
                      type="text"
                      autoComplete="username"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      placeholder={t('auth.setup.usernamePlaceholder')}
                      className="w-full h-11 pl-10 pr-3.5 text-sm bg-white/85 border border-slate-200/90 rounded-lg text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/25 focus:border-blue-500 transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="setup-display-name"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    {t('auth.setup.displayNameLabel')}
                  </label>
                  <div className="relative">
                    <BadgeCheck className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="setup-display-name"
                      type="text"
                      value={displayName}
                      onChange={(e) => setDisplayName(e.target.value)}
                      placeholder={t('auth.setup.displayNamePlaceholder')}
                      className="w-full h-11 pl-10 pr-3.5 text-sm bg-white/85 border border-slate-200/90 rounded-lg text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/25 focus:border-blue-500 transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="setup-password"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    {t('auth.setup.passwordLabel')}
                  </label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="setup-password"
                      type={showPassword ? 'text' : 'password'}
                      autoComplete="new-password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder={t('auth.setup.passwordPlaceholder')}
                      className="w-full h-11 pl-10 pr-10 text-sm bg-white/85 border border-slate-200/90 rounded-lg text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/25 focus:border-blue-500 transition-colors"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={
                        showPassword
                          ? t('auth.login.hidePassword')
                          : t('auth.login.showPassword')
                      }
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 text-slate-400 hover:text-slate-600 rounded cursor-pointer"
                    >
                      {showPassword ? (
                        <EyeOff className="w-4 h-4" />
                      ) : (
                        <Eye className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="setup-confirm-password"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    {t('auth.setup.confirmPasswordLabel')}
                  </label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="setup-confirm-password"
                      type={showPassword ? 'text' : 'password'}
                      autoComplete="new-password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder={t('auth.setup.confirmPasswordPlaceholder')}
                      className="w-full h-11 pl-10 pr-3.5 text-sm bg-white/85 border border-slate-200/90 rounded-lg text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/25 focus:border-blue-500 transition-colors"
                    />
                  </div>
                </div>

                {errorMessage && (
                  <div
                    role="alert"
                    className="flex items-start gap-2 p-3 rounded-lg bg-rose-50/90 border border-rose-200 text-xs text-rose-700"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full h-11 flex items-center justify-center gap-2 px-4 rounded-lg text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 disabled:opacity-60 disabled:cursor-not-allowed transition-all shadow-md shadow-blue-600/20 cursor-pointer whitespace-nowrap"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>{t('auth.setup.submitting')}</span>
                    </>
                  ) : (
                    <>
                      <span>{t('auth.setup.submit')}</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="space-y-1.5">
                <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
                  {t('auth.login.title')}
                </h1>
                <p className="text-sm text-slate-500">
                  {t('auth.login.subtitle')}
                </p>
              </div>

              <form onSubmit={handleLoginSubmit} className="space-y-4">
                <div>
                  <label
                    htmlFor="login-username"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    {t('auth.login.usernameLabel')}
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="login-username"
                      type="text"
                      autoComplete="username"
                      autoFocus
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      placeholder={t('auth.login.usernamePlaceholder')}
                      className="w-full h-11 pl-10 pr-3.5 text-sm bg-white/85 border border-slate-200/90 rounded-lg text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/25 focus:border-blue-500 transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="login-password"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    {t('auth.login.passwordLabel')}
                  </label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="login-password"
                      type={showPassword ? 'text' : 'password'}
                      autoComplete="current-password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder={t('auth.login.passwordPlaceholder')}
                      className="w-full h-11 pl-10 pr-10 text-sm bg-white/85 border border-slate-200/90 rounded-lg text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/25 focus:border-blue-500 transition-colors"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={
                        showPassword
                          ? t('auth.login.hidePassword')
                          : t('auth.login.showPassword')
                      }
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 text-slate-400 hover:text-slate-600 rounded cursor-pointer"
                    >
                      {showPassword ? (
                        <EyeOff className="w-4 h-4" />
                      ) : (
                        <Eye className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-0.5">
                  <label className="inline-flex items-center gap-2 text-xs text-slate-600 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={rememberUsername}
                      onChange={(e) => setRememberUsername(e.target.checked)}
                      className="rounded border-slate-300 text-blue-600 focus:ring-blue-600"
                    />
                    <span>{t('auth.login.rememberUsername')}</span>
                  </label>
                </div>

                {errorMessage && (
                  <div
                    role="alert"
                    className="flex items-start gap-2 p-3 rounded-lg bg-rose-50/90 border border-rose-200 text-xs text-rose-700"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full h-11 flex items-center justify-center gap-2 px-4 rounded-lg text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 disabled:opacity-60 disabled:cursor-not-allowed transition-all shadow-md shadow-blue-600/20 cursor-pointer whitespace-nowrap"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>{t('auth.login.submitting')}</span>
                    </>
                  ) : (
                    <>
                      <span>{t('auth.login.submit')}</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};
