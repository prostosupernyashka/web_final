/* ===== UI КОМПОНЕНТЫ И УТИЛИТЫ ===== */

// Показать уведомление
function showNotification(message, type = 'info') {
    // Удаляем старое уведомление
    const oldNotification = document.querySelector('.notification');
    if (oldNotification) {
        oldNotification.remove();
    }
    
    // Создаем новое уведомление
    const notification = document.createElement('div');
    notification.className = 'notification';
    
    // Иконка в зависимости от типа
    const iconMap = {
        'success': 'check-circle',
        'warning': 'exclamation-circle',
        'error': 'times-circle',
        'info': 'info-circle'
    };
    
    notification.innerHTML = `
        <i class="fas fa-${iconMap[type] || 'info-circle'}"></i>
        <span>${message}</span>
    `;
    
    // Стили
    notification.style.cssText = `
        position: fixed;
        top: 30px;
        right: 30px;
        background: ${getNotificationColor(type)};
        color: white;
        padding: 15px 25px;
        border-radius: 12px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
        z-index: 1000;
        animation: fadeIn 0.3s ease;
        font-weight: 500;
        display: flex;
        align-items: center;
        gap: 10px;
        max-width: 400px;
    `;
    
    document.body.appendChild(notification);
    
    // Автоматическое удаление
    setTimeout(() => {
        notification.style.animation = 'fadeOut 0.3s ease forwards';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
    
    // Добавляем стили для анимации, если их нет
    if (!document.querySelector('#notification-styles')) {
        const style = document.createElement('style');
        style.id = 'notification-styles';
        style.textContent = `
            @keyframes fadeOut {
                from { opacity: 1; transform: translateY(0); }
                to { opacity: 0; transform: translateY(-20px); }
            }
        `;
        document.head.appendChild(style);
    }
}

// Цвет уведомления
function getNotificationColor(type) {
    const colors = {
        'info': '#3a86ff',
        'success': '#10B981',
        'warning': '#F59E0B',
        'error': '#EF4444'
    };
    return colors[type] || colors.info;
}

// Обновление статистики
function updateStats(visibleCount, totalCount) {
    const visibleCountEl = document.getElementById('visible-count');
    const totalCountEl = document.getElementById('total-count');
    
    if (visibleCountEl) {
        visibleCountEl.textContent = visibleCount;
    }
    if (totalCountEl) {
        totalCountEl.textContent = totalCount;
    }
}

// Обновление статуса фильтров
function updateFilterStatus() {
    const filterStatusEl = document.getElementById('filter-status');
    if (!filterStatusEl) return;
    
    const state = getFilterState ? getFilterState() : { selectedTechnologies: [], selectedComplexity: "all" };
    
    let status = 'Все фильтры сброшены';
    
    if (state.selectedTechnologies.length > 0 || state.selectedComplexity !== 'all') {
        const techCount = state.selectedTechnologies.length;
        const complexityText = getComplexityText ? getComplexityText(state.selectedComplexity) : state.selectedComplexity;
        
        if (techCount > 0 && complexityText) {
            status = `${techCount} технологий, сложность: ${complexityText}`;
        } else if (techCount > 0) {
            status = `${techCount} ${getTechnologyWord(techCount)}`;
        } else if (complexityText) {
            status = `Сложность: ${complexityText}`;
        }
    }
    
    filterStatusEl.textContent = status;
}

// Правильная форма слова "технология"
function getTechnologyWord(count) {
    if (count % 10 === 1 && count % 100 !== 11) return 'технология';
    if (count % 10 >= 2 && count % 10 <= 4 && (count % 100 < 10 || count % 100 >= 20)) return 'технологии';
    return 'технологий';
}

// Экспорт настроек фильтров
function exportFilters() {
    const state = getFilterState ? getFilterState() : { selectedTechnologies: [], selectedComplexity: "all", sortBy: "default" };
    
    const filtersData = {
        selectedTechnologies: state.selectedTechnologies,
        selectedComplexity: state.selectedComplexity,
        sortBy: state.sortBy,
        exportDate: new Date().toISOString()
    };
    
    const dataStr = JSON.stringify(filtersData, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,' + encodeURIComponent(dataStr);
    
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', 'portfolio-filters.json');
    linkElement.click();
    
    return true;
}