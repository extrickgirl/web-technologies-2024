// Задание 1
function pickPropArray(array, prop) {
  return array
    .filter(obj => obj.hasOwnProperty(prop))
    .map(obj => obj[prop]);
}

// Пример использования:
const students = [
  { name: 'Павел', age: 20 },
  { name: 'Иван', age: 20 },
  { name: 'Эдем', age: 20 },
  { name: 'Денис', age: 20 },
  { name: 'Виктория', age: 20 },
  { age: 40 },
];
const result = pickPropArray(students, 'name');
console.log(result); // [ 'Павел', 'Иван', 'Эдем', 'Денис', 'Виктория' ]


// Задание 2: createCounter
function createCounter() {
  let count = 0;
  return function() {
    count++;
    console.log(count);
  };
}

// Пример использования:
const counter1 = createCounter();
counter1(); // 1
counter1(); // 2
const counter2 = createCounter();
counter2(); // 1
counter2(); // 2


// Задание 3: spinWords
function spinWords(str) {
  return str
    .split(' ')
    .map(word => word.length >= 5 ? word.split('').reverse().join('') : word)
    .join(' ');
}

// Пример использования:
const result1 = spinWords("Привет от Legacy");
console.log(result1); // тевирП от ycageL
const result2 = spinWords("This is a test");
console.log(result2); // This is a test