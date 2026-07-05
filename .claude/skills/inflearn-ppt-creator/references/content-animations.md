# 슬라이드 내 콘텐츠 애니메이션 (빌드 효과)

## data-step 순차 등장 패턴

HTML:
```html
<section class="slide" data-total-steps="3">
  <h2>왜 바닐라인가?</h2>
  <ul>
    <li data-step="1">의존성 제로</li>
    <li data-step="2">단일 파일 배포</li>
    <li data-step="3">유지보수 비용 없음</li>
  </ul>
</section>
```

CSS:
```css
[data-step] {
  opacity: 0;
  transform: translateY(14px);
  transition: opacity 0.35s ease, transform 0.35s ease;
}
[data-step].visible {
  opacity: 1;
  transform: translateY(0);
}
/* 동시에 여러 step이 등장할 때 순차 딜레이 */
[data-step].visible:nth-child(1) { transition-delay: 0ms; }
[data-step].visible:nth-child(2) { transition-delay: 60ms; }
[data-step].visible:nth-child(3) { transition-delay: 120ms; }
[data-step].visible:nth-child(4) { transition-delay: 180ms; }
[data-step].visible:nth-child(5) { transition-delay: 240ms; }
```

JS:
```javascript
function getSteps(slide) {
  return [...slide.querySelectorAll('[data-step]')]
    .sort((a, b) => +a.dataset.step - +b.dataset.step);
}

function revealStep(slide, stepNumber) {
  getSteps(slide).forEach(el => {
    el.classList.toggle('visible', +el.dataset.step <= stepNumber);
  });
}

function initSteps(slide) {
  const total = +(slide.dataset.totalSteps || 0);
  if (total === 0) {
    // step 없는 슬라이드: 모두 표시
    revealStep(slide, Infinity);
  } else {
    // step 있는 슬라이드: 초기화 (전부 숨김)
    revealStep(slide, 0);
  }
}
```

## 자동 순차 등장 (auto-reveal, step 없이)

슬라이드 진입 시 자동으로 자식 요소들이 순서대로 등장.
`data-total-steps="0"`인 슬라이드에서 사용.

```css
/* auto-reveal 컨테이너: 슬라이드가 active가 될 때 트리거 */
.slide:not(.active) .auto-reveal > * {
  opacity: 0;
  transform: translateY(18px);
}
.slide.active .auto-reveal > * {
  animation: fadeUpIn 0.4s ease forwards;
}
.slide.active .auto-reveal > *:nth-child(1) { animation-delay: 0ms; }
.slide.active .auto-reveal > *:nth-child(2) { animation-delay: 80ms; }
.slide.active .auto-reveal > *:nth-child(3) { animation-delay: 160ms; }
.slide.active .auto-reveal > *:nth-child(4) { animation-delay: 240ms; }
.slide.active .auto-reveal > *:nth-child(5) { animation-delay: 320ms; }
.slide.active .auto-reveal > *:nth-child(6) { animation-delay: 400ms; }

@keyframes fadeUpIn {
  from { opacity: 0; transform: translateY(18px); }
  to   { opacity: 1; transform: translateY(0); }
}
```

HTML:
```html
<section class="slide" data-total-steps="0">
  <h2>핵심 내용</h2>
  <div class="auto-reveal">
    <p>첫 번째 항목</p>
    <p>두 번째 항목</p>
    <p>세 번째 항목</p>
  </div>
</section>
```

## 코드 블록 줄 강조

```css
.code-block {
  background: #1a1b26;
  border-radius: 12px;
  padding: 28px 32px;
  font-family: 'Fira Code', monospace;
  font-size: 20px;
  line-height: 1.8;
  position: relative;
  overflow: hidden;
}
.code-block .line {
  display: block;
  padding: 2px 8px;
  margin: 0 -8px;
  border-left: 3px solid transparent;
  transition: background 0.2s, border-color 0.2s, opacity 0.2s;
  color: #a9b1d6;
}
.code-block.has-highlight .line { opacity: 0.3; }
.code-block .line.hl {
  opacity: 1;
  background: rgba(122,162,247,0.12);
  border-left-color: #7aa2f7;
  color: #e0e7ff;
}
```

