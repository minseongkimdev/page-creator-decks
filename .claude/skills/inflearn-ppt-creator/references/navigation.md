# 키보드 & 마우스 네비게이션

## 핵심 상태 & 전환 함수

```javascript
const state = {
  current: 0,   // 현재 슬라이드 인덱스
  step: 0,      // 현재 슬라이드 내 활성 step
  isAnimating: false,
};
const slides = [...document.querySelectorAll('.slide')];

function goTo(index, addToHistory = true) {
  if (state.isAnimating) return;
  if (index < 0 || index >= slides.length) return;
  if (index === state.current) return;

  state.isAnimating = true;
  const direction = index > state.current ? 'forward' : 'backward';

  const prev = slides[state.current];
  const next = slides[index];

  // 전환 애니메이션 (references/transitions.md 참고)
  runTransition(prev, next, direction).then(() => {
    state.current = index;
    state.step = 0;
    state.isAnimating = false;
    updateUI();
    initSteps(next);
  });

  if (addToHistory) {
    history.pushState({ slide: index }, '', `#slide-${index + 1}`);
  } else {
    history.replaceState({ slide: index }, '', `#slide-${index + 1}`);
  }
}

function next() {
  const slide = slides[state.current];
  const totalSteps = +(slide.dataset.totalSteps || 0);
  if (state.step < totalSteps) {
    state.step++;
    revealStep(slide, state.step);
  } else {
    goTo(state.current + 1);
  }
}

function prev() {
  if (state.step > 0) {
    state.step--;
    revealStep(slides[state.current], state.step);
  } else {
    goTo(state.current - 1);
  }
}
```

## 키보드 이벤트

```javascript
document.addEventListener('keydown', (e) => {
  if (state.isAnimating) return;
  const tag = document.activeElement.tagName;
  if (['INPUT', 'TEXTAREA', 'SELECT'].includes(tag)) return;

  switch (e.key) {
    case 'ArrowRight': case 'ArrowDown': case ' ': case 'PageDown':
      e.preventDefault(); next(); break;
    case 'ArrowLeft': case 'ArrowUp': case 'PageUp':
      e.preventDefault(); prev(); break;
    case 'Home': e.preventDefault(); goTo(0); break;
    case 'End':  e.preventDefault(); goTo(slides.length - 1); break;
    case 'f': case 'F':
      e.preventDefault(); toggleFullscreen(); break;
    case 'n': case 'N':
      document.body.classList.toggle('presenter-mode'); break;
  }
});
```

## 터치 스와이프

```javascript
let touchStartX = 0, touchStartY = 0, touchStartTime = 0;

document.addEventListener('touchstart', (e) => {
  touchStartX = e.touches[0].pageX;
  touchStartY = e.touches[0].pageY;
  touchStartTime = Date.now();
}, { passive: true });

document.addEventListener('touchmove', (e) => {
  const dx = Math.abs(e.touches[0].pageX - touchStartX);
  const dy = Math.abs(e.touches[0].pageY - touchStartY);
  if (dx > dy && dx > 10) e.preventDefault();
}, { passive: false });

document.addEventListener('touchend', (e) => {
  if (state.isAnimating) return;
  const dx = e.changedTouches[0].pageX - touchStartX;
  const dy = e.changedTouches[0].pageY - touchStartY;
  const elapsed = Date.now() - touchStartTime;
  if (elapsed < 500 && Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) {
    dx < 0 ? next() : prev();
  }
}, { passive: true });
```

## URL Hash 동기화 & 뒤로가기

```javascript
// 초기 슬라이드를 URL hash에서 복원
function getInitialSlide() {
  const match = location.hash.match(/^#slide-(\d+)$/);
  return match ? Math.min(+match[1] - 1, slides.length - 1) : 0;
}

// 브라우저 뒤로가기/앞으로가기
window.addEventListener('popstate', (e) => {
  const index = e.state?.slide ?? getInitialSlide();
  goTo(index, false);
});
```

## 진행 표시바 & 슬라이드 번호

```javascript
function updateUI() {
  // 진행바
  const pct = slides.length > 1
    ? (state.current / (slides.length - 1)) * 100
    : 100;
  document.getElementById('progress-bar').style.width = pct + '%';

  // 슬라이드 번호
  document.getElementById('slide-counter').textContent =
    `${state.current + 1} / ${slides.length}`;
}
```

```css
#progress-bar {
  position: fixed;
  bottom: 0; left: 0;
  height: 3px;
  background: var(--accent);
  transition: width 300ms ease;
  z-index: 9999;
  pointer-events: none;
}

#slide-counter {
  position: fixed;
  bottom: 14px; right: 20px;
  font-size: 13px;
  color: rgba(255,255,255,0.4);
  z-index: 9999;
  font-family: monospace;
  user-select: none;
}
```

## 풀스크린

```javascript
function toggleFullscreen() {
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen().catch(console.warn);
  } else {
    document.exitFullscreen();
  }
}
```

## 화자 노트 (N키 토글)

```css
.speaker-notes { display: none; }

body.presenter-mode .slide.active .speaker-notes {
  display: block;
  position: fixed;
  bottom: 0; left: 0; right: 0;
  background: rgba(0,0,0,0.85);
  color: #cdd6f4;
  padding: 16px 32px;
  font-size: 16px;
  line-height: 1.6;
  border-top: 2px solid var(--accent);
  z-index: 9998;
  backdrop-filter: blur(8px);
  max-height: 25vh;
  overflow-y: auto;
}
```

## 초기화 패턴

```javascript
// 앱 시작
(function init() {
  // 스케일 초기화
  scaleDeck();
  window.addEventListener('resize', scaleDeck);

  // 초기 슬라이드
  const initialIndex = getInitialSlide();
  state.current = initialIndex;
  slides[initialIndex].classList.add('active');
  initSteps(slides[initialIndex]);
  updateUI();
})();
```
