(function () {
    const burger = document.querySelector('.burger');
    const nav = document.getElementById('main-nav');
    const overlay = document.querySelector('.nav-overlay');
    if (!burger || !nav) return;

    const firstLink = nav.querySelector('a');

    function openMenu() {
        burger.setAttribute('aria-expanded', 'true');
        burger.setAttribute('aria-label', 'Закрыть меню');
        nav.hidden = false;
        nav.classList.add('is-open');
        if (overlay) {
            overlay.hidden = false;
            overlay.classList.add('is-visible');
        }
        document.body.classList.add('menu-open');
        if (firstLink) firstLink.focus();
    }

    function closeMenu() {
        burger.setAttribute('aria-expanded', 'false');
        burger.setAttribute('aria-label', 'Открыть меню');
        nav.classList.remove('is-open');
        if (overlay) {
            overlay.classList.remove('is-visible');
            overlay.hidden = true;
        }
        document.body.classList.remove('menu-open');
        // небольшая задержка, чтобы анимация успела
        setTimeout(() => { nav.hidden = true; }, 250);
        burger.focus();
    }

    function toggleMenu() {
        const isOpen = burger.getAttribute('aria-expanded') === 'true';
        isOpen ? closeMenu() : openMenu();
    }

    burger.addEventListener('click', toggleMenu);

    burger.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            toggleMenu();
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && burger.getAttribute('aria-expanded') === 'true') {
            closeMenu();
        }
    });

    if (overlay) {
        overlay.addEventListener('click', closeMenu);
    }

    // Закрывать при клике на ссылку (мобилка)
    nav.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            if (window.matchMedia('(max-width: 768px)').matches) {
                closeMenu();
            }
        });
    });
})();

(function () {
    /* ===== Тема ===== */
    const themeBtn = document.querySelector('.theme-toggle');
    const themeIcon = themeBtn ? themeBtn.querySelector('.theme-icon') : null;

    function applyTheme(isDark) {
        document.body.classList.toggle('theme-dark', isDark);
        if (themeIcon) themeIcon.textContent = isDark ? '☀️' : '🌙';
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
    }

    // Восстановление
    const savedTheme = localStorage.getItem('theme');
    applyTheme(savedTheme === 'dark');

    if (themeBtn) {
        themeBtn.addEventListener('click', function () {
            const isDark = !document.body.classList.contains('theme-dark');
            applyTheme(isDark);
        });
    }

    /* ===== Размер шрифта ===== */
    const fontBtn = document.querySelector('.font-toggle');
    const levels = ['100', '125', '150'];
    let currentLevel = localStorage.getItem('fontSize') || '100';

    function applyFont(level) {
        document.documentElement.classList.remove('font-100', 'font-125', 'font-150');
        document.documentElement.classList.add('font-' + level);
        localStorage.setItem('fontSize', level);
        if (fontBtn) {
            fontBtn.textContent = level === '150' ? 'A−' : 'A+';
            fontBtn.setAttribute('aria-label',
                level === '150' ? 'Уменьшить шрифт' : 'Увеличить шрифт'
            );
        }
    }

    applyFont(currentLevel);

    if (fontBtn) {
        fontBtn.addEventListener('click', function () {
            let idx = levels.indexOf(currentLevel);
            idx = (idx + 1) % levels.length; // 100 → 125 → 150 → 100
            currentLevel = levels[idx];
            applyFont(currentLevel);
        });
    }
})();