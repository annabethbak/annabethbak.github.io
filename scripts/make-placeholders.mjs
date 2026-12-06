// 연한 색 SVG 플레이스홀더 생성 스크립트 (한 번만 실행하면 됩니다)
// 생성된 그림은 public/images/placeholders/ 에 저장됩니다. 샘플 글·상품은 이 그림을 복사해 글/상품별 폴더에 두었습니다.
import { writeFileSync, mkdirSync } from 'node:fs';
const out = new URL('../public/images/placeholders/', import.meta.url);
mkdirSync(out, { recursive: true });
const P = { peach: '#F6DDD2', sage: '#DCE7DE', cream: '#F8F5EF', ivory: '#FFFDF9', white: '#FFFFFF', line: '#E6DFD5', ink: '#9A8F86' };
const label = (w, h) => `<text x="${w - 28}" y="${h - 26}" text-anchor="end" font-family="Georgia, serif" font-style="italic" font-size="${Math.round(w / 48)}" fill="${P.ink}" opacity="0.75">sample image</text>`;
const motifs = {
  // 그릇 (식탁)
  bowl: (w, h) => `<ellipse cx="${w / 2}" cy="${h * 0.58}" rx="${w * 0.24}" ry="${h * 0.05}" fill="${P.white}" opacity="0.9"/><path d="M${w * 0.28} ${h * 0.5} Q${w / 2} ${h * 0.82} ${w * 0.72} ${h * 0.5} Z" fill="${P.white}"/><ellipse cx="${w / 2}" cy="${h * 0.5}" rx="${w * 0.22}" ry="${h * 0.035}" fill="${P.sage}"/>`,
  // 창문 (일상)
  window: (w, h) => `<rect x="${w * 0.33}" y="${h * 0.18}" width="${w * 0.34}" height="${h * 0.6}" rx="${w * 0.17}" fill="${P.white}"/><line x1="${w / 2}" y1="${h * 0.2}" x2="${w / 2}" y2="${h * 0.78}" stroke="${P.line}" stroke-width="3"/><line x1="${w * 0.33}" y1="${h * 0.5}" x2="${w * 0.67}" y2="${h * 0.5}" stroke="${P.line}" stroke-width="3"/><circle cx="${w * 0.72}" cy="${h * 0.3}" r="${w * 0.06}" fill="${P.peach}" opacity="0.9"/>`,
  // 지평선과 해 (여행)
  horizon: (w, h) => `<circle cx="${w * 0.5}" cy="${h * 0.56}" r="${w * 0.14}" fill="${P.white}"/><rect x="0" y="${h * 0.6}" width="${w}" height="${h * 0.4}" fill="${P.sage}" opacity="0.7"/><path d="M0 ${h * 0.72} Q${w * 0.25} ${h * 0.66} ${w * 0.5} ${h * 0.72} T${w} ${h * 0.7} V${h} H0 Z" fill="${P.white}" opacity="0.6"/>`,
  // 잎 (이야기)
  leaf: (w, h) => `<path d="M${w * 0.5} ${h * 0.2} C${w * 0.68} ${h * 0.34} ${w * 0.68} ${h * 0.6} ${w * 0.5} ${h * 0.78} C${w * 0.32} ${h * 0.6} ${w * 0.32} ${h * 0.34} ${w * 0.5} ${h * 0.2} Z" fill="${P.white}"/><line x1="${w * 0.5}" y1="${h * 0.26}" x2="${w * 0.5}" y2="${h * 0.84}" stroke="${P.line}" stroke-width="3"/>`,
  // 원 두 개 (기본)
  circles: (w, h) => `<circle cx="${w * 0.42}" cy="${h * 0.5}" r="${w * 0.16}" fill="${P.white}"/><circle cx="${w * 0.58}" cy="${h * 0.5}" r="${w * 0.16}" fill="${P.peach}" opacity="0.55"/>`,
  // 컵·병 (생활)
  jar: (w, h) => `<rect x="${w * 0.38}" y="${h * 0.3}" width="${w * 0.24}" height="${h * 0.44}" rx="${w * 0.04}" fill="${P.white}"/><rect x="${w * 0.36}" y="${h * 0.26}" width="${w * 0.28}" height="${h * 0.06}" rx="${w * 0.015}" fill="${P.line}"/>`,
  // 가방 (여행용품)
  bag: (w, h) => `<rect x="${w * 0.3}" y="${h * 0.36}" width="${w * 0.4}" height="${h * 0.36}" rx="${w * 0.04}" fill="${P.white}"/><path d="M${w * 0.42} ${h * 0.36} V${h * 0.3} Q${w * 0.5} ${h * 0.24} ${w * 0.58} ${h * 0.3} V${h * 0.36}" fill="none" stroke="${P.white}" stroke-width="${w * 0.02}"/><line x1="${w * 0.3}" y1="${h * 0.5}" x2="${w * 0.7}" y2="${h * 0.5}" stroke="${P.line}" stroke-width="3"/>`,
  // 천 (패브릭)
  fabric: (w, h) => `<path d="M${w * 0.26} ${h * 0.3} H${w * 0.74} V${h * 0.62} Q${w * 0.5} ${h * 0.74} ${w * 0.26} ${h * 0.62} Z" fill="${P.white}"/><path d="M${w * 0.26} ${h * 0.4} H${w * 0.74} M${w * 0.26} ${h * 0.48} H${w * 0.74}" stroke="${P.sage}" stroke-width="4"/>`,
  // 촛불
  candle: (w, h) => `<rect x="${w * 0.4}" y="${h * 0.42}" width="${w * 0.2}" height="${h * 0.3}" rx="${w * 0.03}" fill="${P.white}"/><path d="M${w * 0.5} ${h * 0.28} Q${w * 0.54} ${h * 0.34} ${w * 0.5} ${h * 0.39} Q${w * 0.46} ${h * 0.34} ${w * 0.5} ${h * 0.28} Z" fill="${P.peach}"/>`,
};
const make = (name, bg, motif, w = 1200, h = 900) => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}"><rect width="${w}" height="${h}" fill="${bg}"/>${motifs[motif](w, h)}${label(w, h)}</svg>\n`;
  writeFileSync(new URL(`${name}.svg`, out), svg);
};
// 글 표지 (4:3)
make('post-life', P.peach, 'window');
make('post-table', P.cream, 'bowl');
make('post-travel', P.sage, 'horizon');
make('post-stories', P.cream, 'leaf');
make('post-en-weekend', P.sage, 'circles');
make('post-en-meal', P.peach, 'bowl');
make('inline-1', P.cream, 'circles');
make('inline-2', P.sage, 'jar');
// 상품 (1:1)
make('pick-bowl', P.cream, 'bowl', 800, 800);
make('pick-apron', P.sage, 'fabric', 800, 800);
make('pick-container', P.peach, 'jar', 800, 800);
make('pick-throw', P.peach, 'fabric', 800, 800);
make('pick-candle', P.cream, 'candle', 800, 800);
make('pick-cubes', P.sage, 'bag', 800, 800);
console.log('placeholders written');
