'use client';

import React, { useState } from 'react';
import {
  Briefcase,
  SlidersHorizontal,
  UploadCloud,
  Loader2,
  X,
  Eye,
  EyeOff,
  RefreshCw,
  ExternalLink,
  Image as ImageIcon,
  Edit2,
  Trash2,
  Tag,
  Plus,
  Check,
} from 'lucide-react';
import api from '@/lib/api';
import { defaultProjects } from '@/lib/defaults';
import type { Profile, ProjectItem } from '@/lib/types';
import { MediaPickerModal } from '../MediaPickerModal';
import type { MediaResource } from '../types';

interface ProjectsTabProps {
  profile: Profile;
  setProfile: React.Dispatch<React.SetStateAction<Profile>>;
  onSaveProfile: (e: React.FormEvent) => void | Promise<void>;
  projects: ProjectItem[];
  setProjects: React.Dispatch<React.SetStateAction<ProjectItem[]>>;
  uploading: string | null;
  handleCloudinaryUpload: (e: React.ChangeEvent<HTMLInputElement>, field: string) => void | Promise<void>;
  showToast: (message: string, type?: 'success' | 'error' | 'info' | 'warning') => void;
  mediaList?: MediaResource[];
  loadingMedia?: boolean;
  fetchMediaList?: () => void | Promise<void>;
}

