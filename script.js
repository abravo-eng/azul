const cartCount = document.getElementById('cartCount');
const toast = document.getElementById('toast');
let cart = 0;
let toastTimer;

function notify(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2400);
}

document.querySelectorAll('.add-button').forEach(button => {
  button.addEventListener('click', () => {
    cart += 1;
    cartCount.textContent = cart;
    notify(`${button.dataset.product} agregado al carrito`);
  });
});

document.querySelectorAll('.heart').forEach(button => {
  button.addEventListener('click', () => {
    button.classList.toggle('liked');
    button.textContent = button.classList.contains('liked') ? '♥' : '♡';
  });
});

document.querySelectorAll('.filter').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelector('.filter.active')?.classList.remove('active');
    button.classList.add('active');
    const category = button.dataset.filter;
    document.querySelectorAll('.product').forEach(product => {
      product.hidden = category !== 'all' && product.dataset.category !== category;
    });
    updateEmptyState();
  });
});

const searchInput = document.getElementById('searchInput');
searchInput.addEventListener('input', () => {
  const term = searchInput.value.trim().toLowerCase();
  document.querySelectorAll('.product').forEach(product => {
    product.hidden = !product.dataset.name.includes(term);
  });
  document.querySelectorAll('.filter').forEach(filter => filter.classList.remove('active'));
  updateEmptyState();
});

function updateEmptyState() {
  const visible = [...document.querySelectorAll('.product')].some(product => !product.hidden);
  document.getElementById('emptyState').hidden = visible;
}

document.getElementById('menuToggle').addEventListener('click', () => {
  document.getElementById('nav').classList.toggle('open');
});

document.querySelectorAll('.nav a').forEach(link => {
  link.addEventListener('click', () => document.getElementById('nav').classList.remove('open'));
});

document.getElementById('cartButton').addEventListener('click', () => {
  notify(cart ? `Tenés ${cart} producto(s) en el carrito` : 'Tu carrito está vacío');
});

document.getElementById('newsletterForm').addEventListener('submit', event => {
  event.preventDefault();
  document.getElementById('newsletterMessage').textContent = '¡Gracias por suscribirte! (Demostración local)';
  event.target.reset();
});
