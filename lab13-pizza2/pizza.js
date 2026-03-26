//  класс Pizza — расчёт стоимости и калорийности
const PIZZAS = {
  margherita: { name: 'Маргарита',  basePrice: 500, baseCalories: 300 },
  pepperoni:  { name: 'Пепперони',  basePrice: 800, baseCalories: 400 },
  bavarian:   { name: 'Баварская',  basePrice: 700, baseCalories: 450 },
};

const SIZES = {
  small: { name: 'Маленькая', priceAdd: 100, caloriesAdd: 100 },
  large: { name: 'Большая',   priceAdd: 200, caloriesAdd: 200 },
};

const TOPPINGS = {
  mozzarella: {
    name: 'Сливочная моцарелла',
    price: () => 50,
    calories: () => 20,
  },
  cheesyCrust: {
    name: 'Сырный бортик',
    price:    (size) => size === 'small' ? 150 : 300,
    calories: () => 50,
  },
  cheddarParmesan: {
    name: 'Чедер и пармезан',
    price:    (size) => size === 'small' ? 150 : 300,
    calories: () => 50,
  },
};

class Pizza {
  /**
   * @param {string} stuffing - ключ из PIZZAS
   * @param {string} size - ключ из SIZES
   */
  constructor(stuffing, size) {
    if (!PIZZAS[stuffing]) throw new Error(`Неизвестный вид пиццы: ${stuffing}`);
    if (!SIZES[size])      throw new Error(`Неизвестный размер: ${size}`);

    this._stuffing = stuffing;
    this._size     = size;
    this._toppings = new Set();
  }

  addTopping(topping) {
    if (!TOPPINGS[topping]) throw new Error(`Неизвестная добавка: ${topping}`);
    this._toppings.add(topping);
    return this;
  }

  removeTopping(topping) {
    this._toppings.delete(topping);
    return this;
  }

  getToppings() {
    return [...this._toppings];
  }

  getStuffing() {
    return PIZZAS[this._stuffing].name;
  }

  getSize() {
    return SIZES[this._size].name;
  }

  calculatePrice() {
    const base    = PIZZAS[this._stuffing].basePrice;
    const sizeAdd = SIZES[this._size].priceAdd;
    const toppingAdd = [...this._toppings].reduce((sum, t) => {
      return sum + TOPPINGS[t].price(this._size);
    }, 0);
    return base + sizeAdd + toppingAdd;
  }

  calculateCalories() {
    const base    = PIZZAS[this._stuffing].baseCalories;
    const sizeAdd = SIZES[this._size].caloriesAdd;
    const toppingAdd = [...this._toppings].reduce((sum, t) => {
      return sum + TOPPINGS[t].calories(this._size);
    }, 0);
    return base + sizeAdd + toppingAdd;
  }

  toString() {
    const toppingNames = this.getToppings().map(t => TOPPINGS[t].name).join(', ') || 'нет';
    return [
      `🍕 ${this.getStuffing()} (${this.getSize()})`,
      `   Добавки: ${toppingNames}`,
      `   Цена: ${this.calculatePrice()} руб.`,
      `   Калорийность: ${this.calculateCalories()} Ккал`,
    ].join('\n');
  }
}

const PizzaData = { PIZZAS, SIZES, TOPPINGS, Pizza };
