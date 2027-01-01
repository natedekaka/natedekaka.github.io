import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'zod';

const baseSchema = {
  title: z.string(),
  date: z.coerce.date(),
  // Full publish timestamp used to order posts deterministically when several share the same `date`.
  publishedAt: z.coerce.date().optional(),
  // Last substantive content update (optional). Show only when intentionally set.
  updatedAt: z.coerce.date().optional(),
  description: z.string(),
  image: z.string().optional(),
  draft: z.boolean().default(false),
};

const kegiatanSchema = z.object({
  ...baseSchema,
  jenis: z.enum(['kegiatan', 'mengajar', 'refleksi', 'dokumentasi', 'personal']).default('kegiatan'),
  tags: z.array(z.string()).default([]),
  lang: z.enum(['id', 'en']).default('id'),
});

const artikelSchema = z.object({
  ...baseSchema,
  kelas: z.enum(['X', 'XI', 'XII', 'Umum']),
  elemen: z.string().default(''),
  topik: z.array(z.string()).default([]),
  tags: z.array(z.string()).default([]),
  seri: z.object({
    id: z.string(),
    judul: z.string(),
    bagian: z.number().int().positive(),
    total: z.number().int().positive(),
  }).optional(),
  sumber: z.array(z.object({
    nama: z.string(),
    url: z.string().url(),
    catatan: z.string().optional(),
  })).default([]),
  lang: z.enum(['id', 'en']).default('id'),
});

const kegiatan = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './content/kegiatan' }),
  schema: kegiatanSchema,
});

const artikel = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './content/artikel' }),
  schema: artikelSchema,
});

const kegiatanEn = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './content/en/kegiatan' }),
  schema: kegiatanSchema,
});

const artikelEn = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './content/en/artikel' }),
  schema: artikelSchema,
});

export const collections = { kegiatan, artikel, kegiatanEn, artikelEn };
