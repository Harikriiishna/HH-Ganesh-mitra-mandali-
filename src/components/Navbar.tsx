import React, { useState } from 'react';
import { GaneshLogo } from './GaneshLogo.tsx';
import { PWAInstallButton } from './PWAInstallButton.tsx';
import { NetworkStatusModal } from './NetworkStatusModal.tsx';
import { useAuth } from '../context/AuthContext.tsx';
import { useTheme } from '../context/ThemeContext.tsx';
import { useLanguage } from '../context/LanguageContext.tsx';
import {
  Bell,
  ShieldAlert,
  LogIn,
  Shield,
  WifiOff,
  Sun,
  Moon,
  HardDrive,
  Palette,
  Sparkles,
  Music,
  Languages,
} from 'lucide-react';
import { ThemeSelectorModal } from './ThemeSelectorModal.tsx';

interface NavbarProps {
  currentView: string;
  onNavigate: (view: string) => void;
  unreadCount: number;
  onOpenEmergency: () => void;
  onOpenAuth: () => void;
  logoUrl?: string;
  isOnline?: boolean;
  offlineSince?: Date | null;
  onCheckConnection?: () => Promise<boolean>;
  hasUrgentAlert?: boolean;
  onOpenUrgentAlert?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentView,
  onNavigate,
  unreadCount,
  onOpenEmergency,
  onOpenAuth,
  logoUrl,
  isOnline = true,
  offlineSince = null,
  onCheckConnection,
  hasUrgentAlert = false,
  onOpenUrgentAlert,
}) => {
  const { currentUser, isLoggedIn, isAdmin } = useAuth();
  const { isDark, isGlass, toggleTheme } = useTheme();
  const { isKannada, toggleLanguage, tr } = useLanguage();
  const [showNetworkModal, setShowNetworkModal] = useState(false);
  const [showThemeModal, setShowThemeModal] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-[var(--bg-header)] backdrop-blur-md border-b border-[var(--border-default)] shadow-xs transition-colors duration-200">
        <div className="max-w-6xl mx-auto px-2.5 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-1.5 sm:gap-4">
          
          {/* Zone 1: Single Brand Lockup (Responsive & Truncated on narrow phones) */}
          <button
            onClick={() => onNavigate('home')}
            className="flex items-center gap-2 text-left min-w-0 flex-1 lg:flex-initial group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 rounded-lg py-1 pr-1"
          >
            <div className="shrink-0">
              <GaneshLogo size="sm" customUrl={logoUrl} />
            </div>
            <div className="flex flex-col min-w-0">
              <span className="text-xs sm:text-base font-extrabold tracking-tight text-red-700 dark:text-red-500 leading-tight group-hover:text-red-800 dark:group-hover:text-red-400 transition-colors truncate">
                {tr('Ganesh Mitra Mandali', 'ಗಣೇಶ ಮಿತ್ರ ಮಂಡಳಿ')}
              </span>
              <span className="text-[10px] sm:text-[11px] font-medium text-amber-800/80 dark:text-amber-400/90 leading-tight truncate">
                {tr('H. Hosahalli', 'ಹೆಚ್. ಹೊಸಹಳ್ಳಿ')}
              </span>
            </div>
          </button>

          {/* Zone 2: Navigation Links for Desktop */}
          <nav className="hidden lg:flex items-center gap-4 text-xs xl:text-sm font-medium text-slate-600 dark:text-slate-300 shrink-0">
            <button
              onClick={() => onNavigate('home')}
              className={`whitespace-nowrap shrink-0 transition-colors ${
                currentView === 'home' ? 'text-red-600 dark:text-red-400 font-semibold' : 'hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {tr('Home', 'ಮುಖಪುಟ')}
            </button>
            <button
              onClick={() => onNavigate('cultural')}
              className={`whitespace-nowrap shrink-0 flex items-center gap-1 transition-colors ${
                currentView === 'cultural' ? 'text-red-600 dark:text-red-400 font-semibold' : 'hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Music className="w-3.5 h-3.5 text-amber-500" />
              <span>{tr('Culturals', 'ಸಾಂಸ್ಕೃತಿಕ')}</span>
            </button>
            <button
              onClick={() => onNavigate('members')}
              className={`whitespace-nowrap shrink-0 transition-colors ${
                currentView === 'members' ? 'text-red-600 dark:text-red-400 font-semibold' : 'hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {tr('Members', 'ಸದಸ್ಯರು')}
            </button>
            <button
              onClick={() => onNavigate('chat')}
              className={`whitespace-nowrap shrink-0 transition-colors ${
                currentView === 'chat' ? 'text-red-600 dark:text-red-400 font-semibold' : 'hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {tr('Chat', 'ಚಾಟ್')}
            </button>
            <button
              onClick={() => onNavigate('discussions')}
              className={`whitespace-nowrap shrink-0 transition-colors ${
                currentView === 'discussions' ? 'text-red-600 dark:text-red-400 font-semibold' : 'hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {tr('Polls', 'ಮತದಾನ')}
            </button>
            <button
              onClick={() => onNavigate('announcements')}
              className={`whitespace-nowrap shrink-0 transition-colors ${
                currentView === 'announcements' ? 'text-red-600 dark:text-red-400 font-semibold' : 'hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {tr('Notices', 'ಪ್ರಕಟಣೆಗಳು')}
            </button>
            <button
              onClick={() => onNavigate('drive')}
              className={`whitespace-nowrap shrink-0 flex items-center gap-1 transition-colors ${
                currentView === 'drive' ? 'text-red-600 dark:text-red-400 font-semibold' : 'hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <HardDrive className="w-3.5 h-3.5 text-amber-500" />
              <span>{tr('Drive', 'ಡ್ರೈವ್')}</span>
            </button>
            {isAdmin && (
              <button
                onClick={() => onNavigate('admin')}
                className={`whitespace-nowrap shrink-0 flex items-center gap-1 transition-colors ${
                  currentView === 'admin' ? 'text-amber-600 dark:text-amber-400 font-semibold' : 'text-slate-700 dark:text-slate-300 hover:text-amber-600 dark:hover:text-amber-400'
                }`}
              >
                <Shield className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                <span>{tr('Admin', 'ಆಡಳಿತ')}</span>
              </button>
            )}
          </nav>

          {/* Zone 3: Actions & Quick Triggers (Compact & Fitted on Mobile) */}
          <div className="flex items-center gap-1 sm:gap-2 shrink-0">
            
            {/* Bilingual Language Toggle (ಕನ್ನಡ / EN) */}
            <button
              type="button"
              onClick={toggleLanguage}
              className={`flex items-center gap-1 px-2 py-1 sm:px-2.5 sm:py-1.5 text-[11px] sm:text-xs font-extrabold rounded-lg sm:rounded-xl border transition shadow-2xs active:scale-95 cursor-pointer ${
                isKannada
                  ? 'bg-amber-500 text-amber-950 border-amber-400'
                  : 'bg-amber-50 dark:bg-amber-950/50 text-amber-900 dark:text-amber-300 border-amber-300/80 dark:border-amber-800 hover:bg-amber-100'
              }`}
              title="Switch Language: Kannada (ಕನ್ನಡ) / English"
            >
              <Languages className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />
              <span>{isKannada ? 'EN' : 'ಕನ್ನಡ'}</span>
            </button>

            {/* Network Status Indicator */}
            <button
              type="button"
              onClick={() => setShowNetworkModal(true)}
              className={`hidden md:flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-bold rounded-xl transition shadow-2xs active:scale-95 ${
                isOnline
                  ? 'bg-emerald-50 dark:bg-emerald-950/50 hover:bg-emerald-100 dark:hover:bg-emerald-900/60 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800'
                  : 'bg-amber-100 dark:bg-amber-950/60 hover:bg-amber-200 text-amber-950 dark:text-amber-200 border border-amber-400 ring-2 ring-amber-400/40 animate-pulse'
              }`}
              title={
                isOnline
                  ? 'Network: Online · Cloud sync active. Click for offline cache status.'
                  : 'Network: Offline · Operating on local device cache. Click for details.'
              }
            >
              {isOnline ? (
                <>
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="hidden xl:inline">{tr('Online', 'ಆನ್‌ಲೈನ್')}</span>
                </>
              ) : (
                <>
                  <WifiOff className="w-3.5 h-3.5 text-amber-800 dark:text-amber-300 shrink-0" />
                  <span>{tr('Offline', 'ಆಫ್‌ಲೈನ್')}</span>
                </>
              )}
            </button>

            {/* Theme Selector Palette Modal Trigger */}
            <button
              type="button"
              onClick={() => setShowThemeModal(true)}
              className="p-1.5 sm:p-2 rounded-lg sm:rounded-xl text-slate-600 dark:text-slate-300 hover:text-amber-600 dark:hover:text-amber-400 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200/80 dark:border-slate-700 transition-colors relative cursor-pointer active:scale-95"
              aria-label="Choose devotional visual theme"
              title="Theme Studio: Liquid Glass, Mandir Saffron, Midnight Utsav..."
            >
              {isGlass ? (
                <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-sky-400 animate-pulse" />
              ) : (
                <Palette className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-500 hover:rotate-12 transition-transform" />
              )}
            </button>

            {/* Quick Dark / Glass Toggle */}
            <button
              type="button"
              onClick={toggleTheme}
              className="hidden sm:inline-flex p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200/80 dark:border-slate-700 transition-colors cursor-pointer active:scale-95"
              aria-label="Quick toggle theme"
              title={isGlass ? 'Theme: Liquid Glass' : isDark ? 'Switch to Light Mode' : 'Switch to Glass Mode'}
            >
              {isGlass ? (
                <Sparkles className="w-4 h-4 text-sky-400" />
              ) : isDark ? (
                <Sun className="w-4 h-4 text-amber-400 hover:rotate-45 transition-transform duration-300" />
              ) : (
                <Moon className="w-4 h-4 text-slate-600 hover:-rotate-12 transition-transform duration-300" />
              )}
            </button>

            {/* PWA Install */}
            <div className="hidden md:block">
              <PWAInstallButton />
            </div>

            {/* Urgent Alert Re-open Indicator */}
            {hasUrgentAlert && onOpenUrgentAlert && (
              <button
                type="button"
                onClick={onOpenUrgentAlert}
                className="flex items-center gap-1 px-2 py-1 sm:px-2.5 sm:py-1.5 text-xs font-black text-white bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-700 hover:to-rose-700 active:scale-95 rounded-lg sm:rounded-xl shadow-md shadow-red-600/30 border border-red-400 animate-pulse transition whitespace-nowrap cursor-pointer"
                title="Open Active Urgent Alert / Emergency Announcement"
              >
                <ShieldAlert className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white animate-bounce" />
                <span className="hidden sm:inline">Alert</span>
              </button>
            )}

            {/* Emergency Alert Quick Button */}
            <button
              onClick={onOpenEmergency}
              className="flex items-center gap-1 p-1.5 sm:px-2.5 sm:py-1.5 text-xs font-semibold text-white bg-red-600 hover:bg-red-700 active:scale-95 rounded-lg shadow-xs transition-all whitespace-nowrap cursor-pointer"
              title="Report Village / Mandali Emergency"
            >
              <ShieldAlert className="w-3.5 h-3.5 sm:w-4 sm:h-4 animate-pulse" />
              <span className="hidden sm:inline">{tr('Emergency', 'ತುರ್ತು')}</span>
            </button>

            {/* Notifications & Reminders Button */}
            <button
              onClick={() => onNavigate('notifications')}
              className={`relative p-1.5 sm:p-2 rounded-lg transition-colors cursor-pointer ${
                currentView === 'notifications'
                  ? 'bg-amber-100 dark:bg-amber-950/60 text-red-600 dark:text-amber-300'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
              aria-label="View notifications and reminders"
              title="Notifications & Reminders"
            >
              <Bell className="w-4 h-4 sm:w-5 sm:h-5" />
              {unreadCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 flex items-center justify-center min-w-[16px] h-[16px] px-1 text-[9px] font-bold text-white bg-red-600 rounded-full ring-2 ring-white dark:ring-slate-900">
                  {unreadCount > 9 ? '9+' : unreadCount}
                </span>
              )}
            </button>

            {/* User Account / Login */}
            {isLoggedIn ? (
              <button
                onClick={() => onNavigate('profile')}
                className="flex items-center gap-1 p-1 sm:px-2.5 sm:py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <div className="w-6 h-6 rounded-full bg-red-100 dark:bg-red-950 text-red-700 dark:text-red-300 font-bold text-xs flex items-center justify-center shrink-0">
                  {currentUser?.fullName?.[0]?.toUpperCase() || 'M'}
                </div>
                <span className="hidden sm:inline text-xs font-medium text-slate-700 dark:text-slate-200 truncate max-w-[90px]">
                  {currentUser?.fullName}
                </span>
              </button>
            ) : (
              <button
                onClick={onOpenAuth}
                className="flex items-center gap-1 px-2 py-1 sm:px-3 sm:py-1.5 rounded-lg text-[11px] sm:text-xs font-semibold text-red-700 dark:text-red-300 bg-red-50 dark:bg-red-950/40 hover:bg-red-100 dark:hover:bg-red-900/50 border border-red-200 dark:border-red-800 transition-colors cursor-pointer"
              >
                <LogIn className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                <span className="hidden xs:inline">{tr('Login', 'ಲಾಗಿನ್')}</span>
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Network Status & Offline Data Modal */}
      <NetworkStatusModal
        isOpen={showNetworkModal}
        onClose={() => setShowNetworkModal(false)}
        isOnline={isOnline}
        offlineSince={offlineSince}
        onCheckConnection={onCheckConnection || (() => Promise.resolve(isOnline))}
      />

      {/* Visual Theme Studio Modal */}
      <ThemeSelectorModal
        isOpen={showThemeModal}
        onClose={() => setShowThemeModal(false)}
      />
    </>
  );
};
