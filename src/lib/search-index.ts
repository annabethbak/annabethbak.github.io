// 빌드할 때 글 목록을 JSON으로 만들어 두고, 검색 페이지에서 브라우저가 이 파일을 읽어 검색합니다.
// (본문 전체가 아닌 제목·설명·태그·카테고리만 검색합니다.)
import type { Lang } from '../i18n/ui';
import { formatDate, getCategory, getPosts, postUrl } from '../i18n/utils';

export async function buildSearchIndex(lang: Lang) {
  const posts = await getPosts(lang);
  return posts.map((p) => ({
    title: p.data.title,
    description: p.data.description,
    tags: p.data.tags,
    category: getCategory(lang, p.data.category)?.label ?? p.data.category,
    date: formatDate(p.data.pubDate, lang),
    url: postUrl(p),
    cover: p.data.cover,
    sample: p.data.isSample,
  }));
}
