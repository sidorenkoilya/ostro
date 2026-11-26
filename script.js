document.addEventListener('DOMContentLoaded', () => {
  const nav = document.getElementById('mainNav');
  const toggle = document.getElementById('menuToggle');
  const cartCount = document.getElementById('cartCount');
  const toast = document.getElementById('toast');
  const cartButton = document.getElementById('cartButton');
  const cart = [];
  let toastTimer;

  toggle.addEventListener('click', () => {
    nav.classList.toggle('open');
    toggle.textContent = nav.classList.contains('open') ? '×' : '☰';
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open');
    toggle.textContent = '☰';
  }));

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
  }

  document.querySelectorAll('.add-button').forEach(button => {
    button.addEventListener('click', () => {
      const card = button.closest('.product-card');
      const item = {
        name: card.dataset.name,
        price: Number(card.dataset.price)
      };
      cart.push(item);
      cartCount.textContent = cart.length;
      button.innerHTML = 'ДОДАНО <span>✓</span>';
      setTimeout(() => button.innerHTML = 'ДОДАТИ ДО КОШИКА <span>＋</span>', 1200);
      showToast(`${item.name} додано до кошика`);
    });
  });

  document.getElementById('filters').addEventListener('click', event => {
    const button = event.target.closest('.filter');
    if (!button) return;
    document.querySelectorAll('.filter').forEach(filter => filter.classList.remove('active'));
    button.classList.add('active');
    const filter = button.dataset.filter;
    document.querySelectorAll('.product-card').forEach(card => {
      const categories = card.dataset.category.split(' ');
      card.hidden = filter !== 'all' && !categories.includes(filter);
    });
  });

  cartButton.addEventListener('click', () => {
    if (!cart.length) {
      showToast('Кошик поки порожній. Обери щось із каталогу.');
      return;
    }
    const orderText = cart.map(item => `• ${item.name} — ${item.price} грн`).join('\n');
    document.querySelector('[name="comment"]').value = `Моє замовлення:\n${orderText}\nРазом: ${cart.reduce((sum, item) => sum + item.price, 0)} грн`;
    document.getElementById('order').scrollIntoView({ behavior: 'smooth' });
    showToast('Кошик перенесено у форму замовлення');
  });

  document.getElementById('orderForm').addEventListener('submit', event => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const lines = [
      'Доброго дня! Хочу оформити замовлення на СЛЬОЗИ.',
      `Ім’я: ${form.get('name')}`,
      `Телефон: ${form.get('phone')}`,
      `Місто: ${form.get('city') || 'не вказано'}`,
      `Тип: ${form.get('kind')}`,
      `Коментар: ${form.get('comment') || 'немає'}`
    ];
    const message = encodeURIComponent(lines.join('\n'));
    window.open(`https://wa.me/380638417206?text=${message}`, '_blank', 'noopener');
  });

  // Floating embers: lightweight CSS particles, recreated periodically.
  const emberLayer = document.querySelector('.ember-layer');
  function spawnEmber() {
    const ember = document.createElement('i');
    ember.className = 'ember';
    ember.style.left = `${Math.random() * 100}%`;
    ember.style.setProperty('--drift', `${Math.round(Math.random() * 150 - 75)}px`);
    ember.style.animationDuration = `${5 + Math.random() * 7}s`;
    ember.style.opacity = `${0.35 + Math.random() * 0.65}`;
    const size = 2 + Math.random() * 3;
    ember.style.width = `${size}px`;
    ember.style.height = `${size}px`;
    emberLayer.appendChild(ember);
    setTimeout(() => ember.remove(), 12500);
  }
  for (let i = 0; i < 24; i++) setTimeout(spawnEmber, i * 170);
  setInterval(spawnEmber, 320);

  // The walking skeleton is animated with CSS. It pauses briefly at the edge.
  const skeleton = document.getElementById('skeleton');
  skeleton.addEventListener('click', () => showToast('Скелет попереджав: буде гостро!'));
});