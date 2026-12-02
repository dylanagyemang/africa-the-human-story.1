window.addEventListener('DOMContentLoaded', () => {
  const sapiensButton = document.querySelector('[data-era="sapiens"]');
  if (!sapiensButton) return;

  const rangeSmall = sapiensButton.querySelectorAll('small')[1];
  if (rangeSmall) rangeSmall.textContent = '300,000–32,000 years ago';

  sapiensButton.addEventListener('click', () => {
    setTimeout(() => {
      const slider = document.getElementById('timeline');
      if (!slider) return;
      slider.min = '-300000';
      slider.max = '-32000';
      slider.value = '-32000';

      document.getElementById('first-year').textContent = '300,000 years ago';
      document.getElementById('last-year').textContent = '32,000 years ago';
      document.getElementById('year').value = '32,000 years ago';
      document.getElementById('map-date').textContent = '32,000 years ago';

      if (typeof window.selectEntry === 'function') window.selectEntry('punpun-central');
      if (typeof window.render === 'function') window.render();
    }, 0);
  });
});
