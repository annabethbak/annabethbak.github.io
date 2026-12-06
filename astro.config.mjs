// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import react from '@astrojs/react';
import keystatic from '@keystatic/astro';
import { satteri } from '@astrojs/markdown-satteri';
import { tipBoxPlugin } from './src/lib/tip-box-plugin.mjs';

// 글쓰기 화면(Keystatic)은 내 PC에서 `npm run dev`로 실행할 때만 켭니다.
// `npm run build`(공개용)에는 /keystatic 관리 화면과 저장 API가 아예 포함되지 않습니다.
const isDev = process.argv.includes('dev');

export default defineConfig({
  // GitHub Pages 주소입니다. 저장소 이름이 반드시 "annabethbak.github.io" 여야 이 주소(하위 경로 없음)로 열립니다.
  // 도메인(예: ssuulife.kr)을 연결하면 그 주소로 바꿔 주세요.
  // sitemap.xml, canonical, hreflang 링크가 모두 이 값을 기준으로 만들어집니다.
  site: 'https://annabethbak.github.io',
  trailingSlash: 'ignore', // 'always'로 하면 Keystatic 관리 화면 주소가 404가 됩니다
  devToolbar: { enabled: false }, // 개발 중 화면 하단의 Astro 도구 막대 숨김
  i18n: {
    locales: ['ko', 'en'],
    defaultLocale: 'ko',
    routing: {
      prefixDefaultLocale: true, // 한국어도 /ko/ 아래에 둡니다.
      // 루트(/) → /ko/ 이동은 src/pages/index.astro 가 담당합니다.
      redirectToDefaultLocale: false,
    },
  },
  integrations: [
    ...(isDev ? [react(), keystatic()] : []),
    sitemap({
      i18n: { defaultLocale: 'ko', locales: { ko: 'ko-KR', en: 'en-US' } },
      filter: (page) => !page.includes('/404') && !page.includes('/keystatic') && new URL(page).pathname !== '/',
    }),
  ],
  markdown: {
    // Astro 7 기본 Markdown 엔진(Sätteri) + 팁 박스 플러그인
    processor: satteri({ hastPlugins: [tipBoxPlugin] }),
  },
});
