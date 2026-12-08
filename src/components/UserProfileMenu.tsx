import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, LogOut } from 'lucide-react';
import { AuthUser } from '../utils/authApi';
import { useT } from '../i18n';

interface UserProfileMenuProps {
  user: AuthUser;
  onLogout: () => Promise<void> | void;
}

function getUserInitials(displayName: string, username: string): string {
  const source = (displayName || username || 'U').trim();
  if (!source) return 'U';
  // For CJK names, take the first character; for Latin names, take up to 2 initials
  if (/[\u4e00-\u9fa5]/.test(source)) {
    return source.slice(0, 1);
  }
  const parts = source.split(/\s+/).filter(Boolean);
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  }
  return source.slice(0, 2).toUpperCase();
}

export const UserProfileMenu: React.FC<UserProfileMenuProps> = ({
  user,
  onLogout,
}) => {
  const t = useT();
  const [isOpen, setIsOpen] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handlePointerDown = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const handleLogoutClick = async () => {
    setIsLoggingOut(true);
    try {
      await onLogout();
    } finally {
      setIsLoggingOut(false);
      setIsOpen(false);
    }
  };

  const initials = getUserInitials(user.displayName, user.username);

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-haspopup="menu"
        className={`flex items-center gap-2 pl-1.5 pr-2.5 py-1 rounded-lg border transition-all duration-150 cursor-pointer ${
          isOpen
            ? 'bg-slate-100 border-slate-300 text-slate-900'
            : 'bg-white border-slate-200 hover:bg-slate-50 hover:border-slate-300 text-slate-700'
        }`}
      >
        <span className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-600 to-slate-800 text-white text-xs font-semibold flex items-center justify-center shrink-0">
          {initials}
        </span>
        <span className="hidden md:inline-block text-xs font-semibold text-slate-800 max-w-[140px] truncate whitespace-nowrap">
          {user.displayName}
        </span>
        <ChevronDown
          className={`w-3.5 h-3.5 text-slate-400 transition-transform duration-150 shrink-0 ${
            isOpen ? 'rotate-180 text-slate-600' : ''
          }`}
        />
      </button>

      {isOpen && (
        <div
          role="menu"
          className="absolute right-0 mt-2 w-60 bg-white border border-slate-200 rounded-xl shadow-lg py-1.5 z-50"
        >
          {/* Account Name & Email Only */}
          <div className="px-3.5 py-2.5 flex items-center gap-3">
            <span className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-600 to-slate-800 text-white text-xs font-semibold flex items-center justify-center shrink-0">
              {initials}
            </span>
            <div className="min-w-0 flex-1">
              <div className="text-[11px] text-slate-400">
                {t('auth.userMenu.accountLabel')}
              </div>
              <div className="text-sm font-bold text-slate-900 truncate">
                {user.displayName}
              </div>
              <div className="text-xs text-slate-500 truncate mt-0.5 font-mono">
                {user.username}
              </div>
            </div>
          </div>

          {/* Sign Out Action */}
          <div className="border-t border-slate-100 mt-1 pt-1">
            <button
              type="button"
              role="menuitem"
              disabled={isLoggingOut}
              onClick={handleLogoutClick}
              className="w-full px-3.5 py-2 text-left text-xs font-semibold text-rose-600 hover:bg-rose-50 disabled:opacity-60 flex items-center gap-2.5 transition-colors cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5 shrink-0" />
              <span>
                {isLoggingOut
                  ? t('auth.userMenu.loggingOut')
                  : t('auth.userMenu.logout')}
              </span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
