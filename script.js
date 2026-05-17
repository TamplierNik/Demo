const STORAGE_KEYS = {
    USERS: 'autoschool_users',
    APPLICATIONS: 'autoschool_applications',
    CURRENT_USER: 'autoschool_current_user'
};

const STATUSES = {
    NEW: 'Новая',
    THEORY: 'Зачислен на теорию',
    DRIVING: 'Допущен к вождению',
    COMPLETED: 'Обучение завершено'
};

function initData() {
    if (!localStorage.getItem(STORAGE_KEYS.USERS)) {
        const defaultUsers = [
            { id: 1, login: 'Admin', password: 'AutoSchool2026', fullname: 'Администратор', email: 'admin@autoschool.ru', phone: '8-999-999-99-99', role: 'admin' }
        ];
        localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(defaultUsers));
    }
    
    if (!localStorage.getItem(STORAGE_KEYS.APPLICATIONS)) {
        localStorage.setItem(STORAGE_KEYS.APPLICATIONS, JSON.stringify([]));
    }
}

// Функции для сообщений
function showError(elementId, message) {
    const errorDiv = document.getElementById(elementId);
    if (errorDiv) {
        errorDiv.textContent = message;
        errorDiv.style.display = 'block';

        setTimeout(() => {
            if (errorDiv) {
                errorDiv.style.display = 'none';
                errorDiv.textContent = '';
            }
        }, 5000);
    }
}

function hideError(elementId) {
    const errorDiv = document.getElementById(elementId);
    if (errorDiv) {
        errorDiv.style.display = 'none';
        errorDiv.textContent = '';
    }
}

function showSuccess(elementId, message) {
    const successDiv = document.getElementById(elementId);
    if (successDiv) {
        successDiv.textContent = message;
        successDiv.style.display = 'block';
        
        setTimeout(() => {
            if (successDiv) {
                successDiv.style.display = 'none';
                successDiv.textContent = '';
            }
        }, 3000);
    }
}

function hideSuccess(elementId) {
    const successDiv = document.getElementById(elementId);
    if (successDiv) {
        successDiv.style.display = 'none';
        successDiv.textContent = '';
    }
}

function clearAllMessages(errorIds, successIds) {
    errorIds.forEach(id => hideError(id));
    successIds.forEach(id => hideSuccess(id));
}

//Валидация
function validateLogin(login) {
    return /^[a-zA-Z0-9]{6,}$/.test(login);
}

function validatePassword(password) {
    return password.length >= 8;
}

function validateFullname(fullname) {
    return /^[А-Яа-яЁё\s]+$/.test(fullname);
}

function validatePhone(phone) {
    return /^8-\d{3}-\d{3}-\d{2}-\d{2}$/.test(phone);
}

function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function validateDate(dateStr) {
    const regex = /^(\d{2})\.(\d{2})\.(\d{4})$/;
    if (!regex.test(dateStr)) return false;
    const [_, day, month, year] = dateStr.match(regex);
    const date = new Date(year, month - 1, day);
    return date.getDate() == day && date.getMonth() == month - 1 && date.getFullYear() == year;
}

function validateTime(timeStr) {
    return /^([01]\d|2[0-3]):([0-5]\d)$/.test(timeStr);
}

//Авторизация
function handleLogin(e) {
    if (e) e.preventDefault();
    
    const login = document.getElementById('login')?.value;
    const password = document.getElementById('password')?.value;
    
    hideError('errorMessage');
    
    if (!login || !password) {
        showError('errorMessage', 'Заполните все поля');
        return;
    }
    
    const users = JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS));
    const user = users.find(u => u.login === login && u.password === password);
    
    if (user) {
        localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify({ 
            id: user.id, 
            login: user.login, 
            role: user.role || 'user', 
            fullname: user.fullname 
        }));
        
        if (user.role === 'admin' || login === 'Admin') {
            window.location.href = 'admin.html';
        } else {
            window.location.href = 'dashboard.html';
        }
    } else {
        showError('errorMessage', 'Неверный логин или пароль');
    }
}

