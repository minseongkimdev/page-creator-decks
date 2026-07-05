---
name: inflearn-ppt-creator
description: >
  인프런(Inflearn) 강의용 웹 슬라이드(PPT) 프레젠테이션을 순수 HTML/CSS/JS 단일 파일로 생성하는 스킬.
  ppt-creator의 슬라이드쇼 구조(1280×720 풀뷰포트, 클릭/키보드 네비게이션, step 빌드, speaker-notes)를 그대로 사용하지만,
  inflearn-page-creator와 동일한 산출물 규칙을 따른다 — 저장 위치는 `/Users/mac/page-creator/inflearn/` 고정,
  파일명은 `{섹션}-{몇강}_{강의제목}.html` (예: `2-1_IDE란-무엇인가-왜-VSCode인가.html`).
  표지(첫 슬라이드)는 `Section N - NN` + 강의제목 형식, 목차 슬라이드는 `Index` 라벨 사용.
  마지막 슬라이드는 좋아요·구독 CTA 대신 다음 강의 안내로 끝낸다.
  사용자가 "인프런 강의 슬라이드", "인프런 PPT", "인프런 발표 자료" 같은 키워드를 사용하거나
  강의 위치(섹션/강 번호)와 함께 슬라이드 요청을 하면 트리거.
  /inflearn-ppt-creator 슬래시 커맨드로도 명시적으로 호출 가능.
  구분: 일반 발표는 ppt-creator, 인프런 강의 슬라이드는 이 스킬.
---

# Inflearn PPT Creator — 인프런 강의 웹 슬라이드 생성 스킬

## 역할

사용자가 준 **주제 + 내용**을 바탕으로, 브라우저에서 바로 열 수 있는 **단일 `.html` 파일** 형태의 슬라이드 프레젠테이션을 만든다.

- 외부 라이브러리 없음 (Reveal.js, GSAP 등 사용 금지)
- 순수 HTML + CSS + Vanilla JS만 사용
- 단일 파일 완결 (인라인 스타일 + 인라인 스크립트)

---

## 작업 흐름

### 1. 사용자 요청 파악

다음을 확인한다:
- **주제**: 발표의 핵심 주제
- **내용**: 각 슬라이드에 담을 내용 (사용자가 제공하거나, 주제에서 직접 구성)
- **슬라이드 수**: 명시 없으면 주제에 맞게 5~10장 자율 결정
- **분위기/스타일**: 언급 없으면 다크 테마(기본값) 적용
- **스크립트 제공 여부**: 대본 스크립트가 주어진 경우 → 아래 "스크립트 기반 슬라이드 모드" 적용

### 1-B. 스크립트 기반 슬라이드 모드 (대본이 주어진 경우)

사용자가 발표 대본/스크립트를 제공한 경우, 다음 원칙으로 슬라이드를 분할·구성한다.

#### ⚠ 핵심 원칙: 슬라이드 텍스트는 키워드만 (최우선)

**슬라이드는 발표자의 대본을 옮겨 적는 곳이 아니다. 청중이 발표자의 말을 들으면서 화면에서 핵심 단어만 확인하는 구조여야 한다.**

- **🚨 문장 그대로 넣기 금지**: 스크립트 문장을 슬라이드에 통째로 복사하면 가독성이 떨어지고 장황해진다. 반드시 키워드/구절로 압축한다.
  - ❌ 금지: "잘하는 사람도 있겠지만 대부분은 어느 하나가 무너져요. AI도 똑같아요." → 슬라이드에 그대로 넣기
  - ✅ 필수: → "AI도 똑같아요." (핵심만)
  - ❌ 금지: "AI가 자기가 만든 걸 자기가 평가하면 항상 잘됐다고 해요" → 슬라이드에 그대로 넣기
  - ✅ 필수: → "항상 잘됐다고 해요" (결론 키워드만)
- **키워드 추출 기준**: 한 문장에서 청중이 화면으로 확인해야 할 단어는 1~3개. 나머지는 발표자가 말로 채운다.
  - 긴 인과 설명 → 결론 키워드만
  - 비유/예시 → 비유의 핵심 명사만 (예: "냄비부터 올리는 요리사")
  - 부연 설명 → 삭제 (스피커 노트로 이동)
- **커버리지는 슬라이드 수로 확보**: 스크립트의 모든 내용이 화면에 보여야 한다면 슬라이드를 추가하되, 각 슬라이드의 텍스트 자체는 항상 짧게 유지한다.
- **원문 표현 유지**: 키워드를 축약할 때 다른 표현으로 바꾸지 않는다. 스크립트 원문에서 뽑은 단어를 그대로 사용한다.
  - ❌ 금지: "많은 사람들이 사용하지 않는다" → "낮은 활용률"로 바꾸기
  - ✅ 필수: → "대부분" 또는 원문 그대로 축약
- **문장→키워드 추출 방식**: 각 문장에서 청중이 들으면서 화면에서 확인해야 할 핵심 단어/숫자/명사/동사를 추출해 슬라이드에 올린다
  - 예: "저는 지난 1년간 클로드 코드를 30만원이 넘는 max 요금제로 거의 천 시간 넘게 써보면서 느낀 건" → 슬라이드에 "1년", "30만원 max 요금제", "1,000시간" 키워드 표시

#### 첫 슬라이드 = 후킹 슬라이드 (스크립트 기반 모드 필수)
스크립트가 주어진 경우 첫 번째 슬라이드는 반드시 스크립트 오프닝으로 만든다. 빈 starburst 슬라이드로 시작하지 않는다.

- **오프닝 추출 기준**: 스크립트의 첫 번째 의미 단위 (첫 10~20초 분량). "안녕하세요" 같은 인사말은 건너뛰고, 청중의 관심을 끄는 첫 질문·충격적 수치·강한 주장 문장을 찾는다
- **레이아웃**: `narrative` — 컨텍스트 레이블 + 임팩트 텍스트 조합
- **step 빌드**: 오프닝 스크립트를 2~3단계로 나눠 순차 등장 (후킹 효과 극대화)
- **배경**: 첫 슬라이드에도 radial-gradient glow 유지 (`position:absolute` 배경으로 분위기 설정)

```html
<!-- ✅ 스크립트 기반 후킹 첫 슬라이드 예시 -->
<section class="slide active" data-layout="narrative" data-total-steps="3"
  style="gap:0; background:#000;">
  <div style="position:absolute;inset:0;background:radial-gradient(ellipse 60% 60% at 50% 50%, rgba(255,85,0,0.10) 0%, transparent 70%);pointer-events:none;"></div>
  <div style="display:flex;flex-direction:column;align-items:center;gap:24px;text-align:center;position:relative;">
    <p class="context-label" data-step="1">오프닝 맥락 레이블</p>
    <p class="impact-text" data-step="2" data-anim="pop">핵심 임팩트 문장</p>
    <p class="subtitle" data-step="3">보조 설명 키워드</p>
  </div>
  <div class="speaker-notes">스크립트 오프닝 전문</div>
</section>
```

#### 슬라이드 분할 기준
- **1슬라이드 = 8~15초 분량의 스크립트** (참고값, 내용 흐름 우선)
- 문장 단위로 끊지 말고, **의미 단위(생각 덩어리)** 로 분할
- 하나의 주장·감정·전환이 완결되는 지점에서 슬라이드 교체
- 분할 판단 신호:
  - "그런데", "하지만", "결국", "그래서" → 반전/전환 → 슬라이드 교체
  - 새로운 예시·비유·숫자가 등장 → 교체 검토
  - 감탄·강조 문장 ("이게 얼마나 대단한지 아세요?") → 임팩트 슬라이드로 분리

#### 슬라이드 커버리지 검증 (생성 전 필수)
슬라이드 구조를 설계할 때, 스크립트를 문장 단위로 스캔하며 아래를 확인한다:
1. **각 문장의 핵심 단어가 어느 슬라이드에 들어가는지** 매핑한다
2. 어느 슬라이드에도 매핑되지 않은 문장이 있으면 → 해당 내용을 담을 슬라이드를 추가하거나 기존 슬라이드에 step으로 포함시킨다
3. 슬라이드 수가 많아지더라도 커버리지를 우선한다 — 생략보다 슬라이드 추가가 낫다

#### 🚨 최우선 규칙: step 등장 순서 = 스크립트 읽는 순서 (절대 준수)

**슬라이드 안의 요소들은 반드시 스크립트에서 해당 내용이 등장하는 순서대로 화면에 나타나야 한다.**

발표자는 스크립트를 위에서 아래로 읽으면서 클릭한다. 클릭할 때마다 방금 말한 내용이 화면에 등장해야 한다. 화면에 이미 나와 있는 내용을 나중에 말하거나, 아직 말하지 않은 내용이 먼저 보이면 안 된다.

**step 번호 부여 원칙**:
- 스크립트 A문장 → 스크립트 B문장 → 스크립트 C문장 순서라면
- 슬라이드에서도 A에 해당하는 요소 `data-step="1"` → B에 해당하는 요소 `data-step="2"` → C에 해당하는 요소 `data-step="3"` 순서
- ❌ 절대 금지: 스크립트에서 나중에 나오는 내용(C)을 먼저 화면에 배치하고, 먼저 나오는 내용(A)을 나중 step으로 설정
- ❌ 절대 금지: 시각적으로 "위에 있는" 요소를 높은 step 번호로 설정 — 화면 위치가 아니라 스크립트 순서가 기준
- ✅ 검증 방법: step 번호 순서대로 슬라이드 내용을 나열했을 때 스크립트 문장 순서와 일치하는지 확인

**흔한 실수 패턴 (반드시 피할 것)**:
- ❌ 아이콘/헤딩을 "진입 시 먼저 보여야 한다"는 이유로 step 1에 넣고, 스크립트에서 그 아이콘보다 먼저 언급된 텍스트를 step 2로 미루기
- ❌ "결론이니까 마지막에 등장시켜야지"라는 시각적 판단으로 step 순서를 스크립트 순서와 다르게 배치
- ✅ 올바른 방법: 스크립트를 순서대로 읽으며 "이 문장이 나오는 순간 클릭" → 해당 요소에 다음 step 번호 부여

---

#### step 빌드 구성 (필수, 2~4단계)
각 슬라이드 안에서 스크립트를 2~4 덩어리로 나눠 순차 등장시킨다.
- **step 1**: 슬라이드 진입 시 먼저 보이는 요소 — **스크립트에서 가장 먼저 언급되는 핵심 키워드**
- **step 2**: 두 번째로 등장하는 요소 — **스크립트에서 두 번째로 나오는 핵심 키워드**
- **step 3**: 세 번째 포인트 — **스크립트의 세 번째 포인트 핵심 키워드**
- **step 4**: 마지막 강조 — **스크립트 결론부 핵심 키워드**

발표자는 각 step 등장 타이밍에 맞춰 클릭. "말하면서 → 클릭 → 화면 등장" 리듬.

**step 텍스트 작성 원칙**: step에 올라가는 텍스트는 해당 스크립트 구간의 **핵심 명사/숫자/결론 단어 1~3개**만 올린다. 스크립트 문장 전체를 그대로 넣지 않는다. 발표자가 말로 설명할 내용은 슬라이드가 아닌 스피커 노트에 넣는다.
- ✅ 스크립트: "잘하는 사람도 있겠지만 대부분은 어느 하나가 무너져요. AI도 똑같아요." → step 텍스트: "AI도 똑같아요."
- ✅ 스크립트: "야근이 길어지는 직원이 퇴근 직전에 보고서를 슬쩍 넘기는 것처럼요" → step 텍스트: "퇴근 직전 보고서 슬쩍"
- ❌ step 텍스트에 스크립트 문장 2개 이상 연결하거나 긴 설명 문장 넣기

