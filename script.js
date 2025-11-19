// Навигация по вкладкам
document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('.nav-link');
    const tabContents = document.querySelectorAll('.tab-content');
    
    // Инициализация анимаций при загрузке страницы
    animateElements();
    
    // Добавляем анимацию пульсации для логотипа
    const logoIcon = document.querySelector('.logo-icon');
    setInterval(() => {
        logoIcon.classList.toggle('pulse');
    }, 3000);
    
    // Обработчики событий для навигационных ссылок
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            switchTab(this);
        });
    });
    
    function switchTab(clickedLink) {
        // Убираем активный класс у всех ссылок и вкладок
        navLinks.forEach(item => item.classList.remove('active'));
        tabContents.forEach(item => item.classList.remove('active'));
        
        // Добавляем активный класс текущей ссылке
        clickedLink.classList.add('active');
        
        // Показываем соответствующую вкладку
        const tabId = clickedLink.getAttribute('data-tab');
        document.getElementById(tabId).classList.add('active');
        
        // Запускаем анимации для элементов на активной вкладке
        setTimeout(animateElements, 100);
    }
    
    // Функция для анимации элементов с классом fade-in
    function animateElements() {
        const fadeElements = document.querySelectorAll('.fade-in');
        fadeElements.forEach((element, index) => {
            element.classList.remove('visible');
            // Небольшая задержка для последовательного появления
            setTimeout(() => {
                element.classList.add('visible');
            }, index * 100); // Задержка увеличивается для каждого элемента
        });
    }
    
    // Добавляем обработчики для карточек с дополнительными эффектами
    const cards = document.querySelectorAll('.card, .type-card, .factory-item');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = this.classList.contains('factory-item') 
                ? 'translateX(5px)' 
                : 'translateY(-5px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
    
    // Плавная прокрутка к верху страницы при переключении вкладок
    function scrollToTop() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    }
    
    // Добавляем плавную прокрутку при переключении вкладок
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            setTimeout(scrollToTop, 300);
        });
    });
    
    // Добавляем эффект параллакса для шапки при скролле
    window.addEventListener('scroll', function() {
        const header = document.querySelector('header');
        const scrolled = window.pageYOffset;
        const rate = scrolled * -0.5;
        header.style.transform = `translateY(${rate}px)`;
    });
});