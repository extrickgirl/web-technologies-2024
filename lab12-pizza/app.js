// ссылки на DOM
const elStuffing  = document.getElementById('s-stuffing');
const elSize      = document.getElementById('s-size');
const elToppings  = document.getElementById('s-toppings');
const elPrice     = document.getElementById('s-price');
const elKcal      = document.getElementById('s-kcal');
const btnOrder    = document.getElementById('btn-order');
const toast       = document.getElementById('toast');

// обработка кликов на плиточки
document.querySelectorAll('.opt-label').forEach(label => {
  label.addEventListener('click', () => {
    const input = label.querySelector('input');

    if (input.type === 'radio') {
      // снять выделение у всех в группе
      label.closest('.options-grid')
           .querySelectorAll('.opt-label')
           .forEach(l => l.classList.remove('selected'));
      label.classList.add('selected');
      input.checked = true;
    } else {
      // чекбокс - переключить
      input.checked = !input.checked;
      label.classList.toggle('selected', input.checked);
    }

    recalculate();
  });
});

// пересчёт
function recalculate() {
  const stuffingVal = document.querySelector('input[name="stuffing"]:checked')?.value;
  const sizeVal     = document.querySelector('input[name="size"]:checked')?.value;

  if (!stuffingVal || !sizeVal) {
    elStuffing.textContent  = stuffingVal ? PizzaData.PIZZAS[stuffingVal].name : '—';
    elSize.textContent      = sizeVal     ? PizzaData.SIZES[sizeVal].name      : '—';
    elToppings.textContent  = 'нет';
    elPrice.textContent     = '— ₽';
    elKcal.textContent      = '— Ккал';
    btnOrder.disabled       = true;
    btnOrder.textContent    = 'Выберите пиццу и размер';
    return;
  }

  // создаём объект
  const pizza = new PizzaData.Pizza(stuffingVal, sizeVal);

  document.querySelectorAll('input[name="topping"]:checked').forEach(cb => {
    pizza.addTopping(cb.value);
  });

  // обновляем UI
  elStuffing.textContent = pizza.getStuffing();
  elSize.textContent     = pizza.getSize();

  const tops = pizza.getToppings().map(t => PizzaData.TOPPINGS[t].name);
  elToppings.textContent = tops.length ? tops.join(', ') : 'нет';

  elPrice.textContent = pizza.calculatePrice() + ' ₽';
  elKcal.textContent  = pizza.calculateCalories() + ' Ккал';

  btnOrder.disabled    = false;
  btnOrder.textContent = 'Оформить заказ';
}

// кнопка заказа
btnOrder.addEventListener('click', () => {
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2800);
});

// первичный рендер
recalculate();
