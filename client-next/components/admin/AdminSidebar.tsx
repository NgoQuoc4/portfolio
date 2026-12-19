'use client';

import React from 'react';
import Link from 'next/link';
import {
  X,
  ExternalLink,
  Eye,
  Sun,
  Moon,
  LogOut,
  LayoutDashboard,
} from 'lucide-react';
import type { AdminTabId, PageSectionGroup } from './types';

interface AdminSidebarProps {
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
  visiblePageGroups: PageSectionGroup[];
  activeTab: AdminTabId;
  onTabSelect?: (tab: AdminTabId) => void;
  isDarkMode: boolean;
  toggleTheme: () => void;
  handleLogout: () => void;
}

export const AdminSidebar: React.FC<AdminSidebarProps> = ({
  sidebarOpen,
  setSidebarOpen,
  visiblePageGroups,
  activeTab,
  onTabSelect,
  isDarkMode,
  toggleTheme,
  handleLogout,
}) => {
  return (
    <>
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="lg:hidden fixed inset-0 z-40 bg-black/50 backdrop-blur-xs transition-opacity"
        />
      )}

      <aside
        className={`fixed lg:sticky top-0 left-0 z-50 h-[100dvh] w-64 bg-surface-1 border-r border-border flex flex-col justify-between transition-transform duration-300 ease-in-out shrink-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        {/* Brand Header */}
        <div className="px-5 h-16 border-b border-border flex items-center justify-between shrink-0">
          <Link
            href="/admin"
            onClick={() => setSidebarOpen(false)}
            className="flex items-center gap-2.5 group"
          >
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-pink-500 to-purple-600 flex items-center justify-center text-white font-black text-xs shadow-sm">
              NQ
            </div>
            <div>
              <p className="font-bold text-sm text-ink leading-none">Portfolio Admin</p>
              <p className="text-[10px] font-mono text-ink-subtle mt-1">Quản trị nội dung</p>
            </div>
          </Link>

          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden p-1.5 rounded-lg text-ink-muted hover:text-ink hover:bg-surface-2 cursor-pointer"
            aria-label="Đóng menu"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="p-3 flex-1 overflow-y-auto space-y-5">
          {/* Overview Link */}
          <div>
            <Link
              href="/admin"
              onClick={() => {
                setSidebarOpen(false);
                if (onTabSelect) onTabSelect('overview');
              }}
              className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                activeTab === 'overview'
                  ? 'bg-ink text-surface-1 shadow-sm'
                  : 'text-ink-muted hover:text-ink hover:bg-surface-2'
              }`}
            >
              <LayoutDashboard
                className={`w-4 h-4 shrink-0 ${
                  activeTab === 'overview' ? 'text-pink-400' : 'text-ink-subtle'
                }`}
              />
              <span>Tổng quan</span>
            </Link>
          </div>

          {/* Grouped Links */}
          {visiblePageGroups.map((group) => (
            <div key={group.id} className="space-y-1">
              <p className="px-3 pb-1 text-[10px] font-mono font-semibold uppercase tracking-wider text-ink-subtle">
                {group.title}
              </p>

              <div className="space-y-0.5">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const isActive = activeTab === item.id;
                  return (
                    <Link
                      key={item.id}
                      href={item.href}
                      onClick={() => {
                        setSidebarOpen(false);
                        if (onTabSelect) onTabSelect(item.id);
                      }}
                      className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition-all group ${
                        isActive
                          ? 'bg-ink text-surface-1 font-semibold shadow-sm'
                          : 'text-ink-muted hover:text-ink hover:bg-surface-2'
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <Icon
                          className={`w-4 h-4 shrink-0 transition-colors ${
                            isActive ? 'text-pink-400' : 'text-ink-subtle group-hover:text-ink'
                          }`}
                        />
                        <span className="truncate">{item.label}</span>
                      </div>

                      {item.count !== undefined && (
                        <span
                          className={`px-1.5 py-0.5 rounded-full font-mono text-[10px] shrink-0 ${
                            isActive
                              ? 'bg-surface-1/20 text-surface-1'
                              : 'bg-surface-2 text-ink-muted border border-border'
                          }`}
                        >
                          {item.count}
                        </span>
                      )}
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        {/* Compact Footer */}
        <div className="p-3 border-t border-border space-y-2 bg-surface-1">
          <div className="flex items-center gap-1.5">
            <Link
              href="/"
              target="_blank"
              className="flex-1 flex items-center justify-center gap-1.5 py-2 px-2.5 rounded-xl bg-surface-2 hover:border-pink-500/40 border border-border text-xs font-medium text-ink transition-colors"
            >
              <Eye className="w-3.5 h-3.5 text-pink-500" />
              <span>Xem Web</span>
              <ExternalLink className="w-3 h-3 text-ink-subtle" />
            </Link>

            <button
              type="button"
              onClick={toggleTheme}
              className="p-2 rounded-xl bg-surface-2 border border-border text-ink hover:text-pink-500 transition-colors cursor-pointer"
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
              type="button"
              onClick={handleLogout}
              className="p-2 rounded-xl text-rose-500 bg-rose-500/10 hover:bg-rose-500/20 transition-colors cursor-pointer"
              title="Đăng xuất"
              aria-label="Đăng xuất"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};
