// 手機版導覽選單開關
const selectElement = (element) => document.querySelector(element);
const menuToggler = selectElement('.menu-toggle');
const body = selectElement('body');

if (menuToggler && body) {
  menuToggler.addEventListener('click', () => body.classList.toggle('show'));
}

// 點擊導覽連結後關閉選單
document.querySelectorAll('.nav-link').forEach((navLink) => {
  navLink.addEventListener('click', () => body && body.classList.remove('show'));
});

// 捲動時顯示動畫
if (typeof ScrollReveal !== 'undefined') {
  const sr = ScrollReveal();
  sr.reveal('.animate-left', { origin: 'left', duration: 1000, distance: '25rem', delay: 300 });
  sr.reveal('.animate-right', { origin: 'right', duration: 1000, distance: '25rem', delay: 600 });
  sr.reveal('.animate-top', { origin: 'top', duration: 1000, distance: '25rem', delay: 600 });
  sr.reveal('.animate-bottom', { origin: 'bottom', duration: 1000, distance: '25rem', delay: 600 });
}

// 電子報訂閱提示（僅顯示前端示意訊息，尚未串接寄信服務）
const newsletterForm = document.getElementById('newsletterForm');
if (newsletterForm) {
  newsletterForm.addEventListener('submit', function (event) {
    event.preventDefault();
    newsletterForm.reset();
    const successMessage = document.getElementById('successMessage');
    if (successMessage) {
      successMessage.style.display = 'block';
      setTimeout(() => { successMessage.style.display = 'none'; }, 5000);
    }
  });
}
