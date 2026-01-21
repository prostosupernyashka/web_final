/* ===== АНИМАЦИИ ===== */

/* ===== АНИМАЦИИ ===== */

// Инициализация кастомного курсора
function initCustomCursor() {
    const cursor = document.querySelector('.custom-cursor');
    
    if (!cursor) {
        console.warn('Элемент .custom-cursor не найден');
        return;
    }
    
    // Показываем курсор только на десктопе
    if ('ontouchstart' in window || navigator.maxTouchPoints) {
        cursor.style.display = 'none';
        return;
    }
    
    cursor.style.display = 'block';
    cursor.style.left = '50%';
    cursor.style.top = '50%';
    
    // Обработчик движения мыши
    function handleMouseMove(e) {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
    }
    
    // Обработчик нажатия мыши
    function handleMouseDown() {
        cursor.classList.add('clicked');
    }
    
    // Обработчик отпускания мыши
    function handleMouseUp() {
        cursor.classList.remove('clicked');
    }
    
    // Добавляем обработчики
    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mousedown', handleMouseDown);
    document.addEventListener('mouseup', handleMouseUp);
    
    // Эффект при наведении на интерактивные элементы
    const interactiveElements = document.querySelectorAll('a, button, .filter-btn, .project-card, .project-link, .technology-tag');
    
    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.classList.add('hovered');
        });
        
        el.addEventListener('mouseleave', () => {
            cursor.classList.remove('hovered');
        });
    });
    
    // Скрыть системный курсор на всей странице
    document.body.style.cursor = 'none';
}

// Инициализация всех анимаций
function initAnimations() {
    initCustomCursor();
    // Другие анимации...
}
// Плавный скролл
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Анимация при скролле
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
            }
        });
    }, observerOptions);
    
    // Наблюдаем за элементами с классом .animate-on-scroll
    document.querySelectorAll('.animate-on-scroll').forEach(element => {
        observer.observe(element);
    });
}

// Анимация ховера на карточках
function initCardHoverEffects() {
    document.addEventListener('mouseover', (e) => {
        const card = e.target.closest('.project-card');
        if (card) {
            card.classList.add('hovered');
        }
    });
    
    document.addEventListener('mouseout', (e) => {
        const card = e.target.closest('.project-card');
        if (card) {
            card.classList.remove('hovered');
        }
    });
}

// Инициализация всех анимаций
function initAllAnimations() {
    initCustomCursor();
    initSmoothScroll();
    initScrollAnimations();
    initCardHoverEffects();
}

// Добавляем курсору начальную позицию в CSS
document.addEventListener('DOMContentLoaded', function() {
    // Создаем стили для курсора, если их нет
    if (!document.querySelector('#cursor-styles')) {
        const style = document.createElement('style');
        style.id = 'cursor-styles';
        style.textContent = `
            .custom-cursor {
                position: fixed;
                width: 20px;
                height: 20px;
                border-radius: 50%;
                background: var(--primary-light);
                pointer-events: none;
                z-index: 9999;
                mix-blend-mode: difference;
                transition: transform 0.2s ease;
                left: 50%;
                top: 50%;
                transform: translate(-50%, -50%);
            }
        `;
        document.head.appendChild(style);
    }
});