// Keystatic 글쓰기 화면 설정
// - 지금은 "local" 모드: 내 PC에서 `npm run dev`를 켰을 때만 http://127.0.0.1:4321/keystatic 에서 열립니다.
//   `npm run build`로 만드는 공개용 사이트에는 글쓰기 화면이 포함되지 않습니다 (astro.config.mjs 참고).
// - 나중에 인터넷 어디서나 쓰고 싶으면 storage를 GitHub 모드로 바꿉니다.
//   (GitHub 로그인 + 저장소 쓰기 권한이 있는 사람만 저장 가능. 호스팅이 필요하며 README 참고)
import { collection, config, fields } from '@keystatic/core';

type Lang = 'ko' | 'en';

const CATEGORY_OPTIONS: Record<Lang, { label: string; value: string }[]> = {
  ko: [
    { label: 'LIFE — 일상', value: 'life' },
    { label: 'TABLE — 식탁·집밥', value: 'table' },
    { label: 'TRAVEL — 여행', value: 'travel' },
    { label: 'STORIES — 에세이·이야기', value: 'stories' },
  ],
  en: [
    { label: 'LIFE — Everyday Korea', value: 'life' },
    { label: 'FOOD — Home cooking', value: 'food' },
    { label: 'TRAVEL — Trips', value: 'travel' },
    { label: 'STORIES — Essays', value: 'stories' },
  ],
};


function postsCollection(lang: Lang) {
  const ko = lang === 'ko';
  return collection({
    label: ko ? '글 — 한국어' : 'Posts — English',
    path: `src/content/posts/${lang}/*`,
    slugField: 'title',
    format: { contentField: 'content' },
    entryLayout: 'content',
    columns: ['title', 'pubDate'],
    schema: {
      title: fields.slug({
        name: { label: '제목', validation: { isRequired: true } },
        slug: {
          label: '주소(파일 이름)',
          description: '영문 소문자·숫자·하이픈(-)만 쓰세요. 예: autumn-picnic → /' + lang + '/카테고리/autumn-picnic/',
        },
      }),
      description: fields.text({
        label: '요약 설명',
        description: '검색 결과와 글 카드에 보이는 한두 문장 (200자 이내)',
        multiline: true,
        validation: { isRequired: true, length: { max: 200 } },
      }),
      lang: fields.select({ label: '언어 (바꾸지 마세요)', options: [{ label: ko ? '한국어' : 'English', value: lang }], defaultValue: lang }),
      category: fields.select({ label: '카테고리', options: CATEGORY_OPTIONS[lang], defaultValue: 'life' }),
      pubDate: fields.date({ label: '발행일', defaultValue: { kind: 'today' }, validation: { isRequired: true } }),
      updatedDate: fields.date({ label: '수정일 (선택)' }),
      cover: fields.image({
        label: '대표 사진',
        // 글마다 폴더가 생깁니다: public/images/posts/<파일 이름>/cover.jpg
        directory: 'public/images/posts',
        publicPath: '/images/posts/',
        validation: { isRequired: true },
      }),
      coverAlt: fields.text({ label: '대표 사진 설명 (대체 텍스트)', description: '사진을 볼 수 없는 사람·검색엔진을 위한 설명', validation: { isRequired: true } }),
      tags: fields.array(fields.text({ label: '태그' }), { label: '태그', itemLabel: (p) => p.value }),
      picks: fields.multiRelationship({ label: '이 글에서 소개할 상품 (SSUU PICKS)', collection: `picks_${lang}` }),
      translationKey: fields.text({
        label: '번역 연결 키 (선택)',
        description: '같은 내용의 다른 언어 글이 있을 때만, 두 글에 같은 값을 적습니다. 예: home-cooked-meal',
      }),
      featured: fields.checkbox({ label: '추천 글', defaultValue: false }),
      isSample: fields.checkbox({ label: '샘플 글로 표시', defaultValue: false }),
      // 기본값은 false여야 합니다. true로 두면 draft 줄이 없는 기존 글을 저장할 때 글이 숨겨집니다.
      draft: fields.checkbox({ label: '임시 저장 (공개 사이트에 안 보임, 내 PC에서는 보임)', defaultValue: false }),
      content: fields.markdoc({
        label: '본문',
        extension: 'md',
        description: '팁 박스: 인용 블록 첫 줄을 "[!TIP] 제목"으로 시작하세요.',
        options: { image: { directory: 'public/images/posts', publicPath: '/images/posts/' } },
      }),
    },
  });
}

function picksCollection(lang: Lang) {
  const ko = lang === 'ko';
  return collection({
    label: ko ? 'SSUU PICKS — 한국어' : 'SSUU PICKS — English',
    path: `src/content/picks/${lang}/*`,
    slugField: 'name',
    format: { data: 'yaml' },
    columns: ['name', 'group'],
    schema: {
      name: fields.slug({
        name: { label: '상품 이름', validation: { isRequired: true } },
        slug: { label: '파일 이름', description: '영문 소문자·숫자·하이픈. 같은 상품의 한/영 파일은 이름을 같게 맞추세요.' },
      }),
      summary: fields.text({ label: '한두 문장 소개', multiline: true, validation: { isRequired: true, length: { max: 160 } } }),
      lang: fields.select({ label: '언어 (바꾸지 마세요)', options: [{ label: ko ? '한국어' : 'English', value: lang }], defaultValue: lang }),
      group: fields.select({
        label: '분류',
        options: [
          { label: 'Kitchen & Table', value: 'kitchen-table' },
          { label: 'Living', value: 'living' },
          { label: 'Travel Essentials', value: 'travel-essentials' },
        ],
        defaultValue: 'kitchen-table',
      }),
      image: fields.image({ label: '상품 사진', directory: 'public/images/picks', publicPath: '/images/picks/', validation: { isRequired: true } }),
      imageAlt: fields.text({ label: '사진 설명 (대체 텍스트)', validation: { isRequired: true } }),
      brand: fields.text({ label: '브랜드 (선택)' }),
      affiliateProgram: fields.select({
        label: '제휴 프로그램',
        options: [
          { label: '쿠팡 파트너스', value: 'coupang' },
          { label: '세시간전', value: 'sesigan' },
          { label: 'Amazon Associates', value: 'amazon' },
          { label: '없음', value: 'none' },
        ],
        defaultValue: ko ? 'coupang' : 'amazon',
      }),
      affiliateUrl: fields.text({
        label: '제휴 링크 (승인 후)',
        description: 'https:// 로 시작. 비워 두면 "링크 준비 중"으로 표시됩니다.',
        validation: { pattern: { regex: /^(https:\/\/.*)?$/, message: 'https:// 로 시작하는 주소만 넣을 수 있습니다.' } },
      }),
      status: fields.select({
        label: '상태',
        options: [{ label: '실제 상품', value: 'active' }, { label: '샘플', value: 'sample' }],
        defaultValue: 'active',
      }),
      order: fields.integer({ label: '정렬 순서 (작을수록 앞)', defaultValue: 100 }),
    },
  });
}

export default config({
  storage: { kind: 'local' },
  ui: {
    brand: { name: 'SSUU LIFE 글쓰기' },
    navigation: {
      '한국어': ['posts_ko', 'picks_ko'],
      'English': ['posts_en', 'picks_en'],
    },
  },
  collections: {
    posts_ko: postsCollection('ko'),
    posts_en: postsCollection('en'),
    picks_ko: picksCollection('ko'),
    picks_en: picksCollection('en'),
  },
});
