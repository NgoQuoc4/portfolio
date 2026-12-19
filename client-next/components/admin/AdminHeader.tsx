'use client';

import React from 'react';
import Link from 'next/link';
import {
  Menu,
  X,
  Sun,
  Moon,
  ExternalLink,
  Eye,
  LogOut,
} from 'lucide-react';
import type { NavItem } from './types';

interface AdminHeaderProps {
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
  currentTabMeta: NavItem;
  hasBackendToken: boolean;
  isDarkMode: boolean;
  toggleTheme: () => void;
  handleLogout: () => void;
}

export const AdminHeader: React.FC<AdminHeaderProps> = ({
  sidebarOpen,
  setSidebarOpen,
  currentTabMeta,
  hasBackendToken,
  isDarkMode,
  toggleTheme,
  handleLogout,
}) => {
  const CurrentIcon = currentTabMeta.icon;

  return (
    <header className="sticky top-0 z-30 h-16 bg-surface-1/85 backdrop-blur-md border-b border-border px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4 shrink-0">
      {/* Left: Mobile Menu + Current Page Title */}
      <div className="flex items-center gap-3 min-w-0">
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="lg:hidden p-2 rounded-xl bg-surface-2 border border-border text-ink hover:text-pink-500 transition-colors cursor-pointer shrink-0"
          aria-label="Mở menu quản trị"
        >
          {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>

        <div className="w-9 h-9 rounded-xl bg-pink-500/10 text-pink-500 border border-pink-500/20 hidden sm:flex items-center justify-center shrink-0">
          <CurrentIcon className="w-4 h-4" />
        </div>

        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <h1 className="font-sans font-bold text-sm sm:text-base text-ink truncate">
              {currentTabMeta.label}
            </h1>
            {currentTabMeta.pagePath && (
              <span className="hidden md:inline-block px-2 py-0.5 rounded-md bg-surface-2 border border-border font-mono text-[10px] text-ink-muted">
                {currentTabMeta.pagePath}
              </span>
            )}
          </div>
          <p className="text-[11px] text-ink-muted truncate hidden sm:block">
            {currentTabMeta.desc}
          </p>
        </div>
      </div>

      {/* Right: DB Status + Quick Actions */}
      <div className="flex items-center gap-2 shrink-0">
        <span
          className={`hidden md:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full font-mono text-[11px] font-semibold border ${
            hasBackendToken
              ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20'
              : 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20'
          }`}
          title={
            hasBackendToken
              ? 'Đã kết nối JWT với Backend MongoDB'
              : 'Chưa có JWT Backend — chỉ lưu localStorage'
          }
        >
          <span
            className={`w-1.5 h-1.5 rounded-full ${
              hasBackendToken ? 'bg-emerald-500' : 'bg-amber-500'
            }`}
          />
          <span>{hasBackendToken ? 'MongoDB Ready' : 'Local Only'}</span>
        </span>

        {currentTabMeta.pagePath && (
          <Link
            href={currentTabMeta.pagePath}
            target="_blank"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-surface-2 border border-border text-xs font-semibold text-ink hover:border-pink-500/50 transition-colors"
          >
            <Eye className="w-3.5 h-3.5 text-pink-500" />
            <span className="hidden sm:inline">Xem trang</span>
            <ExternalLink className="w-3 h-3 text-ink-subtle" />
          </Link>
        )}

        <button
          onClick={toggleTheme}
          className="p-2 rounded-xl bg-surface-2 border border-border text-ink hover:text-pink-500 transition-colors cursor-pointer lg:hidden"
          title={isDarkMode ? 'Chế độ Sáng' : 'Chế độ Tối'}
          aria-label="Đổi theme"
        >
          {isDarkMode ? (
            <Sun className="w-4 h-4 text-amber-400" />
          ) : (
            <Moon className="w-4 h-4 text-slate-600" />
          )}
        </button>

        <button
          onClick={handleLogout}
          className="p-2 rounded-xl text-rose-500 bg-rose-500/10 hover:bg-rose-500/20 transition-colors cursor-pointer lg:hidden"
          title="Đăng xuất"
          aria-label="Đăng xuất"
        >
          <LogOut className="w-4 h-4" />
        </button>
      </div>
    </header>
  );
};