// Регистрация
function handleRegister(e) {
    e.preventDefault();
    
    const fullname = document.getElementById('fullname')?.value.trim();
    const email = document.getElementById('email')?.value.trim();
    const phone = document.getElementById('phone')?.value.trim();
    const login = document.getElementById('regLogin')?.value.trim();
    const password = document.getElementById('regPassword')?.value;

    hideError('regErrorMessage');
    hideSuccess('regSuccessMessage');
    
    if (!validateFullname(fullname)) {
        showError('regErrorMessage', 'ФИО должно содержать только кириллицу и пробелы');
        return;
    }
    if (!validateEmail(email)) {
        showError('regErrorMessage', 'Введите корректный email');
        return;
    }
    if (!validatePhone(phone)) {
        showError('regErrorMessage', 'Телефон должен быть в формате: 8-XXX-XXX-XX-XX');
        return;
    }
    if (!validateLogin(login)) {
        showError('regErrorMessage', 'Логин должен содержать минимум 6 символов (латиница и цифры)');
        return;
    }
    if (!validatePassword(password)) {
        showError('regErrorMessage', 'Пароль должен содержать минимум 8 символов');
        return;
    }
    
    const users = JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS));
    if (users.find(u => u.login === login)) {
        showError('regErrorMessage', 'Пользователь с таким логином уже существует');
        return;
    }
    
    const newUser = {
        id: users.length + 1,
        login, password, fullname, email, phone,
        role: 'user',
        createdAt: new Date().toISOString()
    };
    
    users.push(newUser);
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
    
    showSuccess('regSuccessMessage', 'Регистрация успешна! Перенаправление на страницу входа...');
    setTimeout(() => {
        window.location.href = 'index.html';
    }, 2000);
}

//Заявки
function createApplication(applicationData) {
    const applications = JSON.parse(localStorage.getItem(STORAGE_KEYS.APPLICATIONS));
    const currentUser = JSON.parse(localStorage.getItem(STORAGE_KEYS.CURRENT_USER));
    
    const newApp = {
        id: Date.now(),
        userId: currentUser.id,
        userName: currentUser.fullname || currentUser.login,
        category: applicationData.category,
        theoryDate: applicationData.theoryDate,
        drivingTime: applicationData.drivingTime,
        paymentMethod: applicationData.paymentMethod,
        status: STATUSES.NEW,
        createdAt: new Date().toISOString(),
        review: null,
        reviewRating: null,
        reviewDate: null
    };
    
    applications.push(newApp);
    localStorage.setItem(STORAGE_KEYS.APPLICATIONS, JSON.stringify(applications));
    return newApp;
}

function getUserApplications() {
    const currentUser = JSON.parse(localStorage.getItem(STORAGE_KEYS.CURRENT_USER));
    const applications = JSON.parse(localStorage.getItem(STORAGE_KEYS.APPLICATIONS));
    return applications.filter(app => app.userId === currentUser.id).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
}

function getAllApplications() {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.APPLICATIONS)).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
}

function updateApplicationStatus(appId, newStatus) {
    const applications = JSON.parse(localStorage.getItem(STORAGE_KEYS.APPLICATIONS));
    const index = applications.findIndex(app => app.id === appId);
    if (index !== -1) {
        applications[index].status = newStatus;
        localStorage.setItem(STORAGE_KEYS.APPLICATIONS, JSON.stringify(applications));
        return true;
    }
    return false;
}

function addReview(appId, reviewText, rating) {
    const applications = JSON.parse(localStorage.getItem(STORAGE_KEYS.APPLICATIONS));
    const index = applications.findIndex(app => app.id === appId);
    if (index !== -1 && applications[index].status === STATUSES.COMPLETED) {
        applications[index].review = reviewText;
        applications[index].reviewRating = rating;
        applications[index].reviewDate = new Date().toISOString();
        localStorage.setItem(STORAGE_KEYS.APPLICATIONS, JSON.stringify(applications));
        return true;
    }
    return false;
}

