---
name: page-creator
description: >
  PPT 슬라이드를 세로로 쭉 이어붙인 형태의 스크롤 문서를 순수 HTML/CSS/JS 단일 파일로 생성하는 스킬.
  각 페이지는 고정 크기(16:9 슬라이드 비율)로 세로로 쌓여 있고, PDF처럼 아래로 스크롤하며 읽는 구조다.
  웹사이트/랜딩페이지가 아니라 문서 뷰어 형태. 네비게이션 바, CTA 버튼, 반응형 레이아웃 없음.
  "페이지 만들어줘", "문서로 만들어줘", "자료 만들어줘", "스크립트로 페이지", "세로 슬라이드",
  "PDF처럼", "읽으면서 내리는 자료" 등의 키워드에서 트리거한다.
  PPT는 전체 화면 슬라이드쇼, page는 고정 크기 페이지를 세로로 스크롤하는 문서.
---

# Page Creator — 세로 스크롤 문서 생성 스킬

## 역할

사용자가 준 **주제 + 내용**을 바탕으로, **PPT 슬라이드를 세로로 이어붙인 형태**의 단일 `.html` 파일을 만든다.

- 각 페이지는 **고정 너비 × 고정 비율** (기본: 900px × 16:9 비율 = 900×506px)
- 페이지들이 세로로 쌓여 있고, 배경 캔버스 위에 떠 있는 느낌
- PDF처럼 위→아래로 스크롤하며 읽는 구조
- 네비게이션 바, CTA 버튼, 반응형 레이아웃 없음
- 외부 라이브러리 없음 (순수 HTML + CSS + Vanilla JS만)
- 단일 파일 완결 (인라인 스타일 + 인라인 스크립트)

---

## ppt-creator와의 차이

| 항목 | ppt-creator | page-creator |
|------|------------|--------------|
| 구조 | 전체 화면 슬라이드쇼 (한 번에 1장) | 페이지를 세로로 쌓아 스크롤 |
| 크기 | 100vw × 100vh | 고정 크기 (900px 너비) |
| 인터랙션 | 클릭으로 슬라이드 전환 + step 빌드 | 스크롤로 내려가며 읽음 |
| 용도 | 발표/프레젠테이션 | 읽기용 문서, 유튜브 대본 요약, 보고서 |
| 텍스트 | 키워드만 (발표자가 말로 채움) | 내용을 충분히 담아 독립적으로 읽힘 |

---

## 디자인 시스템

ppt-creator와 동일한 디자인 언어를 사용한다.

```
캔버스 배경: #0a0a0a (전체 페이지 배경)
페이지 배경: #000000 (각 슬라이드/페이지)
서피스:     #111111, #1c1c1c
텍스트:     #ffffff (주), #cccccc (보조), #888888 (뮤트)
Accent:     #FF5500 (네온 오렌지 — 단일 테마 색)
Green:      #00FF87
폰트:       'Apple SD Gothic Neo', 'Noto Sans KR', 'Segoe UI', sans-serif
```

