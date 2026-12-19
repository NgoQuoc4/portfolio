'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import api from '@/lib/api';
import {
  defaultProfile,
  defaultProjects,
  defaultFreelanceJobs,
  defaultExperiences,
  defaultResume,
} from '@/lib/defaults';
import type {
  Profile,
  ProjectItem,
  Message,
  FreelanceJob,
  ExperienceItem,
  ResumeData,
} from '@/lib/types';
import {
  Sparkles,
  User,
  Briefcase,
  Building2,
  Share2,
  Globe,
  Award,
  FileText,
  Image as ImageIcon,
  MessageSquare,
  LayoutDashboard,
  ArrowRight,
  Home,
} from 'lucide-react';
import { ToastProvider, useToast } from '@/components/admin/Toast';
import { AdminAuth } from '@/components/admin/AdminAuth';
import { AdminSidebar } from '@/components/admin/AdminSidebar';
import { AdminHeader } from '@/components/admin/AdminHeader';
import { HeroTab } from '@/components/admin/tabs/HeroTab';
import { AboutTab } from '@/components/admin/tabs/AboutTab';
import { ProjectsTab } from '@/components/admin/tabs/ProjectsTab';
import { ExperienceTab } from '@/components/admin/tabs/ExperienceTab';
import { ContactTab } from '@/components/admin/tabs/ContactTab';
import { FooterTab } from '@/components/admin/tabs/FooterTab';
import { FreelanceTab } from '@/components/admin/tabs/FreelanceTab';
import { ResumeTab } from '@/components/admin/tabs/ResumeTab';
import { MediaTab } from '@/components/admin/tabs/MediaTab';
import { MessagesTab } from '@/components/admin/tabs/MessagesTab';
import type {
  AdminTabId,
  PageSectionGroup,
  NavItem,
  MediaResource,
} from '@/components/admin/types';

const PATH_TO_TAB: Record<string, AdminTabId> = {
  '/admin': 'overview',
  '/admin/hero': 'hero',
  '/admin/about': 'about',
  '/admin/project': 'projects',
  '/admin/experience': 'experience',
  '/admin/contact': 'contact',
  '/admin/footer': 'footer',
  '/admin/freelance': 'freelance',
  '/admin/resume': 'resume',
  '/admin/media': 'media',
  '/admin/messages': 'messages',
};

