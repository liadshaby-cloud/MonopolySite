document.addEventListener('DOMContentLoaded', () => {
    const navigationMenu = document.getElementById('navbarContent');
    const navigationToggle = document.querySelector('[data-bs-target="#navbarContent"]');
    navigationMenu.addEventListener('keydown', event => {
        if (event.key !== 'Escape' || !navigationMenu.classList.contains('show')) return;
        event.preventDefault();
        bootstrap.Collapse.getOrCreateInstance(navigationMenu).hide();
        navigationToggle.focus();
    });
    document.querySelectorAll('.nav-link, .footer-links a, .skip-link').forEach(navigationLink => {
        navigationLink.addEventListener('click', () => {
            const destination = document.getElementById(navigationLink.hash.slice(1));
            if (!destination) return;
            destination.setAttribute('tabindex', '-1');
            requestAnimationFrame(() => destination.focus({preventScroll: true}));
        });
    });
});