// Отображение заявок
function getStatusClass(status) {
    const statusMap = {
        'Новая': 'new',
        'Зачислен на теорию': 'theory',
        'Допущен к вождению': 'driving',
        'Обучение завершено': 'completed'
    };
    return statusMap[status] || 'new';
}

function renderDashboardApplications() {
    const container = document.getElementById('applicationsList');
    if (!container) return;
    
    const applications = getUserApplications();
    
    if (applications.length === 0) {
        container.innerHTML = '<div class="empty-state"><i class="fas fa-inbox"></i><p>У вас пока нет заявок</p><a href="application.html" class="btn-primary">Создать заявку</a></div>';
        return;
    }
    
    container.innerHTML = applications.map(app => `
        <div class="application-card" data-id="${app.id}">
            <div class="app-header">
                <span class="app-category">Категория ${app.category}</span>
                <span class="app-date">${new Date(app.createdAt).toLocaleDateString()}</span>
            </div>
            <div class="app-details">
                <p><i class="fas fa-calendar"></i> Теория: ${app.theoryDate}</p>
                <p><i class="fas fa-clock"></i> Вождение: ${app.drivingTime}</p>
                <p><i class="fas fa-credit-card"></i> Оплата: ${app.paymentMethod === 'cash' ? 'Наличными' : 'Онлайн'}</p>
                <span class="status-badge status-${getStatusClass(app.status)}">${app.status}</span>
            </div>
            ${app.status === STATUSES.COMPLETED && !app.review ? `
                <div class="review-section">
                    <button class="btn-secondary review-btn" data-id="${app.id}">Оставить отзыв</button>
                </div>
            ` : ''}
            ${app.review ? `
                <div class="review-section">
                    <p><strong>Ваш отзыв:</strong></p>
                    <div class="review-text">
                        <p>${escapeHtml(app.review)}</p>
                        <div class="review-rating">${'★'.repeat(app.reviewRating)}${'☆'.repeat(5 - app.reviewRating)}</div>
                        <small>${new Date(app.reviewDate).toLocaleDateString()}</small>
                    </div>
                </div>
            ` : ''}
        </div>
    `).join('');
    
    document.querySelectorAll('.review-btn').forEach(btn => {
        btn.addEventListener('click', () => openReviewModal(parseInt(btn.dataset.id)));
    });
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Админ
let currentPage = 1;
const itemsPerPage = 6;

function renderAdminApplications() {
    const container = document.getElementById('adminApplicationsList');
    if (!container) return;
    
    let applications = getAllApplications();
    
    const statusFilter = document.getElementById('filterStatus')?.value;
    const categoryFilter = document.getElementById('filterCategory')?.value;
    const dateFilter = document.getElementById('filterDate')?.value;
    
    if (statusFilter && statusFilter !== 'all') {
        applications = applications.filter(app => app.status === statusFilter);
    }
    if (categoryFilter && categoryFilter !== 'all') {
        applications = applications.filter(app => app.category === categoryFilter);
    }
    if (dateFilter && validateDate(dateFilter)) {
        applications = applications.filter(app => app.theoryDate === dateFilter);
    }
    
    const totalPages = Math.ceil(applications.length / itemsPerPage);
    const start = (currentPage - 1) * itemsPerPage;
    const paginatedApps = applications.slice(start, start + itemsPerPage);
    
    if (applications.length === 0) {
        container.innerHTML = '<div class="empty-state"><i class="fas fa-folder-open"></i><p>Нет заявок по заданным фильтрам</p></div>';
        const paginationDiv = document.getElementById('pagination');
        if (paginationDiv) paginationDiv.innerHTML = '';
        return;
    }
    
    container.innerHTML = paginatedApps.map(app => `
        <div class="application-card admin-card" data-id="${app.id}">
            <div class="app-header">
                <span class="app-user"><i class="fas fa-user"></i> ${escapeHtml(app.userName)}</span>
                <span class="app-category">Кат. ${app.category}</span>
            </div>
            <div class="app-details">
                <p><i class="fas fa-calendar"></i> Теория: ${app.theoryDate}</p>
                <p><i class="fas fa-clock"></i> Вождение: ${app.drivingTime}</p>
                <p><i class="fas fa-credit-card"></i> ${app.paymentMethod === 'cash' ? 'Наличными' : 'Онлайн'}</p>
                <div class="status-select">
                    <label>Статус: </label>
                    <select class="status-selector" data-id="${app.id}">
                        <option value="Новая" ${app.status === 'Новая' ? 'selected' : ''}>Новая</option>
                        <option value="Зачислен на теорию" ${app.status === 'Зачислен на теорию' ? 'selected' : ''}>Зачислен на теорию</option>
                        <option value="Допущен к вождению" ${app.status === 'Допущен к вождению' ? 'selected' : ''}>Допущен к вождению</option>
                        <option value="Обучение завершено" ${app.status === 'Обучение завершено' ? 'selected' : ''}>Обучение завершено</option>
                    </select>
                </div>
            </div>
            ${app.review ? `<div class="review-preview"><i class="fas fa-quote-left"></i> ${escapeHtml(app.review.substring(0, 50))}${app.review.length > 50 ? '...' : ''}</div>` : ''}
        </div>
    `).join('');
    
    renderPagination(totalPages);
    
    document.querySelectorAll('.status-selector').forEach(select => {
        select.addEventListener('change', (e) => {
            const appId = parseInt(select.dataset.id);
            const newStatus = select.value;
            updateApplicationStatus(appId, newStatus);
            showToast(`Статус заявки изменен на "${newStatus}"`, 'success');
            renderAdminApplications();
        });
    });
}

function renderPagination(totalPages) {
    const paginationDiv = document.getElementById('pagination');
    if (!paginationDiv || totalPages <= 1) {
        if (paginationDiv) paginationDiv.innerHTML = '';
        return;
    }
    
    let buttons = '';
    buttons += `<button onclick="changePage(${currentPage - 1})" ${currentPage === 1 ? 'disabled' : ''}><i class="fas fa-chevron-left"></i></button>`;
    
    for (let i = 1; i <= totalPages; i++) {
        if (i === 1 || i === totalPages || (i >= currentPage - 1 && i <= currentPage + 1)) {
            buttons += `<button onclick="changePage(${i})" class="${i === currentPage ? 'active' : ''}">${i}</button>`;
        } else if (i === currentPage - 2 || i === currentPage + 2) {
            buttons += `<span>...</span>`;
        }
    }
    
    buttons += `<button onclick="changePage(${currentPage + 1})" ${currentPage === totalPages ? 'disabled' : ''}><i class="fas fa-chevron-right"></i></button>`;
    paginationDiv.innerHTML = buttons;
}

function changePage(page) {
    currentPage = page;
    renderAdminApplications();
}

// Отзывы
let currentReviewAppId = null;
let currentRating = 0;

function openReviewModal(appId) {
    currentReviewAppId = appId;
    const modal = document.getElementById('reviewModal');
    const appInfo = document.getElementById('reviewAppInfo');
    
    const applications = getAllApplications();
    const app = applications.find(a => a.id === appId);
    if (app) {
        appInfo.innerHTML = `<p><strong>Заявка:</strong> Категория ${app.category}, дата теории ${app.theoryDate}</p>`;
    }
    
    if (modal) {
        modal.style.display = 'flex';
    }
    
    const reviewTextarea = document.getElementById('reviewText');
    if (reviewTextarea) reviewTextarea.value = '';
    
    currentRating = 0;
    setRating(0);
}

function setRating(rating) {
    const stars = document.querySelectorAll('.stars i');
    stars.forEach(star => {
        const starRating = parseInt(star.dataset.rating);
        if (starRating <= rating) {
            star.className = 'fas fa-star active';
        } else {
            star.className = 'far fa-star';
        }
    });
    currentRating = rating;
}

function submitReview() {
    const reviewText = document.getElementById('reviewText')?.value.trim();
    
    if (!reviewText) {
        showToast('Пожалуйста, напишите отзыв', 'error');
        return;
    }
    if (currentRating === 0) {
        showToast('Пожалуйста, поставьте оценку', 'error');
        return;
    }
    
    if (addReview(currentReviewAppId, reviewText, currentRating)) {
        showToast('Отзыв успешно добавлен!', 'success');
        closeModal();
        renderDashboardApplications();
    } else {
        showToast('Ошибка при добавлении отзыва', 'error');
    }
}

function closeModal() {
    const modal = document.getElementById('reviewModal');
    if (modal) modal.style.display = 'none';
}

// Форма для заявок
function handleApplicationSubmit(e) {
    e.preventDefault();
    
    const category = document.getElementById('category')?.value;
    const theoryDate = document.getElementById('theoryDate')?.value;
    const drivingTime = document.getElementById('drivingTime')?.value;
    const paymentMethod = document.querySelector('input[name="payment"]:checked')?.value;
    
    hideError('appError');
    hideSuccess('appSuccess');
    
    if (!category) {
        showError('appError', 'Выберите категорию прав');
        return;
    }
    if (!validateDate(theoryDate)) {
        showError('appError', 'Введите корректную дату в формате ДД.ММ.ГГГГ');
        return;
    }
    if (!validateTime(drivingTime)) {
        showError('appError', 'Введите корректное время в формате ЧЧ:ММ');
        return;
    }
    if (!paymentMethod) {
        showError('appError', 'Выберите способ оплаты');
        return;
    }
    
    createApplication({ category, theoryDate, drivingTime, paymentMethod });
    showSuccess('appSuccess', 'Заявка успешно отправлена! Перенаправление...');
    
    setTimeout(() => {
        window.location.href = 'dashboard.html';
    }, 1500);
}

// Слайдер
let currentSlide = 0;
let slideInterval = null;
let totalSlides = 0;
let sliderTrack = null;

function initSlider() {
    sliderTrack = document.getElementById('sliderTrack');
    if (!sliderTrack) return;
    
    const slides = document.querySelectorAll('.slider-slide');
    totalSlides = slides.length;
    if (totalSlides === 0) return;
    
    const dotsContainer = document.getElementById('sliderDots');
    if (dotsContainer) {
        dotsContainer.innerHTML = '';
        for (let i = 0; i < totalSlides; i++) {
            const dot = document.createElement('div');
            dot.classList.add('dot');
            if (i === 0) dot.classList.add('active');
            dot.addEventListener('click', () => goToSlide(i));
            dotsContainer.appendChild(dot);
        }
    }

    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            stopAutoSlide();
            prevSlide();
            startAutoSlide();
        });
    }
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            stopAutoSlide();
            nextSlide();
            startAutoSlide();
        });
    }
    
    startAutoSlide();
}

