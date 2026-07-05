---
name: inflearn-page-creator
description: >
  인프런(Inflearn) 강의용 세로 스크롤 문서를 순수 HTML/CSS/JS 단일 파일로 생성하는 스킬.
  page-creator와 동일한 디자인 시스템·레이아웃을 사용하지만 산출물 저장 위치와 파일명 규칙이 다르다.
  저장 위치는 `/Users/mac/page-creator/inflearn/` 폴더로 고정되고,
  파일명은 `{섹션}-{몇강}_{강의제목}.html` 형태 (예: `1-2_IDE란-무엇인가.html`).
  사용자가 프롬프트 안에 "섹션 X · Y강", "X섹션 Y강", "Section X Lecture Y", "1-2강" 같은 형식으로
  강의 위치를 명시하거나, "인프런 강의 자료", "인프런 페이지", "강의 자료 만들어줘" 같은 키워드를 사용하면 트리거.
  /inflearn-page-creator 슬래시 커맨드로도 명시적으로 호출 가능.
---

# Inflearn Page Creator — 인프런 강의 세로 스크롤 문서 생성 스킬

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
- **장식용 따옴표 글리프 / 아이콘 절대 금지 (필수)** — 인용구·강조 문구 위/옆에 큰 따옴표 기호(`"`, `"`, `"`, `'`, `'`)를 띄우는 모든 형태 금지. 구체적으로:
  - `::before { content: '"' }` / `::after { content: '"' }` 같은 의사 요소로 따옴표 글리프 삽입 ❌
  - `<span>"</span>`, `<i>"</i>` 같이 HTML로 따옴표 글리프를 직접 박는 패턴 ❌
  - SVG · 이미지로 된 따옴표 아이콘 ❌
  - 정당한 대체: 인용구는 텍스트 자체의 크기·색(`var(--accent)`)·굵기로만 강조한다. 따옴표 기호는 절대 시각 요소로 쓰지 않는다.
- **"~뭐냐 / ~있냐 / ~할 거냐" 같은 구어체 의문 어미 절대 금지 (필수)** — 강의 자료는 정돈된 문어체로 작성한다. 발표 대본에 구어체가 있더라도 페이지로 옮길 때는 명사구/문어체로 변환한다.
  - ❌ 금지: `IDE가 뭐냐`, `어떤 종류가 있냐`, `우리는 뭘 쓸 거냐`, `왜 그러냐`, `~잖아요`, `~인가요?`(반문 어미)
  - ✅ 대체: 명사구로 압축 — `IDE의 정의`, `IDE의 종류`, `VSCode를 선택한 이유`, `근거`
  - ✅ 또는 문어체 — `IDE란 무엇인가`, `어떤 종류가 있는가`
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

### 페이지 번호

모든 페이지 우하단에 `.page-num`으로 번호 표시.

---

## 산출물 (인프런 전용 규칙)

이 스킬은 **page-creator와 달리** 저장 위치와 파일명이 고정 규칙을 따른다.

### 저장 위치 (고정)

- **항상**: `/Users/mac/page-creator/inflearn/` 폴더 안에 저장
- 폴더가 없으면 먼저 `mkdir -p` 로 생성
- 사용자가 다른 경로를 명시하지 않는 한 이 위치를 임의로 바꾸지 않는다

### 파일명 규칙 (고정)

```
{섹션번호}-{몇강}_{강의제목}.html
```

- **섹션번호**: 사용자가 프롬프트에 표기한 섹션 번호 (정수)
- **몇강**: 해당 섹션 안에서 몇 번째 강의인지 (정수)
- **강의제목**: 강의 제목을 케밥케이스(`-`)로 변환. 공백·특수문자는 `-`로 치환, 한글은 그대로 유지
- 구분자: 섹션·몇강은 `-`로, 그 뒤 제목과는 `_`로 구분

**예시:**