**원칙:**
- 어두운 배경에 `#FF5500` 단일 네온 오렌지. 여러 색 혼용 금지
- 이탤릭(`font-style: italic`) 절대 금지
- **장식용 큰 따옴표 글리프(`"`, `"`, `"`) 절대 금지** — `::before { content: '"' }` 같이 인용구 위에 오렌지색 따옴표 기호를 띄우는 패턴은 사용하지 않는다. 인용구는 텍스트 자체와 색·굵기로만 강조한다.
- 각 페이지에서 `var(--accent)` (#FF5500)를 최소 한 곳 이상 사용
- 페이지 간 구분은 캔버스 배경색(#0a0a0a)과 그림자로 자연스럽게

---

## 페이지 구조

### 캔버스 레이아웃

```
┌────────────────────────────────────┐  ← body (#0a0a0a 배경)
│   ┌────────────────────────────┐   │
│   │       Page 1 (900×506)     │   │  ← .page (검정 배경, 그림자)
│   └────────────────────────────┘   │
│         ↕ 32px 간격                 │
│   ┌────────────────────────────┐   │
│   │       Page 2 (900×506)     │   │
│   └────────────────────────────┘   │
│         ↕ 32px 간격                 │
│   ┌────────────────────────────┐   │
│   │       Page 3 (900×506)     │   │
│   └────────────────────────────┘   │
└────────────────────────────────────┘
```

### 페이지 크기 규칙

- **기본 너비**: 900px (고정)
- **비율**: 16:9 → 높이 506px
- **필요 시**: 내용이 많으면 같은 너비에 높이만 늘려도 됨 (1:1, 4:3 등)
- **중앙 정렬**: 캔버스 위에 페이지들이 세로로 쌓여 중앙 정렬

---

## 페이지 레이아웃 유형

ppt-creator의 레이아웃을 그대로 차용하되, 고정 크기 박스 안에 배치한다.

| 레이아웃 | 용도 | 구조 |
|---------|------|------|
| `cover` | 표지, 섹션 시작 | 중앙 정렬 큰 타이틀 + 서브텍스트 |
| `text-heavy` | 설명, 본문 내용 | 제목 + 본문 텍스트 블록 |
| `bullets` | 목록, 팁, 포인트 | 제목 + 불릿 리스트 (좌측 정렬) |
| `split` | 비교, 좌우 대비 | 좌/우 2컬럼 |
| `highlight` | 강조 숫자/인용 | 크게 강조된 수치 또는 인용구 중앙 |
| `table` | 비교표, 데이터 | 제목 + 인라인 테이블 |
| `steps` | 단계, 프로세스 | 번호 + 설명 세로 리스트 |

---

## 스크립트 기반 모드 (대본이 주어진 경우)

사용자가 발표 대본/스크립트를 제공한 경우 다음 원칙으로 페이지를 구성한다.

### 텍스트 밀도 원칙

ppt-creator와 달리 **page-creator는 독자가 스크롤하며 혼자 읽는 자료**다.
따라서 텍스트를 충분히 담되, 장황하지 않게 압축한다.

- **한 문장 단위로 끊기**: 스크립트 문장을 그대로 올릴 수 있음 (단, 불필요한 부연은 제거)
- **핵심 포인트는 굵게/강조색으로 시각화**: 독자가 스캔할 수 있도록
- **페이지당 텍스트**: 3~7개 항목 또는 4~8줄 분량

### 페이지 분할 기준

- **1페이지 = 하나의 논리 단위** (주장, 예시, 데이터, 반전 등)
- 주제가 전환되면 새 페이지
- "그런데", "하지만", "결국", "그래서" → 반전/전환 → 새 페이지 고려
- 숫자·통계·표는 별도 페이지로 분리해 임팩트 강화

---

## 완성 템플릿

```html
<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>[제목]</title>
<style>
/* ── Reset ── */
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

:root {
  --canvas:   #0a0a0a;
  --bg:       #000000;
  --surface:  #111111;
  --surface2: #1c1c1c;
  --border:   #1e1e1e;
  --text:     #ffffff;
  --subtext:  #cccccc;
  --muted:    #888888;
  --accent:   #FF5500;
  --green:    #00FF87;
  --page-w:   900px;
  --page-h:   506px;  /* 16:9 */
  --page-gap: 32px;
  --page-pad: 56px 64px;
}

html { scroll-behavior: smooth; }
body {
  background: var(--canvas);
  color: var(--text);
  font-family: 'Apple SD Gothic Neo', 'Noto Sans KR', 'Segoe UI', sans-serif;
  -webkit-font-smoothing: antialiased;
  padding: 48px 24px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--page-gap);
}

/* ── 페이지 기본 ── */
.page {
  width: var(--page-w);
  min-height: var(--page-h);
  background: var(--bg);
  border: 1px solid #1a1a1a;
  border-radius: 12px;
  padding: var(--page-pad);
  position: relative;
  overflow: hidden;
  box-shadow: 0 8px 40px rgba(0,0,0,0.6);
  display: flex;
  flex-direction: column;
  justify-content: center;
}

/* ── 페이지 배경 글로우 (선택적) ── */
.page-glow {
  position: absolute; inset: 0; pointer-events: none;
  background: radial-gradient(ellipse 60% 60% at 50% 40%, rgba(255,85,0,0.08) 0%, transparent 70%);
}

/* ── 페이지 번호 ── */
.page-num {
  position: absolute; bottom: 20px; right: 28px;
  font-size: 13px; color: #333; font-weight: 600;
  font-variant-numeric: tabular-nums;
}

/* ── 섹션 구분선 (페이지 내 상단) ── */
.page-label {
  font-size: 12px; font-weight: 700; letter-spacing: 0.12em;
  text-transform: uppercase; color: var(--accent);
  margin-bottom: 20px; display: block;
}

/* ── 타이포그래피 ── */
.page-title {
  font-size: 42px; font-weight: 800; line-height: 1.1;
  letter-spacing: -0.025em;
  color: var(--text);
  word-break: keep-all;
}
.page-title span { color: var(--accent); }

.page-subtitle {
  font-size: 20px; color: var(--subtext); line-height: 1.6;
  margin-top: 16px;
  word-break: keep-all;
}

.page-heading {
  font-size: 28px; font-weight: 700; line-height: 1.2;
  color: var(--text); margin-bottom: 24px;
  word-break: keep-all;
}
.page-heading span { color: var(--accent); }

.page-body {
  font-size: 17px; color: var(--subtext); line-height: 1.8;
  word-break: keep-all;
}
.page-body strong { color: var(--text); font-weight: 700; }
.page-body .highlight { color: var(--accent); font-weight: 700; }
.page-body code {
  background: rgba(255,85,0,0.12);
  color: var(--accent);
  padding: 2px 8px; border-radius: 5px;
  font-size: 15px; font-family: 'SF Mono', 'Fira Code', monospace;
}

/* ── 불릿 리스트 ── */
.bullet-list {
  display: flex; flex-direction: column; gap: 14px;
  list-style: none;
}
.bullet-list li {
  display: flex; gap: 14px; align-items: flex-start;
  font-size: 17px; color: var(--subtext); line-height: 1.6;
  word-break: keep-all;
}
.bullet-list li::before {
  content: '';
  flex-shrink: 0;
  width: 6px; height: 6px;
  background: var(--accent);
  border-radius: 50%;
  margin-top: 9px;
}
.bullet-list li strong { color: var(--text); font-weight: 700; }
.bullet-list li .accent { color: var(--accent); }

/* ── 넘버 리스트 (steps) ── */
.step-list {
  display: flex; flex-direction: column; gap: 16px;
}
.step-item {
  display: flex; gap: 18px; align-items: flex-start;
}
.step-num {
  flex-shrink: 0; width: 32px; height: 32px;
  background: rgba(255,85,0,0.12);
  border: 1px solid rgba(255,85,0,0.35);
  border-radius: 50%;
  display: flex; align-items: center; justify-content: center;
  font-size: 14px; font-weight: 800; color: var(--accent);
}
.step-text {
  font-size: 16px; color: var(--subtext); line-height: 1.65;
  word-break: keep-all;
}
.step-text strong { color: var(--text); }

/* ── 2컬럼 split ── */
.split-grid {
  display: grid; grid-template-columns: 1fr 1fr; gap: 32px;
  align-items: start;
}
.split-col {}
.split-col-label {
  font-size: 13px; font-weight: 700; letter-spacing: 0.1em;
  text-transform: uppercase; color: var(--muted);
  margin-bottom: 12px; display: block;
}

/* ── 강조 숫자/인용 (highlight) ── */
.big-number {
  font-size: 88px; font-weight: 800; line-height: 1;
  color: var(--accent); letter-spacing: -0.03em;
  font-variant-numeric: tabular-nums;
}
.big-number-label {
  font-size: 20px; color: var(--subtext); margin-top: 12px;
  word-break: keep-all;
}
.quote-text {
  font-size: 26px; font-weight: 700; line-height: 1.5;
  color: var(--text); word-break: keep-all;
}
/* 큰 따옴표 글리프(::before content: '"') 등 장식용 인용 부호 금지 */

/* ── 인라인 테이블 ── */
.data-table {
  width: 100%; border-collapse: collapse;
}
.data-table th {
  padding: 10px 16px; text-align: left;
  background: var(--surface2); color: var(--muted);
  font-size: 13px; font-weight: 600; letter-spacing: 0.05em;
  border-bottom: 1px solid #2a2a2a;
}
.data-table td {
  padding: 12px 16px; border-bottom: 1px solid #1a1a1a;
  font-size: 15px; color: var(--subtext);
}
.data-table tr:last-child td { border-bottom: none; }
.data-table td.accent { color: var(--accent); font-weight: 700; }
.data-table td.em { color: var(--text); font-weight: 600; }

/* ── 코드 블록 ── */
.code-block {
  background: var(--surface);
  border: 1px solid #222;
  border-radius: 10px;
  padding: 20px 24px;
  font-family: 'SF Mono', 'Fira Code', monospace;
  font-size: 14px; line-height: 1.7;
  color: #ccc;
  overflow-x: auto;
}
.code-block .kw { color: var(--accent); }
.code-block .str { color: var(--green); }
.code-block .cm { color: #555; }

/* ── 태그/배지 ── */
.badge {
  display: inline-block; padding: 4px 12px;
  border-radius: 20px; font-size: 12px; font-weight: 700;
  letter-spacing: 0.05em;
}
.badge-accent { background: rgba(255,85,0,0.12); color: var(--accent); border: 1px solid rgba(255,85,0,0.3); }
.badge-green  { background: rgba(0,255,135,0.08); color: var(--green);  border: 1px solid rgba(0,255,135,0.25); }
.badge-muted  { background: rgba(255,255,255,0.05); color: var(--muted); border: 1px solid #2a2a2a; }

/* ── 분리선 ── */
.divider { height: 1px; background: linear-gradient(90deg, var(--accent), transparent); margin: 20px 0; width: 60px; }

/* ── 반응형 (소형 화면에서 페이지 축소) ── */
@media (max-width: 960px) {
  :root { --page-w: 100%; --page-h: auto; --page-pad: 40px 32px; }
  body { padding: 24px 16px; }
  .split-grid { grid-template-columns: 1fr; gap: 24px; }
  .big-number { font-size: 64px; }
  .page-title { font-size: 32px; }
}
</style>
</head>
<body>

<!-- ═══════════════════════════════════════════
     PAGE 1 — 표지 (cover)
══════════════════════════════════════════════ -->
<div class="page" id="page-1">
  <div class="page-glow"></div>
  <span class="page-label">[카테고리 레이블]</span>
  <h1 class="page-title">
    [메인 타이틀]<br>
    <span>[강조 키워드]</span>
  </h1>
  <p class="page-subtitle">[서브타이틀]</p>
  <div class="page-num">1</div>
</div>

<!-- ═══════════════════════════════════════════
     PAGE 2 — 본문 (text-heavy)
══════════════════════════════════════════════ -->
<div class="page" id="page-2">
  <span class="page-label">[섹션명]</span>
  <h2 class="page-heading">[페이지 제목]</h2>
  <p class="page-body">
    [본문 내용. <strong>강조 텍스트</strong>와 <span class="highlight">포인트</span>를 적절히 사용.]
  </p>
  <div class="page-num">2</div>
</div>

<!-- ═══════════════════════════════════════════
     PAGE 3 — 불릿 (bullets)
══════════════════════════════════════════════ -->
<div class="page" id="page-3">
  <span class="page-label">[섹션명]</span>
  <h2 class="page-heading">[페이지 제목]</h2>
  <ul class="bullet-list">
    <li><strong>[포인트 1]</strong> — 설명</li>
    <li><strong>[포인트 2]</strong> — 설명</li>
    <li><strong>[포인트 3]</strong> — 설명</li>
  </ul>
  <div class="page-num">3</div>
</div>

<!-- ═══════════════════════════════════════════
     PAGE N — 필요에 따라 추가
══════════════════════════════════════════════ -->

</body>
</html>
```

---

## 페이지 작성 가이드

### 내용 → 페이지 매핑

스크립트/내용을 받으면 다음 순서로 처리한다:

1. **전체 흐름 파악**: 서론 → 본론(주제별) → 결론 구조 확인
2. **논리 단위 분리**: 하나의 주장·예시·데이터·전환이 완결되는 지점에서 페이지 교체
3. **레이아웃 선택**: 각 페이지 내용의 성격에 맞는 레이아웃 타입 결정

### 스타일 일관성 규칙

**중요: 스타일 일관성을 위해 다음 규칙을 반드시 준수한다.**

1. **CSS 클래스 제한**
   - 위의 템플릿에 정의된 표준 CSS 클래스만 사용
   - 새로운 CSS 클래스 추가 절대 금지
   - 콘텐츠별 커스텀 스타일링 금지

2. **허용된 CSS 클래스 목록**
   - 타이포그래피: `.page-title`, `.page-subtitle`, `.page-heading`, `.page-body`
   - 리스트: `.bullet-list`, `.step-list`
   - 레이아웃: `.split-grid`, `.split-col`, `.split-col-label`
   - 데이터: `.data-table`, `.code-block`
   - 강조: `.big-number`, `.big-number-label`, `.quote-text`, `.badge`
   - 기타: `.divider`, `.page-label`, `.page-num`, `.page-glow`

3. **스타일 변형 방법**
   - 색상 변경은 CSS 변수만 사용 (`--accent`, `--text`, `--subtext` 등)
   - 인라인 스타일은 최소화 (불가피한 경우만)
   - 애니메이션/트랜지션 사용 금지 (PDF 변환 호환성)
4. **강조 요소 추출**: 숫자, 핵심 키워드, 반전 포인트를 시각적으로 강조

### 페이지당 내용 밀도

| 레이아웃 | 권장 텍스트 양 |
|---------|--------------|
| `cover` | 타이틀 1줄 + 서브텍스트 1~2줄 |
| `text-heavy` | 본문 4~8줄 분량 |
| `bullets` | 항목 3~6개 |
| `highlight` | 숫자 또는 인용구 1개 + 보조 설명 |
| `table` | 행 3~6개 |
| `steps` | 단계 3~5개 |

### 표지 페이지 (cover)

- 반드시 첫 페이지는 표지
- `page-glow` 배경 효과 포함
- 주제를 가장 강렬하게 표현하는 타이틀
- `page-label`에 카테고리/출처 표시

### 강조 페이지 (highlight)

숫자나 임팩트 있는 인용구가 있다면 별도 페이지로 분리해 `big-number` 또는 `quote-text` 클래스로 크게 강조한다.

### 외부 링크 / URL

- URL을 `page-label`(상단)에 넣지 말 것. `page-label`은 `text-transform: uppercase`라 URL이 어색하게 변형되고, 페이지 카테고리 라벨이 아닌 링크가 들어가는 건 컨벤션 위반.
- URL은 페이지 **하단**에 `<a>` 태그 링크 형식으로 배치:
  ```html
  <a href="https://github.com/..." target="_blank"
     style="margin-top: 14px; font-size: 12px; color: var(--muted);
            text-decoration: underline;
            font-family:'SF Mono','JetBrains Mono','Courier New',monospace;
            align-self: flex-start;">
    github.com/owner/repo/path
  </a>
  ```
- `page-label`(상단)에는 짧은 카테고리 텍스트만 (예: `grill-me · SKILL.md`, `보너스`).

### 페이지 번호

모든 페이지 우하단에 `.page-num`으로 번호 표시.

---

## 산출물

- **파일명**: 주제를 반영한 케밥케이스 (예: `claude-code-token-tips.html`)
- **저장 위치**: 현재 작업 디렉토리 또는 사용자가 지정한 경로
- 완료 후 파일 경로를 알려주고, `open [파일명].html`로 바로 열 수 있음을 안내
