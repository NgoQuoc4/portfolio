'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Sparkles, Zap, MapPin } from 'lucide-react';
import type { BrandItem } from '@/lib/types';
import { defaultProfile } from '@/lib/defaults';


interface AboutSectionProps {
  name?: string;
  title?: string;
  location?: string;
  aboutSubtitle?: string;
  aboutHeadline?: string;
  about1?: string;
  about2?: string;
  skills?: string[];
  brands?: BrandItem[];
  avatarUrl?: string;
}

const defaultBrands: BrandItem[] = defaultProfile.brand_logos ?? [];

export const AboutSection: React.FC<AboutSectionProps> = ({
  name = 'Ngô Chí Quốc',
  title = 'Lập trình viên Full Stack & Front End',
  location = 'Hồ Chí Minh, Việt Nam',
  aboutSubtitle = 'Về Lập Trình Viên',
  aboutHeadline = 'Kỹ thuật chuẩn xác, tập trung vào trải nghiệm thực tế.',
  about1 = 'Là một nhà phát triển Full Stack tận tâm, luôn cam kết mang lại kết quả tốt nhất, tôi sở hữu kỹ năng nâng cao trong việc triển khai các công nghệ tiên tiến như ReactJS, NextJS, NestJS, ExpressJS. Tôi chuyên xây dựng các sản phẩm chất lượng cao, hướng đến người dùng và chuyển đổi các thiết kế thành trải nghiệm kỹ thuật số liền mạch.',
  about2 = 'Ngoài Full Stack, tôi còn có chuyên môn vững chắc về Vanilla JavaScript, Liquid (Shopify) và Handlebars (BigCommerce), cho phép tôi phát triển và tùy chỉnh các nền tảng thương mại điện tử một cách hiệu quả, tối ưu hóa hiệu suất và tạo ra các giải pháp front-end linh hoạt, có khả năng mở rộng.',
  skills = [
    'ReactJS',
    'NextJS',
    'TypeScript',
    'NestJS',
    'NodeJS',
    'ExpressJS',
    'Prisma ORM',
    'MongoDB',
    'MySQL',
    'TailwindCSS',
    'Redux Toolkit',
    'TanStack React Query',
    'Ant Design',
    'Zod',
    'JWT',
    'RESTful APIs',
  ],
  brands = defaultBrands,
  avatarUrl = 'https://res.cloudinary.com/dguad3xyf/image/upload/v1776242078/MeUJ0ogEM8MjZvYWfSb9_665822b791856_cvtpl_yljpfv.jpg',
}) => {
  const displayBrands = brands && brands.length > 0 ? brands : defaultBrands;
  return (
    <section id="about" className="snap-start relative min-h-[100dvh] md:h-dvh flex flex-col justify-center py-10 md:py-0 bg-surface-1 overflow-x-hidden md:overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 w-full">
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-14 items-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          viewport={{ once: true, margin: '-60px' }}
        >
          {/* Left Column: Bio & Philosophy */}
          <div className="space-y-3.5 sm:space-y-4 lg:space-y-5">
            <div className="flex items-center gap-3.5">
              <Image
                src={avatarUrl}
                alt={`Ảnh đại diện ${name}`}
                width={52}
                height={52}
                className="rounded-full object-cover border-2 border-pink-500 shadow-sm ring-2 ring-pink-500/15 shrink-0"
              />
              <div>
                <p className="font-mono text-[11px] text-pink-500 uppercase tracking-wider font-semibold">
                  {aboutSubtitle}
                </p>
                <p className="font-sans font-bold text-base sm:text-lg text-ink leading-tight">
                  {name}
                </p>
                <p className="font-mono text-[11px] text-ink-muted">
                  {title} · {location}
                </p>
              </div>
            </div>

            <h2 className="font-sans font-bold text-2xl sm:text-3xl lg:text-4xl text-ink tracking-tight leading-snug">
              {aboutHeadline && aboutHeadline !== 'Kỹ thuật chuẩn xác, tập trung vào trải nghiệm thực tế.' ? (
                <span>{aboutHeadline}</span>
              ) : (
                <>
                  Kỹ thuật chuẩn xác,<br />
                  tập trung vào{' '}
                  <span className="text-pink-500 font-bold">
                    trải nghiệm thực tế
                  </span>.
                </>
              )}
            </h2>

            <div className="space-y-2 text-xs sm:text-sm text-ink/90 leading-relaxed font-sans">
              <p>
                {about1}
              </p>
              <p>
                {about2}
              </p>
            </div>

            {/* Skills Pills */}
            <div className="pt-1">
              <p className="font-mono text-[11px] text-ink-muted uppercase tracking-wider mb-2 font-bold">
                Kỹ năng &amp; Công nghệ chính
              </p>
              <div className="flex flex-wrap gap-1.5 sm:gap-2">
                {skills.map((s) => (
                  <span
                    key={s}
                    className="font-mono text-[11px] sm:text-xs text-ink bg-surface-2 border border-border px-2.5 sm:px-3 py-1 rounded-full font-medium shadow-2xs hover:border-pink-500 hover:text-pink-500 transition-colors"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-1.5 flex flex-wrap items-center gap-2.5">
              <a
                href="/resume"
                className="inline-flex items-center px-5 py-2.5 rounded-full bg-ink text-surface-1 text-xs sm:text-sm font-semibold hover:opacity-90 shadow-sm transition-all"
              >
                Xem chi tiết Hồ sơ / CV
              </a>
              <span className="font-mono text-[10px] uppercase tracking-wider text-emerald-700 dark:text-emerald-300 border border-emerald-500/40 bg-emerald-500/15 rounded-full px-2.5 py-1 font-bold">
                Sẵn sàng nhận dự án mới
              </span>
            </div>
          </div>

          {/* Right Column: Bento Grid (Portrait + Highlights + Tech Logos) */}
          <div className="space-y-3 sm:space-y-3.5">
            {/* Top Bento Row: Portrait Card + 2 Stat Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-3.5">
              {/* Portrait / Identity Bento Card */}
              <div className="sm:col-span-7 relative rounded-2xl overflow-hidden bg-surface-2 border border-border shadow-sm min-h-[170px] sm:min-h-[185px] group">
                <Image
                  src={avatarUrl}
                  alt={`Chân dung ${name}`}
                  fill
                  sizes="(max-width: 768px) 100vw, 35vw"
                  className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
                <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/55 backdrop-blur-md border border-white/15">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="font-mono text-[10px] text-white font-semibold">
                    Open to Work
                  </span>
                </div>
                <div className="absolute bottom-3 left-3.5 right-3.5 text-white">
                  <p className="font-sans font-bold text-sm sm:text-base leading-tight">
                    {name}
                  </p>
                  <p className="font-mono text-[10px] text-white/80 flex items-center gap-1 mt-0.5">
                    <MapPin className="w-3 h-3 text-pink-400 shrink-0" />
                    <span className="truncate">{location}</span>
                  </p>
                </div>
              </div>

              {/* Right 2 Stat Bento Cards */}
              <div className="sm:col-span-5 grid grid-cols-2 sm:grid-cols-1 gap-3 sm:gap-3.5">
                <div className="rounded-2xl bg-surface-2 border border-border p-3.5 sm:p-4 flex flex-col justify-between hover:border-pink-500/40 transition-colors">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-ink-subtle font-semibold">
                      Kinh nghiệm
                    </span>
                    <Sparkles className="w-3.5 h-3.5 text-pink-500" />
                  </div>
                  <div className="mt-2">
                    <p className="font-sans font-black text-2xl text-ink leading-none">
                      3+ <span className="text-sm font-bold text-pink-500">Năm</span>
                    </p>
                    <p className="text-[11px] text-ink-muted mt-1">
                      Full Stack &amp; E-Commerce
                    </p>
                  </div>
                </div>

                <div className="rounded-2xl bg-surface-2 border border-border p-3.5 sm:p-4 flex flex-col justify-between hover:border-pink-500/40 transition-colors">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-ink-subtle font-semibold">
                      Hiệu năng
                    </span>
                    <Zap className="w-3.5 h-3.5 text-emerald-500" />
                  </div>
                  <div className="mt-2">
                    <p className="font-sans font-black text-2xl text-ink leading-none">
                      95+ <span className="text-sm font-bold text-emerald-500">Pts</span>
                    </p>
                    <p className="text-[11px] text-ink-muted mt-1">
                      Lighthouse &amp; Web Vitals
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Bento Card: Tech Logos Grid */}
            <div className="rounded-2xl bg-surface-2/60 border border-border p-3.5 sm:p-4">
              <p className="font-mono text-[10px] text-ink-muted uppercase tracking-wider mb-2.5 font-bold">
                Công nghệ &amp; Nền tảng chuyên môn
              </p>
              <div className="grid grid-cols-3 gap-2 sm:gap-2.5">
                {displayBrands.map((b) => (
                  <div
                    key={b.name}
                    className="group flex items-center gap-2 px-2.5 py-2 rounded-xl bg-surface-1 border border-border hover:border-pink-500 transition-all duration-200 hover:-translate-y-0.5 shadow-2xs"
                  >
                    <Image
                      src={b.logo_url}
                      alt={b.name}
                      width={22}
                      height={22}
                      className="object-contain shrink-0 transition-transform duration-200 group-hover:scale-110"
                    />
                    <span className="font-mono text-[11px] text-ink font-semibold truncate">
                      {b.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

