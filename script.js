const reports = document.querySelector('#reports');

for (const link of document.querySelectorAll('[data-dialog]')) {
  link.addEventListener('click', (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    document.getElementById(link.dataset.dialog).showModal();
  });
}

document.querySelector('nav a[href="#reports"]').addEventListener('click', () => {
  reports.open = true;
});

for (const dialog of document.querySelectorAll('dialog')) {
  dialog.addEventListener('click', (event) => {
    if (event.target !== dialog) return;
    const { left, right, top, bottom } = dialog.getBoundingClientRect();
    if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) {
      dialog.close();
    }
  });
}

const journey = document.querySelector('.journey');
const journeyObserver = new IntersectionObserver(([entry], observer) => {
  if (!entry.isIntersecting) return;
  journey.classList.add('in-view');
  observer.disconnect();
}, { threshold: 0.18 });

journeyObserver.observe(journey);

const upsellCount = document.querySelector('#upsell-count');
const upsellValue = document.querySelector('#upsell-value');
const discountCount = document.querySelector('#discount-count');
const discountTotal = document.querySelector('#discount-total');
const upsellDifference = document.querySelector('#upsell-difference');
const baselineBar = document.querySelector('#baseline-bar');
const discountBar = document.querySelector('#discount-bar');
const rubles = new Intl.NumberFormat('ru-RU', {
  style: 'currency',
  currency: 'RUB',
  maximumFractionDigits: 0,
});
const baseline = 120000;
const profitPerDiscountedSale = 16000;

upsellCount.addEventListener('input', () => {
  const count = upsellCount.valueAsNumber;
  const total = count * profitPerDiscountedSale;
  const difference = total - baseline;
  const chartMax = Math.max(160000, total);

  upsellValue.value = count;
  discountCount.textContent = count;
  discountTotal.textContent = rubles.format(total);
  baselineBar.style.setProperty('--fill', `${baseline / chartMax * 100}%`);
  discountBar.style.setProperty('--fill', `${total / chartMax * 100}%`);

  const direction = difference > 0 ? 'больше' : 'меньше';
  upsellDifference.textContent = `На ${rubles.format(Math.abs(difference))} ${direction}, чем без скидки`;
});

upsellCount.disabled = false;