#### 애니메이션 가이드 (step별 차별화)
기본 페이드업 외에, 내용의 **감정·무게감**에 따라 애니메이션을 다르게 적용:

| 내용 성격 | 권장 애니메이션 |
|---|---|
| 일반 설명 포인트 | 기본 fadeUp (`translateY(14px)→0`, 0.35s ease) |
| 숫자·임팩트 텍스트 | 스케일 팝 (`scale(0.85)→1` + opacity, 0.4s cubic-bezier(0.34,1.56,0.64,1)) |
| 경고·반전 reveal | 빠른 fadeIn (`opacity 0→1`, 0.25s ease, 딜레이 없음) |
| 리스트 항목 나열 | 순차 stagger (각 항목 60ms 간격 딜레이) |
| 인물·중심 요소 | 위에서 내려오기 (`translateY(-20px)→0` + opacity, 0.45s ease) |

구현 방법: `data-step` 요소에 `data-anim="pop"` 같은 커스텀 속성을 부여하고, JS 또는 추가 CSS 클래스로 처리.

```css
/* ── step 애니메이션 변형 ── */
[data-step][data-anim="pop"].visible {
  animation: _stepPop 0.4s cubic-bezier(0.34,1.56,0.64,1) forwards;
}
[data-step][data-anim="fast"].visible {
  transition: opacity 0.22s ease, transform 0.22s ease;
}
[data-step][data-anim="drop"].visible {
  animation: _stepDrop 0.45s ease forwards;
}
@keyframes _stepPop {
  from { opacity: 0; transform: scale(0.85); }
  to   { opacity: 1; transform: scale(1); }
}
@keyframes _stepDrop {
  from { opacity: 0; transform: translateY(-20px); }
  to   { opacity: 1; transform: translateY(0); }
}
```

#### 화자 노트 (speaker notes) 필수 작성
스크립트 기반 모드에서는 각 슬라이드의 `<div class="speaker-notes">` 안에 해당 슬라이드에서 읽어야 할 **정확한 스크립트 문장**을 넣는다. 발표자가 `N` 키로 화자 노트를 보면서 대본을 그대로 읽을 수 있도록.

```html
<div class="speaker-notes">
  여기서 이렇게 말합니다: "실제로 저도 처음엔 믿지 못했는데요..."
  [step 2에서 클릭] "그 숫자가 바로 300권입니다."
  [step 3에서 클릭] "6개월 만에요."
</div>
```

---

### 2. 슬라이드 구조 설계

콘텐츠를 먼저 슬라이드 단위로 분해한다. 각 슬라이드에:
- 어떤 **레이아웃 타입**을 쓸지 (`title`, `title-content`, `two-column`, `code`, `quote`)
- **step 빌드**가 필요한지 (리스트 항목을 하나씩 등장시킬지)
- **화자 노트**를 넣을지

좋은 슬라이드 구성 원칙:
- **슬라이드 수 최소화** — 같은 주제/카테고리에 속하는 내용은 반드시 한 화면에 묶는다. 자잘한 항목을 슬라이드별로 쪼개지 말 것. 예: 장점 4가지 → 별도 4장 ❌, 한 장에 2×2 그리드 또는 리스트로 ✅
- **시선 집중 원칙 (필수)** — 한 슬라이드에서 시각적으로 큰 덩어리가 2개 이상 나뉘어 보이면 시선이 분산된다. 이 경우 두 덩어리를 별도 슬라이드로 분리한다.
  - ❌ 나쁜 예: 왼쪽에 "신입 직원 + 장점 목록", 오른쪽에 "경고 + 30분마다 기억 초기화" — 두 덩어리가 동시에 보임
  - ✅ 좋은 예: 슬라이드 A에서 "신입 직원 + 장점"을 먼저 보여주고, 슬라이드 B에서 "근데 문제가 하나" 반전을 별도 슬라이드로 reveal
  - 판단 기준: "이 두 내용이 동시에 화면에 있어야 비교 효과가 생기는가?" → YES면 같은 슬라이드 유지, NO면 분리
  - `narrative-split` (좌/우 두 컬럼) 레이아웃은 **비교 대조가 핵심 메시지인 경우에만** 사용. 셋업 → 반전 흐름은 별도 슬라이드 2장으로 분리하는 것이 원칙
- **step 빌드 기본 적용 (필수)** — 모든 콘텐츠 슬라이드(첫 슬라이드·순수 아이콘 슬라이드 제외)는 2~4단계 step 빌드로 설계한다. 발표자의 말 호흡에 맞춰 내용을 순차 등장시키는 것이 기본값이며, step이 없는 경우는 예외적 상황에만 허용.
  - 단계 구성 예시: ① 헤딩+아이콘 등장 → ② 첫 번째 포인트 → ③ 두 번째 포인트 → ④ 강조 박스
  - 애니메이션은 `translateY(14px) → 0` + `opacity 0 → 1`, duration 0.35s ease — 과하지 않고 절제된 페이드업
  - 카드 그리드·리스트 아이템 등 나열형 요소는 반드시 각각 `data-step` 부여
- **정리/요약 슬라이드 예외 규칙 (필수)** — "오늘의 정리", "요약", "핵심 정리" 등 **모든 내용을 한눈에 보여주는 슬라이드**는 step 빌드를 사용하지 않는다. 모든 항목이 슬라이드 진입과 동시에 화면에 표시되어야 한다.
  - ❌ 금지: 정리 슬라이드에서 항목마다 `data-step` 부여 → 클릭할 때마다 하나씩 등장 → 전체 그림이 보이지 않음
  - ✅ 올바른 방법: `data-total-steps="0"` + `.auto-reveal` 클래스 → 슬라이드 진입 시 모든 항목이 stagger로 자동 등장
  - 정리 슬라이드 패턴: `title-content` 레이아웃 + 단일 `.auto-reveal` 컨테이너 안에 제목 블록(nth-child(1)) + 각 항목(nth-child(2~N)) 순서로 배치
  - **제목 먼저, 항목은 그 다음 순서대로 (필수)** — `.auto-reveal`을 두 개로 나누면 제목과 항목이 동시에 등장하는 버그 발생. 반드시 하나의 `.auto-reveal` 안에 모두 넣는다.
  - ❌ 금지: `.auto-reveal` 두 개 분리 → 각각의 nth-child(1)이 동시에 등장
  - ✅ 올바른 방법: 하나의 `.auto-reveal` → 제목 div가 nth-child(1), 각 항목이 nth-child(2~N)
  ```html
  <!-- ✅ 정리 슬라이드 — 제목 먼저, 항목은 순서대로 등장 -->
  <section data-layout="title-content" data-total-steps="0">
    <div class="auto-reveal" style="display:flex; flex-direction:column; gap:16px;">
      <!-- 제목 블록: nth-child(1) → 가장 먼저 등장 -->
      <div style="display:flex; flex-direction:column; align-items:center; gap:12px; text-align:center;">
        <p class="context-label">오늘 배운 거 정리해 볼게요</p>
        <svg><!-- 체크리스트/별 아이콘 --></svg>
      </div>
      <!-- 항목들: nth-child(2~N) → 제목 다음에 순서대로 등장 -->
      <div class="indexed-item">
        <span class="indexed-num">1번째</span>
        <span class="indexed-content">자동 매뉴얼 시스템</span>
      </div>
      <div class="indexed-item">
        <span class="indexed-num">2번째</span>
        <span class="indexed-content">작업 기억 시스템</span>
      </div>
      <div class="indexed-item">
        <span class="indexed-num">3번째</span>
        <span class="indexed-content">품질 검사 시스템</span>
      </div>
      <div class="indexed-item">
        <span class="indexed-num">4번째</span>
        <span class="indexed-content">에이전트 시스템</span>
      </div>
    </div>
  </section>
  ```
- 슬라이드당 하나의 메시지
- **모든 슬라이드에 아이콘/일러스트 필수** — 주제를 상징하는 아이콘을 배치한다 (외부 이미지 금지)
  - **이모지 우선 원칙 (필수)** — 아이콘은 기본적으로 이모지로 표현한다. 이모지는 SVG보다 훨씬 빠르고 충분히 명확하다.
    - ✅ 이모지로 표현 가능한 것들 (이모지 사용): 📋 📌 🔍 ⚙️ 🚀 💡 🏠 🔒 ⚡ 🎯 📊 🤖 🧠 ✅ ⚠️ 🔄 💬 📁 🛠️ 🎨 등
    - ❌ SVG를 쓰는 경우: 이모지로 표현하기 어려운 **다이어그램·플로우차트·그래프·도식** (화살표가 연결된 구조도, 원형 프로그레스바, 막대 그래프 등)
    - 이모지 크기 조절: `font-size: 48px` ~ `80px` 인라인 스타일로 크기 지정
    - 이모지 HTML 예시: `<span style="font-size:56px;">🤖</span>`
  - **UI 목업 적극 활용 (필수)** — 앱·웹·터미널·채팅창 등 실제 인터페이스를 설명하는 슬라이드에서는 이모지/SVG 아이콘 대신 **HTML로 그린 UI 목업**을 우선 사용한다. 단순 아이콘보다 훨씬 강한 시각적 임팩트를 주며, 순수 HTML/CSS로 구현 가능하다.
    - **브라우저 목업**: 신호등 버튼(🔴🟡🟢) + URL 바 + 콘텐츠 영역
    - **채팅 UI 목업**: 말풍선(사용자/AI 구분), 입력창, 타이핑 커서 애니메이션
    - **터미널 목업**: 검은 배경 + 초록/흰 텍스트 + 커서 블링크
    - **코드 에디터 목업**: 탭 + 라인 넘버 + 문법 강조
    - 목업 너비: safe zone 내 최대 560px. 배경 `#0e0e0e`, 크롬 `#1c1c1c`, 테두리 `#2a2a2a`
    - 타이핑 애니메이션 예시 (CSS):
      ```css
      .typing-text {
        display: inline-block; overflow: hidden; white-space: nowrap;
        vertical-align: bottom; width: 0;
        animation: type-anim 4s ease-in-out infinite;
      }
      .typing-cursor {
        display: inline-block; width: 2px; height: 13px;
        background: #FF5500; margin-left: 1px; vertical-align: middle;
        animation: blink 0.7s step-end infinite;
      }
      @keyframes type-anim { 0%,8%{width:0} 52%,72%{width:148px} 88%,100%{width:0} }
      @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }
      ```
    - **트리거 기준**: "채팅", "대화창", "브라우저", "터미널", "코드 에디터", "앱 화면", "인터페이스" 관련 내용이 슬라이드에 등장하면 목업 사용 검토
  - **예외: `section` 레이아웃 슬라이드에는 아이콘을 넣지 않는다** — 섹션 구분 슬라이드는 섹션 번호 + 제목 텍스트만으로 구성한다.
  - **아이콘 위치 원칙 (필수)** — 아이콘은 항상 레이블/텍스트와 같은 줄에 배치하거나 텍스트 위에 배치한다. context-label 등 텍스트 아래에 아이콘이 오는 것은 금지. HTML 구조 상 아이콘 요소가 반드시 텍스트 태그보다 앞에 와야 한다.
    - ❌ 금지: `<p class="context-label">정리하면</p>` → 아이콘 (텍스트 아래 아이콘)
    - ✅ 필수: 아이콘 → `<p class="context-label">정리하면</p>` (아이콘 위, 텍스트 아래)
