// ОСНОВНОЙ КОД САЙТА

// Текущий пользователь
let currentUser = null;

// Запускаем при загрузке страницы
window.onload = function() {
    // Проверяем, есть ли сохраненный пользователь
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        showHome();
    } else {
        showLogin();
    }
};

// ПОКАЗ СТРАНИЦ

function showHome() {
    document.getElementById('homePage').style.display = 'block';
    document.getElementById('editionPage').style.display = 'none';
    document.getElementById('profilePage').style.display = 'none';
    document.getElementById('loginPage').style.display = 'none';
    
    updateUserInfo();
    loadEditions();
}

function showEdition(editionId) {
    document.getElementById('homePage').style.display = 'none';
    document.getElementById('editionPage').style.display = 'block';
    document.getElementById('profilePage').style.display = 'none';
    document.getElementById('loginPage').style.display = 'none';
    
    loadEditionDetails(editionId);
}

function showProfile() {
    document.getElementById('homePage').style.display = 'none';
    document.getElementById('editionPage').style.display = 'none';
    document.getElementById('profilePage').style.display = 'block';
    document.getElementById('loginPage').style.display = 'none';
    
    loadProfile();
}

function showLogin() {
    document.getElementById('homePage').style.display = 'none';
    document.getElementById('editionPage').style.display = 'none';
    document.getElementById('profilePage').style.display = 'none';
    document.getElementById('loginPage').style.display = 'block';
    
    document.getElementById('userInfo').innerHTML = '';
}

// ВХОД В СИСТЕМУ

function login() {
    const name = document.getElementById('userName').value;
    if (!name) {
        alert('Введите имя!');
        return;
    }
    
    // Создаем временный VK ID (в реальном проекте будет настоящий)
    const vkId = 'user_' + Date.now();
    
    // Отправляем запрос в Google таблицу
    fetch(CONFIG.SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            action: 'register',
            data: {
                name: name,
                vkId: vkId
            }
        })
    }).then(() => {
        // Создаем пользователя локально
        currentUser = {
            id: Date.now(),
            name: name,
            vkId: vkId,
            titul: 'Читатель',
            balance: 0
        };
        
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        showHome();
    }).catch(error => {
        console.error('Ошибка:', error);
        alert('Ошибка входа. Проверь консоль.');
    });
}

// ВЫХОД

function logout() {
    localStorage.removeItem('currentUser');
    currentUser = null;
    showLogin();
}

// ОБНОВЛЕНИЕ ИНФОРМАЦИИ О ПОЛЬЗОВАТЕЛЕ

function updateUserInfo() {
    if (currentUser) {
        document.getElementById('userInfo').innerHTML = `
            <span>👤 ${currentUser.name}</span>
            <span class="titul">${currentUser.titul}</span>
            <span class="balance">💰 ${currentUser.balance} монет</span>
            <button onclick="showProfile()">Профиль</button>
            <button onclick="logout()">Выйти</button>
        `;
    }
}

// ЗАГРУЗКА ВЫПУСКОВ

function loadEditions() {
    const editionsList = document.getElementById('editionsList');
    editionsList.innerHTML = '<p>Загрузка выпусков...</p>';
    
    // Здесь должен быть запрос к Google таблице
    // Пока покажем тестовые данные
    setTimeout(() => {
        editionsList.innerHTML = `
            <div class="edition-card" onclick="showEdition(1)">
                <h3>Выпуск #1: Начало</h3>
                <p>Дата: 16 марта 2026</p>
                <p>Активен 48 часов</p>
                <div class="actions">
                    <span>👍</span>
                    <span>💬</span>
                    <span>📢</span>
                </div>
            </div>
            <div class="edition-card" onclick="showEdition(2)">
                <h3>Выпуск #2: Продолжение</h3>
                <p>Дата: 15 марта 2026</p>
                <p class="closed">Выпуск закрыт</p>
                <div class="actions">
                    <span>👍</span>
                    <span>💬</span>
                    <span>📢</span>
                </div>
            </div>
        `;
    }, 1000);
}

