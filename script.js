// Находим кнопку по id
const T = document.getElementById('themeBtn');
const Header = document.getElementById('header');
const Footer = document.getElementById('footer');
const HeaderLogoSpace = document.getElementById('header_logo_space');
const FooterContainer = document.getElementById('footer__container');
const FooterTitles = document.querySelectorAll('.footer__title')
const FooterLinks = document.querySelectorAll('.footer__link')

document.getElementById('toTop').addEventListener('click', () => {
window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Вешаем обработчик клика
T.addEventListener('click', function () {
  // toggle: если класса нет — добавит, если есть — уберёт
  document.body.classList.toggle('dark');
  Header.classList.toggle('dark');
  Footer.classList.toggle('dark');
  HeaderLogoSpace.classList.toggle('dark');
  FooterContainer.classList.toggle('dark');
  T.classList.toggle('dark');
  FooterTitles.forEach((footer__title) => {footer__title.classList.toggle('dark'); } );
  FooterLinks.forEach((footer__link) => {footer__link.classList.toggle('dark'); } );

  // Меняем текст кнопки в зависимости от темы
  if (document.body.classList.contains('dark')) {
    T.textContent = '☀️ Светлая тема';
  } else {
    T.textContent = '🌙 Тёмная тема';
  }
});
