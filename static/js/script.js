document.addEventListener("DOMContentLoaded", () => {

    // ==========================
    // TRANSLATIONS (RU / EN)
    // ==========================

    const TRANSLATIONS = {
        ru: {
            "nav.about": "Обо мне",
            "nav.projects": "Проекты",
            "nav.contacts": "Контакты",
            "nav.cta": "Связаться ↗",

            "hero.label": "HELLO, WORLD! I'M NIKITA.",
            "hero.title": "Создаю цифровые<br><span>решения.</span>",
            "hero.subtitle": "Превращаю идеи в работающий код.",
            "hero.description": "Привет! Я Никита — Web Developer. Изучаю программирование, создаю сайты и превращаю интересные идеи в реальные проекты.",
            "hero.btnProjects": "Мои проекты <span>↗</span>",
            "hero.btnAbout": "Узнать обо мне",
            "hero.scroll": "ЛИСТАЙТЕ ВНИЗ ↓",

            "about.label": "ОБО МНЕ",
            "about.title": "За кулисами <span>кода.</span>",
            "about.basedInLabel": "ЛОКАЦИЯ",
            "about.basedInValue": "Россия / Эстония",
            "about.greeting": "ПРИВЕТ, Я НИКИТА.",
            "about.headline": "Превращаю идеи в <span>цифровой опыт.</span>",
            "about.text": "Я начинающий Web Developer, увлечённый программированием и созданием цифровых продуктов.\n\nИзучаю Python, разрабатываю веб-приложения, экспериментирую с технологиями и постоянно совершенствую свои навыки.\n\nДля меня каждый новый проект — возможность научиться чему-то большему.",
            "about.skillsTitle": "Технологии, с которыми работаю",

            "skills.python": "Программирование",
            "skills.flask": "Веб-фреймворк",
            "skills.django": "Веб-фреймворк",
            "skills.htmlcss": "Фронтенд",
            "skills.js": "Основы",
            "skills.git": "Контроль версий",

            "projects.label": "МОИ РАБОТЫ",
            "projects.title": "Избранные <span>проекты.</span>",
            "projects.description": "Некоторые проекты, над которыми я работаю и в которых развиваю свои навыки.",
            "projects.count": "03 ПРОЕКТА",
            "projects.statusProgress": "В разработке",
            "projects.statusLive": "Веб-приложение",

            "projects.studybot.desc": "Telegram-бот для студентов, который помогает организовывать учебные задания и упрощает работу с домашними заданиями.",
            "projects.studybot.category": "Учебный ассистент",

            "projects.musicflow.desc": "Минималистичная аудиоплатформа на Flask — загружай, слушай и делись музыкой с встроенным плеером и REST API.",
            "projects.musicflow.category": "Аудиоплатформа",

            "projects.nikesDev.desc": "Персональный сайт-портфолио. Создаётся с нуля для демонстрации моих навыков, проектов и развития личного бренда.",
            "projects.nikesDev.category": "Личное портфолио",

            "contact.label": "СВЯЗАТЬСЯ",
            "contact.title": "Давайте работать<br><span>вместе.</span>",
            "contact.description": "Есть интересная идея или предложение? Буду рад познакомиться, обсудить проект и поработать вместе.",
            "contact.button": "Написать в Telegram",

            "footer.credit": "Дизайн и разработка — Никита.",
            "footer.top": "НАВЕРХ ↑",
            "footer.rights": "© 2026 NIKES.DEV. ВСЕ ПРАВА ЗАЩИЩЕНЫ.",

            "modal.featuresTitle": "Ключевые особенности",
            "modal.stackTitle": "Технологии",
            "modal.githubBtn": "GitHub профиль <span>↗</span>",
            "modal.discussBtn": "Обсудить проект"
        },
        en: {
            "nav.about": "About",
            "nav.projects": "Projects",
            "nav.contacts": "Contacts",
            "nav.cta": "Let's talk ↗",

            "hero.label": "HELLO, WORLD! I'M NIKITA.",
            "hero.title": "Building digital<br><span>experiences.</span>",
            "hero.subtitle": "Turning ideas into working code.",
            "hero.description": "Hi! I'm Nikita — a Web Developer. I study programming, build websites, and turn interesting ideas into real projects.",
            "hero.btnProjects": "My projects <span>↗</span>",
            "hero.btnAbout": "About me",
            "hero.scroll": "SCROLL TO EXPLORE ↓",

            "about.label": "ABOUT ME",
            "about.title": "Behind the <span>code.</span>",
            "about.basedInLabel": "BASED IN",
            "about.basedInValue": "Russia / Estonia",
            "about.greeting": "HELLO, I'M NIKITA.",
            "about.headline": "I turn ideas into <span>digital experiences.</span>",
            "about.text": "I'm an aspiring Web Developer passionate about programming and building digital products.\n\nI study Python, develop web applications, experiment with technologies, and continuously improve my skills.\n\nFor me, every new project is an opportunity to learn something bigger.",
            "about.skillsTitle": "Technologies I work with",

            "skills.python": "Programming",
            "skills.flask": "Web Framework",
            "skills.django": "Web Framework",
            "skills.htmlcss": "Frontend",
            "skills.js": "Basics",
            "skills.git": "Version Control",

            "projects.label": "MY WORK",
            "projects.title": "Selected <span>Projects.</span>",
            "projects.description": "Some of the projects I'm working on to grow and sharpen my development skills.",
            "projects.count": "03 PROJECTS",
            "projects.statusProgress": "In development",
            "projects.statusLive": "Web App",

            "projects.studybot.desc": "A Telegram bot for students that helps organize study tasks and simplifies managing homework.",
            "projects.studybot.category": "Educational Assistant",

            "projects.musicflow.desc": "A minimalist Flask audio platform for uploading, streaming, and sharing music with a built-in player and REST API.",
            "projects.musicflow.category": "Audio Platform",

            "projects.nikesDev.desc": "Personal portfolio website. Built from scratch to showcase my skills, projects, and personal brand.",
            "projects.nikesDev.category": "Personal Portfolio",

            "contact.label": "GET IN TOUCH",
            "contact.title": "Let's work<br><span>together.</span>",
            "contact.description": "Have an interesting idea or proposal? I'd be glad to connect, discuss your project, and work together.",
            "contact.button": "Message on Telegram",

            "footer.credit": "Designed & developed by Nikita.",
            "footer.top": "BACK TO TOP ↑",
            "footer.rights": "© 2026 NIKES.DEV. ALL RIGHTS RESERVED.",

            "modal.featuresTitle": "Key Features",
            "modal.stackTitle": "Tech Stack",
            "modal.githubBtn": "GitHub Profile <span>↗</span>",
            "modal.discussBtn": "Discuss project"
        }
    };

    const PROJECTS_DATA = {
        "studybot": {
            number: "01 / 03",
            iconClass: "icon-studybot",
            icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="7" width="18" height="12" rx="3"/><path d="M12 7V3"/><circle cx="12" cy="3" r="1" fill="currentColor" stroke="none"/><circle cx="9" cy="13" r="1.2" fill="currentColor" stroke="none"/><circle cx="15" cy="13" r="1.2" fill="currentColor" stroke="none"/><path d="M9 16.5h6"/></svg>',
            title: "StudyBot",
            statusClass: "status-progress",
            statusKey: "projects.statusProgress",
            tags: ["Python", "Telegram API", "Aiogram"],
            github: "https://github.com/Bossmylobby",
            ru: {
                category: "Учебный ассистент",
                description: "StudyBot — это Telegram-бот, созданный для студентов, чтобы держать все учебные задачи, дедлайны и домашние задания в одном месте. Бот помогает структурировать расписание и не забывать о важных сроках.",
                features: [
                    "Удобное добавление и отслеживание домашних заданий по предметам",
                    "Напоминания о приближающихся дедлайнах",
                    "Асинхронная архитектура на базе Python и Aiogram",
                    "Простой и понятный интерфейс внутри Telegram"
                ]
            },
            en: {
                category: "Educational Assistant",
                description: "StudyBot is a Telegram bot built for students to keep all study tasks, deadlines, and homework in one place. It helps structure schedules and stay on top of important due dates.",
                features: [
                    "Easy tracking and management of homework by subject",
                    "Reminders for upcoming deadlines",
                    "Asynchronous architecture powered by Python and Aiogram",
                    "Clean and intuitive interface right inside Telegram"
                ]
            }
        },
        "musicflow": {
            number: "02 / 03",
            iconClass: "icon-musicflow",
            icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>',
            title: "MusicFlow",
            statusClass: "status-live",
            statusKey: "projects.statusLive",
            tags: ["Python", "Flask", "SQLAlchemy", "REST API", "Docker"],
            github: "https://github.com/Bossmylobby",
            ru: {
                category: "Аудиоплатформа",
                description: "MusicFlow — минималистичная веб-платформа для загрузки и прослушивания музыки на Python и Flask. Включает встроенный аудиоплеер, систему аккаунтов, REST API для поиска и статистики, а также защиту от CSRF и rate-limit.",
                features: [
                    "Загрузка и стриминг треков (MP3, WAV, OGG до 50 МБ)",
                    "Встроенный аудиоплеер и статистика прослушиваний",
                    "Регистрация, вход и личный профиль (Flask-Login)",
                    "REST API (/api/songs, /api/stats, /api/genres) и защита CSRF / rate-limit"
                ]
            },
            en: {
                category: "Audio Platform",
                description: "MusicFlow is a minimalist web platform for uploading and streaming music built with Python and Flask. It includes a built-in audio player, user accounts, a REST API for search and stats, plus CSRF protection and rate limiting.",
                features: [
                    "Track upload and audio streaming (MP3, WAV, OGG up to 50 MB)",
                    "Built-in audio player and play count statistics",
                    "User registration, login, and profiles (Flask-Login)",
                    "REST API (/api/songs, /api/stats, /api/genres) with CSRF & rate limiting"
                ]
            }
        },
        "nikes-dev": {
            number: "03 / 03",
            iconClass: "icon-nikes-dev",
            icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M7 10l3 2.5L7 15"/><path d="M12 15h5"/></svg>',
            title: "NIKES.DEV",
            statusClass: "status-progress",
            statusKey: "projects.statusProgress",
            tags: ["Python", "Flask", "HTML / CSS", "JavaScript"],
            github: "https://github.com/Bossmylobby",
            ru: {
                category: "Личное портфолио",
                description: "Персональный сайт-портфолио, разработанный с нуля на Flask. Проект объединяет минималистичный тёмный дизайн, адаптивную вёрстку, мультиязычность (RU/EN) и интерактивные детали интерфейса.",
                features: [
                    "Бэкенд на Python и Flask с чистой структурой шаблонов",
                    "Полноценная локализация RU / EN с сохранением выбора",
                    "Интерактивные карточки проектов с подробным модальным окном",
                    "Адаптивный дизайн, анимации появления и кастомный курсор"
                ]
            },
            en: {
                category: "Personal Portfolio",
                description: "A personal portfolio website built from scratch with Flask. The project combines a minimalist dark aesthetic, responsive layout, full RU/EN localization, and interactive UI details.",
                features: [
                    "Python and Flask backend with clean template structure",
                    "Full RU / EN localization with persistent language preference",
                    "Interactive project cards with a detailed modal view",
                    "Responsive layout, scroll reveal animations, and custom cursor"
                ]
            }
        }
    };

    let currentLang = localStorage.getItem("nikes_lang") || "ru";
    if (!TRANSLATIONS[currentLang]) {
        currentLang = "ru";
    }

    const langButtons = document.querySelectorAll(".lang-btn");

    function applyLanguage(lang) {
        currentLang = lang;
        localStorage.setItem("nikes_lang", lang);
        document.documentElement.lang = lang;

        const dict = TRANSLATIONS[lang];

        document.querySelectorAll("[data-i18n]").forEach(el => {
            const key = el.getAttribute("data-i18n");
            if (dict[key] !== undefined) {
                el.textContent = dict[key];
            }
        });

        document.querySelectorAll("[data-i18n-html]").forEach(el => {
            const key = el.getAttribute("data-i18n-html");
            if (dict[key] !== undefined) {
                el.innerHTML = dict[key];
            }
        });

        langButtons.forEach(btn => {
            btn.classList.toggle("active", btn.dataset.lang === lang);
        });

        // Update mobile menu aria-label if closed
        if (!navigation.classList.contains("active")) {
            menuToggle.setAttribute("aria-label", lang === "ru" ? "Открыть меню" : "Open menu");
        } else {
            menuToggle.setAttribute("aria-label", lang === "ru" ? "Закрыть меню" : "Close menu");
        }

        // Refresh modal content if open
        if (activeProjectId && projectModal.classList.contains("open")) {
            renderModalContent(activeProjectId);
        }
    }

    langButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            const selectedLang = btn.dataset.lang;
            if (selectedLang !== currentLang) {
                applyLanguage(selectedLang);
            }
        });
    });

    // ==========================
    // MOBILE MENU
    // ==========================

    const menuToggle = document.getElementById("menuToggle");
    const navigation = document.getElementById("navigation");

    function closeMenu() {
        menuToggle.classList.remove("active");
        navigation.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", currentLang === "ru" ? "Открыть меню" : "Open menu");
    }

    menuToggle.addEventListener("click", () => {
        const isOpen = navigation.classList.toggle("active");
        menuToggle.classList.toggle("active", isOpen);
        menuToggle.setAttribute("aria-expanded", String(isOpen));
        menuToggle.setAttribute(
            "aria-label",
            isOpen
                ? (currentLang === "ru" ? "Закрыть меню" : "Close menu")
                : (currentLang === "ru" ? "Открыть меню" : "Open menu")
        );
    });

    navigation.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", closeMenu);
    });

    // ==========================
    // PROJECT DETAILS MODAL
    // ==========================

    const projectModal = document.getElementById("projectModal");
    const modalClose = document.getElementById("modalClose");
    const modalNumber = document.getElementById("modalNumber");
    const modalStatus = document.getElementById("modalStatus");
    const modalIcon = document.getElementById("modalIcon");
    const modalTitle = document.getElementById("modalTitle");
    const modalCategory = document.getElementById("modalCategory");
    const modalDescription = document.getElementById("modalDescription");
    const modalFeatures = document.getElementById("modalFeatures");
    const modalTags = document.getElementById("modalTags");
    const modalGithubBtn = document.getElementById("modalGithubBtn");
    const modalContactBtn = document.getElementById("modalContactBtn");

    let activeProjectId = null;

    function renderModalContent(projectId) {
        const project = PROJECTS_DATA[projectId];
        if (!project) return;

        const localized = project[currentLang];
        const dict = TRANSLATIONS[currentLang];

        modalNumber.textContent = project.number;
        modalStatus.textContent = dict[project.statusKey] || "";
        modalStatus.className = `project-status ${project.statusClass}`;
        modalIcon.className = `project-icon modal-icon ${project.iconClass || ""}`;
        modalIcon.innerHTML = project.icon;
        modalTitle.textContent = project.title;
        modalCategory.textContent = localized.category;
        modalDescription.textContent = localized.description;
        modalGithubBtn.href = project.github;

        modalFeatures.innerHTML = "";
        localized.features.forEach(feature => {
            const li = document.createElement("li");
            li.textContent = feature;
            modalFeatures.appendChild(li);
        });

        modalTags.innerHTML = "";
        project.tags.forEach(tag => {
            const span = document.createElement("span");
            span.textContent = tag;
            modalTags.appendChild(span);
        });
    }

    function openProjectModal(projectId) {
        if (!PROJECTS_DATA[projectId]) return;
        activeProjectId = projectId;
        renderModalContent(projectId);
        projectModal.classList.add("open");
        projectModal.setAttribute("aria-hidden", "false");
        document.body.classList.add("modal-open");
    }

    function closeProjectModal() {
        projectModal.classList.remove("open");
        projectModal.setAttribute("aria-hidden", "true");
        document.body.classList.remove("modal-open");
        activeProjectId = null;
    }

    document.querySelectorAll(".project-card[data-project]").forEach(card => {
        card.addEventListener("click", () => {
            openProjectModal(card.dataset.project);
        });

        card.addEventListener("keydown", event => {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                openProjectModal(card.dataset.project);
            }
        });
    });

    modalClose.addEventListener("click", closeProjectModal);
    modalContactBtn.addEventListener("click", closeProjectModal);

    projectModal.addEventListener("click", event => {
        if (event.target === projectModal) {
            closeProjectModal();
        }
    });

    document.addEventListener("keydown", event => {
        if (event.key === "Escape") {
            closeMenu();
            closeProjectModal();
        }
    });

    // ==========================
    // VISUAL EFFECTS
    // ==========================

    // 1. Scroll progress bar & sticky header state
    const scrollProgress = document.getElementById("scrollProgress");
    const header = document.getElementById("header");

    function updateScrollUI() {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

        if (scrollProgress) {
            scrollProgress.style.width = `${progress}%`;
        }
        if (header) {
            header.classList.toggle("scrolled", scrollTop > 20);
        }
    }

    window.addEventListener("scroll", updateScrollUI, { passive: true });
    updateScrollUI();

    // 2. Active navigation link highlight
    const sections = document.querySelectorAll("section[id]");
    const navLinks = navigation.querySelectorAll("a[href^='#']");

    const sectionObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute("id");
                navLinks.forEach(link => {
                    link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
                });
            }
        });
    }, {
        rootMargin: "-40% 0px -50% 0px"
    });

    sections.forEach(section => sectionObserver.observe(section));

    // 3. Project card cursor spotlight
    document.querySelectorAll(".project-card").forEach(card => {
        card.addEventListener("mousemove", event => {
            const rect = card.getBoundingClientRect();
            const x = event.clientX - rect.left;
            const y = event.clientY - rect.top;
            card.style.setProperty("--mouse-x", `${x}px`);
            card.style.setProperty("--mouse-y", `${y}px`);
        });
    });

    // 4. Custom cursor (desktop fine pointer only)
    const cursorDot = document.getElementById("cursorDot");
    const cursorOutline = document.getElementById("cursorOutline");
    const hasFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    if (hasFinePointer && cursorDot && cursorOutline) {
        let mouseX = 0;
        let mouseY = 0;
        let outlineX = 0;
        let outlineY = 0;
        let cursorVisible = false;

        document.addEventListener("mousemove", event => {
            mouseX = event.clientX;
            mouseY = event.clientY;

            cursorDot.style.left = `${mouseX}px`;
            cursorDot.style.top = `${mouseY}px`;

            if (!cursorVisible) {
                cursorVisible = true;
                outlineX = mouseX;
                outlineY = mouseY;
                cursorDot.classList.add("visible");
                cursorOutline.classList.add("visible");
            }
        });

        document.addEventListener("mouseleave", () => {
            cursorVisible = false;
            cursorDot.classList.remove("visible");
            cursorOutline.classList.remove("visible");
        });

        function animateCursor() {
            outlineX += (mouseX - outlineX) * 0.16;
            outlineY += (mouseY - outlineY) * 0.16;
            cursorOutline.style.left = `${outlineX}px`;
            cursorOutline.style.top = `${outlineY}px`;
            requestAnimationFrame(animateCursor);
        }
        requestAnimationFrame(animateCursor);

        const interactiveSelectors = "a, button, .project-card, .skill-item, .about-image";
        document.querySelectorAll(interactiveSelectors).forEach(el => {
            el.addEventListener("mouseenter", () => cursorOutline.classList.add("hovering"));
            el.addEventListener("mouseleave", () => cursorOutline.classList.remove("hovering"));
        });
    }

    // ==========================
    // SCROLL REVEAL ANIMATIONS
    // ==========================

    const animatedElements = document.querySelectorAll(
        ".section-heading, " +
        ".project-card, " +
        ".about-visual, " +
        ".about-content, " +
        ".contact-content, " +
        ".contact-socials"
    );

    animatedElements.forEach(element => {
        element.classList.add("reveal");
    });

    document.querySelectorAll(".project-card").forEach((card, index) => {
        card.style.transitionDelay = `${index * 0.08}s`;
    });

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.12
    });

    animatedElements.forEach(element => {
        revealObserver.observe(element);
    });

    // Initialize default or saved language
    applyLanguage(currentLang);

    console.log("NIKES.DEV is ready!");

});
