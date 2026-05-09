/* ═══════════════════════════════════════════════════
   BELLE ÉTOILE — script.js
   Dark/Light mode · Nav · Burger · Reveal · Counter · Form
═══════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

    // ══════════════════════════════════════════
    // 1. DARK / LIGHT MODE
    // ══════════════════════════════════════════

    const html = document.documentElement;
    const themeBtn = document.getElementById('theme-toggle');
    const themeIcon = document.getElementById('theme-icon');

    // Lecture du préférence sauvegardée (ou système)
    const savedTheme = localStorage.getItem('be-theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const initTheme = savedTheme || (prefersDark ? 'dark' : 'light');

    applyTheme(initTheme);

    themeBtn.addEventListener('click', () => {
        const current = html.getAttribute('data-theme');
        applyTheme(current === 'dark' ? 'light' : 'dark');
    });

    function applyTheme(theme) {
        html.setAttribute('data-theme', theme);
        localStorage.setItem('be-theme', theme);

        if (theme === 'dark') {
            themeIcon.className = 'fa-solid fa-moon';
            themeBtn.setAttribute('aria-label', 'Passer en mode clair');
        } else {
            themeIcon.className = 'fa-solid fa-sun';
            themeBtn.setAttribute('aria-label', 'Passer en mode sombre');
        }
    }


    // ══════════════════════════════════════════
    // 2. NAV — EFFET AU SCROLL
    // ══════════════════════════════════════════

    const navbar = document.getElementById('navbar');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 60) {
            navbar.classList.add('nav-scrolled');
        } else {
            navbar.classList.remove('nav-scrolled');
        }
    }, { passive: true });


    // ══════════════════════════════════════════
    // 3. BURGER — MENU MOBILE
    // ══════════════════════════════════════════

    const burger     = document.getElementById('burger');
    const burgerIcon = document.getElementById('burger-icon');
    const mobileMenu = document.getElementById('mobile-menu');

    burger.addEventListener('click', () => {
        const isOpen = mobileMenu.classList.toggle('open');
        burgerIcon.className = isOpen
            ? 'fa-solid fa-xmark text-lg'
            : 'fa-solid fa-bars text-lg';
        burger.setAttribute('aria-expanded', isOpen);
    });

    // Fermeture au clic sur un lien
    document.querySelectorAll('.mobile-link').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('open');
            burgerIcon.className = 'fa-solid fa-bars text-lg';
            burger.setAttribute('aria-expanded', 'false');
        });
    });


    // ══════════════════════════════════════════
    // 4. SCROLL REVEAL
    // ══════════════════════════════════════════

    const revealEls = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    revealEls.forEach(el => revealObserver.observe(el));


    // ══════════════════════════════════════════
    // 5. COMPTEUR ANIMÉ (stats hero)
    // ══════════════════════════════════════════

    const counters = document.querySelectorAll('[data-target]');

    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;

            const el       = entry.target;
            const target   = parseInt(el.dataset.target, 10);
            const duration = 1800;
            const start    = performance.now();

            const animate = (now) => {
                const elapsed  = now - start;
                const progress = Math.min(elapsed / duration, 1);
                const ease     = 1 - Math.pow(1 - progress, 3); // easeOutCubic
                const value    = Math.round(ease * target);

                el.textContent = value + (progress === 1 && target >= 30 ? '+' : '');

                if (progress < 1) requestAnimationFrame(animate);
            };

            requestAnimationFrame(animate);
            counterObserver.unobserve(el);
        });
    }, { threshold: 0.5 });

    counters.forEach(c => counterObserver.observe(c));


    // ══════════════════════════════════════════
    // 6. FORMULAIRE RÉSEAU VLG
    // ══════════════════════════════════════════

    const reseauForm    = document.getElementById('reseau-form');
    const reseauSuccess = document.getElementById('reseau-success');

    if (reseauForm) {
        reseauForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Animation de sortie du formulaire
            reseauForm.style.opacity    = '0';
            reseauForm.style.transform  = 'translateY(10px)';
            reseauForm.style.transition = 'opacity 0.3s, transform 0.3s';

            setTimeout(() => {
                reseauForm.classList.add('hidden');

                // Animation d'entrée du message succès
                reseauSuccess.classList.remove('hidden');
                reseauSuccess.style.opacity   = '0';
                reseauSuccess.style.transform = 'translateY(10px)';
                reseauSuccess.style.transition = 'opacity 0.5s, transform 0.5s';

                // Force reflow pour que la transition s'applique
                void reseauSuccess.offsetHeight;

                reseauSuccess.style.opacity   = '1';
                reseauSuccess.style.transform = 'translateY(0)';
            }, 350);
        });
    }

}); // fin DOMContentLoaded