function AdminShellContent({ children }: { children?: React.ReactNode }) {
  const { showToast } = useToast();
  const pathname = usePathname();
  const activeTab: AdminTabId = PATH_TO_TAB[pathname?.replace(/\/$/, '') || '/admin'] || 'overview';

  // Authentication & Global Shell State
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [hasBackendToken, setHasBackendToken] = useState<boolean>(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(true);

  // Core Data
  const [profile, setProfile] = useState<Profile>(defaultProfile);
  const [projects, setProjects] = useState<ProjectItem[]>(defaultProjects);
  const [freelanceJobs, setFreelanceJobs] = useState<FreelanceJob[]>(defaultFreelanceJobs);
  const [experiences, setExperiences] = useState<ExperienceItem[]>(defaultExperiences);
  const [resumeData, setResumeData] = useState<ResumeData>(defaultResume);
  const [messages, setMessages] = useState<Message[]>([]);
  const [skillsString, setSkillsString] = useState('');

  // Media Library State
  const [mediaList, setMediaList] = useState<MediaResource[]>([]);
  const [loadingMedia, setLoadingMedia] = useState(false);
  const [uploadingMediaFile, setUploadingMediaFile] = useState(false);
  const [uploading, setUploading] = useState<string | null>(null);

  const fetchBackendData = useCallback(async () => {
    try {
      const hasToken = typeof window !== 'undefined' && !!localStorage.getItem('token');
      const [profRes, projRes, msgRes] = await Promise.allSettled([
        api.get('/profile'),
        api.get('/projects'),
        hasToken ? api.get('/messages') : Promise.resolve({ data: null }),
      ]);

      if (profRes.status === 'fulfilled' && profRes.value.data) {
        setProfile((prev) => ({ ...prev, ...profRes.value.data }));
        if (profRes.value.data.skills) {
          setSkillsString(profRes.value.data.skills.join(', '));
        }
        if (profRes.value.data.resume_data) {
          setResumeData(profRes.value.data.resume_data);
          localStorage.setItem('portfolio_resume', JSON.stringify(profRes.value.data.resume_data));
        }
      }

      if (
        projRes.status === 'fulfilled' &&
        Array.isArray(projRes.value.data) &&
        projRes.value.data.length > 0
      ) {
        setProjects(projRes.value.data);
      }

      if (msgRes.status === 'fulfilled' && Array.isArray(msgRes.value.data)) {
        setMessages(msgRes.value.data);
      }
    } catch (err) {
      console.warn('Backend data load deferred:', err);
    }
  }, []);

  const fetchMediaList = useCallback(async () => {
    setLoadingMedia(true);
    try {
      const res = await fetch('/api/media');
      const data = await res.json();
      if (data.success && Array.isArray(data.resources)) {
        setMediaList(data.resources);
      }
    } catch (err) {
      console.warn('Không thể tải danh sách ảnh Cloudinary:', err);
    } finally {
      setLoadingMedia(false);
    }
  }, []);

  // Initialize Data
  useEffect(() => {
    const init = async () => {
      const hasJwt = !!localStorage.getItem('token');
      setHasBackendToken(hasJwt);
      let authed = hasJwt;
      try {
        const res = await fetch('/api/auth');
        const data = await res.json();
        if (data.authenticated) authed = true;
      } catch {}

      if (authed) {
        setIsAuthenticated(true);
      }

      try {
        const localProf = localStorage.getItem('portfolio_profile');
        if (localProf) {
          const parsed = JSON.parse(localProf);
          setProfile(parsed);
          setSkillsString(Array.isArray(parsed.skills) ? parsed.skills.join(', ') : '');
        } else {
          setSkillsString((defaultProfile.skills || []).join(', '));
        }

        const localProj = localStorage.getItem('portfolio_projects');
        if (localProj) setProjects(JSON.parse(localProj));

        const localJobs = localStorage.getItem('portfolio_freelance_jobs');
        if (localJobs) setFreelanceJobs(JSON.parse(localJobs));

        const localExp = localStorage.getItem('portfolio_experiences');
        if (localExp) setExperiences(JSON.parse(localExp));

        const localResume = localStorage.getItem('portfolio_resume');
        if (localResume) setResumeData(JSON.parse(localResume));

        const savedTheme = localStorage.getItem('portfolio_theme');
        if (savedTheme) {
          setIsDarkMode(savedTheme === 'dark');
          if (savedTheme === 'dark') document.documentElement.classList.add('dark');
          else document.documentElement.classList.remove('dark');
        }
      } catch {}

      if (authed) {
        fetchBackendData();
        fetchMediaList();
      }
    };

    void init();
  }, [fetchBackendData, fetchMediaList]);

  const handleLogout = async () => {
    localStorage.removeItem('token');
    await fetch('/api/auth', { method: 'DELETE' }).catch(() => {});
    setIsAuthenticated(false);
    showToast('Đã đăng xuất an toàn khỏi trang quản trị!', 'info');
  };

  const toggleTheme = () => {
    const nextDark = !isDarkMode;
    setIsDarkMode(nextDark);
    if (nextDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('portfolio_theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('portfolio_theme', 'light');
    }
  };

  const handleCloudinaryUpload = async (
    e: React.ChangeEvent<HTMLInputElement>,
    field: string
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(field);
    try {
      const formData = new FormData();
      formData.append('file', file);

      const res = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });

      const data = await res.json();
      if (!res.ok || data.error) {
        throw new Error(data.error || 'Upload lên Cloudinary thất bại');
      }

      const uploadedUrl = data.url;
      if (field === 'profile_avatar') {
        const updated = { ...profile, avatar_url: uploadedUrl };
        setProfile(updated);
        localStorage.setItem('portfolio_profile', JSON.stringify(updated));
        await api.put('/profile', updated).catch(() => null);
      }

      showToast('Đã tải ảnh lên Cloudinary thành công!', 'success');
      await fetchMediaList();
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Lỗi khi tải ảnh lên Cloudinary';
      showToast(message, 'error');
    } finally {
      setUploading(null);
      e.target.value = '';
    }
  };

  const handleUploadMediaFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingMediaFile(true);
    try {
      const formData = new FormData();
      formData.append('file', file);

      const res = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });

      const data = await res.json();
      if (!res.ok || data.error) {
        throw new Error(data.error || 'Upload lên Cloudinary thất bại');
      }

      showToast('Đã tải ảnh lên Cloudinary thành công!', 'success');
      await fetchMediaList();
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Lỗi khi tải ảnh lên Cloudinary';
      showToast(message, 'error');
    } finally {
      setUploadingMediaFile(false);
      e.target.value = '';
    }
  };

  const handleDeleteMedia = async (publicId: string) => {
    if (!confirm(`Bạn có chắc chắn muốn xóa ảnh "${publicId}" vĩnh viễn khỏi Cloudinary?`)) return;

    try {
      const res = await fetch(`/api/media?public_id=${encodeURIComponent(publicId)}`, {
        method: 'DELETE',
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Xóa ảnh thất bại');

      setMediaList((prev) => prev.filter((m) => m.public_id !== publicId));
      showToast('Đã xóa ảnh khỏi Cloudinary thành công!', 'info');
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Lỗi khi xóa ảnh khỏi Cloudinary';
      showToast(message, 'error');
    }
  };

  const handleSetAvatarFromMedia = (url: string) => {
    const updated = { ...profile, avatar_url: url };
    setProfile(updated);
    localStorage.setItem('portfolio_profile', JSON.stringify(updated));
    api.put('/profile', updated).catch(() => null);
    showToast('Đã cập nhật Avatar mới cho trang chính!', 'success');
  };

  const handleUseInResumeFromMedia = (url: string) => {
    const updated = { ...resumeData, avatar_url: url };
    setResumeData(updated);
    localStorage.setItem('portfolio_resume', JSON.stringify(updated));
    api.put('/profile', { resume_data: updated }).catch(() => null);
    showToast('Đã đặt làm Avatar cho trang Resume (CV)!', 'success');
  };

  const handleSaveProfile = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();

    const skillsArray = skillsString
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    const updatedProfile: Profile = {
      ...profile,
      skills: skillsArray,
    };

    setProfile(updatedProfile);
    localStorage.setItem('portfolio_profile', JSON.stringify(updatedProfile));

    try {
      await api.put('/profile', updatedProfile);
      showToast('Đã lưu cấu hình thành công vào hệ thống!', 'success');
    } catch {
      showToast('Đã lưu vào bộ nhớ cục bộ (localStorage)!', 'info');
    }
  };

  const handleDeleteMessage = async (id: string) => {
    try {
      await api.delete(`/messages/${id}`).catch(() => null);
    } catch {}
    setMessages(messages.filter((m) => m._id !== id));
    showToast('Đã xóa tin nhắn!', 'info');
  };

  const pageGroups: PageSectionGroup[] = [
    {
      id: 'portfolio',
      title: 'Dự án & Hồ sơ',
      items: [
        { id: 'projects', href: '/admin/project', label: 'Tổng hợp Dự án', icon: Briefcase, count: projects.length, pageId: 'portfolio', pageName: 'Dự án', pagePath: '/project', desc: 'Quản lý tất cả dự án & bật/tắt hiển thị Trang chủ / Freelance' },
        { id: 'freelance', href: '/admin/freelance', label: 'Jobs Freelance', icon: Award, count: freelanceJobs.length, pageId: 'portfolio', pageName: 'Freelance', pagePath: '/freelance', desc: 'Dự án khách hàng, deliverables và metrics' },
        { id: 'resume', href: '/admin/resume', label: 'Hồ sơ CV (Resume)', icon: FileText, badge: 'CV', pageId: 'portfolio', pageName: 'Resume', pagePath: '/resume', desc: 'Thông tin chuyên môn, kinh nghiệm, học vấn & dự án trên CV' },
      ],
    },
    {
      id: 'content',
      title: 'Nội dung Trang chủ',
      items: [
        { id: 'hero', href: '/admin/hero', label: 'Hero & Nhận diện', icon: Sparkles, pageId: 'content', pageName: 'Trang Chủ', pagePath: '/', desc: 'Preloader, digital desk, headline & avatar' },
        { id: 'about', href: '/admin/about', label: 'Giới thiệu & Kỹ năng', icon: User, pageId: 'content', pageName: 'Trang Chủ', pagePath: '/', desc: 'Tiểu sử, kỹ năng chính & logo công nghệ' },
        { id: 'experience', href: '/admin/experience', label: 'Kinh nghiệm', icon: Building2, count: experiences.length, pageId: 'content', pageName: 'Trang Chủ', pagePath: '/', desc: 'Các mốc công ty, vai trò, thành tựu thực chiến' },
        { id: 'contact', href: '/admin/contact', label: 'Liên hệ & MXH', icon: Share2, pageId: 'content', pageName: 'Trang Chủ', pagePath: '/', desc: 'Tiêu đề, email, điện thoại, lịch & mạng xã hội' },
        { id: 'footer', href: '/admin/footer', label: 'Chân trang & Brand', icon: Globe, pageId: 'content', pageName: 'Trang Chủ', pagePath: '/', desc: 'Chữ thương hiệu lớn, bản quyền và trạng thái' },
      ],
    },
    {
      id: 'system',
      title: 'Hệ thống',
      items: [
        { id: 'media', href: '/admin/media', label: 'Thư viện Ảnh', icon: ImageIcon, count: mediaList.length, badge: 'Cloud', pageId: 'system', pageName: 'Hệ Thống', pagePath: '/', desc: 'Quản lý & đồng bộ hình ảnh Cloudinary' },
        { id: 'messages', href: '/admin/messages', label: 'Hộp thư Tin nhắn', icon: MessageSquare, count: messages.length, pageId: 'system', pageName: 'Hệ Thống', pagePath: '/', desc: 'Tin nhắn phản hồi từ khách truy cập' },
      ],
    },
  ];

  const overviewMeta: NavItem = {
    id: 'overview',
    href: '/admin',
    label: 'Tổng quan Quản trị',
    icon: LayoutDashboard,
    pageId: 'system',
    pageName: 'Trang Chủ',
    pagePath: '/',
    desc: 'Chọn nhanh khu vực bạn muốn chỉnh sửa hoặc đồng bộ dữ liệu',
  };

  const allNavItems: NavItem[] = [overviewMeta, ...pageGroups.flatMap((g) => g.items)];
  const currentTabMeta = allNavItems.find((n) => n.id === activeTab) || overviewMeta;

  if (!isAuthenticated) {
    return (
      <AdminAuth
        onLoginSuccess={() => {
          setIsAuthenticated(true);
          setHasBackendToken(!!localStorage.getItem('token'));
          fetchBackendData();
          fetchMediaList();
        }}
      />
    );
  }

  return (
    <div className="min-h-screen bg-canvas text-ink flex flex-col lg:flex-row antialiased">
      <AdminSidebar
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
        visiblePageGroups={pageGroups}
        activeTab={activeTab}
        onTabSelect={(tab) => {
          if (tab === 'media' && mediaList.length === 0) fetchMediaList();
        }}
        isDarkMode={isDarkMode}
        toggleTheme={toggleTheme}
        handleLogout={handleLogout}
      />

      <div className="flex-1 flex flex-col min-w-0 bg-canvas overflow-x-hidden">
        <AdminHeader
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
          currentTabMeta={currentTabMeta}
          hasBackendToken={hasBackendToken}
          isDarkMode={isDarkMode}
          toggleTheme={toggleTheme}
          handleLogout={handleLogout}
        />

        <main className="flex-1 px-4 sm:px-8 lg:px-10 py-6 max-w-6xl w-full mx-auto">
          {!hasBackendToken && (
            <div className="mb-6 p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <p className="text-xs sm:text-sm text-amber-800 dark:text-amber-200">
                Bạn đang dùng phiên Next.js (chưa có JWT token từ Backend Render), nên thao tác <strong>Đồng bộ lên DB / Lưu MongoDB</strong> sẽ bị 401.
              </p>
              <button
                type="button"
                onClick={handleLogout}
                className="px-4 py-2 rounded-xl bg-amber-500 text-white text-xs font-semibold hover:bg-amber-600 transition-colors shrink-0 cursor-pointer"
              >
                Đăng xuất &amp; Đăng nhập lại
              </button>
            </div>
          )}
          {activeTab === 'overview' && (
            <div className="space-y-8">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <Link
                  href="/admin/project"
                  className="p-5 rounded-2xl bg-surface-1 border border-border hover:border-pink-500/50 transition-all shadow-xs group"
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="p-2 rounded-xl bg-pink-500/10 text-pink-500">
                      <Briefcase className="w-4 h-4" />
                    </span>
                    <ArrowRight className="w-4 h-4 text-ink-subtle group-hover:text-pink-500 group-hover:translate-x-0.5 transition-all" />
                  </div>
                  <p className="text-2xl font-bold text-ink">{projects.length}</p>
                  <p className="text-xs text-ink-muted mt-0.5">
                    Tổng dự án ({projects.filter((p) => p.hidden !== true && p.show_on_home !== false).length} Trang chủ · {projects.filter((p) => p.hidden !== true && p.show_on_freelance).length} Freelance)
                  </p>
                </Link>

                <Link
                  href="/admin/freelance"
                  className="p-5 rounded-2xl bg-surface-1 border border-border hover:border-pink-500/50 transition-all shadow-xs group"
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="p-2 rounded-xl bg-purple-500/10 text-purple-500">
                      <Award className="w-4 h-4" />
                    </span>
                    <ArrowRight className="w-4 h-4 text-ink-subtle group-hover:text-pink-500 group-hover:translate-x-0.5 transition-all" />
                  </div>
                  <p className="text-2xl font-bold text-ink">{freelanceJobs.length}</p>
                  <p className="text-xs text-ink-muted mt-0.5">Jobs Freelance</p>
                </Link>

                <Link
                  href="/admin/media"
                  className="p-5 rounded-2xl bg-surface-1 border border-border hover:border-pink-500/50 transition-all shadow-xs group"
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="p-2 rounded-xl bg-sky-500/10 text-sky-500">
                      <ImageIcon className="w-4 h-4" />
                    </span>
                    <ArrowRight className="w-4 h-4 text-ink-subtle group-hover:text-pink-500 group-hover:translate-x-0.5 transition-all" />
                  </div>
                  <p className="text-2xl font-bold text-ink">{mediaList.length}</p>
                  <p className="text-xs text-ink-muted mt-0.5">Ảnh Cloudinary</p>
                </Link>

                <Link
                  href="/admin/messages"
                  className="p-5 rounded-2xl bg-surface-1 border border-border hover:border-pink-500/50 transition-all shadow-xs group"
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="p-2 rounded-xl bg-emerald-500/10 text-emerald-500">
                      <MessageSquare className="w-4 h-4" />
                    </span>
                    <ArrowRight className="w-4 h-4 text-ink-subtle group-hover:text-pink-500 group-hover:translate-x-0.5 transition-all" />
                  </div>
                  <p className="text-2xl font-bold text-ink">{messages.length}</p>
                  <p className="text-xs text-ink-muted mt-0.5">Tin nhắn liên hệ</p>
                </Link>
              </div>

              {pageGroups.map((group) => (
                <div key={group.id} className="space-y-3">
                  <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-ink-subtle">
                    {group.title}
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                    {group.items.map((item) => {
                      const Icon = item.icon;
                      return (
                        <Link
                          key={item.id}
                          href={item.href}
                          className="p-4 rounded-2xl bg-surface-1 border border-border hover:border-pink-500/50 transition-all flex items-start gap-3.5 group shadow-xs"
                        >
                          <div className="w-10 h-10 rounded-xl bg-surface-2 border border-border flex items-center justify-center text-pink-500 shrink-0 group-hover:bg-pink-500 group-hover:text-white transition-colors">
                            <Icon className="w-4 h-4" />
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center justify-between gap-2">
                              <p className="font-semibold text-sm text-ink truncate">
                                {item.label}
                              </p>
                              <ArrowRight className="w-3.5 h-3.5 text-ink-subtle group-hover:text-pink-500 shrink-0" />
                            </div>
                            <p className="text-xs text-ink-muted mt-1 line-clamp-2">
                              {item.desc}
                            </p>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              ))}

              <div className="p-4 rounded-2xl bg-surface-1 border border-border flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs font-mono text-ink-muted flex items-center gap-2">
                  <Home className="w-3.5 h-3.5 text-pink-500" />
                  <span>Xem nhanh các trang công khai:</span>
                </span>
                <div className="flex flex-wrap items-center gap-2">
                  {[
                    { href: '/', label: 'Trang chủ' },
                    { href: '/project', label: 'Tất cả dự án' },
                    { href: '/freelance', label: 'Freelance' },
                    { href: '/resume', label: 'Resume (CV)' },
                  ].map((l) => (
                    <Link
                      key={l.href}
                      href={l.href}
                      target="_blank"
                      className="px-3 py-1.5 rounded-xl bg-surface-2 border border-border hover:border-pink-500/40 text-xs font-medium text-ink transition-colors"
                    >
                      {l.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          )}
          {activeTab === 'hero' && (
            <HeroTab
              profile={profile}
              setProfile={setProfile}
              handleSaveProfile={handleSaveProfile}
              uploading={uploading}
              handleCloudinaryUpload={handleCloudinaryUpload}
            />
          )}

          {activeTab === 'about' && (
            <AboutTab
              profile={profile}
              setProfile={setProfile}
              skillsString={skillsString}
              setSkillsString={setSkillsString}
              handleSaveProfile={handleSaveProfile}
            />
          )}

          {activeTab === 'projects' && (
            <ProjectsTab
              profile={profile}
              setProfile={setProfile}
              onSaveProfile={handleSaveProfile}
              projects={projects}
              setProjects={setProjects}
              uploading={uploading}
              handleCloudinaryUpload={handleCloudinaryUpload}
              showToast={showToast}
              mediaList={mediaList}
              fetchMediaList={fetchMediaList}
              loadingMedia={loadingMedia}
            />
          )}

          {activeTab === 'experience' && (
            <ExperienceTab
              profile={profile}
              setProfile={setProfile}
              onSaveProfile={handleSaveProfile}
              experiences={experiences}
              setExperiences={setExperiences}
              showToast={showToast}
            />
          )}

          {activeTab === 'contact' && (
            <ContactTab
              profile={profile}
              setProfile={setProfile}
              handleSaveProfile={handleSaveProfile}
            />
          )}

          {activeTab === 'footer' && (
            <FooterTab
              profile={profile}
              setProfile={setProfile}
              handleSaveProfile={handleSaveProfile}
            />
          )}

          {activeTab === 'freelance' && (
            <FreelanceTab
              profile={profile}
              setProfile={setProfile}
              freelanceJobs={freelanceJobs}
              setFreelanceJobs={setFreelanceJobs}
              uploading={uploading}
              handleCloudinaryUpload={handleCloudinaryUpload}
              showToast={showToast}
            />
          )}

          {activeTab === 'resume' && (
            <ResumeTab
              resumeData={resumeData}
              setResumeData={setResumeData}
              profile={profile}
              setProfile={setProfile}
              experiences={experiences}
              projects={projects}
              showToast={showToast}
            />
          )}

          {activeTab === 'media' && (
            <MediaTab
              mediaList={mediaList}
              loadingMedia={loadingMedia}
              uploadingMediaFile={uploadingMediaFile}
              fetchMediaList={fetchMediaList}
              handleUploadMediaFile={handleUploadMediaFile}
              handleDeleteMedia={handleDeleteMedia}
              handleSetAvatarFromMedia={handleSetAvatarFromMedia}
              handleUseInResumeFromMedia={handleUseInResumeFromMedia}
              handleUseInProjectFromMedia={() => showToast('Vào /admin/project để dán link ảnh!', 'info')}
              handleUseInFreelanceFromMedia={() => showToast('Vào /admin/freelance để dán link ảnh!', 'info')}
              handleUseInExperienceFromMedia={() => showToast('Vào /admin/experience để dán link ảnh!', 'info')}
              showToast={showToast}
            />
          )}

          {activeTab === 'messages' && (
            <MessagesTab
              messages={messages}
              onDeleteMessage={handleDeleteMessage}
            />
          )}
          {children}
        </main>
      </div>
    </div>
  );
}

export const AdminShell: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  return (
    <ToastProvider>
      <AdminShellContent>{children}</AdminShellContent>
    </ToastProvider>
  );
};
