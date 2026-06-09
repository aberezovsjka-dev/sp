// Отримуємо елементи DOM для перемикання інтерфейсу
const signUpButton = document.getElementById('signUp');
const signInButton = document.getElementById('signIn');
const container = document.getElementById('container');

// Події для анімації зміни форми
signUpButton.addEventListener('click', () => {
    container.classList.add("right-panel-active");
});

signInButton.addEventListener('click', () => {
    container.classList.remove("right-panel-active");
});

// Обробка відправки форми авторизації
document.getElementById('signInForm').addEventListener('submit', (e) => {
    e.preventDefault(); // Зупиняємо перезавантаження сторінки
    
    const email = document.getElementById('loginEmail').value;
    const pass = document.getElementById('loginPassword').value;

    // Тут зазвичай робиться AJAX/Fetch запит до серверної частини (backend)
    // Оскільки у нас фронтенд-форма, виведемо професійне сповіщення в консоль
    console.log("=== Спроба входу ===");
    console.log(`Email: ${email}`);
    console.log(`Пароль (хеш/довжина): ${pass.length} символів`);
    
    alert(`Успішна авторизація для: ${email}`);
});

// Обробка відправки форми реєстрації
document.getElementById('signUpForm').addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('regName').value;
    const email = document.getElementById('regEmail').value;
    const pass = document.getElementById('regPassword').value;

    // Проста валідація на довжину пароля користувача
    if(pass.length < 6) {
        alert("Пароль занадто короткий! Має бути не менше 6 символів.");
        return;
    }

    console.log("=== Реєстрація нового користувача ===");
    console.log(`Ім'я: ${name}`);
    console.log(`Email: ${email}`);
    
    alert(`Дякуємо за реєстрацію, ${name}! Акаунт успішно створено.`);
    
    // Після успішної реєстрації перемикаємо користувача на вікно входу
    container.classList.remove("right-panel-active");
});