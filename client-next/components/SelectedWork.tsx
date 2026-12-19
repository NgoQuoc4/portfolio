'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ExternalLink, CheckCircle2, ArrowRight } from 'lucide-react';
import type { ProjectItem } from '@/lib/types';
import { defaultProjects } from '@/lib/defaults';

export type { ProjectItem };

interface SelectedWorkProps {
  projects?: ProjectItem[];
  projectCategories?: string[];
  sectionSubtitle?: string;
  sectionHeadline?: string;
}

export const SelectedWork: React.FC<SelectedWorkProps> = ({
  projects = [],
  projectCategories,
  sectionSubtitle = 'Dự Án Chọn Lọc',
  sectionHeadline = 'Các sản phẩm đã phát triển',
}) => {
  const rawProjects = projects.length > 0 ? projects : defaultProjects;
  const displayProjects = rawProjects.filter((p) => p.hidden !== true && p.show_on_home !== false);
  const [selectedFilter, setSelectedFilter] = useState('Tất cả');

  // Dynamically derive category filter tabs
  const categorySet = new Set<string>();
  if (projectCategories && projectCategories.length > 0) {
    projectCategories.forEach((c) => c && categorySet.add(c));
  } else {
    ['0 → 1', 'Tăng trưởng', 'Nghiên cứu'].forEach((c) => categorySet.add(c));
  }
  // Include existing project categories if any
  displayProjects.forEach((p) => {
    if (p.category) categorySet.add(p.category);
  });

  const categories = ['Tất cả', ...Array.from(categorySet)];

  const filtered =
    selectedFilter === 'Tất cả'
      ? displayProjects
      : displayProjects.filter((p) => (p.category || '0 → 1') === selectedFilter);

  return (
    <section id="work" className="snap-start relative z-10 min-h-dvh md:h-dvh flex flex-col bg-canvas overflow-x-hidden md:overflow-hidden">
      {/* 1. Header (Compact responsive height on laptop/desktop) */}
      <div className="shrink-0 bg-canvas flex items-end pt-6 md:pt-0 md:h-[155px] lg:h-[175px]">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 w-full pb-3 md:pb-4">
          <p className="font-mono text-[11px] text-pink-500 uppercase tracking-wider mb-1 font-semibold">
            {sectionSubtitle}
          </p>
          <h2 className="font-sans font-semibold text-2xl sm:text-3xl lg:text-4xl text-ink tracking-tight">
            {sectionHeadline}
          </h2>

          {/* Filter Pills */}
          <div role="group" aria-label="Bộ lọc danh mục dự án" className="flex flex-wrap items-center justify-between gap-2 mt-2.5 sm:mt-3">
            <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                aria-pressed={selectedFilter === cat}
                aria-label={`Lọc theo danh mục ${cat}`}
                onClick={() => setSelectedFilter(cat)}
                className={`font-mono text-xs uppercase tracking-widest px-3 py-1 rounded-full border transition-all cursor-pointer ${
                  selectedFilter === cat
                    ? 'bg-ink text-surface-1 border-ink font-semibold shadow-sm'
                    : 'text-ink-muted hover:text-ink border-border hover:border-border-hover bg-surface-1'
                }`}
              >
                {cat}
              </button>
            ))}
            </div>
            <Link
              href="/project"
              className="inline-flex items-center gap-1.5 font-mono text-xs text-pink-600 dark:text-pink-400 hover:underline font-semibold"
            >
              <span>Tất cả dự án</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>

      {/* 2. Scrollable Cards Slot Container */}
      <div
        className="md:flex-1 overflow-y-auto overflow-x-hidden pb-24 md:pb-0 [&::-webkit-scrollbar]:hidden"
        style={{ scrollbarWidth: 'none' }}
      >
        {filtered.map((proj, idx) => (
          <div
            key={proj._id || idx}
            className="snap-start w-full md:sticky md:top-0 md:h-[var(--slot-h)] mb-8 md:mb-0 md:flex md:flex-col md:justify-center"
            style={{
              '--slot-h': 'calc(100dvh - 170px)',
              zIndex: (idx + 1) * 10,
            } as React.CSSProperties}
          >
            <div
              className="max-w-[1400px] mx-auto w-full px-6 md:px-12 h-auto md:h-[var(--card-h)]"
              style={{
                '--card-h': 'min(calc(100dvh - 190px), 620px)',
              } as React.CSSProperties}
            >
              <div
                data-project-card="true"
                className="relative flex flex-col md:flex-row h-auto md:h-full rounded-3xl overflow-hidden bg-surface-1 border border-border shadow-float group transition-all duration-300 hover:border-pink-300 dark:hover:border-pink-900"
              >
                {/* Left Column: Mockup Image */}
                <div className="w-full md:w-1/2 h-60 sm:h-72 md:h-auto relative overflow-hidden bg-surface-2 shrink-0 group/image">
                  {proj.image_url ? (
                    <Image
                      src={proj.image_url}
                      alt={`Hình ảnh giao diện dự án ${proj.title} do Ngô Chí Quốc phát triển`}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover object-top transition-transform duration-700 ease-out group-hover/image:scale-105"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-surface-2">
                      <span className="font-mono text-ink-subtle text-sm">Xem trước dự án</span>
                    </div>
                  )}
                  <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-black/40 to-transparent pointer-events-none" />
                  <span className="absolute top-4 left-5 font-mono text-[10px] uppercase tracking-widest text-white font-bold bg-black/60 backdrop-blur-sm px-2.5 py-1 rounded-full">
                    {proj.year || '2025'}
                  </span>
                </div>

                {/* Right Column: Project Details */}
                <div className="w-full md:w-1/2 p-5 sm:p-6 md:p-6 lg:p-8 flex flex-col justify-center shrink-0">
                  {proj.brand_logo && (
                    <span className="font-mono text-xs uppercase tracking-wider text-pink-600 dark:text-pink-400 font-bold mb-2">
                      {proj.brand_logo}
                    </span>
                  )}

                  <h3 className="font-sans font-bold text-xl sm:text-2xl md:text-3xl text-ink tracking-tight mb-3 leading-tight">
                    {proj.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-ink-muted leading-relaxed mb-4 line-clamp-3">
                    {proj.description}
                  </p>

                  {/* Tech stack badges */}
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {proj.tech_stack.map((t) => (
                      <span
                        key={t}
                        className="font-mono text-[10px] uppercase tracking-wider text-slate-700 dark:text-slate-300 font-semibold bg-surface-2 px-2.5 py-1 rounded-full border border-border"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Metrics Bullet points */}
                  {proj.metrics && proj.metrics.length > 0 && (
                    <div className="space-y-1.5 mb-6 border-t border-border pt-3">
                      {proj.metrics.map((m, mIdx) => (
                        <p key={mIdx} className="font-mono text-xs text-slate-800 dark:text-slate-200 font-medium flex items-center gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-pink-500 shrink-0" />
                          <span>{m}</span>
                        </p>
                      ))}
                    </div>
                  )}

                  {/* Links */}
                  <div className="flex items-center gap-4 mt-auto">
                    {proj.live_demo && (
                      <a
                        href={proj.live_demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Trải nghiệm trực tiếp dự án ${proj.title}`}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-pink-600 dark:text-pink-400 hover:text-pink-500 font-mono uppercase tracking-wider transition-colors"
                      >
                        <span>Trải Nghiệm Trực Tiếp</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                    {proj.github_link && (
                      <a
                        href={proj.github_link}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Xem mã nguồn dự án ${proj.title} trên GitHub`}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink-muted hover:text-ink font-mono uppercase tracking-wider transition-colors"
                      >
                        <span>Mã Nguồn (GitHub)</span>
                        <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                          <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                        </svg>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
