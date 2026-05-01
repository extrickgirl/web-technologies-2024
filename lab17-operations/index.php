<?php
// 1: Условия для $a и $b
$a = -8;
$b = -12;

echo "<h2>Задание 1</h2>";
echo "<p>\$a = $a, \$b = $b</p>";

if ($a >= 0 && $b >= 0) {
    $result = $a - $b;
    echo "<p>Оба положительные → разность: $result</p>";
} elseif ($a < 0 && $b < 0) {
    $result = $a * $b;
    echo "<p>Оба отрицательные → произведение: $result</p>";
} else {
    $result = $a + $b;
    echo "<p>Разных знаков → сумма: $result</p>";
}


// 2: switch для вывода чисел от $a до 15
$a = -8; // значение в промежутке [0..15]

echo "<h2>Задание 2</h2>";
echo "<p>\$a = $a, вывод от \$a до 15:</p>";
echo "<p>";

switch (true) {
    case ($a <= 0):  echo "0 ";
    case ($a <= 1):  echo "1 ";
    case ($a <= 2):  echo "2 ";
    case ($a <= 3):  echo "3 ";
    case ($a <= 4):  echo "4 ";
    case ($a <= 5):  echo "5 ";
    case ($a <= 6):  echo "6 ";
    case ($a <= 7):  echo "7 ";
    case ($a <= 8):  echo "8 ";
    case ($a <= 9):  echo "9 ";
    case ($a <= 10): echo "10 ";
    case ($a <= 11): echo "11 ";
    case ($a <= 12): echo "12 ";
    case ($a <= 13): echo "13 ";
    case ($a <= 14): echo "14 ";
    case ($a <= 15): echo "15 ";
}

echo "</p>";


// 3: Четыре арифметические функции
function add($x, $y) {
    return $x + $y;
}

function subtract($x, $y) {
    return $x - $y;
}

function multiply($x, $y) {
    return $x * $y;
}

function divide($x, $y) {
    if ($y == 0) {
        return "Ошибка: деление на ноль";
    }
    return $x / $y;
}

echo "<h2>Задание 3</h2>";
echo "<p>add(10, 3) = "      . add(10, 3)      . "</p>";
echo "<p>subtract(10, 3) = " . subtract(10, 3) . "</p>";
echo "<p>multiply(10, 3) = " . multiply(10, 3) . "</p>";
echo "<p>divide(10, 3) = "   . divide(10, 3)   . "</p>";


// 4: Функция mathOperation
function mathOperation($arg1, $arg2, $operation) {
    switch ($operation) {
        case 'add':
            return add($arg1, $arg2);
        case 'subtract':
            return subtract($arg1, $arg2);
        case 'multiply':
            return multiply($arg1, $arg2);
        case 'divide':
            return divide($arg1, $arg2);
        default:
            return "Ошибка: неизвестная операция '$operation'";
    }
}

echo "<h2>Задание 4</h2>";
echo "<p>mathOperation(8, 4, 'add') = "      . mathOperation(8, 4, 'add')      . "</p>";
echo "<p>mathOperation(8, 4, 'subtract') = " . mathOperation(8, 4, 'subtract') . "</p>";
echo "<p>mathOperation(8, 4, 'multiply') = " . mathOperation(8, 4, 'multiply') . "</p>";
echo "<p>mathOperation(8, 4, 'divide') = "   . mathOperation(8, 4, 'divide')   . "</p>";

?>
