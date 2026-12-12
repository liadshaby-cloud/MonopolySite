// הגדרת התנהגות מקלדת משלימה לאחר יצירת ממשק האתר.
document.addEventListener('DOMContentLoaded', () => {
    // איתור תפריט הניווט המתקפל במובייל.
    const navigationMenu = document.getElementById('navbarContent');
    // איתור הכפתור שפתח את תפריט הניווט.
    const navigationToggle = document.querySelector('[data-bs-target="#navbarContent"]');
    // סגירת התפריט באמצעות Escape והחזרת המיקוד לכפתור הפתיחה.
    navigationMenu.addEventListener('keydown', event => {
        // טיפול רק במקש הסגירה כאשר התפריט מוצג.
        if (event.key !== 'Escape' || !navigationMenu.classList.contains('show')) return;
        // מניעת פעולה נוספת של אותו מקש.
        event.preventDefault();
        // סגירת תפריט Bootstrap דרך הממשק הציבורי שלו.
        bootstrap.Collapse.getOrCreateInstance(navigationMenu).hide();
        // שמירת רצף מקלדת ברור לאחר הסגירה.
        navigationToggle.focus();
    });
    // מעבר מיקוד לתוכן המבוקש לאחר הפעלת קישור ניווט פנימי.
    document.querySelectorAll('.nav-link, .footer-links a, .skip-link').forEach(navigationLink => {
        // תמיכה בהפעלה בעכבר או במקש Enter באמצעות אירוע click הטבעי.
        navigationLink.addEventListener('click', () => {
            // איתור סקשן היעד מתוך הקישור הפנימי.
            const destination = document.getElementById(navigationLink.hash.slice(1));
            // דילוג על קישור ללא יעד תקין בדף.
            if (!destination) return;
            // אפשרות למיקוד יזום בלי להוסיף תחנת Tab נוספת.
            destination.setAttribute('tabindex', '-1');
            // העברת המיקוד לאחר הטיפול הטבעי בקישור.
            requestAnimationFrame(() => destination.focus({preventScroll: true}));
        });
    });
});
