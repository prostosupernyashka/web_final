/* ===== МОДУЛЬ ФИЛЬТРАЦИИ ===== */

// Состояние фильтров
const filterState = {
    selectedTechnologies: [],
    selectedComplexity: "all",
    sortBy: "default"
};

// Функция для обновления фильтров по технологиям
function updateTechnologyFilters(container) {
    if (!container) return;
    
    container.innerHTML = '';
    
    allTechnologies.forEach(tech => {
        const isActive = filterState.selectedTechnologies.includes(tech);
        const button = document.createElement('button');
        button.className = `filter-btn ${isActive ? 'active' : ''}`;
        button.dataset.technology = tech;
        button.innerHTML = `
            <i class="fas fa-${getTechIcon(tech)}"></i>
            ${tech}
        `;
        
        button.addEventListener('click', () => {
            toggleTechnologyFilter(tech);
            if (window.onFilterChange) {
                window.onFilterChange();
            }
        });
        
        container.appendChild(button);
    });
}

// Функция для обновления фильтров по сложности
function updateComplexityFilters(container) {
    if (!container) return;
    
    container.innerHTML = '';
    
    complexityLevels.forEach(level => {
        const isActive = filterState.selectedComplexity === level.id;
        const button = document.createElement('button');
        button.className = `filter-btn ${isActive ? 'active' : ''}`;
        button.dataset.complexity = level.id;
        button.innerHTML = `
            <i class="fas fa-${level.icon}"></i>
            ${level.name}
        `;
        
        button.addEventListener('click', () => {
            setComplexityFilter(level.id);
            if (window.onFilterChange) {
                window.onFilterChange();
            }
        });
        
        container.appendChild(button);
    });
}

// Переключение фильтра по технологии
function toggleTechnologyFilter(technology) {
    const index = filterState.selectedTechnologies.indexOf(technology);
    
    if (index === -1) {
        filterState.selectedTechnologies.push(technology);
    } else {
        filterState.selectedTechnologies.splice(index, 1);
    }
    
    // Обновляем UI фильтров
    const techContainer = document.getElementById('technology-filters');
    if (techContainer) {
        updateTechnologyFilters(techContainer);
    }
    
    return filterState.selectedTechnologies;
}

// Установка фильтра по сложности
function setComplexityFilter(complexity) {
    filterState.selectedComplexity = complexity;
    
    // Обновляем UI фильтров
    const complexityContainer = document.getElementById('complexity-filters');
    if (complexityContainer) {
        updateComplexityFilters(complexityContainer);
    }
    
    return filterState.selectedComplexity;
}

// Установка сортировки
function setSortFilter(sortBy) {
    filterState.sortBy = sortBy;
    return filterState.sortBy;
}

// Сброс всех фильтров
function resetFilters() {
    filterState.selectedTechnologies = [];
    filterState.selectedComplexity = "all";
    filterState.sortBy = "default";
    
    // Сбрасываем сортировку в select
    const sortSelect = document.getElementById('sort-projects');
    if (sortSelect) {
        sortSelect.value = "default";
    }
    
    // Обновляем UI фильтров
    const techContainer = document.getElementById('technology-filters');
    const complexityContainer = document.getElementById('complexity-filters');
    
    if (techContainer) updateTechnologyFilters(techContainer);
    if (complexityContainer) updateComplexityFilters(complexityContainer);
    
    return filterState;
}

// Фильтрация проектов
function filterProjects() {
    let filteredProjects = projectsData.filter(project => {
        // Фильтрация по технологиям
        if (filterState.selectedTechnologies.length > 0) {
            const hasSelectedTech = filterState.selectedTechnologies.some(tech => 
                project.technologies.includes(tech)
            );
            if (!hasSelectedTech) return false;
        }
        
        // Фильтрация по сложности
        if (filterState.selectedComplexity !== "all" && project.complexity !== filterState.selectedComplexity) {
            return false;
        }
        
        return true;
    });
    
    // Сортировка проектов
    filteredProjects = sortProjects(filteredProjects);
    
    return filteredProjects;
}

// Сортировка проектов
function sortProjects(projects) {
    const sortedProjects = [...projects];
    
    switch (filterState.sortBy) {
        case 'complexity':
            const complexityOrder = { intermediate: 1, advanced: 2 };
            sortedProjects.sort((a, b) => complexityOrder[a.complexity] - complexityOrder[b.complexity]);
            break;
            
        case 'name':
            sortedProjects.sort((a, b) => a.title.localeCompare(b.title));
            break;
            
        case 'year':
            sortedProjects.sort((a, b) => b.year.localeCompare(a.year));
            break;
            
        default:
            // По умолчанию - без сортировки
            break;
    }
    
    return sortedProjects;
}

// Получение текущего состояния фильтров
function getFilterState() {
    return { ...filterState };
}

// Установка состояния фильтров
function setFilterState(newState) {
    filterState.selectedTechnologies = newState.selectedTechnologies || [];
    filterState.selectedComplexity = newState.selectedComplexity || "all";
    filterState.sortBy = newState.sortBy || "default";
    
    // Обновляем UI
    const techContainer = document.getElementById('technology-filters');
    const complexityContainer = document.getElementById('complexity-filters');
    const sortSelect = document.getElementById('sort-projects');
    
    if (techContainer) updateTechnologyFilters(techContainer);
    if (complexityContainer) updateComplexityFilters(complexityContainer);
    if (sortSelect) sortSelect.value = filterState.sortBy;
}