/* ===== МОДУЛЬ ДЛЯ РАБОТЫ С LOCALSTORAGE ===== */

const StorageManager = {
    // Ключ для хранения состояния
    STORAGE_KEY: 'creativePortfolioFilterState',
    
    // Состояние по умолчанию
    defaultState: {
        selectedTechnologies: [],
        selectedComplexity: "all",
        sortBy: "default"
    },
    
    // Загрузка состояния
    loadState() {
        try {
            const savedState = localStorage.getItem(this.STORAGE_KEY);
            if (savedState) {
                const parsedState = JSON.parse(savedState);
                return { ...this.defaultState, ...parsedState };
            }
        } catch (error) {
            console.error('Ошибка при загрузке состояния:', error);
        }
        return { ...this.defaultState };
    },
    
    // Сохранение состояния
    saveState(state) {
        try {
            localStorage.setItem(this.STORAGE_KEY, JSON.stringify(state));
            return true;
        } catch (error) {
            console.error('Ошибка при сохранении состояния:', error);
            return false;
        }
    },
    
    // Очистка хранилища
    clearStorage() {
        try {
            localStorage.removeItem(this.STORAGE_KEY);
            return true;
        } catch (error) {
            console.error('Ошибка при очистке хранилища:', error);
            return false;
        }
    },
    
    // Проверка доступности
    isAvailable() {
        try {
            const testKey = '__test__';
            localStorage.setItem(testKey, testKey);
            localStorage.removeItem(testKey);
            return true;
        } catch (error) {
            return false;
        }
    }
};