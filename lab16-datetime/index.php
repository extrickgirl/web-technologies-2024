<?php
// БЛОК ПЕРЕМЕННЫХ
$pageTitle   = "Мой первый PHP-сайт";
$heading     = "Добро пожаловать!";
$currentYear = date("Y");


// ФУНКЦИЯ ВРЕМЕНИ С ПРАВИЛЬНЫМИ СКЛОНЕНИЯМИ
function getCurrentTime(): string
{
    $hours   = (int) date("H");
    $minutes = (int) date("i");

    function declension(int $n, string $one, string $few, string $many): string
    {
        $mod10  = $n % 10;
        $mod100 = $n % 100;

        if ($mod100 >= 11 && $mod100 <= 19) {
            return $many;
        }
        if ($mod10 === 1) {
            return $one;
        }
        if ($mod10 >= 2 && $mod10 <= 4) {
            return $few;
        }
        return $many;
    }

    $hourWord   = declension($hours,   "час",    "часа",    "часов");
    $minuteWord = declension($minutes, "минута", "минуты",  "минут");

    return sprintf("%02d %s %02d %s", $hours, $hourWord, $minutes, $minuteWord);
}

$currentTime = getCurrentTime();
?>
<!DOCTYPE html>
<html lang="ru">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <!-- TITLE из переменной -->
    <title><?= htmlspecialchars($pageTitle) ?></title>
    <style>
        body {
            font-family: Arial, sans-serif;
            max-width: 700px;
            margin: 60px auto;
            padding: 0 20px;
            background: #f5f5f5;
            color: #333;
        }
        .card {
            background: #fff;
            border-radius: 10px;
            padding: 2rem;
            box-shadow: 0 2px 8px rgba(0,0,0,0.08);
        }
        h1 { margin-top: 0; color: #2c3e50; }
        .time-block {
            background: #eaf3ff;
            border-left: 4px solid #4a90d9;
            padding: 1rem 1.25rem;
            margin-top: 1.5rem;
            border-radius: 0 8px 8px 0;
        }
        .time-block p { margin: 0; font-size: 1.2rem; color: #1a4a7a; }
        footer { margin-top: 1.5rem; font-size: 13px; color: #999; }
    </style>
</head>
<body>
<div class="card">
    <!-- H1 из переменной -->
    <h1><?= htmlspecialchars($heading) ?></h1>

    <p>Это главная страница, сгенерированная через PHP.</p>

    <!-- Текущее время с правильными склонениями -->
    <div class="time-block">
        <p>Сейчас: <strong><?= $currentTime ?></strong></p>
    </div>

    <!-- Год из переменной -->
    <footer>&copy; <?= $currentYear ?> — все права защищены</footer>
</div>
</body>
</html>
