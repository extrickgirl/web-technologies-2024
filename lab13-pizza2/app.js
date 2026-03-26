// ─── DOM ссылки ───────────────────────────────────────────────
const pizzaGrid     = document.getElementById('pizza-grid');
const toppingGrid   = document.getElementById('topping-grid');
const btnCart       = document.getElementById('btn-cart');
const btnSub        = document.getElementById('btn-sub');
const sPizza        = document.getElementById('s-pizza');
const toppingsList  = document.getElementById('toppings-list');
const toppingsLabel = document.getElementById('toppings-label');
const toast         = document.getElementById('toast');

// ─── Состояние ────────────────────────────────────────────────
let selectedPizza    = null;
let selectedSize     = 'small';
let selectedToppings = new Set();

// ─── Выбор пиццы ──────────────────────────────────────────────
pizzaGrid.querySelectorAll('.pizza-card').forEach(card => {
  card.addEventListener('click', () => {
    pizzaGrid.querySelectorAll('.pizza-card').forEach(c => c.classList.remove('selected'));
    card.classList.add('selected');
    selectedPizza = card.dataset.pizza;
    recalculate();
  });
});

// ─── Выбор размера ────────────────────────────────────────────
document.querySelectorAll('.right-size-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.right-size-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    selectedSize = btn.dataset.size;
    updateToppingPrices();
    recalculate();
  });
});

// ─── Выбор добавок ────────────────────────────────────────────
toppingGrid.querySelectorAll('.topping-card').forEach(card => {
  card.addEventListener('click', () => {
    const key = card.dataset.topping;
    if (selectedToppings.has(key)) {
      selectedToppings.delete(key);
      card.classList.remove('selected');
    } else {
      selectedToppings.add(key);
      card.classList.add('selected');
    }
    recalculate();
  });
});

// ─── Обновить цены добавок при смене размера ──────────────────
function updateToppingPrices() {
  const pCC = document.getElementById('price-cheesyCrust');
  const pCP = document.getElementById('price-cheddarParmesan');
  if (pCC) pCC.textContent = (selectedSize === 'small' ? 150 : 300) + ' ₽';
  if (pCP) pCP.textContent = (selectedSize === 'small' ? 150 : 300) + ' ₽';
}

// ─── Пересчёт итога ───────────────────────────────────────────
function recalculate() {
  if (!selectedPizza) {
    sPizza.textContent      = '—';
    toppingsLabel.style.display = 'none';
    toppingsList.innerHTML  = '';
    btnCart.disabled        = true;
    btnSub.textContent      = 'Выберите пиццу';
    return;
  }

  // Создаём объект Pizza из pizza.js
  const pizza = new PizzaData.Pizza(selectedPizza, selectedSize);
  selectedToppings.forEach(t => pizza.addTopping(t));

  // Обновляем строку пиццы
  sPizza.textContent = pizza.getStuffing() + ' · ' + pizza.getSize();

  // Обновляем список добавок
  const tops = pizza.getToppings();
  if (tops.length) {
    toppingsLabel.style.display = 'block';
    toppingsList.innerHTML = tops.map(t =>
      `<div class="topping-item">
        <span class="t-name">${PizzaData.TOPPINGS[t].name}</span>
        <span class="t-price">${PizzaData.TOPPINGS[t].price(selectedSize)} ₽</span>
      </div>`
    ).join('');
  } else {
    toppingsLabel.style.display = 'none';
    toppingsList.innerHTML = '';
  }

  // Обновляем кнопку
  btnCart.disabled   = false;
  btnSub.textContent = `${pizza.calculatePrice()} ₽ (${pizza.calculateCalories()} кКал)`;
}

// ─── Кнопка "Добавить в корзину" ──────────────────────────────
btnCart.addEventListener('click', () => {
  if (btnCart.disabled) return;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2800);
});

// ─── Первичный рендер ─────────────────────────────────────────
recalculate();
