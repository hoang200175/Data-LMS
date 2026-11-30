import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const media = z.object({
  kind: z.enum(['video', 'audio']),
  title: z.string(),
  src: z.string().optional(), // YouTube URL/ID, hoặc đường dẫn file audio trong public/
  note: z.string().optional(),
  lang: z.string().optional(),
  minutes: z.number().optional(),
});

const slide = z.object({
  lesson: z.string().optional(), // "Bài 2.1"
  title: z.string(),
  points: z.array(z.string()), // 2–4 ý cốt lõi theo nguyên tắc 80/20
  takeaway: z.string().optional(), // một câu "nhớ mang theo"
});

const weeks = defineCollection({
  loader: glob({ pattern: '*.mdx', base: './src/content/weeks' }),
  schema: z.object({
    week: z.number(),
    title: z.string(),
    minutes: z.number().optional(),
    // Trạng thái duyệt nội dung: nhap = bản nháp chờ duyệt, da-duyet = đã duyệt
    review: z.enum(['nhap', 'da-duyet']).default('nhap'),
    goals: z.array(z.string()).optional(), // "Sau tuần này bạn có thể…"
    media: z.array(media).optional(), // video/audio tóm tắt tuần, hiện ở đầu trang
    slides: z.array(slide).optional(), // slide tóm tắt 80/20, hiện ngay dưới video
  }),
});

export const collections = { weeks };
