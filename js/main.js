// ===== 1. DOM 요소 선택 =====
const header = document.querySelector('#header');
const hamburger = document.querySelector('#hamburger');
const navMenu = document.querySelector('#nav-menu');
const scrollTopBtn = document.querySelector('#scroll-top');
const anchorLinks = document.querySelectorAll('a[href^="#"]');

// 기준값 (README에 명시)
const HEADER_SCROLL_THRESHOLD = 60;   // 이 값 이상 스크롤되면 네비 배경 변경
const SCROLL_TOP_THRESHOLD = 300;     // 이 값 이상 스크롤되면 맨 위로 버튼 표시

// ===== 2. 햄버거 메뉴 =====
// 메뉴를 열거나 닫는 함수 (isOpen이 true면 열기, false면 닫기)
const setMenuOpen = (isOpen) => {
    navMenu.classList.toggle('active', isOpen);
    hamburger.classList.toggle('active', isOpen);
    hamburger.setAttribute('aria-expanded', String(isOpen));
    hamburger.setAttribute('aria-label', isOpen ? '메뉴 닫기' : '메뉴 열기');
};

// 햄버거 버튼 클릭 → 현재 상태의 반대로 전환
hamburger.addEventListener('click', () => {
    const isOpen = !navMenu.classList.contains('active');
    setMenuOpen(isOpen);
});

// ===== 3. 부드러운 스크롤 =====
// 페이지 안의 모든 앵커 링크(#about 같은 링크)를 클릭하면 해당 섹션으로 부드럽게 이동
anchorLinks.forEach((link) => {
    link.addEventListener('click', (event) => {
        const target = document.querySelector(link.getAttribute('href'));
        if (!target) return;

        event.preventDefault(); // 기본 점프 동작을 막고
        target.scrollIntoView({ behavior: 'smooth' }); // 부드럽게 이동
        setMenuOpen(false); // 모바일 메뉴가 열려 있으면 닫기
    });
});

// ===== 4. 스크롤 위치에 따른 화면 변화 =====
// 스크롤 이벤트 → 스크롤 위치(상태) → 클래스 변경 → 화면 변화
const handleScroll = () => {
    const scrollY = window.scrollY;
    header.classList.toggle('scrolled', scrollY >= HEADER_SCROLL_THRESHOLD);
    scrollTopBtn.classList.toggle('visible', scrollY >= SCROLL_TOP_THRESHOLD);
};

window.addEventListener('scroll', handleScroll);
handleScroll(); // 새로고침했을 때 이미 스크롤된 상태여도 올바르게 표시

// ===== 5. 맨 위로 버튼 =====
scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});