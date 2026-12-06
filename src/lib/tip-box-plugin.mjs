// Markdown 본문의 팁 박스 문법을 <aside class="tip-box">로 바꾸는 Sätteri(Astro 7 기본 Markdown 엔진) 플러그인
//
//   > [!TIP] 팁 제목
//   > 팁 내용
//
// 제목을 생략하고 한 줄만 쓰면 제목은 "TIP"이 됩니다.
// 표준 인용문 문법이라 나중에 Keystatic 편집기에서도 깨지지 않습니다.
const MARK = /^\s*\[!TIP\]\s*/i;

export const tipBoxPlugin = {
  name: 'ssuu-tip-box',
  element: {
    filter: ['blockquote'],
    visit(node, ctx) {
      if (!MARK.test(ctx.textContent(node))) return;
      const p = node.children.find((c) => c.type === 'element' && c.tagName === 'p');
      const first = p?.children?.[0];
      if (!first || first.type !== 'text') return;
      let rest = first.value.replace(MARK, '');
      let title = 'TIP';
      const nl = rest.indexOf('\n');
      if (nl >= 0) {
        title = rest.slice(0, nl).trim() || 'TIP';
        rest = rest.slice(nl + 1);
      }
      const newP = { ...p, children: [{ type: 'text', value: rest }, ...p.children.slice(1)] };
      ctx.replaceNode(node, {
        type: 'element',
        tagName: 'aside',
        properties: { className: ['tip-box'] },
        children: [
          { type: 'element', tagName: 'p', properties: { className: ['tip-box__label'] }, children: [{ type: 'text', value: title }] },
          ...node.children.map((c) => (c === p ? newP : c)),
        ],
      });
    },
  },
};
