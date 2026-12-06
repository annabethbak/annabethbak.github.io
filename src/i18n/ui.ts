// 한국어·영어 UI 문자열과 메뉴 정의
export const LANGS = ['ko', 'en'] as const;
export type Lang = (typeof LANGS)[number];

export const HTML_LANG: Record<Lang, string> = { ko: 'ko-KR', en: 'en-US' };

export interface CategoryDef {
  slug: string;
  label: string;
  sub: string;
  description: string;
  /** 다른 언어의 대응 카테고리 */
  pair: string;
}

export const CATEGORIES: Record<Lang, CategoryDef[]> = {
  ko: [
    { slug: 'life', label: 'LIFE', sub: '일상', pair: 'life', description: '작은 집, 평범한 하루, 생활의 기록.' },
    { slug: 'table', label: 'TABLE', sub: '식탁·집밥', pair: 'food', description: '집에서 차리는 밥상과 부엌의 이야기.' },
    { slug: 'travel', label: 'TRAVEL', sub: '여행', pair: 'travel', description: '가까운 곳과 먼 곳, 여행의 준비와 기록.' },
    { slug: 'stories', label: 'STORIES', sub: '에세이·이야기', pair: 'stories', description: '사진과 문장으로 남기는 짧은 이야기.' },
  ],
  en: [
    { slug: 'life', label: 'LIFE', sub: 'Everyday Korea', pair: 'life', description: 'What ordinary days look like in Korea right now.' },
    { slug: 'food', label: 'FOOD', sub: 'Home cooking', pair: 'table', description: 'Simple Korean meals from a home kitchen.' },
    { slug: 'travel', label: 'TRAVEL', sub: 'Trips', pair: 'travel', description: 'Notes from trips in and around Korea.' },
    { slug: 'stories', label: 'STORIES', sub: 'Essays', pair: 'stories', description: 'Short essays and photo stories.' },
  ],
};

export const PICK_GROUP_LABELS: Record<Lang, Record<string, string>> = {
  ko: { 'kitchen-table': 'Kitchen & Table', living: 'Living', 'travel-essentials': 'Travel Essentials' },
  en: { 'kitchen-table': 'Kitchen & Table', living: 'Living', 'travel-essentials': 'Travel Essentials' },
};

