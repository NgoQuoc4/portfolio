import React from 'react';

export type AdminTabId =
  | 'overview'
  | 'hero'
  | 'about'
  | 'projects'
  | 'experience'
  | 'contact'
  | 'footer'
  | 'freelance'
  | 'resume'
  | 'media'
  | 'messages';

export type PageFilterId = 'all' | 'content' | 'portfolio' | 'system';

export interface NavItem {
  id: AdminTabId;
  href: string;
  label: string;
  icon: React.ElementType;
  desc: string;
  pageId: 'content' | 'portfolio' | 'system';
  pageName: string;
  pagePath: string;
  count?: number;
  badge?: string;
}

export interface PageSectionGroup {
  id: 'content' | 'portfolio' | 'system';
  title: string;
  path?: string;
  badge?: string;
  description?: string;
  items: NavItem[];
}

export interface MediaResource {
  asset_id: string;
  public_id: string;
  secure_url: string;
  format: string;
  width: number;
  height: number;
  bytes: number;
  created_at: string;
  folder?: string;
  url?: string;
  resource_type?: string;
  type?: string;
  version?: number;
}
