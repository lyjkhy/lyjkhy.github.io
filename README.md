# 이은정 | 포트폴리오

요가로 배운 꾸준함으로 웹 개발을 배우는 이은정의 포트폴리오 웹사이트입니다.
외부 라이브러리 없이 **순수 HTML, CSS, JavaScript**만으로 만들었습니다.

- **배포 URL**: https://lyjkhy.github.io
- **저장소**: https://github.com/lyjkhy/lyjkhy.github.io

## 스크린샷

| 데스크톱 | 모바일 |
|---|---|
| ![데스크톱 화면](screenshots/desktop.png) | ![모바일 화면](screenshots/mobile.png) |

| 다크 모드 | 폼 에러 표시 |
|---|---|
| ![다크 모드 화면](screenshots/dark-mode.png) | ![폼 유효성 검사 에러](screenshots/form-error.png) |

| GitHub API 에러 상태 |
|---|
| ![API 에러 상태](screenshots/error.png) |

## 사용 기술

- HTML5 (시맨틱 마크업)
- CSS3 (CSS 변수, Flexbox, Grid, 미디어 쿼리, transition)
- JavaScript ES6+ (DOM 조작, 이벤트, fetch, async/await, localStorage, Intersection Observer)
- GitHub REST API
- Git, GitHub Pages
- 개발 환경: VS Code + Live Server

## 주요 기능

| 기능 | 설명 |
|---|---|
| 반응형 레이아웃 | 모바일 퍼스트로 작성, 768px(태블릿)와 1024px(데스크톱) 브레이크포인트 |
| 햄버거 메뉴 | 768px 미만에서 메뉴를 숨기고 햄버거 버튼으로 열고 닫음 (`classList.toggle('active')`) |
| 부드러운 스크롤 | 메뉴와 버튼의 앵커 링크 클릭 시 해당 섹션으로 부드럽게 이동 |
| 네비게이션 스타일 변경 | 스크롤 **60px** 이상이면 헤더에 배경색과 그림자 적용 |
| 맨 위로 버튼 | 스크롤 **300px** 이상이면 버튼 표시, 클릭 시 맨 위로 이동 |
| 다크 모드 | 토글 버튼으로 테마 전환, `localStorage`에 저장해 새로고침 후에도 유지 |
| 스크롤 애니메이션 | Intersection Observer로 요소가 **20%(threshold 0.2)** 이상 보이면 나타남 |
| 폼 유효성 검사 | 이름, 이메일, 메시지 필수값 검사와 이메일 형식 검사, 필드 아래 에러 메시지 표시 |
| GitHub API 연동 | 내 공개 저장소 목록을 카드로 렌더링, 로딩/성공/에러/빈 상태 처리 |

### 기준값

| 항목 | 값 | 코드 위치 (`js/main.js`) |
|---|---|---|
| 네비게이션 배경 변경 | 스크롤 60px 이상 | `HEADER_SCROLL_THRESHOLD` |
| 맨 위로 버튼 표시 | 스크롤 300px 이상 | `SCROLL_TOP_THRESHOLD` |
| 스크롤 애니메이션 | threshold 0.2 | `REVEAL_THRESHOLD` |

## 이벤트 → 상태 변경 → 화면 업데이트 흐름

| 흐름 | 이벤트 | 상태 | 화면 업데이트 |
|---|---|---|---|
| 다크 모드 | 토글 버튼 클릭 | `currentTheme` (`light` / `dark`) | `renderTheme()`이 `<html data-theme>`를 바꿔 CSS 변수 전체 적용 |
| GitHub 프로젝트 | 페이지 로드, 다시 시도 클릭 | `projectsState.status` (`loading` / `success` / `error` / `empty`) | `renderProjects()`가 상태에 맞는 박스나 카드 목록만 표시 |
| 폼 검사 | 제출(`submit`), 입력(`input`) | `formErrors` (필드별 에러 메시지) | `renderFieldError()`가 에러 문구와 빨간 테두리를 표시하거나 숨김 |
| 스크롤 | 스크롤(`scroll`) | `window.scrollY` | 헤더 `scrolled`, 버튼 `visible` 클래스 토글 |

## 설계 기준

- **시맨틱 태그**: 페이지를 `header`(로고, 메뉴), `nav`(주요 메뉴), `main`(본문 섹션), `section`(Hero, About, Skills, Projects, Contact), `article`(소개 카드, 프로젝트 카드), `footer`(저작권, 링크)로 나눴습니다. 태그 이름만으로 각 영역의 역할이 드러나서 검색엔진과 스크린 리더가 구조를 이해하기 쉽습니다.
- **Flexbox**: 네비게이션처럼 **한 방향(가로 한 줄)** 으로 요소를 배치할 때 사용했습니다. (로고 왼쪽, 메뉴 오른쪽)
- **Grid**: 프로젝트 카드처럼 **행과 열 두 방향**으로 배치할 때 사용했습니다. `repeat(auto-fit, minmax(260px, 1fr))`로 화면 폭에 따라 한 줄의 카드 수가 자동으로 바뀝니다.

## 폴더 구조

```
lyjkhy.github.io/
├── index.html        # 메인 페이지
├── css/
│   └── style.css     # 스타일 (CSS 변수, 다크 모드, 반응형)
├── js/
│   └── main.js       # 인터랙션, 폼 검사, GitHub API
├── images/
│   └── profile.jpg   # 프로필 사진
├── screenshots/      # README용 스크린샷
└── README.md
```

## 실행 방법

1. 저장소를 내려받습니다.
   ```bash
   git clone https://github.com/lyjkhy/lyjkhy.github.io.git
   ```
2. VS Code로 폴더를 열고 `index.html`에서 **Open with Live Server**를 실행합니다.

## 참고 사항

- GitHub API는 인증 없이 호출하면 **시간당 60회** 제한이 있습니다. 제한에 걸리면(403 응답) Projects 섹션에 에러 상태와 **다시 시도** 버튼이 표시됩니다.
- 포트폴리오 저장소 자체(`lyjkhy.github.io`)는 `filter`로 프로젝트 목록에서 제외했습니다.
- 문의 폼은 화면에서 유효성 검사와 성공 메시지만 보여 주며, 실제 이메일은 전송하지 않습니다.
