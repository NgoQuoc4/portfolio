import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { getModelToken } from '@nestjs/mongoose';
import { User, UserDocument } from './auth/schemas/user.schema';
import { Project, ProjectDocument } from './projects/schemas/project.schema';
import { Model } from 'mongoose';

const seedProjects = [
  {
    title: 'Spool (Threads Clone)',
    description:
      'Nền tảng mạng xã hội kết nối cộng đồng theo thời gian thực lấy cảm hứng từ Meta Threads: bảng tin, trò chuyện trực tiếp qua Socket.IO, phát video HLS và tích hợp AI.',
    image_url:
      'https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=1200&q=80',
    tech_stack: ['React 19', 'TypeScript', 'Vite', 'Zustand', 'TanStack Query', 'Socket.IO', 'Express', 'Prisma', 'MongoDB'],
    category: '0 → 1',
    year: '2026',
    brand_logo: 'Spool Social',
    metrics: [
      'Cập nhật bảng tin & thông báo thời gian thực với Socket.IO',
      'Xử lý & phát video streaming (HLS.js, FFmpeg) mượt mà',
      'Kiến trúc full-stack Express + Prisma + MongoDB & JWT Auth',
    ],
    live_demo: 'https://spool-olive.vercel.app/',
    github_link: 'https://github.com/NgoQuoc4/Spool',
    sort_order: 0,
    hidden: false,
    show_on_home: true,
    show_on_freelance: true,
  },
  {
    title: 'Kim Tuyến (KimBling) — The Art of Presence',
    description:
      'Website hồ sơ năng lực & hệ thống quản trị nội dung (CMS) cho MC Song ngữ, Host truyền hình VTV4 / Podcast How2Money và Giảng viên giọng nói NOI Academy.',
    image_url: 'https://kimtuyen.blog/images/kimtuyen-hero-nobg.webp',
    tech_stack: ['Next.js 14', 'TypeScript', 'NestJS', 'Prisma', 'TailwindCSS', 'Framer Motion', 'TanStack Query', 'Cloudinary'],
    category: '0 → 1',
    year: '2026',
    brand_logo: 'KimBling Portfolio',
    metrics: [
      'Giao diện Editorial Bento & Classic Luxury với Instrument Serif',
      'Backend NestJS + Prisma bảo mật (JWT, Helmet, Throttler)',
      'Tích hợp Cloudinary CDN, Resend email & tối ưu SEO đa từ khóa',
    ],
    live_demo: 'https://www.kimtuyen.blog/',
    github_link: 'https://github.com/kimtuyennguyenthi/portfolio',
    sort_order: 1,
    hidden: false,
    show_on_home: true,
    show_on_freelance: true,
  },
];

async function seed() {
  const app = await NestFactory.createApplicationContext(AppModule);
  const userModel = app.get<Model<UserDocument>>(getModelToken(User.name));
  const projectModel = app.get<Model<ProjectDocument>>(getModelToken(Project.name));

  const existing = await userModel.findOne({ username: 'admin' });
  if (!existing) {
    const user = new userModel({
      username: 'admin',
      password: 'password123',
    });
    await user.save();
    console.log('✅ Created default admin: admin / password123');
  } else {
    console.log('ℹ️ Admin user already exists.');
  }

  for (const proj of seedProjects) {
    const found = await projectModel.findOne({ live_demo: proj.live_demo });
    if (!found) {
      await new projectModel(proj).save();
      console.log(`✅ Seeded project: ${proj.title}`);
    } else {
      console.log(`ℹ️ Project already exists: ${proj.title}`);
    }
  }

  await app.close();
}

seed();
