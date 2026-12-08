(() => {
  const rotators = document.querySelectorAll('.rotator');

  for (const rotator of rotators) {
    const cases = Array.from(rotator.querySelectorAll('.rotator__case'));
    if (cases.length === 0) {
      continue;
    }

    let activeIndex = cases.findIndex((item) => item.classList.contains('rotator__case_active'));
    activeIndex = Math.max(0, activeIndex);
    cases[activeIndex].classList.add('rotator__case_active');

    setInterval(() => {
      cases[activeIndex].classList.remove('rotator__case_active');
      activeIndex = (activeIndex + 1) % cases.length;
      cases[activeIndex].classList.add('rotator__case_active');
    }, 1000);
  }
})();
