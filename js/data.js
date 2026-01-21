/* ===== ДАННЫЕ ПРОЕКТОВ ===== */

// Массив проектов
const projectsData = [
    {
        id: 1,
        title: "Векторное изображение",
        description: "Векторное изображение, созданное с помощью наброска в Procreate и затем переведенное в вектор в Illustrator",
        technologies: ["Procreate", "Adobe Illlustrator"],
        complexity: "advanced",
        year: "2026",
        image: "assets/devushka.png",
        demoLink: "#",
        detailsLink: "#",
        tags: ["digital-art", "abstract"]
    },
    {
        id: 2,
        title: "Трехмерная локация",
        description: "Стилизованная визуализация локации для игры",
        technologies: ["Blender"],
        complexity: "advanced",
        year: "2025",
        image: "assets/render_ng.png",
        demoLink: "#",
        detailsLink: "#",
        tags: ["3d", "architecture", "visualization"]
    },
    {
        id: 3,
        title: "Цифровой портрет",
        description: "Художественный портрет, созданный в Procreate с использованием техники цифровой живописи.",
        technologies: ["Procreate", "Photoshop", "Digital Painting"],
        complexity: "intermediate",
        year: "2024",
        image: "assets/portret.jpg",
        demoLink: "#",
        detailsLink: "#",
        tags: ["digital-painting", "portrait", "art"]
    },
    {
        id: 4,
        title: "Интерактивная анимация UI",
        description: "Динамическая анимация пользовательского интерфейса для мобильного приложения.",
        technologies: ["After Effects", "Figma"],
        complexity: "intermediate",
        year: "2025",
        image: "assets/ani.png",
        demoLink: "#",
        detailsLink: "#",
        tags: ["ui", "animation", "motion-design"]
    },
    {
        id: 5,
        title: "Скульптинг персонажа",
        description: "Высокополигональный 3D-персонаж, созданный с помощью цифрового скульптинга.",
        technologies: ["Blender"],
        complexity: "advanced",
        year: "2024",
        image: "assets/3d.png",
        demoLink: "#",
        detailsLink: "#",
        tags: ["3d", "character", "sculpting"]
    },
    {
        id: 6,
        title: "3D-персонажи в игровом пространстве",
        description: "3D-персонажи в игровом пространстве.",
        technologies: ["Blender"],
        complexity: "advanced",
        year: "2025",
        image: "assets/диалог.png",
        demoLink: "#",
        detailsLink: "#",
        tags: ["3D", "Blender", "Game"]
    },
    {
        id: 7,
        title: "Концепт-арт",
        description: "Концепт-арт персонажа ждя компьютерной игры.",
        technologies: ["Procreate", "Photoshop","Digital Painting"],
        complexity: "intermediate",
        year: "2023",
        image: "assets/concept.png",
        demoLink: "#",
        detailsLink: "#",
        tags: ["illustration", "branding", "graphic-design"]
    },
    {
        id: 8,
        title: "Иллюстрация на заказ",
        description: "Иллюстрация, созданная на заказ.",
        technologies: ["Procrate", "Digital Painting"],
        complexity: "intermediate",
        year: "2023",
        image: "assets/Иллюстрация.jpg",
        demoLink: "#",
        detailsLink: "#",
        tags: ["ar", "instagram", "filter"]
    }
];

// Все доступные технологии
const allTechnologies = [...new Set(projectsData.flatMap(project => project.technologies))].sort();

// Уровни сложности
const complexityLevels = [
    { id: "all", name: "Все уровни", icon: "star" },
    { id: "intermediate", name: "Средний", icon: "rocket" },
    { id: "advanced", name: "Продвинутый", icon: "crown" }
];

// Карта иконок для технологий
const techIcons = {
    'Photoshop': 'palette',
    'After Effects': 'film',
    'Blender': 'cube',
    'Procreate': 'tablet-alt',
    'Digital Painting': 'brush',
    'Figma': 'figma',
    'Blender': 'sculpture',
    'Illustrator': 'pen-nib',
};

// Функция для получения иконки технологии
function getTechIcon(tech) {
    return techIcons[tech] || 'cog';
}

// Функция для получения текста сложности
function getComplexityText(complexity) {
    const textMap = {
        'intermediate': 'Средний',
        'advanced': 'Продвинутый'
    };
    return textMap[complexity] || 'Неизвестно';
}