- **indexed-item 레이블 정렬 원칙 (필수)** — `$9`, `$200`처럼 레이블 길이가 다를 때 flex `min-width` 대신 **CSS grid** 고정 컬럼을 사용한다. flex min-width는 긴 레이블이 컬럼 너비를 밀어 텍스트 시작점이 엇갈린다.
  - ✅ 올바른 패턴: `display:grid; grid-template-columns:90px 1fr; column-gap:24px`으로 모든 행의 레이블·내용 컬럼이 동일 위치에 정렬
  - 레이블은 `text-align:right`로 오른쪽 정렬해 넓이 차이를 시각적으로 흡수
- **병렬 나열 텍스트 어미 통일 (필수)** — 같은 위상으로 나열되는 항목들은 어미/품사를 통일한다.
  - ❌ 금지: 1번 "고장 난 결과물", 2번 "작동하는 결과물", 3번 "올라가요" (명사형과 서술형 혼용)
  - ✅ 올바른 방법: 모두 명사형("결과물", "가치 ↑") 또는 모두 서술형으로 통일
- **텍스트는 키워드만** — 슬라이드에 올라가는 텍스트는 스크립트에서 뽑은 핵심 명사·숫자·결론 단어 1~3개만 사용한다. 스크립트 문장을 그대로 넣거나 2개 이상 연결하는 것은 금지. 긴 설명·인과·부연은 스피커 노트로 이동한다
- **텍스트 정렬 일관성 원칙 (필수)** — 한 슬라이드 안에서 정렬 방향을 혼용하지 않는다.
  - 슬라이드의 주요 콘텐츠가 **왼쪽 정렬**이면 → 강조 박스, 서브 텍스트, 아이콘 레이블 등 모든 요소도 왼쪽 정렬
  - 슬라이드의 주요 콘텐츠가 **가운데 정렬**이면 → 강조 박스, 서브 텍스트, 아이콘 레이블 등 모든 요소도 가운데 정렬
  - ❌ 나쁜 예: context-label은 `text-align:center`, 그 아래 리스트 항목은 왼쪽 정렬, 강조 박스 안 텍스트만 다시 `text-align:center`
  - ✅ 좋은 예: 항목 나열 슬라이드(왼쪽 정렬) → 강조 박스 내부도 `text-align:left`, 아이콘도 왼쪽에 배치
  - ✅ 좋은 예: narrative 슬라이드(가운데 정렬) → 강조 박스도 `text-align:center`, 모든 텍스트 중앙 정렬
  - `highlight-box`, `pill-box`, 카드 내부 텍스트에 `text-align:center`를 인라인으로 추가하는 것은 외부 컨테이너가 왼쪽 정렬일 때 금지
- **이탤릭 절대 금지 (필수)** — 한국어에 `font-style: italic`을 사용하면 글자가 어색하게 기울어진다. CSS에서도, 인라인 style에서도 `font-style: italic` 사용 금지. HTML `<em>`, `<i>` 태그도 사용 금지. 코드 토큰 주석(`.tok-comment`)은 예외.
  - ❌ 금지: `<span style="font-style:italic">`, `.indexed-content { font-style: italic }`, `<em>텍스트</em>`
  - ✅ 대신: 색상(`color: var(--accent)`)이나 굵기(`font-weight: 700`)로 강조
- **장식용 큰 따옴표 글리프 절대 금지 (필수)** — 인용구·강조 문구 위/옆에 오렌지색 큰 따옴표 기호(`"`, `"`, `"`)를 띄우는 패턴은 사용하지 않는다. 디자인이 유치해 보이고 PDF 변환 시 떠다니는 기호로 보인다.
  - ❌ 금지: `.quote-text::before { content: '"' }`, `<span class="quote-mark">"</span>`, SVG 따옴표 아이콘, content가 `"`·`"`·`"`·`'`·`'`인 모든 `::before`/`::after`
  - ✅ 대신: 인용구는 텍스트 자체의 크기·색(`var(--accent)`)·굵기로만 강조
- **텍스트 색상 원칙**:
  - 일반 텍스트: `#ffffff` (화이트) 또는 `#cccccc` (그레이) — 블러/glow 효과 절대 금지
  - 강조 텍스트만 `#FF5500` 네온 오렌지 사용 (text-shadow 없이 색상만)
  - 아이콘/SVG stroke도 번짐 filter 사용 금지 — 선명한 선 유지
- **슬라이드당 최소 1회 accent 색 사용 (필수)** — 모든 슬라이드(첫 빈 슬라이드 제외)는 `var(--accent)` (#FF5500)를 최소 한 곳 이상 사용해야 한다. 슬라이드를 완성한 뒤 accent 색이 전혀 없으면 다음 중 하나를 반드시 적용한다:
  - 핵심 키워드·숫자에 `color: var(--accent)` 또는 `font-weight:700` + accent 조합
  - SVG 아이콘/경고 삼각형의 stroke/fill을 `var(--accent)`로 변경
  - 카드·박스 border를 `rgba(255,85,0,0.35)` 이상의 accent tint로 변경
  - ❌ 금지: 텍스트 전체 `#888`, 아이콘 `#444`, 박스 border `#2a2a2a` — 모든 요소가 회색인 슬라이드
- **비주얼 원칙** — 어두운 배경에 `#FF5500` 단일 네온 오렌지. 여러 색 혼용 금지. 텍스트/아이콘 모두 blur 번짐 효과 없이 선명하게
- **콘텐츠 안전 영역 Safe Zone (필수)** — 슬라이드(1280px)를 가로 4등분(320px×4). **중앙 2칸(x: 320px~960px, 너비 640px)** 안에만 콘텐츠를 배치한다. 좌우 여백 각 320px. 이 규칙은 16:9 슬라이드를 9:16 세로로 크롭해도 모든 내용이 잘 보이도록 보장한다.
  - 모든 레이아웃의 좌우 패딩: **320px 고정**
  - 모든 콘텐츠는 **가운데 정렬** (`text-align: center`, `align-items: center`, `justify-items: center`)
  - 두 컬럼 레이아웃(`two-column`, `narrative-split`)은 640px 너비 안에서 양쪽 컬럼을 구성 — gap을 포함해 각 컬럼 약 290px 내외
  - **좁은 카드(2컬럼) 텍스트 길이 제한 (필수)**: 각 컬럼의 텍스트 영역은 약 220px. `word-break: keep-all`이 있어도 공백 지점에서는 개행됨. 한 줄에 최대 8~10글자 이내로 유지. 그 이상이면 font-size를 줄이거나(`font-size:15px~16px`) `white-space:nowrap`을 사용해 텍스트를 단일 행으로 강제한다.
  - **박스 내 텍스트+기호 동일 줄 유지 (필수)** — "텍스트 ✓", "텍스트 →" 등 텍스트와 기호가 같은 줄에 있어야 하는 항목은 반드시 `white-space: nowrap`이 적용된 개별 `<div>`로 감싼다. `<br>` 구분 방식은 개행 지점을 제어할 수 없어 금지.
    - ❌ 금지: `<div class="card-body">스프린트 분할 구조 ✓<br>다른 항목 ✓</div>` — 컨테이너 너비에 따라 ✓가 다음 줄로 밀릴 수 있음
    - ✅ 필수: `<div class="card-body" style="display:flex;flex-direction:column;gap:6px;align-items:center;"><div style="white-space:nowrap;">스프린트 분할 구조 ✓</div><div style="white-space:nowrap;">다른 항목 ✓</div></div>`
  - **박스 크기 여유 원칙 (필수)** — 박스(`card`, `highlight-box`, `pill-box` 등)에 내용을 넣을 때 내용물이 의도한 레이아웃으로 들어갈 수 있는 충분한 너비를 확보한다. `flex:1`로 너비가 유동적인 카드는 가장 긴 텍스트 줄이 한 행에 들어가는지 직접 계산한다. 확신하기 어려우면 `min-width`를 명시하거나 font-size를 줄인다.
  - ❌ 금지: 좌우 여백 320px 밖으로 콘텐츠가 삐져나오는 레이아웃
  - ✅ 필수: 모든 `slide[data-layout]` CSS에 `padding-left: 320px; padding-right: 320px` 적용
- **첫 슬라이드 = 강의 표지 (인프런 전용, 필수)**:
  - 인프런 강의는 일반 발표와 달리 **항상 강의 표지 슬라이드**로 시작한다. 빈 starburst나 후킹 슬라이드로 시작하지 않는다.
  - **레이아웃**: `title` 레이아웃 변형 — 가운데 정렬, radial-gradient glow 배경 유지
  - **필수 구성 요소 (2 블록)**:
    1. **상단 메타 라벨** (`.cover-meta-section`): `Section {섹션번호} - {NN}` — 영문 "Section" + 공백 + 섹션번호 + ` - ` (공백·하이픈·공백) + zero-padded 2자리 강의번호. 예: `Section 2 - 01`. 작은 오렌지 uppercase 라벨로 표시.
    2. **강의 제목** (`.cover-meta-lecture`): 강의제목만. 큰 제목 사이즈(72~96px). 키워드 단위 `<span class="accent">`로 오렌지 강조 권장.
  - **선택 요소**: 한 줄 후크 subtitle (`.subtitle` 클래스)
  - **금지 요소**: 일반 ppt-creator의 `eyebrow` / `context-label` / `impact-text` 조합을 표지에 그대로 가져오지 않는다. 표지는 위 2블록 구조만 사용한다.
  - **step 빌드**: 표지는 step 없이 진입 시 즉시 표시(`data-total-steps="0"` + `auto-reveal`) 또는 2단계(`섹션 라벨` → `강의 제목`) 중 선택.
  - **필수 CSS** (인라인 `<style>`에 반드시 포함):
    ```css
    .cover-meta-section {
      font-size: 22px; font-weight: 700;
      letter-spacing: 0.18em; text-transform: uppercase;
      color: var(--accent);
    }
    .cover-meta-lecture {
      font-size: 84px; font-weight: 800;
      color: var(--text); letter-spacing: -0.025em;
      line-height: 1.15; word-break: keep-all; overflow-wrap: break-word;
    }
    .cover-meta-lecture .accent { color: var(--accent); }
    ```
  - **표지 HTML 예시**:
    ```html
    <section class="slide active" data-layout="title" data-total-steps="0"
      style="gap:32px;">
      <div style="position:absolute;inset:0;background:radial-gradient(ellipse 60% 60% at 50% 50%, rgba(255,85,0,0.10) 0%, transparent 70%);pointer-events:none;"></div>
      <div class="auto-reveal" style="display:flex;flex-direction:column;align-items:center;gap:28px;text-align:center;position:relative;">
        <span class="cover-meta-section">Section 2 - 01</span>
        <h1 class="cover-meta-lecture">
          <span class="accent">IDE</span>란 무엇인가,<br>
          왜 <span class="accent">VSCode</span>인가
        </h1>
        <p class="subtitle">[한 줄 후크 / teaser — 선택]</p>
      </div>
    </section>
    ```

- **두 번째 슬라이드 = 목차/Index (권장)**:
  - 표지 다음 슬라이드에 강의에서 다룰 내용을 한눈에 보여줄 때, 상단 라벨(`.context-label` 또는 `.eyebrow`)은 반드시 **`Index`** 로 표기한다.
  - ❌ 금지: `Agenda`, `목차`, `Outline`, `Contents`, `차례` — 인프런 강의 시리즈 전체에서 일관된 표기 유지
  - ✅ 필수: `<p class="eyebrow">Index</p>` 또는 `<p class="context-label">Index</p>`

- **마지막 슬라이드 = 다음 강의 안내 (인프런 전용, 필수)**: 인프런 강의 슬라이드는 좋아요·구독 CTA를 사용하지 않는다. 대신 다음 강의 위치를 명시한 안내 슬라이드로 끝낸다.
  - **참고 파일 사용 금지**: 일반 ppt-creator의 `references/ending-slide.html`(좋아요·구독 엔딩)은 인프런 강의에서 사용하지 않는다.
  - **레이아웃**: `title-content` 변형 — 한 줄 요약 + 다음 강의 카드 2개(또는 1개)
  - **다음 강의 카드 표기**: macOS / Windows 분기처럼 OS별 다음 강의가 있다면 카드 2개. 단일 다음 강의면 카드 1개. 카드 내부 표기는 반드시 `→ {섹션}-{몇강}강` 형식(예: `→ 4-2강`).
  - **카드 HTML 예시**:
    ```html
    <section class="slide" data-layout="title-content" data-total-steps="0">
      <div class="auto-reveal" style="display:flex;flex-direction:column;gap:36px;align-items:center;">
        <h2 class="heading">다음 강의</h2>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:32px;width:100%;max-width:640px;">
          <div style="background:var(--surface);border:1px solid #222;border-radius:14px;padding:28px 24px;text-align:left;">
            <div style="font-size:14px;font-weight:700;letter-spacing:0.1em;color:var(--muted);text-transform:uppercase;margin-bottom:10px;">macOS 사용자</div>
            <div style="font-size:32px;font-weight:800;color:var(--accent);">→ 4-2강</div>
            <div style="font-size:16px;color:var(--muted);margin-top:8px;">VSCode 설치 (macOS)</div>
          </div>
          <div style="background:var(--surface);border:1px solid #222;border-radius:14px;padding:28px 24px;text-align:left;">
            <div style="font-size:14px;font-weight:700;letter-spacing:0.1em;color:var(--muted);text-transform:uppercase;margin-bottom:10px;">Windows 사용자</div>
            <div style="font-size:32px;font-weight:800;color:var(--accent);">→ 4-3강</div>
            <div style="font-size:16px;color:var(--muted);margin-top:8px;">VSCode 설치 (Windows)</div>
          </div>
        </div>
      </div>
    </section>
    ```
  - `data-total-steps="0"` + `auto-reveal` — 클릭 없이 진입 시 자동 등장.

### 3. HTML 생성

아래 **완성 템플릿**을 기반으로 실제 콘텐츠를 채워 넣는다.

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

/* ── 테마 변수 ── */
:root {
  --bg:       #000000;   /* 순수 블랙 — 콘텐츠 슬라이드도 동일 */
  --surface:  #111111;
  --surface2: #1c1c1c;
  --text:     #ffffff;
  --subtext:  #cccccc;
  --muted:    #888888;
  --accent:   #FF5500;   /* 네온 오렌지 — 단일 테마 색 */
  --accent2:  #FF5500;   /* 동일 색 고정 */
  --green:    #00FF87;
  --yellow:   #FFE600;
  --red:      #FF2D55;
}

/* ── 레이아웃 ── */
html, body {
  width: 100%; height: 100%;
  background: #000;
  overflow: hidden;
  font-family: 'Apple SD Gothic Neo', 'Noto Sans KR', 'Segoe UI', sans-serif;
}

#deck-wrapper {
  position: fixed; inset: 0;
  display: flex; align-items: center; justify-content: center;
}

