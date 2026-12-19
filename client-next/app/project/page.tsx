'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowLeft,
  ExternalLink,
  Search,
  Layers,
  Home,
  Award,
  Eye,
  EyeOff,
  CheckCircle2,
  Settings,
  Code2,
} from 'lucide-react';
import api from '@/lib/api';
import { defaultProjects } from '@/lib/defaults';
import type { ProjectItem } from '@/lib/types';

export default function ProjectPage() {
  const [projects, setProjects] = useState<ProjectItem[]>(defaultProjects);
  const [isAdmin, setIsAdmin] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Tất cả');
  const [placementFilter, setPlacementFilter] = useState<'all' | 'home' | 'freelance'>('all');
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  useEffect(() => {
    const init = async () => {
      await Promise.resolve();

      let authed = !!localStorage.getItem('token');
      try {
        const res = await fetch('/api/auth');
        const data = await res.json();
        if (data.authenticated) authed = true;
      } catch {}
      setIsAdmin(authed);

      try {
        const cached = localStorage.getItem('portfolio_projects');
        if (cached) {
          const parsed = JSON.parse(cached);
          if (Array.isArray(parsed) && parsed.length > 0) {
            setProjects(parsed);
          }
        }
      } catch {}

      try {
        const res = await api.get('/projects');
        if (Array.isArray(res.data) && res.data.length > 0) {
          setProjects(res.data);
        }
      } catch {}
    };
    void init();
  }, []);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 2500);
  };

  const persistProjects = async (updated: ProjectItem[], changedItem?: ProjectItem) => {
    setProjects(updated);
    localStorage.setItem('portfolio_projects', JSON.stringify(updated));
    if (changedItem?._id && /^[a-f\d]{24}$/i.test(changedItem._id)) {
      await api.put(`/projects/${changedItem._id}`, {
        hidden: changedItem.hidden,
        show_on_home: changedItem.show_on_home,
        show_on_freelance: changedItem.show_on_freelance,
      }).catch(() => null);
    }
  };

  const toggleFlag = (
    proj: ProjectItem,
    field: 'show_on_home' | 'show_on_freelance' | 'hidden',
  ) => {
    const currentHome = proj.show_on_home !== false;
    const currentFreelance = !!proj.show_on_freelance;
    const currentHidden = !!proj.hidden;

    const nextValue =
      field === 'show_on_home'
        ? !currentHome
        : field === 'show_on_freelance'
        ? !currentFreelance
        : !currentHidden;

    let changedItem: ProjectItem | undefined;
    const updated = projects.map((p) => {
      if ((p._id && proj._id && p._id === proj._id) || p.title === proj.title) {
        changedItem = { ...p, [field]: nextValue };
        return changedItem;
      }
      return p;
    });

    void persistProjects(updated, changedItem);
    const label =
      field === 'show_on_home'
        ? nextValue
          ? 'Đã bật hiển thị trên Trang chủ'
          : 'Đã tắt hiển thị trên Trang chủ'
        : field === 'show_on_freelance'
        ? nextValue
          ? 'Đã bật hiển thị trên trang Freelance'
          : 'Đã tắt hiển thị trên trang Freelance'
        : nextValue
        ? 'Đã ẩn dự án'
        : 'Đã hiện dự án';
    showToast(`${proj.title}: ${label}`);
  };

  const categories = [
    'Tất cả',
    ...Array.from(new Set(projects.map((p) => p.category || '0 → 1').filter(Boolean))),
  ];

  const visibleProjects = projects.filter((p) => {
    if (!isAdmin && p.hidden === true) return false;
    if (selectedCategory !== 'Tất cả' && (p.category || '0 → 1') !== selectedCategory) return false;
    if (placementFilter === 'home' && (p.hidden === true || p.show_on_home === false)) return false;
    if (placementFilter === 'freelance' && (p.hidden === true || p.show_on_freelance !== true)) return false;

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchTitle = p.title.toLowerCase().includes(q);
      const matchDesc = p.description.toLowerCase().includes(q);
      const matchTech = (p.tech_stack || []).some((t) => t.toLowerCase().includes(q));
      return matchTitle || matchDesc || matchTech;
    }
    return true;
  });

  return (
    <div className="min-h-screen bg-canvas bg-grid text-ink py-10 px-6 md:px-12">
      {toastMsg && (
        <div className="fixed bottom-6 right-6 z-50 px-4 py-2.5 rounded-xl bg-ink text-surface-1 text-xs font-medium shadow-float">
          {toastMsg}
        </div>
      )}

      <div className="max-w-[1400px] mx-auto">
        {/* Top Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-surface-1 border border-border text-sm font-medium hover:border-border-hover transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Về trang chủ</span>
          </Link>

          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              href="/freelance"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-surface-1 border border-border text-xs sm:text-sm font-medium hover:border-pink-500/40 transition-colors"
            >
              <Award className="w-4 h-4 text-pink-500" />
              <span>Trang Freelance</span>
            </Link>
            <Link
              href="/admin"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-ink text-surface-1 text-xs sm:text-sm font-semibold hover:opacity-90 transition-opacity"
            >
              <Settings className="w-4 h-4" />
              <span>{isAdmin ? 'Mở Admin CRUD' : 'Đăng nhập quản lý'}</span>
            </Link>
          </div>
        </div>

        {/* Header */}
        <div className="mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-pink-500/10 border border-pink-500/20 text-pink-600 dark:text-pink-400 font-mono text-xs font-semibold mb-3">
            <Layers className="w-3.5 h-3.5" />
            <span>Kho Dự Án Tổng Hợp ({projects.length})</span>
          </div>
          <h1 className="font-sans font-bold text-3xl sm:text-4xl md:text-5xl tracking-tight text-ink">
            Tất cả dự án đã phát triển
          </h1>
          <p className="text-sm sm:text-base text-ink-muted mt-2 max-w-2xl">
            {isAdmin
              ? 'Bạn đang ở chế độ quản trị: bật/tắt nhanh nơi hiển thị từng dự án trên Trang chủ và Freelance ngay trên từng thẻ.'
              : 'Danh sách toàn bộ sản phẩm, hệ thống web full-stack và case study kỹ thuật.'}
          </p>
        </div>

        {/* Filters & Search */}
        <div className="rounded-2xl bg-surface-1 border border-border p-4 mb-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4 shadow-sm">
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-ink text-surface-1'
                    : 'bg-surface-2 text-ink-muted hover:text-ink border border-border'
                }`}
              >
                {cat}
              </button>
            ))}

            <span className="h-4 w-px bg-border mx-1 hidden sm:inline-block" />

            {(
              [
                { id: 'all', label: 'Mọi vị trí' },
                { id: 'home', label: 'Hiển thị Trang chủ' },
                { id: 'freelance', label: 'Hiển thị Freelance' },
              ] as const
            ).map((f) => (
              <button
                key={f.id}
                onClick={() => setPlacementFilter(f.id)}
                className={`px-3 py-1.5 rounded-full text-xs font-mono transition-colors cursor-pointer ${
                  placementFilter === f.id
                    ? 'bg-pink-500 text-white'
                    : 'bg-surface-2 text-ink-muted hover:text-ink border border-border'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="w-4 h-4 text-ink-subtle absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Tìm tên dự án, tech stack..."
              className="w-full pl-9 pr-3.5 py-2 rounded-xl bg-surface-2 border border-border text-xs sm:text-sm text-ink focus:outline-none focus:border-pink-500"
            />
          </div>
        </div>

        {/* Project Cards Grid */}
        {visibleProjects.length === 0 ? (
          <div className="rounded-3xl bg-surface-1 border border-border p-12 text-center">
            <p className="text-sm text-ink-muted">Không tìm thấy dự án nào phù hợp với bộ lọc.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleProjects.map((proj, idx) => {
              const onHome = proj.show_on_home !== false;
              const onFreelance = !!proj.show_on_freelance;
              const isHidden = !!proj.hidden;

              return (
                <article
                  key={proj._id || idx}
                  className={`rounded-3xl bg-surface-1 border border-border overflow-hidden shadow-float flex flex-col transition-all hover:border-pink-400/50 ${
                    isHidden ? 'opacity-65' : ''
                  }`}
                >
                  {/* Cover */}
                  <div className="relative h-52 bg-surface-2 overflow-hidden">
                    {proj.image_url ? (
                      <Image
                        src={proj.image_url}
                        alt={proj.title}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-cover object-top"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-xs font-mono text-ink-subtle">
                        No preview
                      </div>
                    )}
                    <div className="absolute top-3 left-3 flex items-center gap-1.5">
                      <span className="px-2.5 py-1 rounded-full bg-black/65 backdrop-blur-sm text-white font-mono text-[10px] font-bold">
                        {proj.year || '2026'}
                      </span>
                      {proj.category && (
                        <span className="px-2.5 py-1 rounded-full bg-pink-500/90 text-white font-mono text-[10px] font-bold">
                          {proj.category}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Body */}
                  <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-1.5 mb-2.5">
                        {onHome && !isHidden && (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 font-mono text-[10px] font-semibold">
                            <Home className="w-3 h-3" />
                            <span>Trang chủ</span>
                          </span>
                        )}
                        {onFreelance && !isHidden && (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-pink-500/10 text-pink-600 dark:text-pink-300 font-mono text-[10px] font-semibold">
                            <Award className="w-3 h-3" />
                            <span>Freelance</span>
                          </span>
                        )}
                        {isHidden && (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-slate-500/15 text-slate-500 font-mono text-[10px] font-semibold">
                            <EyeOff className="w-3 h-3" />
                            <span>Đang ẩn</span>
                          </span>
                        )}
                      </div>

                      <h2 className="font-sans font-bold text-lg text-ink leading-snug mb-2">
                        {proj.title}
                      </h2>
                      <p className="text-xs sm:text-sm text-ink-muted leading-relaxed line-clamp-3 mb-4">
                        {proj.description}
                      </p>

                      <div className="flex flex-wrap gap-1.5 mb-3">
                        {(proj.tech_stack || []).slice(0, 6).map((t) => (
                          <span
                            key={t}
                            className="px-2 py-0.5 rounded-full bg-surface-2 border border-border font-mono text-[10px] text-ink-muted"
                          >
                            {t}
                          </span>
                        ))}
                      </div>

                      {proj.metrics && proj.metrics.length > 0 && (
                        <div className="space-y-1 border-t border-border pt-3">
                          {proj.metrics.slice(0, 2).map((m, mIdx) => (
                            <p
                              key={mIdx}
                              className="text-[11px] font-mono text-ink-muted flex items-start gap-1.5"
                            >
                              <CheckCircle2 className="w-3.5 h-3.5 text-pink-500 shrink-0 mt-0.5" />
                              <span>{m}</span>
                            </p>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Actions & Admin Toggles */}
                    <div className="pt-3 border-t border-border flex flex-col gap-3">
                      {isAdmin && (
                        <div className="flex flex-wrap items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => toggleFlag(proj, 'show_on_home')}
                            className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold flex items-center gap-1 transition-colors cursor-pointer ${
                              onHome
                                ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30'
                                : 'bg-surface-2 text-ink-subtle border border-border'
                            }`}
                          >
                            <Home className="w-3 h-3" />
                            <span>Trang chủ</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => toggleFlag(proj, 'show_on_freelance')}
                            className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold flex items-center gap-1 transition-colors cursor-pointer ${
                              onFreelance
                                ? 'bg-pink-500/15 text-pink-600 dark:text-pink-300 border border-pink-500/30'
                                : 'bg-surface-2 text-ink-subtle border border-border'
                            }`}
                          >
                            <Award className="w-3 h-3" />
                            <span>Freelance</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => toggleFlag(proj, 'hidden')}
                            className="px-2.5 py-1 rounded-lg text-[11px] font-semibold flex items-center gap-1 bg-surface-2 text-ink-muted border border-border hover:text-ink cursor-pointer"
                          >
                            {isHidden ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                            <span>{isHidden ? 'Hiện' : 'Ẩn'}</span>
                          </button>
                        </div>
                      )}

                      <div className="flex items-center justify-between gap-3">
                        {proj.live_demo ? (
                          <a
                            href={proj.live_demo}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-pink-600 dark:text-pink-400 hover:underline"
                          >
                            <span>Xem Live Demo</span>
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        ) : (
                          <span className="text-xs text-ink-subtle">Nội bộ</span>
                        )}

                        {proj.github_link && (
                          <a
                            href={proj.github_link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs font-mono text-ink-muted hover:text-ink"
                          >
                            <Code2 className="w-3.5 h-3.5" />
                            <span>GitHub</span>
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
