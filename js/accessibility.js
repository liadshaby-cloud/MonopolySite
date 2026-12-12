// Connect the event to its application handler.
document.addEventListener('DOMContentLoaded', () => {
    // Define navigationMenu for the current operation.
    const navigationMenu = document.getElementById('navbarContent');
    // Define navigationToggle for the current operation.
    const navigationToggle = document.querySelector('[data-bs-target="#navbarContent"]');
    // Connect the event to its application handler.
    navigationMenu.addEventListener('keydown', event => {
        // Choose the next step from the current state.
        if (event.key !== 'Escape' || !navigationMenu.classList.contains('show')) return;
        // Apply the next step of the current operation.
        event.preventDefault();
        // Apply the next step of the current operation.
        bootstrap.Collapse.getOrCreateInstance(navigationMenu).hide();
        // Apply the next step of the current operation.
        navigationToggle.focus();
    // Finish the current block or data structure.
    });
    // Apply the next step of the current operation.
    document.querySelectorAll('.nav-link, .footer-links a, .skip-link').forEach(navigationLink => {
        // Connect the event to its application handler.
        navigationLink.addEventListener('click', () => {
            // Define destination for the current operation.
            const destination = document.getElementById(navigationLink.hash.slice(1));
            // Choose the next step from the current state.
            if (!destination) return;
            // Update the element attribute and accessible state.
            destination.setAttribute('tabindex', '-1');
            // Apply the next step of the current operation.
            requestAnimationFrame(() => destination.focus({preventScroll: true}));
        // Finish the current block or data structure.
        });
    // Finish the current block or data structure.
    });
// Finish the current block or data structure.
});