#deck {
  position: relative;
  width: 1280px; height: 720px;
  flex-shrink: 0;
  transform-origin: center center;
}

/* ── 슬라이드 기본 ── */
.slide {
  position: absolute; inset: 0;
  background: var(--bg);
  color: var(--text);
  overflow: hidden;
  opacity: 0;
  pointer-events: none;
  will-change: auto;
}
.slide.active {
  opacity: 1;
  pointer-events: auto;
}

/* ── 레이아웃 타입별 ── */
.slide[data-layout="title"] {
  display: flex; flex-direction: column;
  align-items: center; justify-content: center;
  text-align: center;
  padding: 60px 320px; gap: 20px;
}
.slide[data-layout="title-content"] {
  display: flex; flex-direction: column;
  justify-content: center; align-items: center;
  padding: 52px 320px; gap: 32px;
  text-align: center;
}
.slide[data-layout="two-column"] {
  display: flex; flex-direction: column;
  justify-content: center; align-items: center;
  padding: 52px 320px; gap: 32px;
  text-align: center;
}
.slide[data-layout="two-column"] .slide-body {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 40px; align-items: start;
}
.slide[data-layout="code"] {
  display: grid;
  grid-template-rows: auto 1fr;
  padding: 52px 320px; gap: 28px;
  text-align: center; align-items: start; justify-items: center;
}
.slide[data-layout="quote"] {
  display: flex; align-items: center; justify-content: center;
  padding: 80px 320px; text-align: center;
}
.slide[data-layout="section"] {
  display: flex; flex-direction: column;
  align-items: center; justify-content: center;
  text-align: center; padding: 60px 320px; gap: 16px;
}
.slide[data-layout="narrative"] {
  display: flex; flex-direction: column;
  align-items: center; justify-content: center;
  text-align: center; padding: 60px 320px; gap: 28px;
}
.slide[data-layout="narrative-split"] {
  display: flex; flex-direction: column;
  justify-content: center; align-items: center;
  padding: 52px 320px; gap: 32px;
  text-align: center;
}
.slide[data-layout="narrative-split"] .slide-body {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 40px; align-items: start;
}
.slide[data-layout="person"] {
  display: flex; flex-direction: column;
  align-items: center; justify-content: center;
  text-align: center; padding: 60px 320px; gap: 20px;
}

/* ── 타이포그래피 ── */
/* ── 한국어 텍스트 개행 규칙 (필수) ──
   word-break: keep-all → 한글 단어를 음절 단위로 임의 분리하지 않음 (영어의 word-break: normal과 동일한 효과)
   overflow-wrap: break-word → 컨테이너를 넘칠 경우에만 단어 내 개행 허용
   text-wrap: balance (지원 브라우저) → 여러 줄일 때 줄 길이를 균등하게 분배
   ⚠ 이 규칙을 생략하면 "만들어" + "줘" 처럼 어색한 위치에서 개행될 수 있음 ── */
