'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowUpRight, Code2, Cpu, MapPin, Sparkles, Zap } from 'lucide-react';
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
    <section
      id="about"
      className="snap-start relative min-h-[100dvh] md:h-dvh flex flex-col justify-center py-12 md:py-0 bg-surface-1 bg-grid overflow-x-hidden md:overflow-hidden"
    >
      {/* Subtle Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 -left-40 -translate-y-1/2 w-[420px] h-[420px] rounded-full bg-pink-500/10 blur-3xl"
      />

      <div className="max-w-[1400px] mx-auto px-6 md:px-12 w-full relative z-10">
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          viewport={{ once: true, margin: '-60px' }}
        >
          {/* Left Column (5 cols): Editorial Bio & CTA */}
          <div className="lg:col-span-5 space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-pink-500/10 border border-pink-500/20 text-pink-600 dark:text-pink-400 font-mono text-[11px] uppercase tracking-wider font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-pink-500" />
              <span>{aboutSubtitle}</span>
            </div>

            <h2 className="font-sans font-bold text-2xl sm:text-3xl xl:text-4xl text-ink tracking-tight leading-[1.18]">
              {aboutHeadline &&
              aboutHeadline !== 'Kỹ thuật chuẩn xác, tập trung vào trải nghiệm thực tế.' ? (
                <span>{aboutHeadline}</span>
              ) : (
                <>
                  Kỹ thuật chuẩn xác,
                  <br />
                  tập trung vào{' '}
                  <span className="bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">
                    trải nghiệm thực tế
                  </span>
                  .
                </>
              )}
            </h2>

            <div className="space-y-3 text-xs sm:text-sm text-ink-muted leading-relaxed font-sans">
              <p className="text-ink/90">{about1}</p>
              {about2 && (
                <p className="pl-3.5 border-l-2 border-pink-500/40">{about2}</p>
              )}
            </div>

            {/* Action Row */}
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <Link
                href="/resume"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-ink text-surface-1 text-xs sm:text-sm font-semibold hover:opacity-90 shadow-sm transition-all"
              >
                <span>Xem Hồ sơ / CV</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <Link
                href="/project"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-surface-2 border border-border hover:border-pink-500/40 text-xs sm:text-sm font-medium text-ink transition-colors"
              >
                <span>Kho dự án</span>
              </Link>
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-emerald-700 dark:text-emerald-300 border border-emerald-500/30 bg-emerald-500/10 rounded-full px-3 py-1.5 font-bold">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <span>Sẵn sàng hợp tác</span>
              </span>
            </div>
          </div>

          {/* Right Column (7 cols): 4-Card Bento Showcase */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-3.5">
            {/* Bento 1: Portrait Card */}
            <div className="sm:col-span-7 relative rounded-3xl overflow-hidden bg-surface-2 border border-border shadow-float min-h-[190px] sm:min-h-[210px] group">
              <Image
                src={avatarUrl}
                alt={`Chân dung ${name}`}
                fill
                sizes="(max-width: 1024px) 100vw, 35vw"
                className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
              <div className="absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/55 backdrop-blur-md border border-white/15">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span className="font-mono text-[10px] text-white font-semibold">
                  Open to Work
                </span>
              </div>
              <div className="absolute bottom-3.5 left-4 right-4 text-white">
                <p className="font-sans font-bold text-base sm:text-lg leading-tight">
                  {name}
                </p>
                <p className="font-mono text-[11px] text-white/80 mt-0.5 truncate">
                  {title}
                </p>
                <p className="font-mono text-[10px] text-white/70 flex items-center gap-1 mt-1">
                  <MapPin className="w-3 h-3 text-pink-400 shrink-0" />
                  <span className="truncate">{location}</span>
                </p>
              </div>
            </div>

            {/* Bento 2: 2 Stat Cards */}
            <div className="sm:col-span-5 grid grid-cols-2 sm:grid-cols-1 gap-3 sm:gap-3.5">
              <div className="rounded-3xl bg-surface-2/90 border border-border p-4 flex flex-col justify-between hover:border-pink-500/40 transition-colors shadow-sm">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-ink-subtle font-semibold">
                    Kinh nghiệm
                  </span>
                  <Sparkles className="w-4 h-4 text-pink-500" />
                </div>
                <div className="mt-2">
                  <p className="font-sans font-black text-2xl sm:text-3xl text-ink leading-none">
                    3+ <span className="text-sm font-bold text-pink-500">Năm</span>
                  </p>
                  <p className="text-[11px] text-ink-muted mt-1">
                    Full Stack &amp; E-Commerce
                  </p>
                </div>
              </div>

              <div className="rounded-3xl bg-surface-2/90 border border-border p-4 flex flex-col justify-between hover:border-emerald-500/40 transition-colors shadow-sm">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-ink-subtle font-semibold">
                    Hiệu năng
                  </span>
                  <Zap className="w-4 h-4 text-emerald-500" />
                </div>
                <div className="mt-2">
                  <p className="font-sans font-black text-2xl sm:text-3xl text-ink leading-none">
                    95+ <span className="text-sm font-bold text-emerald-500">Pts</span>
                  </p>
                  <p className="text-[11px] text-ink-muted mt-1">
                    Lighthouse &amp; Web Vitals
                  </p>
                </div>
              </div>
            </div>

            {/* Bento 3: Core Skills Card */}
            <div className="sm:col-span-6 rounded-3xl bg-surface-2/75 border border-border p-4 flex flex-col justify-between shadow-sm">
              <div className="flex items-center justify-between mb-2.5">
                <span className="font-mono text-[10px] text-ink-muted uppercase tracking-wider font-bold">
                  Kỹ năng cốt lõi
                </span>
                <Code2 className="w-3.5 h-3.5 text-pink-500" />
              </div>
              <div className="flex flex-wrap gap-1.5">
                {skills.slice(0, 12).map((s) => (
                  <span
                    key={s}
                    className="font-mono text-[10px] sm:text-[11px] text-ink bg-surface-1 border border-border px-2.5 py-1 rounded-full font-medium hover:border-pink-500 hover:text-pink-500 transition-colors"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>

            {/* Bento 4: Tech Platforms Card */}
            <div className="sm:col-span-6 rounded-3xl bg-surface-2/75 border border-border p-4 flex flex-col justify-between shadow-sm">
              <div className="flex items-center justify-between mb-2.5">
                <span className="font-mono text-[10px] text-ink-muted uppercase tracking-wider font-bold">
                  Nền tảng chuyên môn
                </span>
                <Cpu className="w-3.5 h-3.5 text-purple-500" />
              </div>
              <div className="grid grid-cols-3 gap-2">
                {displayBrands.slice(0, 9).map((b) => (
                  <div
                    key={b.name}
                    className="group flex flex-col items-center justify-center p-2 rounded-xl bg-surface-1 border border-border hover:border-pink-500 transition-all duration-200 hover:-translate-y-0.5"
                  >
                    <Image
                      src={b.logo_url}
                      alt={b.name}
                      width={20}
                      height={20}
                      className="object-contain transition-transform duration-200 group-hover:scale-110 mb-1"
                    />
                    <span className="font-mono text-[10px] text-ink font-semibold truncate max-w-full">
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