// ЗАГРУЗКА ДЕТАЛЕЙ ВЫПУСКА

function loadEditionDetails(editionId) {
    const content = document.getElementById('editionContent');
    content.innerHTML = '<p>Загрузка...</p>';
    
    // Тестовые данные
    setTimeout(() => {
        const isActive = editionId == 1;
        const timeLeft = isActive ? 'доступно 47 часов' : 'выпуск закрыт';
        
        content.innerHTML = `
            <h1>Выпуск #${editionId}</h1>
            <p class="time-left">⏰ ${timeLeft}</p>
            
            <div class="actions-section">
                <h3>Действия за баллы:</h3>
                <div class="action-buttons">
                    <button ${isActive ? '' : 'disabled'}>👍 Лайк (+1)</button>
                    <button ${isActive ? '' : 'disabled'}>💬 Комментарий (+1)</button>
                    <button ${isActive ? '' : 'disabled'}>📢 Репост (+1)</button>
                </div>
            </div>
            
            <div class="read-section">
                <h3>📖 Отметка о прочтении</h3>
                <p class="hint">Введи код с арта выпуска</p>
                <input type="text" placeholder="Код" class="code-input">
                <div class="questions" style="display: none;">
                    <p>Вопрос 1: Что было на первой странице?</p>
                    <input type="text" placeholder="Ответ">
                    <p>Вопрос 2: Как звали главного героя?</p>
                    <input type="text" placeholder="Ответ">
                    <p>Вопрос 3: Чем закончился выпуск?</p>
                    <input type="text" placeholder="Ответ">
                    <button>Отправить</button>
                </div>
            </div>
            
            <div class="interactive-section">
                <h3>🎮 Интерактив</h3>
                <p>Задание: Опиши свои впечатления от выпуска</p>
                <textarea placeholder="Твой ответ..."></textarea>
                <button>Участвовать (+1 балл)</button>
                <p class="hint">10 победителей получат по 300+ монет</p>
            </div>
        `;
    }, 500);
}

// ЗАГРУЗКА ПРОФИЛЯ

function loadProfile() {
    const content = document.getElementById('profileContent');
    
    content.innerHTML = `
        <div class="profile-header">
            <h1>Профиль ${currentUser.name}</h1>
        </div>
        
        <div class="profile-stats">
            <div class="stat-card">
                <div class="stat-value">${currentUser.titul}</div>
                <div class="stat-label">Текущий титул</div>
            </div>
            <div class="stat-card">
                <div class="stat-value">${currentUser.balance}</div>
                <div class="stat-label">Монет</div>
            </div>
            <div class="stat-card">
                <div class="stat-value">0</div>
                <div class="stat-label">Выпусков</div>
            </div>
            <div class="stat-card">
                <div class="stat-value">0</div>
                <div class="stat-label">Побед</div>
            </div>
        </div>
        
        <div class="tituls-progress">
            <h3>Прогресс титулов:</h3>
            <div class="progress-item">
                <span>Читатель</span>
                <div class="progress-bar">
                    <div class="progress-fill" style="width: 100%"></div>
                </div>
                <span>Выполнено</span>
            </div>
            <div class="progress-item">
                <span>Интерпретатор</span>
                <div class="progress-bar">
                    <div class="progress-fill" style="width: 33%"></div>
                </div>
                <span>1/3 выпусков</span>
            </div>
            <div class="progress-item">
                <span>Мастер</span>
                <div class="progress-bar">
                    <div class="progress-fill" style="width: 0%"></div>
                </div>
                <span>0/3 выпусков</span>
            </div>
        </div>
        
        <div class="actions-history">
            <h3>История действий:</h3>
            <p class="hint">Здесь будут твои действия после подтверждения</p>
        </div>
    `;
}