import { getCollection, type CollectionEntry } from 'astro:content';
import { CATEGORIES, LANGS, type Lang } from './ui';

export type Post = CollectionEntry<'posts'>;
export type Pick = CollectionEntry<'picks'>;

export const otherLang = (lang: Lang): Lang => (lang === 'ko' ? 'en' : 'ko');
export const isLang = (v: unknown): v is Lang => LANGS.includes(v as Lang);

/** 'ko/sample-slug' → 'sample-slug' */
export const entrySlug = (id: string) => id.split('/').slice(1).join('/');

export const homeUrl = (lang: Lang) => `/${lang}/`;
export const categoryUrl = (lang: Lang, slug: string) => `/${lang}/${slug}/`;
export const postUrl = (p: Post) => `/${p.data.lang}/${p.data.category}/${entrySlug(p.id)}/`;
export const pageUrl = (lang: Lang, page: string) => `/${lang}/${page}/`;

export function getCategory(lang: Lang, slug: string) {
  return CATEGORIES[lang].find((c) => c.slug === slug);
}

export async function getPosts(lang?: Lang): Promise<Post[]> {
  // 임시 저장(draft) 글은 내 PC 개발 모드에서만 보이고, 공개용 빌드에서는 빠집니다.
  const all = await getCollection('posts', (p) => (import.meta.env.DEV || !p.data.draft) && (!lang || p.data.lang === lang));
  for (const p of all) {
    if (!p.id.startsWith(`${p.data.lang}/`))
      throw new Error(`[posts] ${p.id}: lang(${p.data.lang})과 폴더가 다릅니다.`);
  }
  return all.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

export async function getPicks(lang: Lang): Promise<Pick[]> {
  const all = await getCollection('picks', (p) => p.data.lang === lang);
  for (const p of all) {
    if (!p.id.startsWith(`${lang}/`)) throw new Error(`[picks] ${p.id}: lang과 폴더가 다릅니다.`);
  }
  return all.sort((a, b) => a.data.order - b.data.order || a.data.name.localeCompare(b.data.name));
}

/** 글의 picks 목록(파일 이름)을 실제 상품 데이터로 바꿉니다. 없는 이름이면 빌드 오류. */
export async function resolvePicks(post: Post): Promise<Pick[]> {
  const picks = await getPicks(post.data.lang);
  return post.data.picks.map((key) => {
    const found = picks.find((p) => entrySlug(p.id) === key);
    if (!found)
      throw new Error(
        `[posts] ${post.id}: picks에 적은 "${key}"를 src/content/picks/${post.data.lang}/ 에서 찾을 수 없습니다.`,
      );
    return found;
  });
}

/** 대응 번역 글 (translationKey가 같은 다른 언어 글). 없으면 undefined */
export async function getTranslation(post: Post): Promise<Post | undefined> {
  if (!post.data.translationKey) return undefined;
  const others = await getPosts(otherLang(post.data.lang));
  return others.find((o) => o.data.translationKey === post.data.translationKey);
}

/** 각 상품이 소개된 글 목록 */
export async function postsUsingPick(pick: Pick): Promise<Post[]> {
  const key = entrySlug(pick.id);
  const posts = await getPosts(pick.data.lang);
  return posts.filter((p) => p.data.picks.includes(key));
}

export function readingMinutes(body: string | undefined, lang: Lang) {
  const text = (body ?? '').replace(/[#>*_`\[\]()!-]/g, '');
  if (lang === 'ko') return Math.max(1, Math.round(text.replace(/\s/g, '').length / 500));
  return Math.max(1, Math.round(text.split(/\s+/).filter(Boolean).length / 220));
}

export function formatDate(d: Date, lang: Lang) {
  return new Intl.DateTimeFormat(lang === 'ko' ? 'ko-KR' : 'en-US', {
    year: 'numeric',
    month: lang === 'ko' ? 'long' : 'short',
    day: 'numeric',
    timeZone: 'Asia/Seoul',
  }).format(d);
}
