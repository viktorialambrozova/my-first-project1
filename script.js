// Массив фактов
const facts = [
    "Я специализируюсь на Frontend-разработке",
    "Люблю создавать красивые и функциональные интерфейсы",
    "Владею HTML, CSS, JavaScript и React",
    "Увлекаюсь UI/UX дизайном",
    "Имею опыт работы над коммерческими проектами",
    "Постоянно изучаю новые технологии",
    "Люблю решать сложные задачи",
    "Работала над проектами для крупных компаний",
    "Участвовала в разработке мобильных приложений",
    "Владею английским на уровне Advanced"
];

// Инициализация счётчика кликов
let clickCount = 0;

// Функция для получения случайного факта
function getRandomFact() {
    const randomIndex = Math.floor(Math.random() * facts.length);
    return facts[randomIndex];
}

// Основной код
document.addEventListener('DOMContentLoaded', function() {
    // Запрашиваем имя пользователя
    const userName = prompt("Добро пожаловать! Пожалуйста, введите ваше имя:");

    // Элементы DOM
    const greetingElement = document.getElementById('greeting');
    const factElement = document.getElementById('fact');
    const factBtn = document.getElementById('factBtn');
    const counterBtn = document.getElementById('counterBtn');
    const counterDisplay = document.getElementById('counterDisplay');

    // Устанавливаем приветствие
    if (userName && userName.trim() !== '') {
        greetingElement.textContent = `Привет, ${userName}! Рада познакомиться!`;
    } else {
        greetingElement.textContent = "Привет! Рада познакомиться!";
    }

    // Обработчик клика на кнопку фактов
    factBtn.addEventListener('click', function() {
        factElement.textContent = getRandomFact();
    });

    // Обработчик клика на кнопку счётчика
    counterBtn.addEventListener('click', function() {
        clickCount++; // Увеличение счётчика
        counterDisplay.textContent = `Количество нажатий: ${clickCount}`;
        console.log("Количество нажатий: " + clickCount);
    });

    // Показываем первый факт при загрузке
    factElement.textContent = getRandomFact();
});