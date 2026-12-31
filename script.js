// 모바일 메뉴
const menuButton = document.getElementById('menu-button');
const mobileMenu = document.getElementById('mobile-menu');

function setMenu(open) {
  mobileMenu.hidden = !open;
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
}

menuButton.addEventListener('click', () => setMenu(mobileMenu.hidden));
mobileMenu.addEventListener('click', (event) => {
  if (event.target.closest('a')) setMenu(false);
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') setMenu(false);
});

// 스크롤 등장 효과
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!reduceMotion && 'IntersectionObserver' in window) {
  document.documentElement.classList.add('js');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.15 });

  document.querySelectorAll('.reveal').forEach((section) => observer.observe(section));
}

// 이메일 복사
const copyButton = document.getElementById('copy-button');
const copyStatus = document.getElementById('copy-status');
let statusTimer;

copyButton.addEventListener('click', async () => {
  const email = document.getElementById('email').textContent.trim();
  try {
    await navigator.clipboard.writeText(email);
    copyStatus.textContent = '복사됨';
  } catch {
    copyStatus.textContent = '복사하지 못했어요. 이메일을 직접 선택해 복사해 주세요.';
  }
  clearTimeout(statusTimer);
  statusTimer = setTimeout(() => { copyStatus.textContent = ''; }, 3000);
});

// 푸터 연도
document.getElementById('year').textContent = new Date().getFullYear();
