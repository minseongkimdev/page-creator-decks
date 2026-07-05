# 슬라이드 전환 애니메이션

## 기본 원칙

- `transform`과 `opacity`만 사용 → GPU 컴포지터에서 처리, 레이아웃 재계산 없음
- **Web Animations API** 사용 → `.finished` Promise로 완료 감지, `cancel()`로 정리
- `will-change`는 애니메이션 직전 동적 설정, 완료 후 `'auto'`로 해제
- `isAnimating` 플래그로 전환 중 입력 차단

## 모든 슬라이드 공통 CSS

```css
.slide {
  position: absolute;
  inset: 0;
  /* 기본: 보이지 않음 (active 전) */
  opacity: 0;
  pointer-events: none;
}
.slide.active {
  opacity: 1;
  pointer-events: auto;
}
```

## 전환 엔진

```javascript
// 사용할 효과 선택 (전체 프레젠테이션 통일 권장)
const TRANSITION = 'slide'; // 'fade' | 'slide' | 'zoom' | 'none'
const DURATION = 450; // ms

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

async function runTransition(current, next, direction) {
  // 들어오는 슬라이드 준비
  next.style.opacity = '1';
  next.style.zIndex = '2';
  current.style.zIndex = '1';
  next.style.willChange = 'transform, opacity';
  current.style.willChange = 'transform, opacity';

  try {
    if (prefersReducedMotion.matches || TRANSITION === 'none') {
      await instantSwap(current, next);
    } else {
      const effects = { fade: fadeTransition, slide: slideTransition, zoom: zoomTransition };
      await (effects[TRANSITION] || slideTransition)(current, next, direction);
    }
  } finally {
    current.style.opacity = '0';
    current.style.transform = '';
    current.style.zIndex = '';
    next.style.zIndex = '';
    next.style.willChange = 'auto';
    current.style.willChange = 'auto';
    current.classList.remove('active');
    next.classList.add('active');
  }
}
```

## 효과별 구현

### Fade
```javascript
async function fadeTransition(current, next) {
  const timing = { duration: DURATION, easing: 'ease-in-out', fill: 'forwards' };
  next.style.transform = '';
  const a1 = next.animate([{ opacity: 0 }, { opacity: 1 }], timing);
  const a2 = current.animate([{ opacity: 1 }, { opacity: 0 }], timing);
  await Promise.all([a1.finished, a2.finished]);
  [a1, a2].forEach(a => a.cancel());
}
```

### Slide (방향 감지)
```javascript
async function slideTransition(current, next, direction) {
  const enterFrom = direction === 'forward' ? '100%' : '-100%';
  const exitTo    = direction === 'forward' ? '-100%' : '100%';
  const timing = {
    duration: DURATION,
    easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
    fill: 'forwards',
  };
  const a1 = next.animate(
    [{ transform: `translateX(${enterFrom})`, opacity: 1 }, { transform: 'translateX(0)', opacity: 1 }],
    timing
  );
  const a2 = current.animate(
    [{ transform: 'translateX(0)', opacity: 1 }, { transform: `translateX(${exitTo})`, opacity: 1 }],
    timing
  );
  await Promise.all([a1.finished, a2.finished]);
  [a1, a2].forEach(a => a.cancel());
}
```

### Zoom
```javascript
async function zoomTransition(current, next, direction) {
  const enterScale = direction === 'forward' ? 'scale(1.08)' : 'scale(0.92)';
  const exitScale  = direction === 'forward' ? 'scale(0.92)' : 'scale(1.08)';
  const timing = { duration: DURATION, easing: 'ease-out', fill: 'forwards' };
  const a1 = next.animate(
    [{ transform: enterScale, opacity: 0 }, { transform: 'scale(1)', opacity: 1 }],
    timing
  );
  const a2 = current.animate(
    [{ transform: 'scale(1)', opacity: 1 }, { transform: exitScale, opacity: 0 }],
    timing
  );
  await Promise.all([a1.finished, a2.finished]);
  [a1, a2].forEach(a => a.cancel());
}
```

### 즉시 전환 (모션 감소 / 'none')
```javascript
async function instantSwap(current, next) {
  current.style.opacity = '0';
  next.style.opacity = '1';
}
```

## 완성 예시: transition 통합 (복붙 가능)

```javascript
// ---- 전환 설정 ----
const TRANSITION_EFFECT = 'slide'; // 'fade' | 'slide' | 'zoom' | 'none'
const TRANSITION_DURATION = 450;
const REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)');

async function runTransition(currentSlide, nextSlide, direction) {
  nextSlide.style.opacity = '1';
  nextSlide.style.zIndex = '2';
  currentSlide.style.zIndex = '1';

  const timing = {
    duration: TRANSITION_DURATION,
    easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
    fill: 'forwards',
  };

  let anims = [];

  if (!REDUCED.matches && TRANSITION_EFFECT !== 'none') {
    if (TRANSITION_EFFECT === 'fade') {
      anims = [
        nextSlide.animate([{ opacity: 0 }, { opacity: 1 }], timing),
        currentSlide.animate([{ opacity: 1 }, { opacity: 0 }], timing),
      ];
    } else if (TRANSITION_EFFECT === 'slide') {
      const enter = direction === 'forward' ? '100%' : '-100%';
      const exit  = direction === 'forward' ? '-100%' : '100%';
      anims = [
        nextSlide.animate([{ transform: `translateX(${enter})` }, { transform: 'translateX(0)' }], timing),
        currentSlide.animate([{ transform: 'translateX(0)' }, { transform: `translateX(${exit})` }], timing),
      ];
    } else if (TRANSITION_EFFECT === 'zoom') {
      const enter = direction === 'forward' ? 'scale(1.08)' : 'scale(0.92)';
      const exit  = direction === 'forward' ? 'scale(0.92)' : 'scale(1.08)';
      anims = [
        nextSlide.animate([{ transform: enter, opacity: 0 }, { transform: 'scale(1)', opacity: 1 }], timing),
        currentSlide.animate([{ transform: 'scale(1)', opacity: 1 }, { transform: exit, opacity: 0 }], timing),
      ];
    }
    await Promise.all(anims.map(a => a.finished));
    anims.forEach(a => a.cancel());
  }

  // 정리
  currentSlide.style.opacity = '0';
  currentSlide.style.transform = '';
  currentSlide.style.zIndex = '';
  nextSlide.style.zIndex = '';
  currentSlide.classList.remove('active');
  nextSlide.classList.add('active');
}
```
