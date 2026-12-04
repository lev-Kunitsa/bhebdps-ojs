(() => {
  const links = document.querySelectorAll('.menu__link');

  for (const link of links) {
    link.onclick = () => {
      const submenu = link.closest('.menu__item').querySelector('.menu_sub');
      if (submenu) {
        submenu.classList.toggle('menu_active');
        return false;
      }
    };
  }
})();
