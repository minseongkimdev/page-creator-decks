# 슬라이드 레이아웃 & DOM 구조

## 핵심 아키텍처: JS 스케일링 방식 (권장)

슬라이드를 **1280×720px 고정 크기**로 디자인하고, JS의 `transform: scale()`로 전체 축소/확대.
모든 요소를 px 단위로 자유롭게 배치 가능. Figma와 1:1 대응.

```css
/* 뷰포트 컨테이너 */
#deck-wrapper {
  position: fixed;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #0d0d1a;
  overflow: hidden;
}

/* 슬라이드 덱: 항상 1280×720px */
#deck {
  position: relative;
  width: 1280px;
  height: 720px;
  flex-shrink: 0;
  transform-origin: center center;
}
```

```javascript
function scaleDeck() {
  const deck = document.getElementById('deck');
  const scaleX = window.innerWidth  / 1280;
  const scaleY = window.innerHeight / 720;
  const scale  = Math.min(scaleX, scaleY);
  deck.style.transform = `scale(${scale})`;
}
scaleDeck();
window.addEventListener('resize', scaleDeck);
```

## 개별 슬라이드 구조

```html
<section class="slide active"
         data-slide-index="0"
         data-layout="title"
         data-total-steps="0"
         data-notes="여기에 발표자 노트">
  <!-- 슬라이드 내용 -->
</section>
```

```css
.slide {
  position: absolute;
  inset: 0;
  overflow: hidden;
}
```

## 레이아웃 패턴별 CSS

### 타이틀 슬라이드
```css
.slide[data-layout="title"] {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 60px 80px;
  gap: 20px;
}
```

### 제목 + 콘텐츠
```css
.slide[data-layout="title-content"] {
  display: grid;
  grid-template-rows: auto 1fr;
  padding: 50px 70px;
  gap: 30px;
}
```

### 2컬럼 (텍스트 + 이미지)
```css
.slide[data-layout="two-column"] {
  display: grid;
  grid-template-rows: auto 1fr;
  padding: 50px 70px;
  gap: 30px;
}
.slide[data-layout="two-column"] .slide-body {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 50px;
  align-items: center;
}
```

### 코드 슬라이드
```css
.slide[data-layout="code"] {
  display: grid;
  grid-template-rows: auto 1fr;
  padding: 50px 70px;
  gap: 24px;
}
.code-block {
  background: #1a1b26;
  border-radius: 12px;
  padding: 28px 32px;
  font-family: 'Fira Code', 'Cascadia Code', monospace;
  font-size: 20px;
  line-height: 1.7;
  overflow: hidden;
  height: 100%;
}
```

### 인용/빅 숫자
```css
.slide[data-layout="quote"] {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 80px 120px;
  text-align: center;
}
.slide-quote {
  font-size: 38px;
  font-style: italic;
  line-height: 1.5;
}
.slide-quote cite {
  display: block;
  margin-top: 24px;
  font-size: 22px;
  font-style: normal;
  opacity: 0.6;
}
```

## 타이포그래피 (1280px 기준 px 고정)

```css
.slide-eyebrow  { font-size: 18px; color: #888; letter-spacing: 0.1em; text-transform: uppercase; }
.slide-title    { font-size: 64px; font-weight: 700; line-height: 1.15; }
.slide-subtitle { font-size: 32px; color: #888; line-height: 1.4; }
.slide-heading  { font-size: 48px; font-weight: 600; line-height: 1.2; }
.slide-body p,
.slide-body li  { font-size: 28px; line-height: 1.7; }
.slide-caption  { font-size: 18px; opacity: 0.6; }
```

## 전체 HTML 스캐폴딩

```html
<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>[제목]</title>
  <style>/* 스타일 */</style>
</head>
<body>
  <div id="deck-wrapper">
    <div id="deck">
      <section class="slide active" data-layout="title" data-total-steps="0">
        <!-- 슬라이드 1 -->
      </section>
      <section class="slide" data-layout="title-content" data-total-steps="0">
        <!-- 슬라이드 2 -->
      </section>
    </div>
  </div>

  <!-- UI 오버레이 (deck 바깥) -->
  <div id="progress-bar"></div>
  <div id="slide-counter"></div>

  <script>/* 스크립트 */</script>
</body>
</html>
```