| 입력 (프롬프트 안의 표기) | 강의 제목 | 결과 파일명 |
|---|---|---|
| 섹션 1 · 1강 | "코덱스란 무엇인가" | `1-1_코덱스란-무엇인가.html` |
| 1섹션 2강 | "IDE가 뭐고 왜 VSCode인가" | `1-2_IDE가-뭐고-왜-VSCode인가.html` |
| Section 2 Lecture 3 | "VSCode 설치 — macOS" | `2-3_VSCode-설치-macOS.html` |
| 3-1강 | "첫 프로젝트 만들기" | `3-1_첫-프로젝트-만들기.html` |

### 섹션·강 정보를 추출하는 방법

사용자 프롬프트에서 다음 패턴 중 하나를 찾아 섹션·강 번호를 추출한다:

- `섹션 N · M강`, `섹션 N M강`
- `N섹션 M강`, `N-M강`
- `Section N Lecture M`, `S0N L0M`

추출이 모호하면 작업 시작 전에 사용자에게 확인한다.

### 페이지 내 메타 정보

#### 표지(cover) 페이지 — 강의 메타 라벨 (필수 컨벤션)

표지 페이지 상단에는 기존 `.page-label` 대신 **두 줄짜리 `.cover-meta` 블록**을 사용한다.

- **1번째 줄**: `Section {섹션번호} - {NN}` — 영문 "Section" + 섹션번호 + ` - ` (공백·하이픈·공백) + zero-padded 2자리 강의번호 (작은 오렌지 라벨 한 줄로)
- **2번째 줄**: `{강의제목}` — 강의 제목만 (큰 제목)

표지의 큰 제목 역할은 **2번째 줄(`cover-meta-lecture`)이 대신**하므로, cover 페이지에서는 별도의 `.page-title`을 두지 않는다. (subtitle은 그대로 사용해 한 줄 후크 텍스트 배치)

**예시 입력**: 섹션 2, 1강, 강의제목 "IDE란 무엇인가, 왜 VSCode인가"

**렌더링 결과:**

```
SECTION 2 - 01
IDE란 무엇인가, 왜 VSCode인가

[subtitle — 한 줄 후크]
```

**HTML:**

```html
<div class="page" id="page-1">
  <div class="page-glow"></div>
  <div class="cover-meta">
    <span class="cover-meta-section">Section 2 - 01</span>
    <h1 class="cover-meta-lecture">
      <span class="accent">IDE</span>란 무엇인가,<br>
      왜 <span class="accent">VSCode</span>인가
    </h1>
  </div>
  <p class="page-subtitle">[한 줄 후크 / teaser 텍스트]</p>
  <div class="page-num">01</div>
</div>
```

**필수 CSS (인라인 `<style>`에 추가):**

```css
.cover-meta {
  display: flex; flex-direction: column; gap: 14px;
  margin-bottom: 24px;
}
.cover-meta-section {
  font-size: 14px; font-weight: 700;
  letter-spacing: 0.18em; text-transform: uppercase;
  color: var(--accent);
}
.cover-meta-lecture {
  font-size: 44px; font-weight: 800;
  color: var(--text); letter-spacing: -0.025em;
  line-height: 1.18; word-break: keep-all;
}
.cover-meta-lecture .accent { color: var(--accent); }
```

#### 목차/Agenda 페이지 — `Index` 라벨 (필수 컨벤션)

표지 다음(보통 2페이지)에 강의에서 다룰 내용을 한눈에 보여주는 목차 페이지를 둘 때, `.page-label` 값은 반드시 **`Index`** 로 표기한다.

- ✅ `<span class="page-label">Index</span>`
- ❌ 금지: `Agenda`, `목차`, `Outline`, `Contents`, `차례` 등 다른 표기는 사용하지 않는다 — 이 강의 시리즈 전체에서 일관된 표기를 유지하기 위함.

#### 본문 페이지 — 일반 라벨

본문(목차 페이지 이후)의 `.page-label`은 자유롭게 — 파트 번호, 섹션 소제목, 카테고리 등을 표기.

### 완료 후 안내

파일을 저장한 뒤 사용자에게:

1. 전체 파일 경로 (`/Users/mac/page-creator/inflearn/...`)
2. `open` 명령으로 바로 열 수 있다는 안내
3. PDF 변환이 필요하면 `node to-pdf.js inflearn/<파일명>.html` 사용 가능함을 안내

를 한 줄씩 표기한다.
