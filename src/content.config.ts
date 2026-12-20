import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'zod';

const kegiatan = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './content/kegiatan' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    description: z.string(),
    jenis: z.enum(['kegiatan', 'mengajar', 'refleksi', 'dokumentasi', 'personal']).default('kegiatan'),
    tags: z.array(z.string()).default([]),
    image: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

const artikel = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './content/artikel' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    description: z.string(),
    kelas: z.enum(['X', 'XI', 'XII', 'Umum']),
    elemen: z.string().default(''),
    topik: z.array(z.string()).default([]),
    tags: z.array(z.string()).default([]),
    sumber: z.array(z.object({
      nama: z.string(),
      url: z.string().url(),
      catatan: z.string().optional(),
    })).default([]),
    image: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { kegiatan, artikel };
