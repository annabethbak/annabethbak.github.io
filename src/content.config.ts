// 콘텐츠 스키마 — 글(posts)과 추천 상품(picks)
// 폴더 구조와 필드 이름은 나중에 Keystatic 편집기를 붙이기 쉽게 단순하게 유지합니다.
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Keystatic 편집기는 빈 칸을 null 또는 ''로 저장할 수 있어서, 빈 값은 "없음"으로 처리합니다.
const blankToUndef = (v: unknown) => (v === null || v === '' ? undefined : v);
const optionalText = z.preprocess(blankToUndef, z.string().optional());

export const CATEGORY_SLUGS = ['life', 'table', 'food', 'travel', 'stories'] as const;
export const PICK_GROUPS = ['kitchen-table', 'living', 'travel-essentials'] as const;
export const AFFILIATE_PROGRAMS = ['coupang', 'sesigan', 'amazon', 'none'] as const;

/**
 * 글: src/content/posts/{ko|en}/{slug}.md
 * - 한국어 글과 영어 글은 별도 파일입니다.
 * - 같은 내용을 다룬 대응 글이 있을 때만 양쪽에 같은 translationKey를 적습니다.
 */
const posts = defineCollection({
  loader: glob({ base: './src/content/posts', pattern: '{ko,en}/**/*.md' }),
  schema: z
    .object({
      title: z.string().min(1),
      description: z.string().min(1).max(200),
      lang: z.enum(['ko', 'en']),
      category: z.enum(CATEGORY_SLUGS),
      pubDate: z.coerce.date(),
      updatedDate: z.preprocess(blankToUndef, z.coerce.date().optional()),
      cover: z.string().min(1),
      coverAlt: z.string().min(1),
      tags: z.preprocess((v) => (v === null ? undefined : v), z.array(z.string()).default([])),
      /** 같은 언어 폴더(src/content/picks/{lang}/)의 상품 파일 이름(확장자 제외) */
      picks: z.preprocess((v) => (v === null ? undefined : v), z.array(z.string()).default([])),
      translationKey: optionalText,
      featured: z.boolean().default(false),
      isSample: z.boolean().default(false),
      draft: z.boolean().default(false),
    })
    .superRefine((d, ctx) => {
      if (d.lang === 'ko' && d.category === 'food')
        ctx.addIssue({ code: 'custom', message: '한국어 글은 food 대신 table 카테고리를 사용합니다.' });
      if (d.lang === 'en' && d.category === 'table')
        ctx.addIssue({ code: 'custom', message: 'English posts use "food" instead of "table".' });
    }),
});

/**
 * 추천 상품: src/content/picks/{ko|en}/{id}.yaml
 * - 언어별로 파일을 따로 둡니다. 같은 상품이면 ko/en 파일 이름을 같게 맞춥니다.
 * - affiliateUrl이 비어 있으면 화면에 "링크 준비 중"이 표시됩니다.
 */
const picks = defineCollection({
  loader: glob({ base: './src/content/picks', pattern: '{ko,en}/**/*.{yaml,yml}' }),
  schema: z.object({
    name: z.string().min(1),
    summary: z.string().min(1).max(160),
    lang: z.enum(['ko', 'en']),
    group: z.enum(PICK_GROUPS),
    image: z.string().min(1),
    imageAlt: z.string().min(1),
    brand: optionalText,
    affiliateProgram: z.enum(AFFILIATE_PROGRAMS).default('none'),
    affiliateUrl: z
      .preprocess((v) => (v === null || v === undefined ? '' : v), z.string())
      .refine((v) => v === '' || /^https:\/\//.test(v), { message: 'affiliateUrl은 비워 두거나 https:// 로 시작해야 합니다.' }),
    status: z.enum(['sample', 'active']).default('sample'),
    order: z.number().default(100),
  }),
});

export const collections = { posts, picks };
