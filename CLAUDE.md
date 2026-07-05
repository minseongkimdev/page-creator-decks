# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Page Creator 스타일 일관성 가이드

page-creator 스킬 사용 시 스타일 일관성을 위해 다음을 준수:

1. **기본 템플릿의 CSS 클래스만 사용**
   - 새로운 CSS 클래스 추가 금지
   - 커스텀 스타일링은 CSS 변수로만 조정

2. **허용된 클래스 목록**
   - 타이포그래피: `.page-title`, `.page-subtitle`, `.page-heading`, `.page-body`
   - 리스트: `.bullet-list`, `.step-list`
   - 레이아웃: `.split-grid`, `.split-col`
   - 기타: `.data-table`, `.code-block`, `.badge`, `.divider`

3. **애니메이션 최소화**
   - PDF 변환 시 문제 방지
   - 정적 렌더링 우선

## What this repo is

A content repo of Korean-language single-file HTML decks/pages — produced by the `ppt-creator` and `page-creator` skills — plus a small Node script that converts them to PDF.

There is no application code, no test suite, no linter. Each `.html` is self-contained (inline CSS + JS, no build step). The shared design system (CSS variables `--canvas`, `--bg`, `--accent: #FF5500`, etc., 900×506 page sizing) lives inside each HTML file because the skills embed it on generation — do not extract it into a shared stylesheet.

## HTML → PDF conversion

```bash
node to-pdf.js <filename>.html
```

This is the only build/run command in the repo. `to-pdf.js` (Puppeteer + pdf-lib):

1. Loads the HTML in headless Chromium at 1200×800 @ 2× DPR.
2. Screenshots each `.page` element individually (PNG).
3. Embeds each screenshot into an **A4 landscape** PDF page (841.89 × 595.28 pt) on a black background, scaled to fit while preserving aspect ratio (letterbox).

Implications for editing HTML:
- Every visible slide/page must be a top-level `.page` element. The conversion enumerates `document.querySelectorAll('.page')` — anything outside that selector won't appear in the PDF.
- Animations or scroll-triggered reveals will be captured mid-state. The author has a standing rule against fade-in/reveal animations in `page-creator` output for exactly this reason — keep pages statically rendered.
- Pages are screenshotted at their natural size, then letterboxed into A4. A page taller than 16:9 will get larger top/bottom black bars in the PDF.

## ppt-creator vs page-creator output

Both skills produce single-file HTML using the same dark theme + `#FF5500` accent, and both work with `to-pdf.js`. The structural difference matters when editing:

- **ppt-creator**: full-viewport slideshow (`100vw × 100vh` per slide), click/keyboard navigation, step-builds. Slides are siblings switched via JS.
- **page-creator**: fixed-size pages (900px wide, 16:9) stacked vertically on a `#0a0a0a` canvas, read by scrolling. No navigation chrome.

When a user asks to modify an existing file, check which pattern it follows before applying changes — the layout primitives differ.

## Skill candidates log

`skill-candidates.md` (이 디렉토리 루트)에는 사용자가 작업 중 반복해서 내리는 지시 패턴 중 `ppt-creator`/`page-creator` 스킬에 반영하면 좋을 만한 것들을 누적해서 정리합니다.

새 지시를 받을 때마다 — 특히 다음 신호 중 하나라도 보이면 — 해당 파일을 갱신하세요:

- 사용자가 비슷한 작업을 두 번째 이상 반복 요청 (페이지 이동, 강조 색상, 부연설명 추가 등)
- "이런 식으로", "항상 이렇게", "지금부터" 같이 컨벤션을 암시하는 표현
- 디자인 패턴 / 색상 팔레트 / 구조 템플릿이 새로 정의되는 순간
- 스킬 생성 단계에서 자동화하면 유용할 만한 휴리스틱이 드러날 때

업데이트 방식:
1. 기존 카테고리(1~10번)에 들어맞으면 해당 섹션에 항목 추가
2. 어디에도 안 맞으면 새 카테고리를 위로 확장
3. 각 항목에 `> 💡 **스킬에 반영할 점**:` 한 줄 포함 — 무엇을 자동화할지 명시
4. 파일 마지막 "향후 추가 예정" 섹션은 그대로 둠 — 누적 표시

이 파일은 단순 기록용 — 모든 사용자 지시를 다 적을 필요는 없고, **반복되거나 컨벤션화될 만한 패턴**만 골라서 적습니다.
