/* ===== МОДУЛЬ РЕНДЕРИНГА ===== */

// Рендер проектов
function renderProjects() {
    const filteredProjects = filterProjects ? filterProjects() : projectsData;
    const portfolioGrid = document.getElementById('portfolio-grid');
    const emptyState = document.getElementById('empty-state');
    
    if (!portfolioGrid) return;
    
    portfolioGrid.innerHTML = '';
    
    if (filteredProjects.length === 0) {
        // Показываем состояние "пусто"
        if (emptyState) {
            emptyState.classList.add('show');
        }
    } else {
        // Скрываем состояние "пусто"
        if (emptyState) {
            emptyState.classList.remove('show');
        }
        
        // Рендерим карточки проектов
        filteredProjects.forEach((project, index) => {
            const projectCard = createProjectCard(project, index);
            portfolioGrid.appendChild(projectCard);
        });
    }
    
    // Обновляем статистику
    if (updateStats) {
        updateStats(filteredProjects.length, projectsData.length);
    }
    
    // Обновляем статус фильтров
    if (updateFilterStatus) {
        updateFilterStatus();
    }
}

// Создание карточки проекта
function createProjectCard(project, index) {
    const card = document.createElement('div');
    card.className = 'project-card fade-in';
    card.dataset.id = project.id;
    card.dataset.complexity = project.complexity;
    
    // Задержка анимации
    card.style.animationDelay = `${index * 0.1}s`;
    
    const complexityText = getComplexityText ? getComplexityText(project.complexity) : project.complexity;
    const complexityClass = project.complexity;
    
    card.innerHTML = `
        <div class="project-image">
            <img src="${project.image}" alt="${project.title}" loading="lazy">
            <div class="project-overlay">
                <div class="project-preview">
                    <span>Наведите для просмотра деталей</span>
                </div>
            </div>
        </div>
        <div class="project-content">
            <div class="project-header">
                <div>
                    <h3 class="project-title">${project.title}</h3>
                    <div class="project-year">${project.year}</div>
                </div>
                <span class="project-complexity ${complexityClass}">${complexityText}</span>
            </div>
            <p class="project-description">${project.description}</p>
            <div class="project-technologies">
                ${project.technologies.map(tech => 
                    `<span class="technology-tag" data-tech="${tech}">${tech}</span>`
                ).join('')}
            </div>
            <div class="project-footer">
                <div class="project-links">
                    <a href="${project.demoLink}" class="project-link demo-link" target="_blank" rel="noopener noreferrer">
                        <i class="fas fa-external-link-alt"></i> Демо
                    </a>
                    <a href="${project.detailsLink}" class="project-link details-link">
                        <i class="fas fa-info-circle"></i> Подробнее
                    </a>
                </div>
            </div>
        </div>
    `;
    
    // Добавляем обработчики для тегов технологий
    const techTags = card.querySelectorAll('.technology-tag');
    techTags.forEach(tag => {
        tag.addEventListener('click', (e) => {
            e.stopPropagation();
            const tech = tag.dataset.tech;
            if (toggleTechnologyFilter) {
                toggleTechnologyFilter(tech);
                if (window.onFilterChange) {
                    window.onFilterChange();
                }
            }
        });
    });
    
    return card;
}

// Инициализация рендеринга
function initRender() {
    // Обработчик изменения фильтров
    window.onFilterChange = renderProjects;
    
    // Первоначальный рендер
    renderProjects();
}