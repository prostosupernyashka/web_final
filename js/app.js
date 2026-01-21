/* ===== ГЛАВНЫЙ ФАЙЛ ПРИЛОЖЕНИЯ ===== */

// Основная функция инициализации
function initPortfolioApp() {
    // 1. Загружаем состояние из LocalStorage
    const savedState = StorageManager ? StorageManager.loadState() : {
        selectedTechnologies: [],
        selectedComplexity: "all",
        sortBy: "default"
    };
    
    // 2. Устанавливаем начальное состояние фильтров
    if (setFilterState) {
        setFilterState(savedState);
    }
    
    // 3. Устанавливаем сортировку
    const sortSelect = document.getElementById('sort-projects');
    if (sortSelect) {
        sortSelect.value = savedState.sortBy || "default";
    }
    
    // 4. Инициализируем рендеринг
    if (initRender) {
        initRender();
    }
    
    // 5. Инициализируем анимации (ВАЖНО: вызываем правильную функцию!)
    if (typeof initAllAnimations === 'function') {
        initAllAnimations();
    } else if (typeof initAnimations === 'function') {
        initAnimations(); // старая версия для совместимости
    }
    
    // 6. Настраиваем обработчики событий
    setupEventListeners();
    
    // 7. Проверяем доступность LocalStorage
    if (StorageManager && !StorageManager.isAvailable()) {
        console.warn('LocalStorage недоступен. Настройки не будут сохранены.');
        if (showNotification) {
            showNotification('LocalStorage недоступен. Настройки не будут сохранены.', 'warning');
        }
    }
}

// Настройка обработчиков событий
function setupEventListeners() {
    // Сброс фильтров
    const resetFiltersBtn = document.getElementById('reset-filters');
    const resetFromEmptyBtn = document.getElementById('reset-from-empty');
    
    if (resetFiltersBtn) {
        resetFiltersBtn.addEventListener('click', handleResetFilters);
    }
    
    if (resetFromEmptyBtn) {
        resetFromEmptyBtn.addEventListener('click', handleResetFilters);
    }
    
    // Очистка хранилища
    const clearStorageBtn = document.getElementById('clear-storage');
    if (clearStorageBtn) {
        clearStorageBtn.addEventListener('click', handleClearStorage);
    }
    
    // Экспорт фильтров
    const exportFiltersBtn = document.getElementById('export-filters');
    if (exportFiltersBtn) {
        exportFiltersBtn.addEventListener('click', handleExportFilters);
    }
    
    // Сортировка
    const sortSelect = document.getElementById('sort-projects');
    if (sortSelect) {
        sortSelect.addEventListener('change', handleSortChange);
    }
}

// Обработчик сброса фильтров
function handleResetFilters() {
    if (resetFilters) {
        resetFilters();
    }
    
    // Сохраняем состояние
    if (StorageManager) {
        StorageManager.saveState({
            selectedTechnologies: [],
            selectedComplexity: "all",
            sortBy: "default"
        });
    }
    
    // Вызываем рендер
    if (window.onFilterChange) {
        window.onFilterChange();
    }
    
    // Показываем уведомление
    if (showNotification) {
        showNotification('Фильтры сброшены', 'success');
    }
}

// Обработчик очистки хранилища
function handleClearStorage() {
    if (StorageManager && StorageManager.clearStorage()) {
        handleResetFilters();
        if (showNotification) {
            showNotification('LocalStorage очищен', 'success');
        }
    } else if (showNotification) {
        showNotification('Ошибка при очистке LocalStorage', 'error');
    }
}

// Обработчик экспорта фильтров
function handleExportFilters() {
    if (exportFilters) {
        const success = exportFilters();
        if (success && showNotification) {
            showNotification('Настройки фильтров экспортированы', 'success');
        }
    }
}

// Обработчик изменения сортировки
function handleSortChange(e) {
    if (setSortFilter) {
        setSortFilter(e.target.value);
    }
    
    // Сохраняем состояние
    const state = getFilterState ? getFilterState() : {
        selectedTechnologies: [],
        selectedComplexity: "all",
        sortBy: "default"
    };
    
    if (StorageManager) {
        StorageManager.saveState(state);
    }
    
    // Вызываем рендер
    if (window.onFilterChange) {
        window.onFilterChange();
    }
}

// Сохранение состояния при изменении фильтров
function saveFilterState() {
    const state = getFilterState ? getFilterState() : {
        selectedTechnologies: [],
        selectedComplexity: "all",
        sortBy: "default"
    };
    
    if (StorageManager) {
        StorageManager.saveState(state);
    }
}

// Переопределяем глобальный обработчик изменения фильтров
const originalOnFilterChange = window.onFilterChange;
window.onFilterChange = function() {
    // Сохраняем состояние
    saveFilterState();
    
    // Вызываем оригинальный обработчик, если он существует
    if (originalOnFilterChange) {
        originalOnFilterChange();
    }
};

// Инициализация приложения при загрузке DOM
document.addEventListener('DOMContentLoaded', initPortfolioApp);