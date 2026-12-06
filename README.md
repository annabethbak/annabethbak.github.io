# SSUU LIFE | 쑤우라이프 — v0.4 디자인 시안

밝은 라이프스타일 에디토리얼 매거진입니다. **Astro 7 정적 사이트** + TypeScript로 만들었고, 한국어(`/ko/`)와 영어(`/en/`)를 분리했습니다.
**GitHub Pages**(https://annabethbak.github.io)로 공개되며, `main` 브랜치에 글이 올라가면 자동으로 다시 만들어집니다. 현재 글과 상품은 **샘플**입니다.

---

## 1. 준비물 (처음 한 번)

- **Node.js 22.23.4 이상** (LTS) — <https://nodejs.org> 에서 설치
- **Git** — <https://git-scm.com> 에서 설치

PowerShell에서 버전 확인:

```powershell
node -v
git --version
```

> **`npm.ps1 파일을 로드할 수 없습니다`(스크립트 실행 비활성화) 오류가 나면** 아래를 한 번 실행하세요.
> ```powershell
> Set-ExecutionPolicy -Scope CurrentUser RemoteSigned
> ```

## 2. C 드라이브로 내려받기

```powershell
git clone https://github.com/annabethbak/annabethbak.github.io.git C:\ssuulife
```
```powershell
cd C:\ssuulife
```
```powershell
npm install
```

프로젝트 폴더는 `C:\ssuulife` 입니다. 다른 곳(github.com 등)에서 고친 글을 PC로 가져오려면 `git pull`을 실행하세요.

## 3. 실행하기

| 하고 싶은 일 | PowerShell 명령 | 결과 |
|---|---|---|
| 개발 서버 + 글쓰기 화면 | `npm run dev` | 사이트: <http://127.0.0.1:4321> · 글쓰기: <http://127.0.0.1:4321/keystatic> |
| 배포용 파일 만들기 | `npm run build` | `dist\` 폴더에 정적 사이트 생성 |
| 만든 파일 미리보기 | `npm run preview` | <http://localhost:4321> |
| 타입·오류 검사 | `npm run check` | 오류 0개면 정상 |

개발 서버는 PowerShell 창에서 `Ctrl + C`로 끕니다. (꺼지지 않으면 `npx astro dev stop`)

---

## 4. 폴더 구조

```text
ssuulife/
├── astro.config.mjs        # 언어(i18n), sitemap, 임시 사이트 주소(site), 글쓰기 화면(개발 모드만)
├── keystatic.config.ts     # 글쓰기 화면(Keystatic) 입력 칸 설정
├── .github/workflows/deploy.yml  # main에 올라오면 GitHub Pages로 자동 배포
├── templates/              # github.com에서 새 글 쓸 때 복사할 템플릿
├── public/images/posts/<주소>/   # 글별 사진 폴더
├── public/images/picks/<주소>/   # 상품별 사진 폴더
├── public/images/placeholders/   # 임시 SVG 원본
├── scripts/make-placeholders.mjs # 임시 이미지 생성 스크립트
└── src/
    ├── content.config.ts   # 글·상품 필드 정의(스키마)
    ├── content/
    │   ├── posts/ko/*.md   # 한국어 글
    │   ├── posts/en/*.md   # 영어 글 (번역이 아닌 별도 작성)
    │   ├── picks/ko/*.yaml # 한국어 상품 정보
    │   └── picks/en/*.yaml # 영어 상품 정보 (같은 상품은 파일 이름을 같게)
    ├── i18n/ui.ts          # 메뉴·버튼 문구(한/영), 카테고리 정의
    ├── i18n/utils.ts       # 언어 전환·대응 글 찾기 등
    ├── styles/tokens.css   # 디자인 토큰 (색·글꼴·간격)
    ├── components/         # 헤더, 로고, KO|EN 버튼, 카드, 제휴 고지 등
    ├── layouts/BaseLayout.astro  # <head>: title, description, hreflang
    └── pages/              # 주소별 페이지
```

---

## 5-0. 사이트 안에서 글쓰기 (가장 쉬움 — 휴대폰·어느 PC든)

주소: **https://annabethbak.github.io/admin/**

### 처음 한 번: 열쇠(토큰) 만들기
1. github.com 로그인 → 오른쪽 위 프로필 사진 → **Settings**
2. 왼쪽 맨 아래 **Developer settings** → **Personal access tokens** → **Fine-grained tokens** → **Generate new token**
3. Token name: `ssuulife-admin` / Expiration: 원하는 기간(예: 1년)
4. Repository access: **Only select repositories** → `annabethbak.github.io` 하나만 선택
5. Permissions → Repository permissions → **Contents: Read and write** (나머지는 그대로)
6. **Generate token** → 나온 `github_pat_...` 글자를 복사 (이 화면을 닫으면 다시 못 봄)

### 로그인
1. https://annabethbak.github.io/admin/ 접속
2. **액세스 토큰으로 로그인** → 복사한 토큰 붙여넣기
3. 휴대폰에서는: PC에서 로그인한 뒤 오른쪽 위 계정 메뉴 → **모바일로 로그인** → 휴대폰으로 QR 찍기

### 왜 나만 쓸 수 있나요?
토큰은 이 저장소에 쓰기 권한이 있는 사람(본인)만 만들 수 있습니다. 다른 사람은 /admin 화면을 열어도 로그인할 수 없습니다.
토큰은 비밀번호와 같으니 누구에게도(채팅 포함) 보내지 마세요. 잃어버렸으면 같은 화면에서 지우고 새로 만드세요.

### 저장하면?
**저장**을 누르면 GitHub에 바로 기록되고, 약 1~2분 뒤 사이트에 반영됩니다(진행 상황: 저장소의 Actions 탭).
- 아직 공개하기 싫은 글은 "임시 저장" 스위치를 켜고 저장 → 사이트에 안 보임 (저장소는 공개라 파일 자체는 누구나 볼 수 있음)
- 팁 상자: 본문 칸의 메뉴(⋮)에서 **마크다운으로 편집**을 고른 뒤 아래처럼 쓰는 게 가장 확실합니다.
  ```
  > [!TIP] 팁 제목
  > 팁 내용
  ```
- 새로 올린 사진은 `public/images/posts/`(상품은 `public/images/picks/`)에 파일 이름 그대로 저장됩니다. 파일 이름을 글마다 다르게 해 두면 관리가 편합니다.
- 저장하면 기존 글의 `tags: [a, b]` 같은 줄이 여러 줄 목록으로 바뀌거나, 상품 파일의 `#` 메모 줄이 사라질 수 있습니다. 사이트 결과는 같습니다.

설정 파일: `public/admin/config.yml` (글쓰기 칸·선택지를 바꿀 때)

## 5. PC 글쓰기 화면 (Keystatic) — 나만 쓸 수 있음

### 어떻게 "나만" 쓸 수 있나요?
- 글쓰기 화면은 **내 PC에서 `npm run dev`를 실행했을 때만** 켜집니다.
- 개발 서버는 `127.0.0.1`(내 컴퓨터 자신)에만 열려서, 같은 와이파이의 다른 기기에서도 접속할 수 없습니다.
- 공개용으로 만드는 `npm run build` 결과물(`dist\`)에는 **글쓰기 화면·저장 기능·글쓰기 버튼이 아예 들어가지 않습니다.** 방문자가 로그인하거나 글을 고칠 방법 자체가 없습니다.
- 글을 저장하면 내 PC의 파일(`src/content/...`)이 바뀌는 것이고, 공개 사이트에 반영하려면 나중에 배포 단계(커밋·push)가 필요합니다.

### 글쓰기 순서
1. `npm run dev` 실행
2. 사이트(<http://127.0.0.1:4321/ko/>)의 **오른쪽 아래 버튼**을 누르거나 <http://127.0.0.1:4321/keystatic> 접속
   - 홈·카테고리 페이지: **✎ 새 글 쓰기** (카테고리 페이지에서는 고를 카테고리 이름을 함께 표시)
   - 글 상세 페이지: **✎ 이 글 수정**
   - SSUU PICKS 페이지: **＋ 상품 추가**
   - 이 버튼들은 개발 모드에서만 보이며 공개 사이트에는 나타나지 않습니다.
3. 제목, **주소(파일 이름)**, 요약 설명, 카테고리, 대표 사진, 사진 설명, 본문을 채우고 **Create / Save**
   - 주소는 영문 소문자·숫자·하이픈(-)만 쓰세요. 한글 제목을 쓰면 자동으로 이상한 주소가 만들어질 수 있으니 직접 고쳐 주세요.
   - 카테고리는 글쓰기 화면에서 직접 골라야 합니다. (Keystatic이 버튼으로 카테고리를 미리 정해 주는 기능을 지원하지 않습니다.)
   - **임시 저장**을 체크하면 내 PC에서는 "임시 저장" 표시와 함께 보이고, 공개용 빌드에서는 빠집니다.
   - 본문 팁 박스: 인용(“) 블록의 첫 줄을 `[!TIP] 팁 제목`으로 시작하세요.
   - 추천 상품: 오른쪽 "이 글에서 소개할 상품"에서 고릅니다. 먼저 SSUU PICKS에 상품을 등록해 두세요.
4. 사진은 글마다 폴더가 자동으로 생깁니다: `public/images/posts/<주소>/cover.jpg`

### PC에서 쓴 글을 사이트에 올리기
글쓰기 화면에서 저장한 글은 내 PC 파일에만 있습니다. 공개 사이트에 올리려면 PowerShell에서:
```powershell
cd C:\ssuulife
```
```powershell
git add -A
```
```powershell
git commit -m "새 글"
```
```powershell
git push
```
1~3분 뒤 사이트에 반영됩니다. (GitHub 저장소의 **Actions** 탭에서 진행 상황을 볼 수 있습니다.)

## 5-1. 어디서든 글쓰기 (github.com — 휴대폰·다른 PC)

PC가 없어도 **github.com에 로그인**하면 브라우저(휴대폰 포함)에서 글을 쓰고 고칠 수 있습니다. 저장소에 쓰기 권한이 있는 사람(= 나)만 저장할 수 있습니다.

**새 글 쓰기**
1. github.com → `annabethbak.github.io` 저장소 → `templates/new-post-ko.md` 열기 → 내용 전체 복사
2. 저장소에서 `src/content/posts/ko` 폴더로 이동 → **Add file → Create new file**
3. 파일 이름: `주소.md` (영문 소문자·숫자·하이픈. 예: `autumn-picnic.md`)
4. 복사한 내용을 붙여넣고 제목·카테고리·날짜·본문 수정
5. **Commit changes** → 1~3분 뒤 사이트에 반영

**사진 올리기**
1. `public/images/posts` 폴더로 이동 → **Add file → Upload files** → 사진 선택 → Commit
2. 글에서 `/images/posts/사진파일이름.jpg` 로 적기 (파일 이름은 영문 권장)

**글 고치기**: 해당 `.md` 파일을 열고 연필(✎) 아이콘 → 수정 → Commit changes

**주의**
- 틀린 값(예: 없는 카테고리, 빠진 제목)이 있으면 사이트가 갱신되지 않고 **Actions 탭에 빨간 ✕**가 표시됩니다. 그 안의 오류 메시지에 어느 파일이 틀렸는지 나옵니다. 고쳐서 다시 Commit 하면 됩니다. 이때도 기존 사이트는 그대로 열려 있습니다.
- github.com에서 고친 뒤 PC에서 작업하기 전에는 꼭 `git pull`을 먼저 하세요.
- 무료 GitHub 계정은 **공개 저장소**에서만 Pages를 쓸 수 있습니다. 공개 저장소는 누구나 파일을 볼 수 있으므로 `draft: true`(임시 저장) 글도 저장소에서는 보입니다. 숨기고 싶은 초안은 PC에만 두세요.

## 5-2. 처음 한 번: GitHub Pages 켜기

1. github.com 오른쪽 위 **+ → New repository**
   - Repository name: **`annabethbak.github.io`** (정확히 이 이름이어야 주소가 `https://annabethbak.github.io`가 됩니다)
   - **Public** 선택 (무료 계정은 공개 저장소만 Pages 가능)
   - README 등 아무것도 추가하지 않고 **Create repository**
2. 코드 올리기 (이미 올라가 있으면 생략)
3. 저장소 **Settings → Pages → Build and deployment → Source: GitHub Actions**
4. **Actions** 탭에서 "Deploy to GitHub Pages"가 초록색 ✓ 이 되면 https://annabethbak.github.io 접속

## 6. 파일로 직접 쓰기 (글쓰기 화면 없이)

글쓰기 화면이 만드는 것과 같은 파일을 직접 만들어도 됩니다.

### 새 글
`src/content/posts/ko/` (영어는 `en/`)에 `주소.md` 파일을 만듭니다. 예: `autumn-picnic.md` → `/ko/travel/autumn-picnic/`

```markdown
---
title: 가을 소풍 도시락 준비하기
description: 검색 결과와 카드에 보이는 한두 문장 설명 (200자 이내)
lang: ko                # ko 또는 en (폴더와 같아야 함)
category: travel        # 한국어: life / table / travel / stories
                        # 영어:   life / food  / travel / stories
pubDate: 2026-12-01
cover: /images/posts/autumn-picnic/cover.jpg   # public/images/posts/autumn-picnic/ 에 사진 넣기
coverAlt: 돗자리 위에 놓인 도시락 사진   # 사진 설명 (필수)
tags: [여행, 소풍]
picks: [packing-cubes]  # 소개할 상품 (picks/ko/ 의 파일 이름). 없으면 []
# translationKey: autumn-picnic  # 같은 내용의 영어 글이 있을 때만, 양쪽에 같은 값
featured: false
isSample: false
draft: false            # true면 공개용 빌드에서 빠짐
---

본문을 씁니다.

> [!TIP] 팁 제목
> 팁 박스 안에 들어갈 내용입니다.
```

- 같은 `translationKey`를 가진 한/영 글은 상단 **KO | EN** 버튼으로 서로 연결되고, `hreflang`도 자동으로 들어갑니다. 대응 글이 없으면 버튼은 다른 언어의 홈으로 이동합니다.
- `picks`에 없는 상품 이름을 적거나 필수 항목이 빠지면 `npm run build`가 **어느 파일의 무엇이 틀렸는지** 알려 주며 멈춥니다.

### 새 상품 (SSUU PICKS)
상품은 한 번 등록하면 글 본문 추천 카드와 SSUU PICKS 페이지에 함께 나타납니다.
`src/content/picks/ko/주소.yaml` (영어판은 `picks/en/`에 **같은 파일 이름**으로):

```yaml
name: 상품 이름
summary: 한두 문장 소개 (160자 이내). 직접 써 본 것만 경험처럼 씁니다.
lang: ko                      # ko 또는 en
group: kitchen-table          # kitchen-table / living / travel-essentials
image: /images/picks/주소/image.jpg
imageAlt: 상품 사진 설명
brand: 브랜드명               # 선택
affiliateProgram: coupang     # coupang / sesigan(세시간전) / amazon / none
affiliateUrl: ""              # 제휴 승인 후 https:// 링크. 비어 있으면 "링크 준비 중"
status: active                # sample이면 "샘플 상품" 표시
order: 70                     # 작을수록 앞에 표시
```

링크가 생기면 버튼은 자동으로 `rel="sponsored nofollow noopener"`, 새 창으로 열립니다. 추천 카드 근처에는 제휴 고지 문구가 항상 표시됩니다.

## 7. 제휴 가입 후 바꿀 곳

공식 필수 고지 문구는 추측해서 넣지 않았습니다. 가입 후 각 프로그램의 공식 문구로 교체하세요.

- `src/components/AffiliateNotice.astro` → `PROGRAM_NOTICES` (카드 옆 문구)
- `src/pages/[lang]/affiliate-disclosure.astro` → "프로그램별 고지" 자리
- `src/i18n/ui.ts` → `affiliate.notice`, `affiliate.pendingNotice`

## 8. 도메인이 정해지면

1. 저장소 **Settings → Pages → Custom domain**에 도메인(예: `ssuulife.kr`) 입력, 도메인 업체에서 GitHub 안내대로 DNS 설정
2. `astro.config.mjs`의 `site: 'https://annabethbak.github.io'` 를 실제 주소로 바꾸기 (sitemap·canonical·hreflang이 이 값을 따름)

## 9. 사진 교체

글쓰기 화면에서 대표 사진의 **Remove → Choose file**로 바꾸는 것이 가장 쉽습니다. 사진은 글/상품마다 `public/images/posts/<주소>/`, `public/images/picks/<주소>/` 폴더에 저장됩니다. 임시 SVG 원본은 `public/images/placeholders/`에 있으며 `npm run placeholders`로 다시 만들 수 있습니다.

## 10. 글쓰기 화면 설정 파일

`keystatic.config.ts` — 입력 칸 이름·설명, 카테고리 목록, 사진 저장 위치, 저장 방식(local/GitHub)을 정합니다. 카테고리를 추가하면 `src/i18n/ui.ts`와 `src/content.config.ts`도 함께 고쳐야 합니다.

---

## 미완료 / 확인 필요

- [ ] Windows PowerShell에서 직접 실행 확인 — 이 시안은 Linux 환경에서 `npm run dev`/`build`/`check`로 검증했습니다. 명령 자체는 같은 npm 명령입니다.
- [ ] 실제 사진, 실제 글, 실제 상품 정보로 교체
- [ ] 제휴 프로그램 가입 및 공식 고지 문구 반영
- [ ] 개인정보처리방침 정식 작성 (현재 자리 페이지)
- [ ] About 페이지 연락처(이메일·SNS)
- [ ] 도메인 확정 후 Custom domain·`site` 값 변경, Search Console 연결
- [ ] GitHub Actions 배포는 실제 GitHub에서 아직 실행해 보지 않음 (같은 명령을 이 환경에서 깨끗한 복사본으로 시험함)
- [ ] 제휴 수익이 커지면 GitHub Pages 이용 규정(상업적 거래 목적 사이트 금지) 재확인, 필요하면 다른 호스팅으로 이전
- [ ] Windows에서 글쓰기 화면 직접 확인 (Linux에서 새 글 만들기·사진 올리기·저장까지 확인함)
- [ ] 사이트 안 글쓰기(/admin): 실제 GitHub 토큰 로그인은 이 작업 환경에서 시험할 수 없었음 (글쓰기 화면·저장 형식·빌드는 로컬 저장소 모드로 확인함)
- [ ] 검색은 제목·설명·태그·카테고리만 대상 (본문 전체 검색 아님)
- [ ] 웹폰트는 Google Fonts에서 불러오므로 인터넷이 끊기면 기본 글꼴로 보임
