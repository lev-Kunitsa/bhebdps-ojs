(() => {
  const dead = document.getElementById('dead');
  const lost = document.getElementById('lost');
  const getHole = (index) => document.getElementById('hole' + index);

  for (let i = 1; i <= 9; i++) {
    const hole = getHole(i);
    hole.onclick = () => {
      if (hole.classList.contains('hole_has-mole')) {
        dead.textContent = Number(dead.textContent) + 1;
      } else {
        lost.textContent = Number(lost.textContent) + 1;
      }

      if (Number(dead.textContent) === 10 || Number(lost.textContent) === 5) {
        alert(Number(dead.textContent) === 10 ? 'Вы победили!' : 'Вы проиграли!');
        dead.textContent = 0;
        lost.textContent = 0;
      }
    };
  }
})();
