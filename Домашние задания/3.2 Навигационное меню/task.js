const menuLinks = document.querySelectorAll('.menu__link');

menuLinks.forEach(function (link) {
  link.onclick = function () {
    const menuItem = link.closest('.menu__item');
    const submenu = menuItem.querySelector('.menu_sub');

    if (!submenu) {
      return true;
    }

    const wasOpen = submenu.classList.contains('menu_active');
    const openMenus = document.querySelectorAll('.menu_sub.menu_active');

    openMenus.forEach(function (openMenu) {
      openMenu.classList.remove('menu_active');
    });

    if (!wasOpen) {
      submenu.classList.add('menu_active');
    }

    return false;
  };
});