.eyebrow  { font-size: 18px; color: var(--accent); letter-spacing: 0.12em; text-transform: uppercase; font-weight: 500; }
/* .context-label: 상단 중앙 회색 소문자 레이블 (내러티브 슬라이드 상단에 배경/상황 제시용) */
.context-label { font-size: 20px; color: #888888; text-align: center; letter-spacing: 0.02em; font-weight: 400; word-break: keep-all; }
.title    { font-size: 64px; font-weight: 700; line-height: 1.15; color: var(--text); word-break: keep-all; overflow-wrap: break-word; }
.subtitle { font-size: 30px; color: var(--subtext); line-height: 1.5; word-break: keep-all; overflow-wrap: break-word; }
.heading  { font-size: 46px; font-weight: 600; line-height: 1.2; color: var(--text); word-break: keep-all; overflow-wrap: break-word; }
.body-text { font-size: 26px; line-height: 1.75; color: var(--subtext); word-break: keep-all; overflow-wrap: break-word; }
.caption  { font-size: 17px; color: var(--muted); word-break: keep-all; }
.quote-text { font-size: 36px; line-height: 1.55; word-break: keep-all; overflow-wrap: break-word; }
/* 인라인 강조 span이 단어 경계에서 쪼개지지 않도록 (실패 → 실 / 패 같은 개행 방지) */
.quote-text span, .body-text span, .heading span, .subtitle span { white-space: nowrap; }
.quote-cite { font-size: 22px; color: var(--muted); margin-top: 24px; }
/* .impact-text: 초대형 accent 색 텍스트 (숫자+문자 모두 가능) */
.impact-text { font-size: 96px; font-weight: 800; color: var(--accent); line-height: 1.05; text-align: center; word-break: keep-all; overflow-wrap: break-word; }
/* .sub-impact: 세로 바 + 중간 크기 흰색 텍스트 (impact-text 아래 서브라인) */
.sub-impact {
  font-size: 44px; font-weight: 700; color: #ffffff;
  display: flex; align-items: center; gap: 16px; justify-content: center;
}
.sub-impact::before { content: '|'; color: var(--accent); }

/* ── 리스트 ── */
.bullet-list { list-style: none; display: flex; flex-direction: column; gap: 18px; }
.bullet-list li {
  display: flex; align-items: flex-start; gap: 14px;
  font-size: 28px; line-height: 1.6; color: var(--subtext);
}
.bullet-list li::before {
  content: '▸';
  color: var(--accent); flex-shrink: 0; margin-top: 2px;
}

/* ── 코드 블록 ── */
.code-block {
  background: #13131f;
  border-radius: 12px;
  padding: 28px 36px;
  font-family: 'Fira Code', 'Cascadia Code', 'D2Coding', monospace;
  font-size: 20px; line-height: 1.8;
  overflow: hidden; height: 100%;
  border: 1px solid var(--surface);
}
.code-block .line {
  display: block; padding: 1px 10px; margin: 0 -10px;
  border-left: 3px solid transparent;
  transition: background 0.2s, border-color 0.2s, opacity 0.2s;
  color: #a9b1d6; white-space: pre;
}
.code-block.has-highlight .line { opacity: 0.3; }
.code-block .line.hl {
  opacity: 1 !important;
  background: rgba(255,85,0,0.08);
  border-left-color: var(--accent);
  color: #e0e7ff;
}
.tok-keyword { color: #bb9af7; }
.tok-string  { color: #9ece6a; }
.tok-comment { color: #565f89; font-style: italic; }
.tok-number  { color: #ff9e64; }
.tok-fn      { color: #7aa2f7; }

/* ── 카드 ── */
.card {
  background: var(--surface);
  border-radius: 12px;
  padding: 28px 32px;
  border: 1px solid var(--surface2);
}
.card-title { font-size: 22px; font-weight: 600; color: var(--accent); margin-bottom: 12px; word-break: keep-all; overflow-wrap: break-word; }
.card-body  { font-size: 22px; color: var(--subtext); line-height: 1.65; word-break: keep-all; overflow-wrap: break-word; }

/* ── 태그/뱃지 ── */
.tag {
  display: inline-block;
  padding: 4px 14px; border-radius: 20px;
  background: var(--surface); color: var(--accent);
  font-size: 16px; font-weight: 500;
  border: 1px solid var(--accent);
}

/* ── 강조 박스 ── */
.highlight-box {
  background: rgba(255,85,0,0.07);
  border: 1px solid rgba(255,85,0,0.35);
  border-radius: 14px;
  padding: 28px 36px;
}

/* ── pill-box (핵심 메시지 캡슐 박스 — 아이콘 포함 가능) ── */
.pill-box {
  display: inline-flex; align-items: center; gap: 14px;
  border: 2px solid var(--accent);
  border-radius: 50px; padding: 16px 36px;
  font-size: 28px; font-weight: 700; color: #ffffff;
}

/* ── 가로 아이콘 행 ── */
.icon-row {
  display: flex; align-items: flex-start; justify-content: center;
  gap: 48px;
}
.icon-row-item {
  display: flex; flex-direction: column; align-items: center; gap: 12px;
  font-size: 18px; color: #cccccc; font-weight: 500;
}

/* ── 토글 스위치 ── */
.toggle {
  display: flex; align-items: center; gap: 14px;
  font-size: 22px; color: #cccccc;
}
.toggle-track {
  width: 64px; height: 32px; background: #333;
  border-radius: 16px; position: relative; flex-shrink: 0;
}
.toggle-track.on { background: var(--accent); }
.toggle-knob {
  position: absolute; top: 4px;
  width: 24px; height: 24px; background: #fff; border-radius: 50%;
}
.toggle-track.on .toggle-knob { left: 36px; }
.toggle-track:not(.on) .toggle-knob { left: 4px; }

/* ── 경고 삼각형 인라인 SVG — 직접 인라인으로 작성할 것:
   <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
     <path d="M20 4 L38 36 H2 Z" stroke="#FF5500" stroke-width="2.5" stroke-linejoin="round"/>
     <line x1="20" y1="16" x2="20" y2="26" stroke="#FF5500" stroke-width="2.5" stroke-linecap="round"/>
     <circle cx="20" cy="31" r="1.5" fill="#FF5500"/>
   </svg>
── */

/* ── 딤 처리 (완료/비활성 요소) ── */
.dimmed { opacity: 0.3; }

/* ── 정적 진행 바 (시각적 은유용, CSS only) ── */
.progress-bar-wrap {
  width: 100%; height: 20px; background: #1e1e1e; border-radius: 10px; overflow: hidden;
}
.progress-bar-fill {
  height: 100%; background: var(--accent); border-radius: 10px;
  /* 너비는 인라인 style="width:60%" 으로 지정 */
  /* 슬라이드 진입 시 0에서 목표 너비까지 차오르는 애니메이션 */
  animation: _barGrow 1s cubic-bezier(0.25, 0.46, 0.45, 0.94) both;
}
@keyframes _barGrow {
  from { width: 0; }
  /* to는 인라인 style의 width를 그대로 사용 */
}
/* 비활성 슬라이드에서는 애니메이션 리셋 */
.slide:not(.active) .progress-bar-fill {
  animation: none;
  width: 0 !important;
}

/* ── step 애니메이션 ── */
[data-step] {
  opacity: 0;
  transform: translateY(14px);
  transition: opacity 0.35s ease, transform 0.35s ease;
}
[data-step].visible { opacity: 1; transform: translateY(0); }
[data-step].visible:nth-child(1) { transition-delay: 0ms; }
[data-step].visible:nth-child(2) { transition-delay: 60ms; }
[data-step].visible:nth-child(3) { transition-delay: 120ms; }
[data-step].visible:nth-child(4) { transition-delay: 180ms; }
[data-step].visible:nth-child(5) { transition-delay: 240ms; }
[data-step].visible:nth-child(6) { transition-delay: 300ms; }

/* ── step 애니메이션 변형 (data-anim 속성으로 제어) ── */
/* 사용법: <div data-step="2" data-anim="pop"> */

/* pop: 숫자·임팩트 텍스트용 — 스케일 팝 */
[data-step][data-anim="pop"].visible {
  animation: _stepPop 0.4s cubic-bezier(0.34,1.56,0.64,1) forwards;
  transition: none;
}
/* fast: 경고·반전 reveal용 — 빠른 페이드인 */
[data-step][data-anim="fast"].visible {
  transition: opacity 0.22s ease, transform 0.22s ease;
}
/* drop: 인물·중심 요소용 — 위에서 내려오기 */
[data-step][data-anim="drop"].visible {
  animation: _stepDrop 0.45s ease forwards;
  transition: none;
}
@keyframes _stepPop {
  from { opacity: 0; transform: scale(0.85); }
  to   { opacity: 1; transform: scale(1); }
}
@keyframes _stepDrop {
  from { opacity: 0; transform: translateY(-20px); }
  to   { opacity: 1; transform: translateY(0); }
}

/* ── auto-reveal ── */
/* ⚠ fill-mode: both 필수 — forwards 사용 시 animation-delay 구간에 opacity:1로 깜빡임 발생 */
.slide:not(.active) .auto-reveal > * { opacity: 0; transform: translateY(16px); }
.slide.active .auto-reveal > * { animation: _fadeUp 1.6s ease both; }
.slide.active .auto-reveal > *:nth-child(1) { animation-delay: 100ms; }
.slide.active .auto-reveal > *:nth-child(2) { animation-delay: 260ms; }
.slide.active .auto-reveal > *:nth-child(3) { animation-delay: 420ms; }
.slide.active .auto-reveal > *:nth-child(4) { animation-delay: 580ms; }
.slide.active .auto-reveal > *:nth-child(5) { animation-delay: 740ms; }
.slide.active .auto-reveal > *:nth-child(6) { animation-delay: 900ms; }
@keyframes _fadeUp {
  from { opacity: 0; transform: translateY(16px); }
  to   { opacity: 1; transform: translateY(0); }
}

/* ── 진행 표시 ── */
#progress-bar {
  display: none; /* 하단 진행 바 숨김 */
}
#slide-counter {
  display: none; /* 슬라이드 번호 숨김 */
}

/* ── 화자 노트 ── */
.speaker-notes { display: none; }
body.presenter-mode .slide.active .speaker-notes {
  display: block;
  position: fixed; bottom: 0; left: 0; right: 0;
  background: rgba(0,0,0,0.88);
  color: var(--text); padding: 14px 40px;
  font-size: 16px; line-height: 1.7;
  border-top: 2px solid var(--accent);
  z-index: 9998; backdrop-filter: blur(8px);
  max-height: 26vh; overflow-y: auto;
}

/* ── 장식 요소 ── */
.accent-line {
  width: 60px; height: 4px;
  background: linear-gradient(90deg, var(--accent), var(--accent2));
  border-radius: 2px;
  margin: 8px 0;
}
.divider {
  height: 1px; background: var(--surface2);
  margin: 20px 0;
}
.big-number {
  font-size: 96px; font-weight: 800;
  background: linear-gradient(135deg, var(--accent), var(--accent2));
  -webkit-background-clip: text; -webkit-text-fill-color: transparent;
  background-clip: text; line-height: 1;
}

/* ── 텍스트 색상 규칙 ── */
/* 일반: 화이트/그레이, text-shadow 사용 금지 */
/* 강조: .accent-text (color만, 블러 없음) */
.accent-text  { color: var(--accent); }           /* 강조 — 색상만, 번짐 없음 */
.white-text   { color: #ffffff; }
.gray-text    { color: #cccccc; }

/* ── 네온 테두리 (텍스트 아님, UI 요소용) ── */
.neon-border {
  border: 2px solid var(--accent);
}

/* ── SVG 아이콘 — filter 사용 금지, 선명한 stroke만 ── */
/* .neon-icon 은 더 이상 사용하지 않음. 직접 stroke 색상으로 표현 */

/* ── 막대 그래프 (차오르는 애니메이션) ── */
.bar-chart    { display: flex; flex-direction: column; gap: 28px; width: 100%; }
.bar-row      { display: flex; align-items: center; gap: 32px; }
.bar-label    { font-size: 32px; font-weight: 700; min-width: 80px; color: #cccccc; }
.bar-label.accent { color: var(--accent); }
.bar-track    { flex: 1; height: 72px; background: #1e1e1e; border-radius: 36px; overflow: hidden; }
.bar-fill     {
  height: 100%;
  border-radius: 36px;
  width: 0;
  display: flex; align-items: center; justify-content: flex-end; padding-right: 24px;
  font-size: 24px; font-weight: 700; color: #000; white-space: nowrap;
  animation: barFill 1.1s cubic-bezier(0.22,1,0.36,1) forwards;
  animation-delay: 0.4s;
}
.bar-fill.white-bar  { background: #e8e8e8; color: #111; }
.bar-fill.accent-bar { background: var(--accent); color: #fff; }
@keyframes barFill {
  from { width: 0; }
  to   { width: var(--bar-w, 80%); }
}

/* ── SVG 아이콘 래퍼 ── */
.icon-hero {
  display: flex; align-items: center; justify-content: center;
  flex: 1;
}
.icon-hero svg {
  width: 280px; height: 280px;
}

/* ── 인덱스 아이템 (정리 슬라이드용) — 박스 없이 번호: 텍스트 심플 나열 ── */
.indexed-item {
  display: flex; align-items: baseline; gap: 20px;
}
.indexed-num {
  font-size: 32px; font-weight: 800; color: var(--accent);
  flex-shrink: 0;
}
.indexed-content {
  font-size: 30px; color: var(--text); line-height: 1.5;
  word-break: keep-all; overflow-wrap: break-word;
}

/* ── 원형 프로그레스바 (퍼센테이지 임팩트용) ── */
/* 사용법: <div class="circle-progress" data-step="N" data-percent="88"> */
.circle-progress {
  position: relative;
  display: inline-flex; align-items: center; justify-content: center;
  width: 240px; height: 240px;
}
.circle-progress svg { position: absolute; top: 0; left: 0; }
/* 초기 상태: fill 숨김 */
.circle-fill { transition: stroke-dashoffset 0s; }
/* visible 될 때: 차오르는 애니메이션 */
[data-step].visible .circle-fill {
  transition: stroke-dashoffset 1.6s cubic-bezier(0.22,1,0.36,1) 0.1s;
}
.circle-label {
  position: relative; z-index: 1;
  display: flex; flex-direction: column; align-items: center; justify-content: center;
}
.circle-num { font-size: 60px; font-weight: 900; color: var(--accent); line-height: 1; }
.circle-sub { font-size: 20px; color: var(--muted); margin-top: 6px; text-align: center; }

/* ── 두 주제 대조 비교 테이블 ── */
/* 큰 주제 2개를 세로 항목으로 대조할 때 사용 */
/* 왼쪽: 부정/구버전(×), 오른쪽: 긍정/신버전(✓) */
.compare-table {
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  width: 100%; align-items: start;
}
.compare-divider {
  width: 1px; background: #2a2a2a;
  align-self: stretch; margin: 0 56px;
}
.compare-col { display: flex; flex-direction: column; gap: 36px; }
.compare-col-title {
  font-size: 52px; font-weight: 800; color: var(--text);
  line-height: 1.1; margin-bottom: 4px;
}
.compare-col-title.positive { color: var(--green); }
.compare-item {
  display: flex; align-items: center; gap: 22px;
  font-size: 40px; font-weight: 600; color: var(--subtext); line-height: 1.2;
}
.compare-item .xi    { color: #444; flex-shrink: 0; }
.compare-item .check { color: var(--green); flex-shrink: 0; }
.compare-item.positive { color: var(--green); }
.compare-conclusion {
  font-size: 46px; font-weight: 800; color: var(--text); text-align: center;
  padding-top: 12px;
}
</style>
</head>
<body>

<div id="deck-wrapper">
  <div id="deck">

    <!-- ============================================================
         슬라이드들을 여기에 배치
         ============================================================ -->

    <!-- 첫 슬라이드: 텍스트/아이콘 없음, 분위기용 glow + starburst만 -->
    <section class="slide active" data-layout="title" data-total-steps="0" style="background:#000; justify-content:center; align-items:center;">
      <!-- radial glow 배경 -->
      <div style="position:absolute;inset:0;background:radial-gradient(ellipse 60% 60% at 50% 50%, rgba(255,85,0,0.14) 0%, transparent 70%);pointer-events:none;"></div>

      <!-- starburst 방사선만 (아이콘 없음) -->
      <svg width="420" height="420" viewBox="0 0 420 420" style="position:absolute;">
        <g stroke="var(--accent)" stroke-width="1" opacity="0.25">
          <line x1="210" y1="210" x2="210" y2="30"/>
          <line x1="210" y1="210" x2="210" y2="390"/>
          <line x1="210" y1="210" x2="30" y2="210"/>
          <line x1="210" y1="210" x2="390" y2="210"/>
          <line x1="210" y1="210" x2="83" y2="83"/>
          <line x1="210" y1="210" x2="337" y2="337"/>
          <line x1="210" y1="210" x2="337" y2="83"/>
          <line x1="210" y1="210" x2="83" y2="337"/>
          <line x1="210" y1="210" x2="148" y2="44"/>
          <line x1="210" y1="210" x2="272" y2="376"/>
          <line x1="210" y1="210" x2="376" y2="148"/>
          <line x1="210" y1="210" x2="44" y2="272"/>
          <line x1="210" y1="210" x2="44" y2="148"/>
          <line x1="210" y1="210" x2="376" y2="272"/>
          <line x1="210" y1="210" x2="148" y2="376"/>
          <line x1="210" y1="210" x2="272" y2="44"/>
        </g>
      </svg>
    </section>

  </div>
</div>

<div id="progress-bar"></div>
<div id="slide-counter"></div>

<script>
// ── 전환 설정 ──────────────────────────────────────
const EFFECT   = 'fade'; // 'fade' | 'slide' | 'zoom' | 'none'
const DURATION = 630;
const REDUCED  = window.matchMedia('(prefers-reduced-motion: reduce)');

// ── 상태 ──────────────────────────────────────────
const slides = [...document.querySelectorAll('.slide')];
const state  = { current: 0, step: 0, busy: false };

// ── 스케일 ────────────────────────────────────────
const deck = document.getElementById('deck');
function scaleDeck() {
  const s = Math.min(window.innerWidth / 1280, window.innerHeight / 720);
  deck.style.transform = `scale(${s})`;
}
scaleDeck();
window.addEventListener('resize', scaleDeck);

// ── Step ──────────────────────────────────────────
function getStepEls(slide) {
  return [...slide.querySelectorAll('[data-step]')]
    .sort((a, b) => +a.dataset.step - +b.dataset.step);
}

// 원형 프로그레스바 + 카운트업 애니메이션
function onVisible(el) {
  const targets = el.matches('.circle-progress[data-percent]')
    ? [el]
    : [...el.querySelectorAll('.circle-progress[data-percent]')];
  targets.forEach(cp => {
    const pct    = +(cp.dataset.percent || 0);
    const fillEl = cp.querySelector('.circle-fill');
    const numEl  = cp.querySelector('.circle-num');
    if (fillEl) {
      const r    = +fillEl.getAttribute('r');
      const circ = 2 * Math.PI * r;
      fillEl.style.strokeDasharray  = circ;
      fillEl.style.strokeDashoffset = circ; // 초기: 비어 있음
      requestAnimationFrame(() => {
        // 한 프레임 후 목표값으로 설정 → transition이 작동
        fillEl.style.strokeDashoffset = circ * (1 - pct / 100);
      });
    }
    if (numEl) {
      const dur = 1600;
      const t0  = performance.now();
      (function tick(now) {
        const p     = Math.min((now - t0) / dur, 1);
        const eased = 1 - Math.pow(1 - p, 3); // ease-out cubic
        numEl.textContent = Math.round(eased * pct) + '%';
        if (p < 1) requestAnimationFrame(tick);
      })(t0);
    }
  });
}

function revealStep(slide, n) {
  getStepEls(slide).forEach(el => {
    const wasVisible = el.classList.contains('visible');
    const willVisible = +el.dataset.step <= n;
    el.classList.toggle('visible', willVisible);
    if (!wasVisible && willVisible) onVisible(el);
  });
}
function initSteps(slide) {
  const total = +(slide.dataset.totalSteps || 0);
  revealStep(slide, total === 0 ? Infinity : 0);
}

// ── 전환 애니메이션 ───────────────────────────────
async function runTransition(cur, nxt, dir) {
  nxt.style.opacity = '1';
  nxt.style.zIndex  = '2';
  cur.style.zIndex  = '1';

  const t = { duration: DURATION, easing: 'cubic-bezier(0.25,0.46,0.45,0.94)', fill: 'forwards' };
  let anims = [];

  if (!REDUCED.matches && EFFECT !== 'none') {
    if (EFFECT === 'fade') {
      anims = [
        nxt.animate([{ opacity: 0 }, { opacity: 1 }], t),
        cur.animate([{ opacity: 1 }, { opacity: 0 }], t),
      ];
    } else if (EFFECT === 'slide') {
      const e = dir === 'forward' ? '100%' : '-100%';
      const x = dir === 'forward' ? '-100%' : '100%';
      anims = [
        nxt.animate([{ transform: `translateX(${e})` }, { transform: 'translateX(0)' }], t),
        cur.animate([{ transform: 'translateX(0)' }, { transform: `translateX(${x})` }], t),
      ];
    } else if (EFFECT === 'zoom') {
      const es = dir === 'forward' ? 'scale(1.07)' : 'scale(0.93)';
      const xs = dir === 'forward' ? 'scale(0.93)' : 'scale(1.07)';
      anims = [
        nxt.animate([{ transform: es, opacity: 0 }, { transform: 'scale(1)', opacity: 1 }], t),
        cur.animate([{ transform: 'scale(1)', opacity: 1 }, { transform: xs, opacity: 0 }], t),
      ];
    }
    if (anims.length) {
      await Promise.all(anims.map(a => a.finished));
      anims.forEach(a => a.cancel());
    }
  }

  cur.style.opacity = '0';
  cur.style.transform = '';
  cur.style.zIndex = '';
  nxt.style.zIndex = '';
  cur.classList.remove('active');
  nxt.classList.add('active');
}

// ── 슬라이드 이동 ─────────────────────────────────
async function goTo(index, push = true) {
  if (state.busy) return;
  if (index < 0 || index >= slides.length) return;
  if (index === state.current) return;

  state.busy = true;
  const dir = index > state.current ? 'forward' : 'backward';
  await runTransition(slides[state.current], slides[index], dir);
  state.current = index;
  state.step = 0;
  initSteps(slides[index]);
  updateUI();
  try {
    if (push) history.pushState({ i: index }, '', `#slide-${index + 1}`);
    else       history.replaceState({ i: index }, '', `#slide-${index + 1}`);
  } catch(e) {}
  state.busy = false;
}

function next() {
  const slide = slides[state.current];
  const total = +(slide.dataset.totalSteps || 0);
  if (state.step < total) { state.step++; revealStep(slide, state.step); }
  else goTo(state.current + 1);
}
function prev() {
  if (state.step > 0) { state.step--; revealStep(slides[state.current], state.step); }
  else goTo(state.current - 1);
}

// ── UI 업데이트 ───────────────────────────────────
function updateUI() {
  const pct = slides.length > 1 ? (state.current / (slides.length - 1)) * 100 : 100;
  document.getElementById('progress-bar').style.width = pct + '%';
  document.getElementById('slide-counter').textContent =
    `${state.current + 1} / ${slides.length}`;
}

// ── 입력 이벤트 ───────────────────────────────────
document.addEventListener('keydown', e => {
  if (state.busy) return;
  if (['INPUT','TEXTAREA','SELECT'].includes(document.activeElement.tagName)) return;
  if (['ArrowRight','ArrowDown',' ','PageDown'].includes(e.key)) { e.preventDefault(); next(); }
  if (['ArrowLeft','ArrowUp','PageUp'].includes(e.key))          { e.preventDefault(); prev(); }
  if (e.key === 'Home') goTo(0);
  if (e.key === 'End')  goTo(slides.length - 1);
  if (e.key === 'f' || e.key === 'F') {
    document.fullscreenElement ? document.exitFullscreen()
      : document.documentElement.requestFullscreen().catch(()=>{});
  }
  if (e.key === 'n' || e.key === 'N') document.body.classList.toggle('presenter-mode');
});

let tx = 0, ty = 0, tt = 0;
document.addEventListener('touchstart', e => {
  tx = e.touches[0].pageX; ty = e.touches[0].pageY; tt = Date.now();
}, { passive: true });
document.addEventListener('touchmove', e => {
  if (Math.abs(e.touches[0].pageX - tx) > Math.abs(e.touches[0].pageY - ty)) e.preventDefault();
}, { passive: false });
document.addEventListener('touchend', e => {
  if (state.busy) return;
  const dx = e.changedTouches[0].pageX - tx;
  const dy = e.changedTouches[0].pageY - ty;
  if (Date.now() - tt < 500 && Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) {
    dx < 0 ? next() : prev();
  }
}, { passive: true });

document.addEventListener('click', e => {
  if (state.busy) return;
  const skip = ['A','BUTTON','INPUT','SELECT','TEXTAREA'];
  if (skip.includes(e.target.tagName)) return;
  next();
});

window.addEventListener('popstate', e => {
  const i = e.state?.i ?? 0;
  goTo(i, false);
});

window.addEventListener('hashchange', () => {
  const m = location.hash.match(/^#slide-(\d+)$/);
  if (!m) return;
  const index = Math.min(+m[1] - 1, slides.length - 1);
  if (index !== state.current) goTo(index, false);
});

// ── 초기화 ───────────────────────────────────────
(function init() {
  const m = location.hash.match(/^#slide-(\d+)$/);
  const start = m ? Math.min(+m[1] - 1, slides.length - 1) : 0;
  state.current = start;
  slides.forEach((s, i) => {
    s.classList.remove('active');
    s.style.opacity = i === start ? '1' : '0';
  });
  slides[start].classList.add('active');
  initSteps(slides[start]);
  try { history.replaceState({ i: start }, '', `#slide-${start + 1}`); } catch(e) {}
  updateUI();
})();
</script>

</body>
</html>
```

---

## 슬라이드 작성 가이드

### 레이아웃 선택
| `data-layout` | 언제 사용 |
|---|---|
| `title` | 첫 슬라이드, 섹션 구분 |
| `title-content` | 제목 + 리스트/텍스트 |
| `two-column` | 텍스트 + 이미지, 비교 |
| `code` | 코드 예시 |
| `quote` | 인용, 핵심 문장 강조 |
| `section` | 챕터 구분 슬라이드 — **SVG 아이콘 없음**, 섹션 번호 + 제목 텍스트만 |
| `narrative` | 컨텍스트 레이블 + 임팩트 텍스트 중심 내러티브 슬라이드 (숫자·문장 임팩트 강조) |
| `narrative-split` | **비교 대조가 핵심 메시지일 때만** 사용 — 좌/우가 동시에 보여야 의미가 생기는 경우 한정. 셋업→반전 흐름은 별도 슬라이드 2장으로 분리할 것 |
| `person` | 인물 소개 슬라이드 — 아이콘 + 이름/직함 + 배경 설명 중앙 집중 |

> **비교 슬라이드 레이아웃 선택 기준**:
> - 두 주제를 항목별로 나란히 대조 (✗ vs ✓) → `.compare-table` 패턴 사용 (아래 참조)
> - 좌/우가 동시에 보여야 비교 효과가 있는 경우 → `narrative-split`
> - 셋업 → 반전 흐름 → 별도 슬라이드 2장으로 분리

### step 빌드 설정
- 리스트 항목을 하나씩 등장시키려면 `data-total-steps="N"` 설정
- 각 요소에 `data-step="1"`, `data-step="2"` 등 부여
- step 없이 슬라이드 진입 시 자동 등장: `data-total-steps="0"` + `.auto-reveal` 클래스

### 내러티브 슬라이드 step 패턴 (핵심)

"발표자가 말하면서 → 클릭 → 내용 등장" 리듬을 기본으로 한다.

#### ⚠ 수직 중앙 정렬 규칙 (필수)

`data-step` 요소는 숨겨진 상태(`opacity:0`)에서도 flex 공간을 차지한다. 이 때문에 직접 `narrative` 슬라이드의 자식으로 여러 `data-step` 항목을 나열하면 화면 상단과 하단에 내용이 분산되어 가운데가 텅 빈 현상이 생긴다.

**해결책: 모든 step 콘텐츠를 하나의 래퍼 `<div>`로 감싼다.**

```html
<!-- ❌ 잘못된 구조 — data-step 항목이 슬라이드 직접 자식 → 공간 분산 -->
<section data-layout="narrative" data-total-steps="3" style="gap:40px;">
  <p class="context-label" data-step="1">상황 레이블</p>  <!-- 화면 상단에 고정 -->
  <p class="impact-text" data-step="2">핵심 메시지</p>   <!-- 화면 하단에 밀림 -->
  <div data-step="3">...</div>
</section>

<!-- ✅ 올바른 구조 — 래퍼로 묶어서 슬라이드가 래퍼 전체를 중앙 정렬 -->
<section data-layout="narrative" data-total-steps="3" style="gap:0;">
  <div style="display:flex; flex-direction:column; align-items:center; gap:20px; text-align:center;">
    <p class="context-label" data-step="1">상황 레이블</p>
    <p class="impact-text" data-step="2">핵심 메시지</p>
    <div data-step="3">...</div>
  </div>
</section>
```

핵심 원칙:
- `narrative` 슬라이드에 `style="gap:0;"` 지정 (슬라이드 자체 gap 제거)
- 내부 래퍼 `<div>`에 `display:flex; flex-direction:column; align-items:center; gap:20px;` 지정
- 모든 `data-step` 항목은 이 래퍼 안에 배치 → 슬라이드가 래퍼 전체를 화면 중앙에 배치
- 강조 메시지가 항상 화면 정중앙에 위치하게 됨

**셋업→반전→강조 흐름**:
- Step 1: `.context-label` — 상황/배경 제시 (회색, 소문자, 중앙)
- Step 2: `.impact-text` 또는 메인 비주얼 — 핵심 임팩트 (accent 색, 초대형)
- Step 3: `.sub-impact` 또는 진행 요소 — 보조 설명
- Step 4: 반전/강조 reveal — 경고 삼각형, `.accent-text.bold`, `.pill-box`

**`narrative-split` 패턴 (셋업→반전)**:
```html
<section data-layout="narrative-split" data-total-steps="2">
  <h2 class="heading">슬라이드 제목</h2>
  <div class="slide-body">
    <!-- 왼쪽: 긍정/중립 셋업 (step 1) -->
    <div data-step="1">
      <p class="caption">비유하자면</p>
      <p class="heading white-text">신입 직원</p>
      <ul class="bullet-list">...</ul>
    </div>
    <!-- 오른쪽: 문제/반전 reveal (step 2) — 클릭 후 등장으로 긴장감 형성 -->
    <div data-step="2">
      <p class="caption accent-text">근데 문제가 하나:</p>
      <!-- 경고 삼각형 SVG + 경고 내용 -->
    </div>
  </div>
</section>
```

**경고 삼각형 SVG 패턴**:
```html
<svg width="40" height="40" viewBox="0 0 40 40" fill="none">
  <path d="M20 4 L38 36 H2 Z" stroke="#FF5500" stroke-width="2.5" stroke-linejoin="round"/>
  <line x1="20" y1="15" x2="20" y2="26" stroke="#FF5500" stroke-width="2.5" stroke-linecap="round"/>
  <circle cx="20" cy="31" r="1.8" fill="#FF5500"/>
</svg>
```

**경고 reveal 패턴 (딤 처리 + 결과 목록)**:
```html
<!-- 완료 주장 (처음엔 보임, 나중엔 dimmed) -->
<p class="body-text dimmed" data-step="1">"다 했습니다!"</p>
<!-- 경고 목록 (step 2에 등장) -->
<div data-step="2" style="display:flex; gap:24px;">
  <span>⚠ 버그 12개</span>
  <span>⚠ 누락 기능 5개</span>
</div>
<!-- 최종 accent 강조 (step 3) -->
<p class="impact-text" data-step="3" style="font-size:48px;">근데 정말 문제 됨</p>
```

**비교 바 차트 패턴 (노력 vs 효과, 레퍼런스 스타일)**:

레퍼런스 이미지처럼 두 항목을 대비시켜 임팩트를 만드는 패턴. 긍정 바는 차오르고, 대비 바는 텅 빔.
```css
/* CSS 추가 필요 */
.compare-chart { display:flex; flex-direction:column; gap:28px; width:100%; max-width:880px; }
.compare-row   { display:flex; align-items:center; gap:28px; }
.compare-lbl   { font-size:36px; font-weight:700; min-width:80px; text-align:right; color:var(--subtext); flex-shrink:0; }
.compare-track { flex:1; height:76px; background:#181818; border-radius:10px; overflow:hidden; border:1px solid #222; }
.compare-fill  { height:100%; border-radius:10px; width:0; transition: width 0s; }
[data-step].visible .compare-fill {
  width: var(--fill-w, 0%);
  transition: width 1.8s cubic-bezier(0.22,1,0.36,1) 0.15s;
}
.compare-val { font-size:30px; font-weight:800; min-width:120px; }
```
```html
<!-- ✅ 래퍼로 묶어 중앙 정렬 유지 -->
<section data-layout="narrative" data-total-steps="3" style="gap:0;">
  <div style="display:flex; flex-direction:column; align-items:center; gap:32px; width:100%;">
    <p class="context-label">그리고 나서 일어난 일</p>
    <div class="compare-chart">
      <!-- 긍정/노력 바 (step 1) — 색깔 있는 fill + count-up -->
      <div class="compare-row" data-step="1">
        <span class="compare-lbl">노력</span>
        <div class="compare-track">
          <div class="compare-fill" style="--fill-w:87%; background:#00FF87;"></div>
        </div>
        <span class="compare-val" style="color:#00FF87;">
          <span data-count-to="5000" data-count-suffix="줄">0줄</span>
        </span>
      </div>
      <!-- 대비/효과 바 (step 2) — 텅 빈 극적 대비 -->
      <div class="compare-row" data-step="2" data-anim="fast">
        <span class="compare-lbl">효과</span>
        <div class="compare-track">
          <div style="height:100%; width:2px; background:#2a2a2a;"></div>
        </div>
        <span class="compare-val" style="color:#444;">0</span>
      </div>
    </div>
    <!-- 결론 (step 3) -->
    <div data-step="3" data-anim="fast">
      <p style="font-size:48px; font-weight:800; color:var(--text);">아무 일도 안 일어났습니다</p>
    </div>
  </div>
</section>
```
- 첫 번째 바: `background:#00FF87` (초록) 또는 `var(--accent)` — `data-count-to` 카운트업 포함
- 두 번째 바: width 2px 고정 (fill 없음) + 값은 "0" 정적 텍스트
- 타이틀은 항상 보임 (step 없음), 바들은 step으로 순차 등장

**가로 아이콘 행 + 진행 바 패턴**:
```html
<!-- ✅ 래퍼로 묶어 중앙 정렬 유지 -->
<section data-layout="narrative" data-total-steps="3" style="gap:0;">
  <div style="display:flex; flex-direction:column; align-items:center; gap:28px; width:100%;">
    <div class="icon-row" data-step="1">
      <div class="icon-row-item"><svg>...</svg><span>ChatGPT</span></div>
      <div class="icon-row-item"><svg>...</svg><span>Claude</span></div>
    </div>
    <p class="body-text" data-step="2">처음엔 잘 따라가다가...</p>
    <div data-step="3" style="width:100%;">
      <div class="progress-bar-wrap"><div class="progress-bar-fill" style="width:40%"></div></div>
      <p class="caption" style="margin-top:8px;">지시 시작 → 컨텍스트 소실</p>
    </div>
  </div>
</section>
```

**두 주제 대조 비교 테이블 패턴 (✗ vs ✓)**:

두 개의 큰 주제를 항목별로 명확히 대조할 때 사용한다. 왼쪽은 부정/구버전(×), 오른쪽은 긍정/신버전(✓). 세로 divider로 구분하고 제목+항목을 나란히 나열한다.

**step 설계 원칙**:
- 두 컬럼의 타이틀은 슬라이드 진입 시 즉시 표시 (step 없음)
- 각 행 쌍(왼쪽 항목 + 오른쪽 항목)을 같은 step으로 묶어 동시에 등장
- 결론 텍스트는 마지막 step
- → 발표자가 한 항목씩 설명하며 클릭

```html
<section data-layout="title" data-total-steps="4"
  style="padding:60px 80px; justify-content:center; gap:40px; align-items:stretch;">
  <!-- 두 컬럼 비교 테이블 -->
  <div class="compare-table">
    <!-- 왼쪽: 부정/구버전 -->
    <div class="compare-col">
      <p class="compare-col-title">AI 도입</p>
      <div class="compare-item" data-step="1"><span class="xi">✗</span>기계 하나</div>
      <div class="compare-item" data-step="2"><span class="xi">✗</span>같은 방식</div>
      <div class="compare-item" data-step="3"><span class="xi">✗</span>같은 역할</div>
    </div>
    <!-- 세로 구분선 -->
    <div class="compare-divider"></div>
    <!-- 오른쪽: 긍정/신버전 -->
    <div class="compare-col">
      <p class="compare-col-title positive">AI 전환</p>
      <div class="compare-item positive" data-step="1"><span class="check">✓</span>메뉴 방식 변경</div>
      <div class="compare-item positive" data-step="2"><span class="check">✓</span>준비 순서 변경</div>
      <div class="compare-item positive" data-step="3"><span class="check">✓</span>역할 변경</div>
    </div>
  </div>
  <!-- 결론 텍스트 (마지막 step) -->
  <p class="compare-conclusion" data-step="4">직원들의 역할이 바뀌어요</p>
</section>
```

핵심 규칙:
- 왼쪽/오른쪽 같은 행의 항목은 **반드시 동일한 `data-step` 번호** → 동시 등장으로 직관적 비교
- `.compare-col-title`은 step 없이 진입 시 즉시 보임 (제목은 처음부터 공개)
- `.compare-col-title.positive` → `--green` 색, `.compare-item.positive` → 항목 텍스트도 초록
- ✗ 마크: `.xi` 클래스 (어두운 회색 `#444`)
- ✓ 마크: `.check` 클래스 (`--green`)
- 결론 텍스트: `.compare-conclusion` + 마지막 step

**원형 프로그레스바 패턴 (퍼센테이지 임팩트)**:

퍼센테이지 통계를 강조할 때 텍스트 대신 원형 프로그레스바를 사용한다. step이 `.visible`이 되는 순간 SVG 원이 차오르며 숫자가 카운트업된다.

```html
<!-- 사용법: data-step 요소에 직접 적용, data-percent로 목표값 지정 -->
<!-- 반드시 data-step 요소 안에 있어야 애니메이션이 트리거됨 -->
<div class="circle-progress" data-step="1" data-percent="88" data-anim="pop">
  <svg width="240" height="240" viewBox="0 0 240 240">
    <!-- 트랙 (배경 원) -->
    <circle cx="120" cy="120" r="95" fill="none" stroke="#1e1e1e" stroke-width="14"/>
    <!-- 채우기 원 — JS가 stroke-dasharray/offset 제어 (초기값은 숨김 상태로) -->
    <circle class="circle-fill" cx="120" cy="120" r="95" fill="none"
      stroke="var(--accent)" stroke-width="14" stroke-linecap="round"
      transform="rotate(-90 120 120)"
      stroke-dasharray="597" stroke-dashoffset="597"/>
  </svg>
  <div class="circle-label">
    <span class="circle-num">0%</span>
    <span class="circle-sub">AI 도입 기업</span>
  </div>
</div>
```

- `r` 값과 `stroke-dasharray` 초기값: 반드시 `2 × π × r`과 일치시킬 것 (r=95 → 597, r=80 → 503, r=100 → 628)
- `stroke-dashoffset` 초기값 = `stroke-dasharray` 값과 동일 (비어 있는 상태)
- JS가 `.visible` 시 `stroke-dashoffset`을 `circ × (1 - pct/100)`으로 설정 → 차오름
- `.circle-num`: JS가 0→pct 카운트업 (1.6초, ease-out cubic)
- `.circle-sub`: 퍼센테이지 아래 설명 레이블 (선택)
- 여러 개를 나란히 배치할 때는 flex row로 묶어 비교 효과 연출 가능

```html
<!-- 여러 퍼센테이지 비교 예시 (88% vs 6%) -->
<section data-layout="narrative" data-total-steps="2" style="gap:0;">
  <div style="display:flex;flex-direction:column;align-items:center;gap:40px;">
    <p class="context-label">AI 도입의 현실</p>
    <div style="display:flex;gap:80px;align-items:center;">
      <div class="circle-progress" data-step="1" data-percent="88">
        <svg width="240" height="240" viewBox="0 0 240 240">
          <circle cx="120" cy="120" r="95" fill="none" stroke="#1e1e1e" stroke-width="14"/>
          <circle class="circle-fill" cx="120" cy="120" r="95" fill="none"
            stroke="var(--accent)" stroke-width="14" stroke-linecap="round"
            transform="rotate(-90 120 120)" stroke-dasharray="597" stroke-dashoffset="597"/>
        </svg>
        <div class="circle-label">
          <span class="circle-num">0%</span>
          <span class="circle-sub">AI 도입</span>
        </div>
      </div>
      <div class="circle-progress" data-step="2" data-percent="6">
        <svg width="240" height="240" viewBox="0 0 240 240">
          <circle cx="120" cy="120" r="95" fill="none" stroke="#1e1e1e" stroke-width="14"/>
          <circle class="circle-fill" cx="120" cy="120" r="95" fill="none"
            stroke="#FF2D55" stroke-width="14" stroke-linecap="round"
            transform="rotate(-90 120 120)" stroke-dasharray="597" stroke-dashoffset="597"/>
        </svg>
        <div class="circle-label">
          <span class="circle-num" style="color:#FF2D55;">0%</span>
          <span class="circle-sub">실제 수익</span>
        </div>
      </div>
    </div>
  </div>
</section>
```

### 비주얼 요소 활용
- `.accent-line`: 제목 아래 강조 줄
- `.compare-table` + `.compare-col` + `.compare-divider` + `.compare-item`: **두 주제 대조 비교 테이블** — ✗(왼쪽, 구버전) vs ✓(오른쪽, 신버전) 항목별 나열, 행 쌍을 같은 step으로 동시 등장
- `.circle-progress[data-percent]` + `.circle-fill` + `.circle-num` + `.circle-sub`: **원형 프로그레스바** — 퍼센테이지 통계 강조, step 등장 시 차오르는 애니메이션 + 카운트업 자동 실행
- `.big-number`: 큰 숫자 강조 (gradient 텍스트) — **숫자 전용**
- `.impact-text`: 초대형 accent 색 텍스트 (문자+숫자 모두 가능, 96px, `narrative` 레이아웃에서 메인 임팩트)
- `.sub-impact`: 세로 바(`|`) + 중간 크기 흰색 텍스트 (`.impact-text` 아래 서브라인)
- `.context-label`: 상단 중앙 회색 소문자 레이블 (내러티브 슬라이드 맥락 제시용)
- `.pill-box`: 핵심 메시지 캡슐 박스 (border-radius 50px, accent 테두리, 아이콘 포함 가능)
- `.highlight-box`: 중요 내용 강조 박스 (사각형)
- `.card`: 카드 그리드 레이아웃
- `.tag`: 기술 스택, 키워드 뱃지
- `.accent-text`: 강조 텍스트 (네온 오렌지, 블러 없음)
- `.white-text` / `.gray-text`: 일반 텍스트
- `.neon-border`: 네온 오렌지 테두리 (2px solid)
- `.icon-hero`: 슬라이드 중앙 대형 아이콘 래퍼 — 이모지는 `font-size:120px`, SVG는 `width/height:280px`
- `.icon-row` + `.icon-row-item`: 가로 아이콘 행 (이모지 또는 SVG + 레이블 세트를 수평 나열)
- `.toggle` + `.toggle-track.on/.toggle-knob`: 토글 스위치 UI (ON/OFF 상태 시각화)
- `.dimmed`: 완료/비활성 요소 딤 처리 (opacity 0.3)
- `.progress-bar-wrap` + `.progress-bar-fill`: 정적 진행 바 (시각적 은유용, `style="width:X%"`)
- `.bar-chart` + `.bar-row` + `.bar-track` + `.bar-fill`: 차오르는 막대 그래프 (애니메이션)
  - `<div class="bar-fill white-bar" style="--bar-w:90%">텍스트</div>` — 흰색 막대
  - `<div class="bar-fill accent-bar" style="--bar-w:20%">텍스트</div>` — 네온 오렌지 막대
  - `.bar-label.accent` — 라벨을 네온 색으로

### 아이콘 제작 규칙

#### 이모지 (기본값 — 가능하면 항상 이모지 사용)
- 아이콘이 필요한 모든 상황에서 **이모지를 먼저 검토**한다
- `<span style="font-size:56px;">🤖</span>` 형태로 삽입 — 크기는 컨텍스트에 따라 48px~96px
- `icon-hero` 래퍼에 이모지를 넣을 때: `<div class="icon-hero" style="font-size:120px;">🤖</div>`
- `icon-row-item`에 이모지를 넣을 때: `<span style="font-size:48px;">📋</span>`
- 이모지는 운영체제 폰트를 사용하므로 외부 리소스 없이 즉시 표시됨

#### SVG (이모지로 표현 불가능한 경우에만)
SVG를 사용해야 하는 경우:
- 원형 프로그레스바 (`.circle-progress`)
- 차오르는 막대 그래프 (`.bar-fill`)
- 화살표가 연결된 플로우 다이어그램
- 경고 삼각형 등 정밀한 커스텀 형태가 필요한 경우
- 브랜드/로고 수준의 커스텀 일러스트가 필요한 경우

SVG 작성 시 규칙:
- 선(stroke) 위주의 단순한 아이콘 — `stroke="var(--accent)"` + `fill="none"` 기본
- **`filter: drop-shadow`, `<feGaussianBlur>` 등 번짐 효과 절대 사용 금지**
- `.neon-icon` 클래스 사용 금지 (폐기됨)
- 추상적/모호한 형태 금지 — 보는 즉시 무엇인지 알 수 있는 형태만

- 텍스트가 없는 슬라이드는 아이콘을 화면의 50% 이상 크기로 크게 배치

---

## 참고 파일

- `references/layout.md` — DOM 구조, 레이아웃 패턴, 스케일링 상세
- `references/navigation.md` — 네비게이션 코드 상세
- `references/transitions.md` — 전환 애니메이션 상세
- `references/content-animations.md` — step 빌드, 코드 하이라이트, SVG 차트

---

## 산출물 (인프런 전용 규칙)

이 스킬은 **ppt-creator와 달리** 저장 위치와 파일명이 고정 규칙을 따른다. 인프런 강의 시리즈 전체에서 일관된 산출물을 만들기 위함이다.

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
| 1섹션 2강 | "IDE란 무엇인가, 왜 VSCode인가" | `1-2_IDE란-무엇인가-왜-VSCode인가.html` |
| Section 2 Lecture 3 | "VSCode 설치 — macOS" | `2-3_VSCode-설치-macOS.html` |
| 3-1강 | "첫 프로젝트 만들기" | `3-1_첫-프로젝트-만들기.html` |

### 섹션·강 정보를 추출하는 방법

사용자 프롬프트에서 다음 패턴 중 하나를 찾아 섹션·강 번호를 추출한다:

- `섹션 N · M강`, `섹션 N M강`
- `N섹션 M강`, `N-M강`
- `Section N Lecture M`, `S0N L0M`

추출이 모호하면 작업 시작 전에 사용자에게 확인한다.

### 인프런 전용 어투 규칙 (필수)

ppt-creator의 일반 규칙에 더해 **다음 어투를 절대 사용하지 않는다**:

- **"~뭐냐 / ~있냐 / ~할 거냐" 같은 구어체 의문 어미 금지** — 강의 자료(슬라이드 텍스트·speaker-notes 안 키워드·index 항목 등)는 정돈된 문어체로 작성한다. 발표 대본에 구어체가 있더라도 슬라이드로 옮길 때는 명사구/문어체로 변환한다.
  - ❌ 금지: `IDE가 뭐냐`, `어떤 종류가 있냐`, `우리는 뭘 쓸 거냐`, `왜 그러냐`, `~잖아요`, `~인가요?`(반문)
  - ✅ 대체 (명사구로 압축): `IDE의 정의`, `IDE의 종류`, `VSCode를 선택한 이유`, `근거`
  - ✅ 또는 문어체: `IDE란 무엇인가`, `어떤 종류가 있는가`
- speaker-notes에는 원본 스크립트의 구어체를 그대로 보존해도 무방하다. 슬라이드 위에 보이는 텍스트만 정돈한다.

### 완료 후 안내

파일을 저장한 뒤 사용자에게:

1. 전체 파일 경로 (`/Users/mac/page-creator/inflearn/...`)
2. `open` 명령으로 바로 열 수 있다는 안내
3. PDF 변환이 필요하면 `node to-pdf.js inflearn/<파일명>.html` 사용 가능함을 안내
4. PPTX 변환이 필요하면 `ppt-to-pptx` 스킬 사용 가능함을 안내

를 한 줄씩 표기한다.
