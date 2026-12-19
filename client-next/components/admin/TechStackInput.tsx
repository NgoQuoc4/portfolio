'use client';

import React, { useState } from 'react';
import { Plus, X } from 'lucide-react';

export const DEFAULT_TECH_SUGGESTIONS = [
  'ReactJS',
  'Next.js',
  'TypeScript',
  'JavaScript (ES6+)',
  'TailwindCSS',
  'Framer Motion',
  'Zustand',
  'TanStack Query',
  'Redux Toolkit',
  'Vite',
  'HTML5 / CSS3',
  'Node.js',
  'NestJS',
  'Express.js',
  'Prisma ORM',
  'PostgreSQL',
  'MongoDB',
  'MySQL',
  'RESTful APIs',
  'JWT Auth',
  'Socket.IO',
  'Cloudinary',
  'Git / GitHub',
  'Docker',
  'Vercel',
  'OpenAI API',
  'SEO Optimization',
  'Figma',
  'Liquid (Shopify)',
  'Playwright',
  'Vitest',
];

interface TechStackInputProps {
  label?: string;
  value: string;
  onChange: (nextValue: string) => void;
  suggestions?: string[];
  placeholder?: string;
  maxSuggestions?: number;
}

export const TechStackInput: React.FC<TechStackInputProps> = ({
  label,
  value,
  onChange,
  suggestions = [],
  placeholder = 'Nhập công nghệ rồi nhấn Enter (hoặc chọn từ gợi ý bên dưới)...',
  maxSuggestions = 24,
}) => {
  const [input, setInput] = useState('');

  const selectedTags = value
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);

  const allSuggestions = Array.from(new Set([...suggestions, ...DEFAULT_TECH_SUGGESTIONS]));

  const filteredSuggestions = allSuggestions.filter((item) => {
    const exists = selectedTags.some((t) => t.toLowerCase() === item.toLowerCase());
    if (exists) return false;
    if (input.trim()) {
      return item.toLowerCase().includes(input.trim().toLowerCase());
    }
    return true;
  });

  const addTags = (raw: string) => {
    const parts = raw
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    if (parts.length === 0) return;

    const merged = [...selectedTags];
    for (const part of parts) {
      if (!merged.some((t) => t.toLowerCase() === part.toLowerCase())) {
        merged.push(part);
      }
    }
    onChange(merged.join(', '));
    setInput('');
  };

  const removeTag = (tagToRemove: string) => {
    onChange(selectedTags.filter((t) => t !== tagToRemove).join(', '));
  };

  return (
    <div>
      {label && (
        <label className="block text-xs font-mono text-slate-500 mb-1.5">
          {label} ({selectedTags.length} thẻ)
        </label>
      )}

      <div className="p-3 rounded-xl bg-surface-1 border border-border space-y-2.5">
        {selectedTags.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {selectedTags.map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-pink-500/10 text-pink-600 dark:text-pink-300 border border-pink-500/20 text-xs font-mono font-medium"
              >
                <span>{tag}</span>
                <button
                  type="button"
                  onClick={() => removeTag(tag)}
                  className="p-0.5 rounded-full hover:bg-pink-500/20 transition-colors cursor-pointer"
                  title={`Xóa ${tag}`}
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            ))}
          </div>
        )}

        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ',') {
                e.preventDefault();
                addTags(input);
              }
            }}
            onBlur={() => {
              if (input.trim()) addTags(input);
            }}
            placeholder={placeholder}
            className="flex-1 px-3 py-1.5 rounded-lg bg-surface-2 border border-border text-xs text-ink focus:border-pink-500 focus:outline-none"
          />
          <button
            type="button"
            onClick={() => addTags(input)}
            disabled={!input.trim()}
            className="px-3 py-1.5 rounded-lg bg-surface-2 hover:bg-surface-3 border border-border text-xs font-semibold text-ink disabled:opacity-40 cursor-pointer inline-flex items-center gap-1 shrink-0"
          >
            <Plus className="w-3.5 h-3.5 text-pink-500" />
            <span>Thêm thẻ</span>
          </button>
        </div>
      </div>

      {filteredSuggestions.length > 0 && (
        <div className="mt-2">
          <span className="text-[10px] font-mono text-ink-subtle block mb-1.5">
            Gợi ý nhanh (bấm để thêm):
          </span>
          <div className="flex flex-wrap gap-1.5 max-h-24 overflow-y-auto pr-1">
            {filteredSuggestions.slice(0, maxSuggestions).map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => addTags(item)}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-surface-1 hover:bg-pink-500/10 border border-border hover:border-pink-500/40 text-[11px] font-mono text-ink-muted hover:text-pink-600 dark:hover:text-pink-300 transition-colors cursor-pointer"
              >
                <Plus className="w-3 h-3 text-pink-500" />
                <span>{item}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
