'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Check, Mail, MapPin, Phone, Send } from 'lucide-react';
import api from '../lib/api';

interface FooterProps {
  name?: string;
  title?: string;
  email?: string;
  phone?: string;
  location?: string;
  footerBrandText?: string;
  copyrightText?: string;
  footerStatus?: string;
  githubLink?: string;
  linkedinLink?: string;
  twitterLink?: string;
  facebookLink?: string;
}

export const Footer: React.FC<FooterProps> = ({
  name = 'Ngô Chí Quốc',
  title = 'Lập trình viên Full Stack & Front End',
  email = 'ngochiquoc140@gmail.com',
  phone = '0789898100',
  location = 'Hồ Chí Minh, Việt Nam',
  footerBrandText = 'NGO CHI QUOC',
  copyrightText = '© 2026 Ngô Chí Quốc. Bảo lưu mọi quyền.',
  footerStatus = 'Làm việc toàn cầu / Remote',
  githubLink = 'https://github.com/NgoQuoc4',
  linkedinLink = 'https://linkedin.com',
  twitterLink = 'https://x.com',
  facebookLink = 'https://facebook.com',
}) => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;

    setSubmitting(true);
    try {
      fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: 'Người Đăng Ký Bản Tin',
          email: newsletterEmail,
          message: 'Đăng ký nhận thông tin cập nhật dự án mới và bài viết kỹ thuật từ Portfolio.',
        }),
      }).catch(() => {});

      await api.post('/messages', {
        name: 'Người đăng ký nhận bản tin',
        email: newsletterEmail,
        message: 'Đăng ký nhận bản tin cập nhật',
      }).catch(() => {});

      setSubscribed(true);
      setNewsletterEmail('');
    } catch {
      setSubscribed(true);
      setNewsletterEmail('');
    } finally {
      setSubmitting(false);
      setTimeout(() => setSubscribed(false), 4000);
    }
  };

  const bigDisplayText = (footerBrandText || name || 'NGO CHI QUOC').toUpperCase();
  const initialLetter = (name || 'Q').trim().charAt(0).toUpperCase();

  return (
    <footer
      id="footer"
      className="snap-start relative bg-canvas bg-grid text-ink flex flex-col justify-between pt-14 md:pt-20 pb-24 md:pb-24 overflow-hidden border-t border-border transition-colors duration-300"
    >
      {/* Ambient Pink/Purple Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-48 left-1/2 -translate-x-1/2 w-[900px] h-[420px] rounded-full opacity-70"
        style={{
          background:
            'radial-gradient(circle, rgba(244, 114, 182, 0.16) 0%, rgba(168, 85, 247, 0.08) 45%, transparent 72%)',
          filter: 'blur(64px)',
        }}
      />

      <div className="max-w-[1400px] mx-auto px-6 md:px-12 w-full relative z-10 flex flex-col gap-8 md:gap-10">
        {/* Main Elevated Card */}
        <div className="rounded-3xl bg-surface-1/85 backdrop-blur-md border border-border shadow-float p-6 sm:p-8 lg:p-10">
          <div className="flex flex-col lg:flex-row justify-between items-start gap-10 lg:gap-14">
            {/* Left Column: Brand + Newsletter */}
            <div className="w-full lg:max-w-md flex flex-col gap-6">
              <a href="#home" className="inline-flex items-center gap-3.5 group w-fit">
                <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-pink-500 to-purple-500 flex items-center justify-center text-white font-black text-lg shadow-sm group-hover:scale-105 group-hover:rotate-3 transition-transform">
                  {initialLetter}
                </div>
                <div className="flex flex-col">
                  <span className="font-sans font-extrabold text-xl md:text-2xl tracking-tight text-ink leading-tight">
                    {name.toUpperCase()}
                  </span>
                  <span className="font-mono text-[11px] text-ink-muted uppercase tracking-wider mt-0.5">
                    {title}
                  </span>
                </div>
              </a>

              <div className="rounded-2xl bg-surface-2/70 border border-border p-4 sm:p-5 flex flex-col gap-3">
                <div>
                  <p className="font-sans font-bold text-sm md:text-base text-ink">
                    Bản tin cập nhật
                  </p>
                  <p className="text-xs text-ink-muted leading-relaxed mt-1">
                    Nhận thông báo về các dự án mới nhất, case study và bài viết kỹ thuật thực chiến.
                  </p>
                </div>

                <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2">
                  <label htmlFor="newsletter-email" className="sr-only">
                    Địa chỉ email
                  </label>
                  <input
                    id="newsletter-email"
                    type="email"
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder={email}
                    required
                    disabled={submitting || subscribed}
                    className="flex-1 px-3.5 py-2.5 rounded-xl bg-surface-1 border border-border focus:border-pink-500 dark:focus:border-pink-400 text-ink text-xs md:text-sm outline-none transition-all placeholder:text-ink-subtle disabled:opacity-60"
                  />
                  <button
                    type="submit"
                    disabled={submitting || subscribed}
                    className="px-4 py-2.5 rounded-xl bg-ink text-surface-1 font-semibold text-xs md:text-sm hover:opacity-90 active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-75 shrink-0"
                  >
                    {subscribed ? (
                      <>
                        <Check className="w-4 h-4 text-emerald-500" />
                        <span>Đã đăng ký</span>
                      </>
                    ) : submitting ? (
                      <span>Đang gửi...</span>
                    ) : (
                      <>
                        <span>Đăng ký</span>
                        <Send className="w-3.5 h-3.5" />
                      </>
                    )}
                  </button>
                </form>
              </div>
            </div>

            {/* Right Column: 3 Navigation Columns */}
            <div className="w-full lg:flex-1 grid grid-cols-2 sm:grid-cols-3 gap-8 lg:gap-10">
              {/* Navigation */}
              <div className="flex flex-col gap-3">
                <p className="font-mono text-[11px] uppercase tracking-widest text-ink-subtle font-semibold">
                  Điều hướng
                </p>
                <ul className="flex flex-col gap-2.5 text-sm">
                  <li>
                    <a
                      href="#home"
                      className="text-ink-muted hover:text-pink-500 dark:hover:text-pink-400 transition-colors inline-block hover:translate-x-1 duration-200"
                    >
                      Trang chủ
                    </a>
                  </li>
                  <li>
                    <a
                      href="#about"
                      className="text-ink-muted hover:text-pink-500 dark:hover:text-pink-400 transition-colors inline-block hover:translate-x-1 duration-200"
                    >
                      Giới thiệu
                    </a>
                  </li>
                  <li>
                    <a
                      href="#work"
                      className="text-ink-muted hover:text-pink-500 dark:hover:text-pink-400 transition-colors inline-block hover:translate-x-1 duration-200"
                    >
                      Dự án chọn lọc
                    </a>
                  </li>
                  <li>
                    <a
                      href="#experience"
                      className="text-ink-muted hover:text-pink-500 dark:hover:text-pink-400 transition-colors inline-block hover:translate-x-1 duration-200"
                    >
                      Kinh nghiệm
                    </a>
                  </li>
                  <li>
                    <Link
                      href="/resume"
                      className="text-ink-muted hover:text-pink-500 dark:hover:text-pink-400 transition-colors inline-block hover:translate-x-1 duration-200"
                    >
                      Hồ sơ CV
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/freelance"
                      className="text-ink hover:text-pink-500 dark:hover:text-pink-400 transition-colors inline-flex items-center gap-1.5 hover:translate-x-1 duration-200 font-semibold"
                    >
                      <span>Freelance</span>
                      <span className="text-[10px] font-mono px-1.5 py-0.5 rounded-md bg-pink-500/15 text-pink-600 dark:text-pink-300 font-bold">
                        Mới
                      </span>
                    </Link>
                  </li>
                </ul>
              </div>

              {/* Social */}
              <div className="flex flex-col gap-3">
                <p className="font-mono text-[11px] uppercase tracking-widest text-ink-subtle font-semibold">
                  Mạng xã hội
                </p>
                <ul className="flex flex-col gap-2.5 text-sm">
                  {githubLink && (
                    <li>
                      <a
                        href={githubLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-ink-muted hover:text-pink-500 dark:hover:text-pink-400 transition-colors inline-flex items-center gap-1.5 hover:translate-x-1 duration-200"
                      >
                        <span>GitHub</span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-ink-subtle" />
                      </a>
                    </li>
                  )}
                  {linkedinLink && (
                    <li>
                      <a
                        href={linkedinLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-ink-muted hover:text-pink-500 dark:hover:text-pink-400 transition-colors inline-flex items-center gap-1.5 hover:translate-x-1 duration-200"
                      >
                        <span>LinkedIn</span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-ink-subtle" />
                      </a>
                    </li>
                  )}
                  {twitterLink && (
                    <li>
                      <a
                        href={twitterLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-ink-muted hover:text-pink-500 dark:hover:text-pink-400 transition-colors inline-flex items-center gap-1.5 hover:translate-x-1 duration-200"
                      >
                        <span>Twitter / X</span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-ink-subtle" />
                      </a>
                    </li>
                  )}
                  {facebookLink && (
                    <li>
                      <a
                        href={facebookLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-ink-muted hover:text-pink-500 dark:hover:text-pink-400 transition-colors inline-flex items-center gap-1.5 hover:translate-x-1 duration-200"
                      >
                        <span>Facebook</span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-ink-subtle" />
                      </a>
                    </li>
                  )}
                </ul>
              </div>

              {/* Location & Availability */}
              <div className="flex flex-col gap-3 col-span-2 sm:col-span-1">
                <p className="font-mono text-[11px] uppercase tracking-widest text-ink-subtle font-semibold">
                  Vị trí & Trạng thái
                </p>
                <div className="inline-flex items-start gap-2 text-sm text-ink-muted leading-relaxed">
                  <MapPin className="w-4 h-4 text-pink-500 shrink-0 mt-0.5" />
                  <span>{location}</span>
                </div>
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 w-fit">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="font-mono text-[11px] text-emerald-700 dark:text-emerald-300 font-semibold">
                    {footerStatus}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Bar inside Card */}
          <div className="border-t border-border mt-8 pt-5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <p className="text-xs text-ink-muted font-sans">{copyrightText}</p>

            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={`mailto:${email}`}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface-2 border border-border hover:border-pink-500/50 text-xs font-medium text-ink transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-pink-500" />
                <span>{email}</span>
              </a>
              {phone && (
                <a
                  href={`tel:${phone}`}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface-2 border border-border hover:border-pink-500/50 text-xs font-mono text-ink-muted hover:text-ink transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-pink-500" />
                  <span>{phone}</span>
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Giant Brand Wordmark */}
        <div className="w-full overflow-hidden flex items-center justify-center select-none pointer-events-none pt-2">
          <p
            aria-hidden="true"
            className="font-sans font-black uppercase tracking-tighter text-center leading-none whitespace-nowrap bg-gradient-to-b from-ink/90 via-ink/60 to-ink/10 bg-clip-text text-transparent"
            style={{ fontSize: 'clamp(2.25rem, 9.5vw, 8.25rem)' }}
          >
            {bigDisplayText}
          </p>
        </div>
      </div>
    </footer>
  );
};