export const ui = {
  ko: {
    'site.name': 'SSUU LIFE',
    'site.nameLocal': '쑤우라이프',
    'site.tagline': '평범한 하루에서 발견한 특별한 장면들',
    'site.taglineEn': 'Ordinary Days, Beautiful Stories.',
    'site.description': '쑤우라이프는 일상, 집밥, 여행, 이야기를 담는 라이프스타일 매거진입니다.',
    'nav.home': 'HOME',
    'nav.picks': 'SSUU PICKS',
    'nav.about': 'ABOUT',
    'nav.search': '검색',
    'nav.menu': '메뉴',
    'nav.close': '닫기',
    'lang.switchTo': 'English로 보기',
    'hero.eyebrow': 'Lifestyle Journal — Korean & English',
    'home.latest': 'Latest Stories',
    'home.latestSub': '최신 글',
    'home.everyday': 'Everyday Korea',
    'home.everydaySub': '해외 독자를 위해 영어로 쓰는 요즘 한국 일상',
    'home.everydayNote': '이 섹션의 글은 영어로 작성됩니다.',
    'home.table': 'From the Table',
    'home.tableSub': '식탁과 집밥',
    'home.travel': 'Travel Notes',
    'home.travelSub': '여행 기록',
    'home.picks': 'SSUU PICKS',
    'home.picksSub': '글 속에서 소개한 물건과 서비스를 한곳에',
    'home.about': 'About SSUU',
    'home.aboutText':
      '쑤우라이프는 평범한 하루의 장면을 기록하는 개인 라이프스타일 매거진입니다. 집에서 차리는 밥상, 가까운 여행, 생활 속 물건과 짧은 이야기를 한국어와 영어로 나눕니다.',
    'common.viewAll': '전체 보기',
    'common.readMore': '읽기',
    'common.sample': '샘플',
    'common.samplePost': '샘플 글 — 실제 경험담이 아닌 디자인 확인용 예시입니다.',
    'common.empty': '아직 글이 없습니다. 곧 채워질 예정입니다.',
    'common.english': 'English',
    'common.minRead': '분 읽기',
    'post.picks': '이 글에서 소개한 것',
    'post.morePicks': 'SSUU PICKS에서 더 보기',
    'post.related': '함께 읽기',
    'post.tags': '태그',
    'post.otherLang': 'Read in English',
    'pick.pending': '링크 준비 중',
    'pick.buy': '자세히 보기',
    'pick.samplePick': '샘플 상품',
    'pick.featuredIn': '소개된 글',
    'picks.title': 'SSUU PICKS',
    'picks.lead': '쑤우라이프의 글 속에서 소개한 물건과 서비스를 한곳에 모았습니다.',
    'picks.all': '전체',
    'picks.empty': '이 분류에는 아직 소개한 항목이 없습니다.',
    'affiliate.notice':
      '이 영역의 일부 링크는 제휴 링크가 될 수 있으며, 링크를 통해 구매·예약하면 쑤우라이프가 수수료를 받을 수 있습니다.',
    'affiliate.pendingNotice': '현재는 제휴 프로그램 가입 전이라 실제 구매 링크가 연결되어 있지 않습니다.',
    'affiliate.more': '제휴 고지 전문',
    'search.title': '검색',
    'search.placeholder': '제목, 설명, 태그로 검색',
    'search.hint': '검색어를 입력해 주세요.',
    'search.none': '검색 결과가 없습니다.',
    'search.count': '건의 글',  // 숫자 바로 뒤에 붙음: 3건의 글
    'search.noscript': '검색은 JavaScript가 켜져 있어야 동작합니다.',
    'footer.about': '소개',
    'footer.disclosure': '제휴 고지',
    'footer.privacy': '개인정보처리방침',
    'footer.note': '이 사이트는 v0.4 디자인 시안이며, 모든 글과 상품은 샘플입니다.',
  },
  en: {
    'site.name': 'SSUU LIFE',
    'site.nameLocal': '쑤우라이프',
    'site.tagline': 'Ordinary days, beautiful stories.',
    'site.taglineEn': 'Everyday life in Korea, written by hand.',
    'site.description': 'SSUU LIFE is a lifestyle journal about everyday life, home cooking and travel in Korea.',
    'nav.home': 'HOME',
    'nav.picks': 'SSUU PICKS',
    'nav.about': 'ABOUT',
    'nav.search': 'Search',
    'nav.menu': 'Menu',
    'nav.close': 'Close',
    'lang.switchTo': '한국어로 보기',
    'hero.eyebrow': 'Lifestyle Journal — Korean & English',
    'home.latest': 'Latest Stories',
    'home.latestSub': 'New on the journal',
    'home.everyday': 'Everyday Korea',
    'home.everydaySub': 'What ordinary days in Korea look like right now',
    'home.everydayNote': '',
    'home.table': 'From the Table',
    'home.tableSub': 'Korean home cooking',
    'home.travel': 'Travel Notes',
    'home.travelSub': 'Trips in and around Korea',
    'home.picks': 'SSUU PICKS',
    'home.picksSub': 'Things mentioned in our stories, gathered in one place',
    'home.about': 'About SSUU',
    'home.aboutText':
      'SSUU LIFE is a personal lifestyle journal about ordinary days. The English edition is written separately — not machine-translated — for readers curious about everyday life in Korea today.',
    'common.viewAll': 'View all',
    'common.readMore': 'Read',
    'common.sample': 'Sample',
    'common.samplePost': 'Sample post — placeholder text for design review, not a real experience.',
    'common.empty': 'No stories here yet. Coming soon.',
    'common.english': 'English',
    'common.minRead': 'min read',
    'post.picks': 'Mentioned in this story',
    'post.morePicks': 'See more in SSUU PICKS',
    'post.related': 'Keep reading',
    'post.tags': 'Tags',
    'post.otherLang': '한국어로 읽기',
    'pick.pending': 'Link coming soon',
    'pick.buy': 'View',
    'pick.samplePick': 'Sample item',
    'pick.featuredIn': 'Featured in',
    'picks.title': 'SSUU PICKS',
    'picks.lead': 'Things mentioned in SSUU LIFE stories, gathered in one place.',
    'picks.all': 'All',
    'picks.empty': 'Nothing in this group yet.',
    'affiliate.notice':
      'Some links in this section may become affiliate links. If you buy or book through them, SSUU LIFE may earn a commission.',
    'affiliate.pendingNotice': 'We have not joined any affiliate program yet, so no purchase links are live.',
    'affiliate.more': 'Full disclosure',
    'search.title': 'Search',
    'search.placeholder': 'Search titles, descriptions and tags',
    'search.hint': 'Type something to search.',
    'search.none': 'No results.',
    'search.count': 'stories',
    'search.noscript': 'Search requires JavaScript.',
    'footer.about': 'About',
    'footer.disclosure': 'Affiliate Disclosure',
    'footer.privacy': 'Privacy Policy',
    'footer.note': 'This is the v0.4 design preview. All posts and items are samples.',
  },
} as const;

export type UIKey = keyof (typeof ui)['ko'];

export function t(lang: Lang, key: UIKey): string {
  return ui[lang][key] ?? ui.ko[key];
}