HTML:
```html
<div class="code-block">
  <span class="line">function greet(name) {</span>
  <span class="line">  const msg = `Hello, ${name}!`;</span>
  <span class="line">  console.log(msg);</span>
  <span class="line">}</span>
</div>
```

## 화자 노트

HTML (슬라이드 안에 배치):
```html
<aside class="speaker-notes">여기에 발표자 노트 내용</aside>
```

또는 data 속성 방식 (더 깔끔):
```html
<section class="slide" data-notes="발표자 노트 내용">
```

```css
.speaker-notes { display: none; }

body.presenter-mode .slide.active .speaker-notes {
  display: block;
  position: fixed;
  bottom: 0; left: 0; right: 0;
  background: rgba(0,0,0,0.88);
  color: #cdd6f4;
  padding: 16px 40px;
  font-size: 16px;
  line-height: 1.7;
  border-top: 2px solid #7aa2f7;
  z-index: 9998;
  backdrop-filter: blur(8px);
  max-height: 28vh;
  overflow-y: auto;
}
```

## 코드 구문 색상 (외부 라이브러리 없이)

```css
.tok-keyword { color: #bb9af7; }  /* 보라: const, let, function... */
.tok-string  { color: #9ece6a; }  /* 초록 */
.tok-comment { color: #565f89; font-style: italic; }
.tok-number  { color: #ff9e64; }  /* 주황 */
.tok-class   { color: #2ac3de; }  /* 청록 */
.tok-fn      { color: #7aa2f7; }  /* 파랑: 함수명 */
```

```javascript
function syntaxHighlight(code) {
  // 1. HTML 이스케이프
  let s = code.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
  // 2. 순서 중요: comment → string → keyword → number
  s = s.replace(/(\/\/[^\n]*)/g, '<span class="tok-comment">$1</span>');
  s = s.replace(/("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`(?:[^`\\]|\\.)*`)/g, '<span class="tok-string">$1</span>');
  s = s.replace(/\b(const|let|var|function|return|if|else|for|while|class|new|this|import|export|default|from|async|await|true|false|null|undefined)\b/g, '<span class="tok-keyword">$1</span>');
  s = s.replace(/\b(\d+\.?\d*)\b/g, '<span class="tok-number">$1</span>');
  return s;
}
```

## SVG 인라인 차트 (막대 차트 예시)

```html
<svg viewBox="0 0 600 320" width="100%" style="max-height:280px">
  <!-- 배경 그리드 -->
  <line x1="60" y1="20" x2="60" y2="280" stroke="#2d3149" stroke-width="1"/>
  <line x1="60" y1="280" x2="580" y2="280" stroke="#2d3149" stroke-width="1"/>

  <!-- 막대들: transform-box + transform-origin으로 아래에서 위로 성장 -->
  <rect class="bar" x="90"  y="100" width="80" height="180" rx="6" fill="#7aa2f7"/>
  <rect class="bar" x="230" y="140" width="80" height="140" rx="6" fill="#7aa2f7"/>
  <rect class="bar" x="370" y="60"  width="80" height="220" rx="6" fill="#7aa2f7"/>
  <rect class="bar" x="470" y="120" width="80" height="160" rx="6" fill="#7aa2f7"/>

  <!-- 레이블 -->
  <g fill="#565f89" font-size="16" text-anchor="middle">
    <text x="130" y="300">Q1</text>
    <text x="270" y="300">Q2</text>
    <text x="410" y="300">Q3</text>
    <text x="550" y="300">Q4</text>
  </g>
</svg>
```

```css
.bar {
  transform-box: fill-box;
  transform-origin: bottom center;
  transform: scaleY(0);
  transition: transform 0.6s cubic-bezier(0.34, 1.2, 0.64, 1);
}
.slide.active .bar { transform: scaleY(1); }
.slide.active .bar:nth-child(1) { transition-delay: 0ms; }
.slide.active .bar:nth-child(2) { transition-delay: 100ms; }
.slide.active .bar:nth-child(3) { transition-delay: 200ms; }
.slide.active .bar:nth-child(4) { transition-delay: 300ms; }
```
