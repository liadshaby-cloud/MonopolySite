/* SCORM 1.2 session lifecycle and learner personalization. */
// ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
(function () {
    // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
    "use strict";
    // הגדרת state לשימוש בתהליך הנוכחי.
    const state = { connected: false, closed: false, mode: "normal" };
    // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
    window.kubiyaScorm = state;

    // הגדרת showNotice לשימוש בתהליך הנוכחי.
    function showNotice(message) {
        // הגדרת notice לשימוש בתהליך הנוכחי.
        const notice = document.getElementById("scormConnectionNotice");
        // בחירת הפעולה לפי מצב הנתונים או הממשק.
        if (!notice) return;
        // עדכון טקסט האלמנט ללא פירוש תוכן כקוד HTML.
        notice.textContent = message;
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        notice.hidden = false;
    // סיום הבלוק או מבנה הנתונים הנוכחי.
    }

    // הגדרת displayName לשימוש בתהליך הנוכחי.
    function displayName(rawName) {
        // בחירת הפעולה לפי מצב הנתונים או הממשק.
        if (typeof rawName !== "string" || !rawName.trim()) return "ברוכים הבאים!";
        // הגדרת parts לשימוש בתהליך הנוכחי.
        const parts = rawName.split(",");
        // בחירת הפעולה לפי מצב הנתונים או הממשק.
        if (parts.length < 2) return "ברוכים הבאים, " + rawName.trim() + "!";
        // הגדרת given לשימוש בתהליך הנוכחי.
        const given = parts.slice(1).join(",").trim();
        // הגדרת family לשימוש בתהליך הנוכחי.
        const family = parts[0].trim();
        // החזרת תוצאת הפעולה לקוד שקרא לה.
        return "ברוכים הבאים, " + [given, family].filter(Boolean).join(" ") + "!";
    // סיום הבלוק או מבנה הנתונים הנוכחי.
    }

    // הגדרת start לשימוש בתהליך הנוכחי.
    function start() {
        // הגדרת greeting לשימוש בתהליך הנוכחי.
        const greeting = document.getElementById("scormLearnerGreeting");
        // הגדרת api לשימוש בתהליך הנוכחי.
        const api = window.pipwerks && window.pipwerks.SCORM;
        // בחירת הפעולה לפי מצב הנתונים או הממשק.
        if (!api) {
            // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
            showNotice("האתר פועל במצב תרגול. אפשר לבצע את הפעילויות, אך התשובות והציון לא יישמרו במודל.");
            // החזרת תוצאת הפעולה לקוד שקרא לה.
            return;
        // סיום הבלוק או מבנה הנתונים הנוכחי.
        }
        // ניסיון לבצע פעולה שעלולה להיכשל בסביבת המשתמש.
        try {
            // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
            api.version = "1.2";
            // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
            state.closed = false;
            // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
            state.connected = api.init() === true;
            // בחירת הפעולה לפי מצב הנתונים או הממשק.
            if (!state.connected) {
                // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
                showNotice("האתר פועל במצב תרגול. אפשר לבצע את הפעילויות, אך התשובות והציון לא יישמרו במודל.");
                // החזרת תוצאת הפעולה לקוד שקרא לה.
                return;
            // סיום הבלוק או מבנה הנתונים הנוכחי.
            }
            // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
            state.mode = api.get("cmi.core.lesson_mode") || "normal";
            // הגדרת name לשימוש בתהליך הנוכחי.
            const name = api.get("cmi.core.student_name") || "";
            // בחירת הפעולה לפי מצב הנתונים או הממשק.
            if (greeting) {
                // עדכון טקסט האלמנט ללא פירוש תוכן כקוד HTML.
                greeting.textContent = displayName(name);
                // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
                greeting.hidden = false;
            // סיום הבלוק או מבנה הנתונים הנוכחי.
            }
            // בחירת הפעולה לפי מצב הנתונים או הממשק.
            if (state.mode === "review" || state.mode === "preview" || state.mode === "browse") {
                // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
                showNotice("היחידה פתוחה במצב צפייה או תצוגה מקדימה. נתוני ההערכה לא יישלחו למודל.");
            // סיום הבלוק או מבנה הנתונים הנוכחי.
            }
        // סיום הבלוק או מבנה הנתונים הנוכחי.
        } catch (error) {
            // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
            console.warn("SCORM initialization failed:", error);
            // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
            showNotice("לא ניתן להתחבר למודל. ניתן לתרגל באתר, אך התשובות והציון לא יישמרו.");
        // סיום הבלוק או מבנה הנתונים הנוכחי.
        }
    // סיום הבלוק או מבנה הנתונים הנוכחי.
    }

    // הגדרת close לשימוש בתהליך הנוכחי.
    function close() {
        // בחירת הפעולה לפי מצב הנתונים או הממשק.
        if (!state.connected || state.closed) return;
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        state.closed = true;
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        state.connected = false;
        // ניסיון לבצע פעולה שעלולה להיכשל בסביבת המשתמש.
        try {
            // הגדרת api לשימוש בתהליך הנוכחי.
            const api = window.pipwerks && window.pipwerks.SCORM;
            // בחירת הפעולה לפי מצב הנתונים או הממשק.
            if (api) api.quit();
        // סיום הבלוק או מבנה הנתונים הנוכחי.
        } catch (error) {
            // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
            console.warn("SCORM session closing failed:", error);
        // סיום הבלוק או מבנה הנתונים הנוכחי.
        }
    // סיום הבלוק או מבנה הנתונים הנוכחי.
    }
    // חיבור פעולת המשתמש או אירוע הדפדפן לטיפול המתאים.
    document.addEventListener("DOMContentLoaded", start);
    // חיבור פעולת המשתמש או אירוע הדפדפן לטיפול המתאים.
    window.addEventListener("pagehide", close);
    // A page restored from the back/forward cache needs a fresh LMS session.
    // חיבור פעולת המשתמש או אירוע הדפדפן לטיפול המתאים.
    window.addEventListener("pageshow", event => {
        // בחירת הפעולה לפי מצב הנתונים או הממשק.
        if (event.persisted && state.closed) start();
    // סיום הבלוק או מבנה הנתונים הנוכחי.
    });
// סיום הבלוק או מבנה הנתונים הנוכחי.
}());
