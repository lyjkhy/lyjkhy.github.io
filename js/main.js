// ===== 1. DOM 요소 선택 =====
const root = document.documentElement; // <html> 요소
const header = document.querySelector('#header');
const hamburger = document.querySelector('#hamburger');
const navMenu = document.querySelector('#nav-menu');
const themeToggle = document.querySelector('#theme-toggle');
const scrollTopBtn = document.querySelector('#scroll-top');
const anchorLinks = document.querySelectorAll('a[href^="#"]');

// 기준값 (README에 명시)
const HEADER_SCROLL_THRESHOLD = 60;   // 이 값 이상 스크롤되면 네비 배경 변경
const SCROLL_TOP_THRESHOLD = 300;     // 이 값 이상 스크롤되면 맨 위로 버튼 표시
const REVEAL_THRESHOLD = 0.2;         // 요소가 20% 이상 보이면 애니메이션 시작

// ===== 2. 다크 모드 =====
const THEME_KEY = 'theme'; // localStorage에 저장할 이름

// 상태: 저장된 값이 'dark'면 다크, 그 외에는 라이트
const savedTheme = localStorage.getItem(THEME_KEY);
let currentTheme = savedTheme === 'dark' ? 'dark' : 'light';

// 상태 → 화면: 현재 테마에 맞게 화면을 갱신
const renderTheme = () => {
    root.setAttribute('data-theme', currentTheme);
    themeToggle.textContent = currentTheme === 'dark' ? '☀️' : '🌙';
    themeToggle.setAttribute(
        'aria-label',
        currentTheme === 'dark' ? '라이트 모드로 전환' : '다크 모드로 전환'
    );
};

// 이벤트 → 상태 변경 → 저장 → 화면 업데이트
themeToggle.addEventListener('click', () => {
    currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
    localStorage.setItem(THEME_KEY, currentTheme);
    renderTheme();
});

renderTheme(); // 페이지가 열릴 때 저장된 테마 적용

// ===== 3. 햄버거 메뉴 =====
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

// ===== 4. 부드러운 스크롤 =====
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

// ===== 5. 스크롤 위치에 따른 화면 변화 =====
// 스크롤 이벤트 → 스크롤 위치(상태) → 클래스 변경 → 화면 변화
const handleScroll = () => {
    const scrollY = window.scrollY;
    header.classList.toggle('scrolled', scrollY >= HEADER_SCROLL_THRESHOLD);
    scrollTopBtn.classList.toggle('visible', scrollY >= SCROLL_TOP_THRESHOLD);
};

window.addEventListener('scroll', handleScroll);
handleScroll(); // 새로고침했을 때 이미 스크롤된 상태여도 올바르게 표시

// ===== 6. 맨 위로 버튼 =====
scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ===== 7. 스크롤 애니메이션 (Intersection Observer) =====
// 감시자: 요소가 화면에 REVEAL_THRESHOLD 이상 보이면 .visible을 붙이고 감시를 끝냄
const revealObserver = new IntersectionObserver(
    (entries, observer) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    },
    { threshold: REVEAL_THRESHOLD }
);

// 요소 목록에 .reveal을 붙이고 감시를 시작하는 함수 (9단계에서 카드에도 재사용)
const observeReveal = (elements) => {
    elements.forEach((element) => {
        element.classList.add('reveal');
        revealObserver.observe(element);
    });
};

observeReveal(
    document.querySelectorAll(
        '.section-title, .section-desc, .about-content, .skill-list, .contact-form'
    )
);

// ===== 8. 폼 유효성 검사 =====
const contactForm = document.querySelector('#contact-form');
const formSuccess = document.querySelector('#form-success');

// 필드별로 입력 요소와 에러 메시지 자리를 묶어 둠
const fields = {
    name: {
        input: document.querySelector('#contact-name'),
        error: document.querySelector('#name-error'),
    },
    email: {
        input: document.querySelector('#contact-email'),
        error: document.querySelector('#email-error'),
    },
    message: {
        input: document.querySelector('#contact-message'),
        error: document.querySelector('#message-error'),
    },
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; // 이메일 형식 검사용 정규식

// 검증 함수: 값을 받아서 에러 메시지를 돌려줌 (문제 없으면 빈 문자열)
const validators = {
    name: (value) => (value.trim() === '' ? '이름을 입력해 주세요.' : ''),
    email: (value) => {
        if (value.trim() === '') return '이메일을 입력해 주세요.';
        if (!EMAIL_PATTERN.test(value.trim())) return '올바른 이메일 형식이 아닙니다.';
        return '';
    },
    message: (value) => (value.trim() === '' ? '메시지를 입력해 주세요.' : ''),
};

// 상태: 필드별 에러 메시지 (빈 문자열이면 정상)
const formErrors = { name: '', email: '', message: '' };

// 상태 → 화면: 에러 메시지를 표시하거나 숨김
const renderFieldError = (fieldName) => {
    const { input, error } = fields[fieldName];
    const hasError = formErrors[fieldName] !== '';

    error.textContent = formErrors[fieldName];
    input.closest('.form-group').classList.toggle('error', hasError);
    input.setAttribute('aria-invalid', String(hasError));
};

// 한 필드를 검증해서 상태를 갱신하고 화면에 반영, 통과 여부를 돌려줌
const validateField = (fieldName) => {
    formErrors[fieldName] = validators[fieldName](fields[fieldName].input.value);
    renderFieldError(fieldName);
    return formErrors[fieldName] === '';
};

// 입력 이벤트: 이미 에러가 표시된 필드는 입력하는 즉시 다시 검증
Object.keys(fields).forEach((fieldName) => {
    fields[fieldName].input.addEventListener('input', () => {
        formSuccess.hidden = true;
        if (formErrors[fieldName] !== '') {
            validateField(fieldName);
        }
    });
});

// 제출 이벤트: 전체 검증 → 실패면 에러 표시, 성공이면 성공 메시지
contactForm.addEventListener('submit', (event) => {
    event.preventDefault(); // 페이지가 새로고침되는 기본 동작 방지
    formSuccess.hidden = true;

    const results = Object.keys(fields).map(validateField);
    const isValid = results.every(Boolean);

    if (!isValid) {
        // 첫 번째 에러 필드로 커서 이동
        const firstInvalid = Object.keys(fields).find((name) => formErrors[name] !== '');
        fields[firstInvalid].input.focus();
        return;
    }

    formSuccess.hidden = false; // 성공 메시지 표시
    contactForm.reset();        // 입력칸 비우기
});