function updateSlider() {
    if (!sliderTrack) return;
    const slideWidth = document.querySelector('.slider-slide')?.clientWidth || 0;
    sliderTrack.style.transform = `translateX(-${currentSlide * slideWidth}px)`;
    
    const dots = document.querySelectorAll('.dot');
    dots.forEach((dot, index) => {
        if (index === currentSlide) {
            dot.classList.add('active');
        } else {
            dot.classList.remove('active');
        }
    });
}

function nextSlide() {
    if (totalSlides === 0) return;
    currentSlide = (currentSlide + 1) % totalSlides;
    updateSlider();
}

function prevSlide() {
    if (totalSlides === 0) return;
    currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
    updateSlider();
}

function goToSlide(index) {
    if (index < 0 || index >= totalSlides) return;
    currentSlide = index;
    updateSlider();
}

function startAutoSlide() {
    if (slideInterval) clearInterval(slideInterval);
    slideInterval = setInterval(() => nextSlide(), 3000);
}

function stopAutoSlide() {
    if (slideInterval) {
        clearInterval(slideInterval);
        slideInterval = null;
    }
}

function handleSliderResize() {
    updateSlider();
}

// Уведомления
function showToast(message, type = 'success') {
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `<i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}"></i> ${message}`;
    toast.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: ${type === 'success' ? '#28a745' : '#dc3545'};
        color: white;
        padding: 12px 20px;
        border-radius: 4px;
        z-index: 2000;
        font-size: 14px;
        box-shadow: 0 2px 5px rgba(0,0,0,0.2);
        animation: fadeInUp 0.3s ease;
    `;
    
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transition = 'opacity 0.3s';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// Выход
function logout() {
    localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
    window.location.href = 'index.html';
}

// Проверка входа
function checkAuth() {
    const currentUser = localStorage.getItem(STORAGE_KEYS.CURRENT_USER);
    const publicPages = ['index.html', 'register.html'];
    const currentPage = window.location.pathname.split('/').pop();
    
    if (!currentUser && !publicPages.includes(currentPage)) {
        window.location.href = 'index.html';
        return false;
    }
    
    if (currentUser) {
        const user = JSON.parse(currentUser);
        if (user.role === 'admin' && !window.location.pathname.includes('admin.html')) {
            window.location.href = 'admin.html';
            return false;
        }
    }
    
    return true;
}

// Мобильное меню
function initMobileMenu() {
    const menuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    if (menuBtn && navLinks) {
        menuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }
}

function initEventListeners() {
    // Авторизация
    const loginForm = document.getElementById('loginForm');
    if (loginForm) loginForm.addEventListener('submit', handleLogin);
    
    // Регистрация
    const registerForm = document.getElementById('registerForm');
    if (registerForm) registerForm.addEventListener('submit', handleRegister);
    
    // Форма заявки
    const appForm = document.getElementById('applicationForm');
    if (appForm) appForm.addEventListener('submit', handleApplicationSubmit);
    
    // Кнопки выхода
    const logoutBtns = ['logoutBtn', 'logoutBtn2', 'adminLogoutBtn'];
    logoutBtns.forEach(id => {
        const btn = document.getElementById(id);
        if (btn) btn.addEventListener('click', logout);
    });
    
    const closeBtn = document.querySelector('.close');
    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    
    const submitReviewBtn = document.getElementById('submitReviewBtn');
    if (submitReviewBtn) submitReviewBtn.addEventListener('click', submitReview);
    
    window.onclick = (event) => {
        const modal = document.getElementById('reviewModal');
        if (event.target === modal) closeModal();
    };
    
    // Обновление заявок
    const refreshBtn = document.getElementById('refreshBtn');
    if (refreshBtn) refreshBtn.addEventListener('click', renderDashboardApplications);
    
    const stars = document.querySelectorAll('.stars i');
    stars.forEach(star => {
        star.addEventListener('click', () => setRating(parseInt(star.dataset.rating)));
    });
    
    const filterStatus = document.getElementById('filterStatus');
    const filterCategory = document.getElementById('filterCategory');
    const filterDate = document.getElementById('filterDate');
    const resetFilters = document.getElementById('resetFiltersBtn');
    
    if (filterStatus) {
        filterStatus.addEventListener('change', () => {
            currentPage = 1;
            renderAdminApplications();
        });
    }
    if (filterCategory) {
        filterCategory.addEventListener('change', () => {
            currentPage = 1;
            renderAdminApplications();
        });
    }
    if (filterDate) {
        filterDate.addEventListener('change', () => {
            currentPage = 1;
            renderAdminApplications();
        });
    }
    if (resetFilters) {
        resetFilters.addEventListener('click', () => {
            if (filterStatus) filterStatus.value = 'all';
            if (filterCategory) filterCategory.value = 'all';
            if (filterDate) filterDate.value = '';
            currentPage = 1;
            renderAdminApplications();
        });
    }
}

document.addEventListener('DOMContentLoaded', () => {
    initData();
    checkAuth();
    initEventListeners();
    initSlider();
    initMobileMenu();
    
    window.addEventListener('resize', handleSliderResize);
    
    if (document.getElementById('applicationsList')) {
        renderDashboardApplications();
    }
    
    if (document.getElementById('adminApplicationsList')) {
        renderAdminApplications();
    }
});

const animationStyle = document.createElement('style');
animationStyle.textContent = `
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    @keyframes fadeOut {
        from { opacity: 1; transform: translateY(0); }
        to { opacity: 0; transform: translateY(20px); }
    }
`;
document.head.appendChild(animationStyle);