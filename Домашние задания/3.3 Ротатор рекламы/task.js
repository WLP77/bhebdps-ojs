const rotators = document.querySelectorAll('.rotator');

rotators.forEach(function (rotator) {
  const cases = rotator.querySelectorAll('.rotator__case');
  if (cases.length === 0) {
    return;
  }

  let activeIndex = Array.from(cases).findIndex(function (item) {
    return item.classList.contains('rotator__case_active');
  });

  if (activeIndex === -1) {
    activeIndex = 0;
    cases[activeIndex].classList.add('rotator__case_active');
  }

  function showNextCase() {
    const activeCase = cases[activeIndex];
    activeCase.style.color = activeCase.dataset.color || '';

    const speed = Number(activeCase.dataset.speed) || 1000;
    setTimeout(function () {
      activeCase.classList.remove('rotator__case_active');
      activeIndex = (activeIndex + 1) % cases.length;
      cases[activeIndex].classList.add('rotator__case_active');
      showNextCase();
    }, speed);
  }

  showNextCase();
});