export const ProjectsTab: React.FC<ProjectsTabProps> = ({
  profile,
  setProfile,
  onSaveProfile,
  projects,
  setProjects,
  uploading,
  handleCloudinaryUpload,
  showToast,
  mediaList = [],
  loadingMedia = false,
  fetchMediaList,
}) => {
  const [isMediaPickerOpen, setIsMediaPickerOpen] = useState(false);
  const [editingProjectId, setEditingProjectId] = useState<string | null>(null);
  const [projectForm, setProjectForm] = useState({
    title: '',
    description: '',
    category: '0 → 1',
    year: '2026',
    tech_stack: '',
    image_url: '',
    live_demo: '',
    github_link: '',
    metrics: '',
    hidden: false,
    show_on_home: true,
    show_on_freelance: false,
  });

  const categoriesList =
    profile.project_categories && profile.project_categories.length > 0
      ? profile.project_categories
      : ['0 → 1', 'Tăng trưởng', 'Nghiên cứu'];

  const [newCategoryInput, setNewCategoryInput] = useState('');
  const [editingCatIndex, setEditingCatIndex] = useState<number | null>(null);
  const [editingCatValue, setEditingCatValue] = useState('');

  const resetForm = () => {
    setEditingProjectId(null);
    setProjectForm({
      title: '',
      description: '',
      category: categoriesList[0] || '0 → 1',
      year: '2026',
      tech_stack: '',
      image_url: '',
      live_demo: '',
      github_link: '',
      metrics: '',
      hidden: false,
      show_on_home: true,
      show_on_freelance: false,
    });
  };

  const handleEditProjectClick = (p: ProjectItem) => {
    setEditingProjectId(p._id || null);
    setProjectForm({
      title: p.title || '',
      description: p.description || '',
      category: p.category || categoriesList[0] || '0 → 1',
      year: p.year || '2026',
      tech_stack: Array.isArray(p.tech_stack) ? p.tech_stack.join(', ') : '',
      image_url: p.image_url || '',
      live_demo: p.live_demo || '',
      github_link: p.github_link || '',
      metrics: Array.isArray(p.metrics) ? p.metrics.join(', ') : '',
      hidden: !!p.hidden,
      show_on_home: p.show_on_home !== false,
      show_on_freelance: !!p.show_on_freelance,
    });
    window.scrollTo({ top: 300, behavior: 'smooth' });
  };

  const isMongoId = (id?: string) => !!id && /^[a-f\d]{24}$/i.test(id);

  const syncProjectToBackend = async (proj: ProjectItem): Promise<ProjectItem | null> => {
    const payload: Partial<ProjectItem> = {
      title: proj.title,
      description: proj.description,
      image_url: proj.image_url,
      tech_stack: proj.tech_stack || [],
      github_link: proj.github_link,
      live_demo: proj.live_demo,
      category: proj.category,
      metrics: proj.metrics || [],
      year: proj.year,
      brand_logo: proj.brand_logo,
      hidden: !!proj.hidden,
      show_on_home: proj.show_on_home !== false,
      show_on_freelance: !!proj.show_on_freelance,
    };
    try {
      if (isMongoId(proj._id)) {
        const res = await api.put(`/projects/${proj._id}`, payload);
        return res.data || proj;
      }
      const res = await api.post('/projects', payload);
      return res.data || proj;
    } catch {
      return null;
    }
  };

  const handleSaveProject = async (e: React.FormEvent) => {
    e.preventDefault();

    const techArray = projectForm.tech_stack
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    const metricsArray = projectForm.metrics
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    const projectPayload: Partial<ProjectItem> = {
      title: projectForm.title,
      description: projectForm.description,
      category: projectForm.category,
      year: projectForm.year,
      image_url: projectForm.image_url,
      live_demo: projectForm.live_demo,
      github_link: projectForm.github_link,
      tech_stack: techArray,
      metrics: metricsArray,
      hidden: projectForm.hidden,
      show_on_home: projectForm.show_on_home,
      show_on_freelance: projectForm.show_on_freelance,
    };

    if (editingProjectId) {
      const target = projects.find((p) => p._id === editingProjectId);
      const merged = { ...target, ...projectPayload, _id: editingProjectId } as ProjectItem;
      const saved = await syncProjectToBackend(merged);
      const finalItem = saved || merged;
      const updated = projects.map((p) => (p._id === editingProjectId ? finalItem : p));
      setProjects(updated);
      localStorage.setItem('portfolio_projects', JSON.stringify(updated));

      showToast(
        saved
          ? `Đã cập nhật dự án "${projectForm.title}" vào Database!`
          : `Đã cập nhật "${projectForm.title}" (localStorage)!`,
        saved ? 'success' : 'info'
      );
    } else {
      const tempId = `proj_${Date.now()}`;
      const newProj = { _id: tempId, ...projectPayload } as ProjectItem;
      const saved = await syncProjectToBackend(newProj);
      const finalItem = saved || newProj;
      const updated = [finalItem, ...projects];
      setProjects(updated);
      localStorage.setItem('portfolio_projects', JSON.stringify(updated));

      showToast(
        saved
          ? `Đã lưu dự án "${projectForm.title}" vào Database!`
          : `Đã thêm "${projectForm.title}" (localStorage)!`,
        saved ? 'success' : 'info'
      );
    }

    resetForm();
  };

  const handleToggleProjectHidden = async (id: string) => {
    const target = projects.find((p) => p._id === id);
    if (!target) return;

    const nextHidden = !target.hidden;
    const nextProj = { ...target, hidden: nextHidden };
    const saved = await syncProjectToBackend(nextProj);
    const finalItem = saved || nextProj;
    const updatedList = projects.map((p) => (p._id === id ? finalItem : p));
    setProjects(updatedList);
    localStorage.setItem('portfolio_projects', JSON.stringify(updatedList));

    showToast(
      nextHidden
        ? `Đã ẨN dự án "${target.title}" khỏi Trang Chủ & Freelance!`
        : `Đã HIỂN THỊ dự án "${target.title}"!`,
      'success'
    );
  };

  const handleToggleProjectPlacement = async (
    id: string,
    field: 'show_on_home' | 'show_on_freelance'
  ) => {
    const target = projects.find((p) => p._id === id);
    if (!target) return;

    const currentVal = field === 'show_on_home' ? target.show_on_home !== false : !!target.show_on_freelance;
    const nextVal = !currentVal;
    const nextProj = { ...target, [field]: nextVal };
    const saved = await syncProjectToBackend(nextProj);
    const finalItem = saved || nextProj;
    const updatedList = projects.map((p) => (p._id === id ? finalItem : p));
    setProjects(updatedList);
    localStorage.setItem('portfolio_projects', JSON.stringify(updatedList));

    const placeName = field === 'show_on_home' ? 'Trang Chủ' : 'Trang Freelance';
    showToast(
      nextVal
        ? `Đã BẬT hiển thị "${target.title}" trên ${placeName}!`
        : `Đã TẮT hiển thị "${target.title}" trên ${placeName}!`,
      'success'
    );
  };

  const handleDeleteProject = async (id: string) => {
    if (!confirm('Bạn có chắc chắn muốn xóa dự án này?')) return;

    const updated = projects.filter((p) => p._id !== id);
    setProjects(updated);
    localStorage.setItem('portfolio_projects', JSON.stringify(updated));

    if (isMongoId(id)) {
      await api.delete(`/projects/${id}`).catch(() => null);
    }

    showToast('Đã xóa dự án thành công!', 'info');
  };

  const handleResetDefaultProjects = () => {
    if (!confirm('Khôi phục danh sách dự án mặc định?')) return;
    setProjects(defaultProjects);
    localStorage.setItem('portfolio_projects', JSON.stringify(defaultProjects));
    showToast('Đã khôi phục danh sách dự án mặc định!', 'info');
  };

  const handleSyncDefaultProjectsToDb = async () => {
    if (typeof window !== 'undefined' && !localStorage.getItem('token')) {
      showToast(
        'Chưa có JWT token từ Backend (bạn đang dùng phiên cookie Next.js). Hãy bấm Đăng xuất ở góc trên/sidebar rồi đăng nhập lại bằng tài khoản NestJS!',
        'error'
      );
      return;
    }

    try {
      const existingRes = await api.get('/projects');
      const dbProjects: ProjectItem[] = Array.isArray(existingRes.data) ? existingRes.data : [];
      const existingKeys = new Set(
        dbProjects.map((p) => (p.live_demo || p.title).replace(/\/$/, '').toLowerCase())
      );

      let addedCount = 0;
      for (const proj of defaultProjects) {
        const key = (proj.live_demo || proj.title).replace(/\/$/, '').toLowerCase();
        if (!existingKeys.has(key)) {
          const { _id: _omit, ...rest } = proj;
          void _omit;
          await api.post('/projects', rest);
          addedCount++;
        }
      }

      const refreshedRes = await api.get('/projects');
      if (Array.isArray(refreshedRes.data) && refreshedRes.data.length > 0) {
        setProjects(refreshedRes.data);
        localStorage.setItem('portfolio_projects', JSON.stringify(refreshedRes.data));
      }

      showToast(
        addedCount > 0
          ? `Đã đồng bộ thêm ${addedCount} dự án vào MongoDB!`
          : 'Database MongoDB đã có đầy đủ các dự án mặc định!',
        'success'
      );
    } catch (err: unknown) {
      const status = (err as { response?: { status?: number } })?.response?.status;
      if (status === 401) {
        showToast(
          'Phiên đăng nhập Backend (JWT) đã hết hạn (401). Vui lòng Đăng xuất và đăng nhập lại!',
          'error'
        );
      } else {
        showToast('Không thể đồng bộ lên Database. Hãy kiểm tra kết nối backend!', 'error');
      }
    }
  };

  const handleAddCategory = async () => {
    const trimmed = newCategoryInput.trim();
    if (!trimmed) {
      showToast('Vui lòng nhập tên danh mục!', 'error');
      return;
    }
    if (categoriesList.some((c) => c.toLowerCase() === trimmed.toLowerCase())) {
      showToast('Danh mục này đã tồn tại!', 'error');
      return;
    }
    const updated = [...categoriesList, trimmed];
    const updatedProfile = { ...profile, project_categories: updated };
    setProfile(updatedProfile);
    setNewCategoryInput('');
    try {
      await api.put('/profile', updatedProfile);
      showToast(`Đã thêm danh mục "${trimmed}" thành công!`, 'success');
    } catch {
      showToast('Lỗi lưu danh mục vào hệ thống!', 'error');
    }
  };

  const handleSaveEditCategory = async (index: number) => {
    const trimmed = editingCatValue.trim();
    if (!trimmed) {
      showToast('Tên danh mục không được để trống!', 'error');
      return;
    }
    const oldName = categoriesList[index];
    if (oldName === trimmed) {
      setEditingCatIndex(null);
      return;
    }
    if (categoriesList.some((c, i) => i !== index && c.toLowerCase() === trimmed.toLowerCase())) {
      showToast('Tên danh mục này đã trùng với danh mục khác!', 'error');
      return;
    }
    const updated = [...categoriesList];
    updated[index] = trimmed;
    const updatedProfile = { ...profile, project_categories: updated };
    setProfile(updatedProfile);
    setEditingCatIndex(null);
    setEditingCatValue('');

    if (projectForm.category === oldName) {
      setProjectForm((prev) => ({ ...prev, category: trimmed }));
    }

    const updatedProjects = projects.map((p) => (p.category === oldName ? { ...p, category: trimmed } : p));
    setProjects(updatedProjects);
    localStorage.setItem('portfolio_projects', JSON.stringify(updatedProjects));

    for (const p of projects) {
      if (p._id && p.category === oldName) {
        try {
          await api.put(`/projects/${p._id}`, { ...p, category: trimmed }).catch(() => null);
        } catch {}
      }
    }

    try {
      await api.put('/profile', updatedProfile);
      showToast(`Đã đổi tên danh mục "${oldName}" thành "${trimmed}"!`, 'success');
    } catch {
      showToast('Lỗi khi lưu danh mục!', 'error');
    }
  };

  const handleDeleteCategory = async (index: number) => {
    const catToDelete = categoriesList[index];
    if (categoriesList.length <= 1) {
      showToast('Cần giữ lại ít nhất 1 danh mục!', 'warning');
      return;
    }
    const countInUse = projects.filter((p) => p.category === catToDelete).length;
    const confirmMsg =
      countInUse > 0
        ? `Danh mục "${catToDelete}" đang có ${countInUse} dự án sử dụng. Bạn có chắc chắn muốn xóa?`
        : `Bạn có chắc chắn muốn xóa danh mục "${catToDelete}"?`;
    if (!confirm(confirmMsg)) return;

    const updated = categoriesList.filter((_, i) => i !== index);
    const updatedProfile = { ...profile, project_categories: updated };
    setProfile(updatedProfile);

    if (projectForm.category === catToDelete) {
      setProjectForm((prev) => ({ ...prev, category: updated[0] || '0 → 1' }));
    }

    try {
      await api.put('/profile', updatedProfile);
      showToast(`Đã xóa danh mục "${catToDelete}"!`, 'info');
    } catch {
      showToast('Lỗi khi cập nhật danh mục!', 'error');
    }
  };

  const handleResetDefaultCategories = async () => {
    const defaults = ['0 → 1', 'Tăng trưởng', 'Nghiên cứu'];
    if (!confirm('Khôi phục danh mục phân loại về mặc định (0 → 1, Tăng trưởng, Nghiên cứu)?')) return;
    const updatedProfile = { ...profile, project_categories: defaults };
    setProfile(updatedProfile);
    try {
      await api.put('/profile', updatedProfile);
      showToast('Đã khôi phục danh mục mặc định!', 'success');
    } catch {}
  };

  return (
    <div className="space-y-8">
      {/* Section Header Settings */}
      <form onSubmit={onSaveProfile} className="bg-surface-1 border border-border rounded-3xl p-6 sm:p-8 shadow-float">
        <h3 className="text-base font-bold text-ink mb-1 flex items-center gap-2">
          <SlidersHorizontal className="w-4 h-4 text-pink-500" />
          <span>Tiêu đề Section Dự Án Chọn Lọc (Selected Work)</span>
        </h3>
        <p className="text-xs text-ink-muted mb-4">
          Tùy biến dòng chữ nhỏ và tiêu đề lớn của khối Stacking Sticky Cards trên Trang Chủ.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-mono text-slate-500 mb-1">Dòng phụ (Subtitle)</label>
            <input
              type="text"
              value={profile.work_subtitle || ''}
              onChange={(e) => setProfile({ ...profile, work_subtitle: e.target.value })}
              placeholder="DỰ ÁN CHỌN LỌC"
              className="w-full px-4 py-2 rounded-xl bg-surface-2 border border-border text-sm text-ink focus:border-pink-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-mono text-slate-500 mb-1">Tiêu đề lớn (Headline)</label>
            <input
              type="text"
              value={profile.work_headline || ''}
              onChange={(e) => setProfile({ ...profile, work_headline: e.target.value })}
              placeholder="Các sản phẩm đã phát triển"
              className="w-full px-4 py-2 rounded-xl bg-surface-2 border border-border text-sm text-ink focus:border-pink-500 focus:outline-none"
            />
          </div>
        </div>

        <div className="pt-4 mt-4 border-t border-border flex justify-end">
          <button
            type="submit"
            className="px-6 py-2 rounded-full bg-ink text-surface-1 font-bold text-xs hover:opacity-90 transition-all cursor-pointer"
          >
            Lưu tiêu đề Section
          </button>
        </div>
      </form>

      {/* Category Manager Card */}
      <div className="bg-surface-1 border border-border rounded-3xl p-6 sm:p-8 shadow-float">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
          <div>
            <h3 className="text-base font-bold text-ink flex items-center gap-2">
              <Tag className="w-4 h-4 text-pink-500" />
              <span>Quản lý Phân loại (Category Manager)</span>
            </h3>
            <p className="text-xs text-ink-muted mt-1">
              Thêm, sửa, xóa các danh mục dự án. Danh mục này sẽ hiển thị ở bộ lọc trang chủ và tùy chọn khi tạo dự án.
            </p>
          </div>
          <button
            type="button"
            onClick={handleResetDefaultCategories}
            className="text-xs text-slate-500 hover:text-pink-500 flex items-center gap-1 shrink-0 self-start sm:self-center transition-colors cursor-pointer"
            title="Khôi phục danh mục gốc"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Mặc định</span>
          </button>
        </div>

        {/* Existing Categories Badges */}
        <div className="flex flex-wrap gap-2.5 mb-5 p-4 rounded-2xl bg-surface-2/60 border border-border/80">
          {categoriesList.map((cat, idx) => (
            <div
              key={idx}
              className="group relative flex items-center gap-2 px-3 py-1.5 rounded-xl bg-surface-1 border border-border shadow-xs hover:border-pink-500/50 transition-all"
            >
              {editingCatIndex === idx ? (
                <div className="flex items-center gap-1.5">
                  <input
                    type="text"
                    value={editingCatValue}
                    onChange={(e) => setEditingCatValue(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        handleSaveEditCategory(idx);
                      } else if (e.key === 'Escape') {
                        setEditingCatIndex(null);
                      }
                    }}
                    autoFocus
                    className="px-2 py-0.5 text-xs rounded-md bg-surface-2 border border-pink-500 text-ink focus:outline-none w-28"
                  />
                  <button
                    type="button"
                    onClick={() => handleSaveEditCategory(idx)}
                    className="text-emerald-500 hover:text-emerald-400 p-1 cursor-pointer"
                    title="Lưu"
                  >
                    <Check className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditingCatIndex(null)}
                    className="text-slate-400 hover:text-rose-400 p-1 cursor-pointer"
                    title="Hủy"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              ) : (
                <>
                  <span className="text-xs font-semibold text-ink">{cat}</span>
                  <span className="text-[10px] font-mono text-slate-400 bg-surface-2 px-1.5 py-0.5 rounded-md">
                    {projects.filter((p) => p.category === cat).length}
                  </span>
                  <div className="flex items-center gap-1 opacity-80 group-hover:opacity-100 transition-opacity">
                    <button
                      type="button"
                      onClick={() => {
                        setEditingCatIndex(idx);
                        setEditingCatValue(cat);
                      }}
                      className="text-slate-400 hover:text-sky-400 p-0.5 transition-colors cursor-pointer"
                      title="Sửa tên danh mục"
                    >
                      <Edit2 className="w-3 h-3" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteCategory(idx)}
                      className="text-slate-400 hover:text-rose-500 p-0.5 transition-colors cursor-pointer"
                      title="Xóa danh mục"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>

        {/* Add new Category Input */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 max-w-md">
          <input
            type="text"
            value={newCategoryInput}
            onChange={(e) => setNewCategoryInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                handleAddCategory();
              }
            }}
            placeholder="Ví dụ: AI & Data, Web3, App Mobile..."
            className="flex-1 px-3.5 py-2 text-xs rounded-xl bg-surface-2 border border-border text-ink focus:border-pink-500 focus:outline-none"
          />
          <button
            type="button"
            onClick={handleAddCategory}
            className="px-4 py-2 rounded-xl bg-pink-500/10 hover:bg-pink-500/20 text-pink-500 font-semibold text-xs border border-pink-500/30 hover:border-pink-500/60 transition-all flex items-center justify-center gap-1.5 cursor-pointer shrink-0"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Thêm danh mục</span>
          </button>
        </div>
      </div>

      {/* Project Form (Create / Edit) */}
      <div className="bg-surface-1 border border-border rounded-3xl p-6 sm:p-8 shadow-float">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-ink flex items-center gap-2">
            <Briefcase className="w-4 h-4 text-pink-500" />
            <span>{editingProjectId ? 'Chỉnh sửa Dự Án' : 'Thêm Dự Án Mới'}</span>
          </h2>
          {editingProjectId && (
            <button
              type="button"
              onClick={resetForm}
              className="text-xs text-rose-500 hover:underline flex items-center gap-1 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
              <span>Hủy chế độ sửa</span>
            </button>
          )}
        </div>

        <form onSubmit={handleSaveProject} className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className="block text-xs font-mono text-slate-500 mb-1">Tên dự án (Title) *</label>
            <input
              type="text"
              required
              value={projectForm.title}
              onChange={(e) => setProjectForm({ ...projectForm, title: e.target.value })}
              placeholder="Ví dụ: Trang Sakia Online"
              className="w-full px-4 py-2.5 rounded-xl bg-surface-2 border border-border text-sm text-ink focus:border-pink-500 focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-mono text-slate-500 mb-1">Phân loại (Category)</label>
              <select
                value={projectForm.category}
                onChange={(e) => setProjectForm({ ...projectForm, category: e.target.value })}
                className="w-full px-3 py-2.5 rounded-xl bg-surface-2 border border-border text-sm text-ink focus:border-pink-500 focus:outline-none"
              >
                {categoriesList.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
                {!categoriesList.includes(projectForm.category) && projectForm.category && (
                  <option value={projectForm.category}>{projectForm.category} (Hiện tại)</option>
                )}
              </select>
            </div>
            <div>
              <label className="block text-xs font-mono text-slate-500 mb-1">Năm phát triển</label>
              <input
                type="text"
                value={projectForm.year}
                onChange={(e) => setProjectForm({ ...projectForm, year: e.target.value })}
                placeholder="2026"
                className="w-full px-3 py-2.5 rounded-xl bg-surface-2 border border-border text-sm text-ink focus:border-pink-500 focus:outline-none"
              />
            </div>
          </div>

          {/* Project Image with Cloudinary Upload & Library Picker */}
          <div className="md:col-span-2">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-1.5">
              <label className="block text-xs font-mono text-slate-500">Ảnh bìa dự án (Cover Image)</label>
              
              <div className="flex items-center gap-2 flex-wrap">
                <button
                  type="button"
                  onClick={() => {
                    setIsMediaPickerOpen(true);
                    if (fetchMediaList && (!mediaList || mediaList.length === 0)) {
                      fetchMediaList();
                    }
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-pink-500/10 hover:bg-pink-500/20 text-pink-500 border border-pink-500/20 text-xs font-semibold transition-all cursor-pointer shadow-2xs"
                >
                  <ImageIcon className="w-3.5 h-3.5" />
                  <span>Chọn từ Thư viện Cloudinary</span>
                </button>

                <label className="cursor-pointer inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-surface-2 hover:bg-surface-3 text-xs font-semibold text-ink border border-border transition-all">
                  {uploading === 'project_image' ? (
                    <span className="flex items-center gap-1">
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      <span>Đang tải lên...</span>
                    </span>
                  ) : (
                    <span className="flex items-center gap-1">
                      <UploadCloud className="w-3.5 h-3.5 text-pink-500" />
                      <span>Tải ảnh mới từ máy</span>
                    </span>
                  )}
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    disabled={uploading === 'project_image'}
                    onChange={(e) => handleCloudinaryUpload(e, 'project_image')}
                  />
                </label>
              </div>
            </div>
            <div className="flex gap-3 items-center">
              <input
                type="text"
                value={projectForm.image_url}
                onChange={(e) => setProjectForm({ ...projectForm, image_url: e.target.value })}
                placeholder="https://res.cloudinary.com/dguad3xyf/... hoặc nhấn tải lên ở góc phải"
                className="w-full px-4 py-2.5 rounded-xl bg-surface-2 border border-border text-sm text-ink focus:border-pink-500 focus:outline-none"
              />
              {projectForm.image_url && (
                <img
                  src={projectForm.image_url}
                  alt="Preview"
                  className="w-14 h-10 rounded-lg object-cover border border-border shrink-0 shadow-sm"
                />
              )}
            </div>
          </div>

          <div>
            <label className="block text-xs font-mono text-slate-500 mb-1">Link Live Demo</label>
            <input
              type="text"
              value={projectForm.live_demo}
              onChange={(e) => setProjectForm({ ...projectForm, live_demo: e.target.value })}
              placeholder="https://trangsakiaonline.com/"
              className="w-full px-4 py-2.5 rounded-xl bg-surface-2 border border-border text-sm text-ink focus:border-pink-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-mono text-slate-500 mb-1">Link GitHub Repo</label>
            <input
              type="text"
              value={projectForm.github_link}
              onChange={(e) => setProjectForm({ ...projectForm, github_link: e.target.value })}
              placeholder="https://github.com/NgoQuoc4/..."
              className="w-full px-4 py-2.5 rounded-xl bg-surface-2 border border-border text-sm text-ink focus:border-pink-500 focus:outline-none"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-xs font-mono text-slate-500 mb-1">Tech Stack (ngăn cách bằng dấu phẩy)</label>
            <input
              type="text"
              required
              value={projectForm.tech_stack}
              onChange={(e) => setProjectForm({ ...projectForm, tech_stack: e.target.value })}
              placeholder="Next.js, NestJS, TypeScript, Prisma ORM, MySQL"
              className="w-full px-4 py-2.5 rounded-xl bg-surface-2 border border-border text-sm text-ink focus:border-pink-500 focus:outline-none"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-xs font-mono text-slate-500 mb-1">Mô tả dự án (Description) *</label>
            <textarea
              required
              rows={2}
              value={projectForm.description}
              onChange={(e) => setProjectForm({ ...projectForm, description: e.target.value })}
              placeholder="Mô tả các tính năng chính, bài toán giải quyết và giá trị sản phẩm mang lại..."
              className="w-full px-4 py-2.5 rounded-xl bg-surface-2 border border-border text-sm text-ink focus:border-pink-500 focus:outline-none resize-none"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-xs font-mono text-slate-500 mb-1">Điểm nổi bật / Metrics (ngăn cách bằng dấu phẩy)</label>
            <input
              type="text"
              value={projectForm.metrics}
              onChange={(e) => setProjectForm({ ...projectForm, metrics: e.target.value })}
              placeholder="Hệ thống học trực tuyến, Bảo mật JWT, Giao diện tối ưu đa thiết bị"
              className="w-full px-4 py-2.5 rounded-xl bg-surface-2 border border-border text-sm text-ink focus:border-pink-500 focus:outline-none"
            />
          </div>

          <div className="md:col-span-2 pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-4">
              <label className="flex items-center gap-2 cursor-pointer text-xs font-mono text-ink select-none">
                <input
                  type="checkbox"
                  checked={projectForm.show_on_home}
                  onChange={(e) => setProjectForm({ ...projectForm, show_on_home: e.target.checked })}
                  className="w-4 h-4 rounded text-emerald-500 focus:ring-emerald-500 cursor-pointer"
                />
                <span>Hiển thị trên Trang Chủ</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer text-xs font-mono text-ink select-none">
                <input
                  type="checkbox"
                  checked={projectForm.show_on_freelance}
                  onChange={(e) => setProjectForm({ ...projectForm, show_on_freelance: e.target.checked })}
                  className="w-4 h-4 rounded text-pink-500 focus:ring-pink-500 cursor-pointer"
                />
                <span>Hiển thị trên Freelance</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer text-xs font-mono text-ink-muted select-none">
                <input
                  type="checkbox"
                  checked={projectForm.hidden}
                  onChange={(e) => setProjectForm({ ...projectForm, hidden: e.target.checked })}
                  className="w-4 h-4 rounded text-rose-500 focus:ring-rose-500 cursor-pointer"
                />
                <span>Ẩn hoàn toàn</span>
              </label>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="submit"
                className="px-8 py-3 rounded-full bg-pink-500 text-white font-bold text-sm hover:bg-pink-600 transition-all shadow-sm cursor-pointer"
              >
                {editingProjectId ? 'Cập nhật Dự án' : 'Lưu & Thêm Dự án'}
              </button>

              <button
                type="button"
                onClick={handleSyncDefaultProjectsToDb}
                className="px-4 py-2.5 rounded-full bg-surface-2 hover:bg-surface-3 border border-border text-xs font-semibold text-ink flex items-center gap-1.5 cursor-pointer transition-colors"
              >
                <UploadCloud className="w-3.5 h-3.5 text-pink-500" />
                <span>Đồng bộ lên DB</span>
              </button>

              <button
                type="button"
                onClick={handleResetDefaultProjects}
                className="text-xs text-slate-500 hover:text-ink flex items-center gap-1.5 cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Khôi phục mặc định</span>
              </button>
            </div>
          </div>
        </form>
      </div>

      {/* List of Existing Projects */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-surface-1 border border-border p-4 sm:p-5 rounded-2xl shadow-xs">
          <div>
            <h3 className="font-sans font-bold text-base text-ink flex items-center gap-2">
              <Briefcase className="w-4 h-4 text-pink-500" />
              <span>Quản lý tất cả dự án ({projects.length})</span>
            </h3>
            <p className="text-xs text-ink-muted mt-0.5">
              Bật/tắt nơi hiển thị từng dự án (Trang chủ / Freelance) hoặc{' '}
              <a href="/project" target="_blank" rel="noopener noreferrer" className="text-pink-500 hover:underline font-semibold">
                mở trang /project
              </a>
              .
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0 flex-wrap">
            <span
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${
                profile.show_projects !== false
                  ? 'bg-emerald-500/10 text-emerald-600 border border-emerald-500/20'
                  : 'bg-rose-500/10 text-rose-600 border border-rose-500/20'
              }`}
            >
              <span
                className={`w-2 h-2 rounded-full ${
                  profile.show_projects !== false ? 'bg-emerald-500' : 'bg-rose-500'
                }`}
              />
              {profile.show_projects !== false ? 'Đang hiển thị trên Trang Chủ' : 'Đang ẩn khỏi Trang Chủ'}
            </span>

            <button
              type="button"
              onClick={() => {
                const nextVal = profile.show_projects === false ? true : false;
                const updated = { ...profile, show_projects: nextVal };
                setProfile(updated);
                localStorage.setItem('portfolio_profile', JSON.stringify(updated));
                api.put('/profile', updated).catch(() => null);
                showToast(
                  nextVal
                    ? 'Đã BẬT hiển thị danh sách dự án Stacking Sticky Cards trên Trang Chủ'
                    : 'Đã ẨN danh sách dự án Stacking Sticky Cards khỏi Trang Chủ',
                  'success'
                );
              }}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer transition-all ${
                profile.show_projects !== false
                  ? 'bg-surface-2 border border-border text-ink hover:border-rose-500/40 hover:text-rose-500'
                  : 'bg-emerald-500 text-white hover:bg-emerald-600 shadow-sm'
              }`}
            >
              {profile.show_projects !== false ? (
                <>
                  <EyeOff className="w-3.5 h-3.5" />
                  <span>Ẩn khỏi Trang Chủ</span>
                </>
              ) : (
                <>
                  <Eye className="w-3.5 h-3.5" />
                  <span>Hiện lên Trang Chủ</span>
                </>
              )}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {projects.map((p, idx) => (
            <div
              key={p._id || idx}
              className={`bg-surface-1 border rounded-2xl p-5 flex flex-col justify-between shadow-sm transition-all ${
                p.hidden
                  ? 'border-dashed border-border opacity-70 bg-surface-1/60'
                  : 'border-border hover:border-pink-500/50'
              }`}
            >
              <div className="flex gap-4">
                {p.image_url ? (
                  <img
                    src={p.image_url}
                    alt={p.title}
                    className="w-20 h-20 rounded-xl object-cover border border-border shrink-0"
                  />
                ) : (
                  <div className="w-20 h-20 rounded-xl bg-surface-2 border border-border flex items-center justify-center text-xs text-slate-400 shrink-0 font-mono">
                    No image
                  </div>
                )}
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 mb-1 flex-wrap">
                    <span className="font-mono text-[10px] px-2 py-0.5 rounded-full bg-pink-500/10 text-pink-500 font-semibold">
                      {p.category || categoriesList[0] || 'Chưa phân loại'}
                    </span>
                    <span className="font-mono text-[10px] text-slate-400">{p.year || '2026'}</span>
                    <span
                      className={`font-mono text-[10px] px-2 py-0.5 rounded-full border ${
                        p.hidden
                          ? 'bg-rose-500/10 text-rose-500 border-rose-500/20'
                          : 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20'
                      }`}
                    >
                      {p.hidden ? 'Đang ẩn' : 'Hiển thị'}
                    </span>
                  </div>
                  <h4 className={`font-bold text-sm truncate ${p.hidden ? 'text-ink-muted line-through' : 'text-ink'}`}>
                    {p.title}
                  </h4>
                  <p className="text-xs text-ink-muted line-clamp-2 mt-1">{p.description}</p>
                </div>
              </div>

              <div className="pt-4 mt-4 border-t border-border flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {p.live_demo && (
                    <a
                      href={p.live_demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-mono text-pink-500 hover:underline flex items-center gap-1"
                    >
                      Demo <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                  {p.github_link && (
                    <a
                      href={p.github_link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-mono text-slate-500 hover:text-ink flex items-center gap-1 ml-2"
                    >
                      GitHub <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>

                <div className="flex items-center gap-1.5 flex-wrap">
                  <button
                    type="button"
                    onClick={() => handleToggleProjectPlacement(p._id || String(idx), 'show_on_home')}
                    className={`px-2 py-1 rounded-lg text-[10px] font-mono font-semibold transition-colors cursor-pointer border ${
                      p.show_on_home !== false
                        ? 'text-emerald-700 dark:text-emerald-300 bg-emerald-500/10 border-emerald-500/30'
                        : 'text-slate-400 bg-surface-2 border-border'
                    }`}
                    title="Bật/tắt hiển thị trên Trang Chủ"
                  >
                    Trang chủ
                  </button>
                  <button
                    type="button"
                    onClick={() => handleToggleProjectPlacement(p._id || String(idx), 'show_on_freelance')}
                    className={`px-2 py-1 rounded-lg text-[10px] font-mono font-semibold transition-colors cursor-pointer border ${
                      p.show_on_freelance
                        ? 'text-pink-600 dark:text-pink-300 bg-pink-500/10 border-pink-500/30'
                        : 'text-slate-400 bg-surface-2 border-border'
                    }`}
                    title="Bật/tắt hiển thị trên trang Freelance"
                  >
                    Freelance
                  </button>
                  <button
                    type="button"
                    onClick={() => handleToggleProjectHidden(p._id || String(idx))}
                    className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                      p.hidden
                        ? 'text-rose-500 bg-rose-500/10 hover:bg-rose-500/20'
                        : 'text-emerald-600 bg-emerald-500/10 hover:bg-emerald-500/20'
                    }`}
                    title={
                      p.hidden
                        ? 'Dự án đang ẩn. Bấm để hiển thị'
                        : 'Dự án đang hiển thị. Bấm để ẩn'
                    }
                  >
                    {p.hidden ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleEditProjectClick(p)}
                    className="p-1.5 rounded-lg text-slate-500 hover:text-pink-500 hover:bg-surface-2 transition-colors cursor-pointer"
                    title="Chỉnh sửa"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteProject(p._id || '')}
                    className="p-1.5 rounded-lg text-rose-500 hover:bg-rose-500/10 transition-colors cursor-pointer"
                    title="Xóa dự án"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Media Picker Modal */}
      <MediaPickerModal
        isOpen={isMediaPickerOpen}
        onClose={() => setIsMediaPickerOpen(false)}
        onSelect={(url) => {
          setProjectForm((prev) => ({ ...prev, image_url: url }));
          setIsMediaPickerOpen(false);
          showToast('Đã chọn ảnh bìa từ Thư viện Cloudinary!', 'success');
        }}
        mediaList={mediaList}
        loadingMedia={loadingMedia}
        fetchMediaList={fetchMediaList}
      />
    </div>
  );
};
