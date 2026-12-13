/* SCORM 1.2 session lifecycle and learner personalization. */
(function () {
    "use strict";
    const state = { connected: false, closed: false, mode: "normal" };
    window.kubiyaScorm = state;

    function showNotice(message) {
        const notice = document.getElementById("scormConnectionNotice");
        if (!notice) return;
        notice.textContent = message;
        notice.hidden = false;
    }

    function displayName(rawName) {
        if (typeof rawName !== "string" || !rawName.trim()) return "ברוכים הבאים!";
        const parts = rawName.split(",");
        if (parts.length < 2) return "ברוכים הבאים, " + rawName.trim() + "!";
        const given = parts.slice(1).join(",").trim();
        const family = parts[0].trim();
        const fullName = [given, family].filter(Boolean).join(" ");
        return fullName ? "ברוכים הבאים, " + fullName + "!" : "ברוכים הבאים!";
    }

    function start() {
        const greeting = document.getElementById("scormLearnerGreeting");
        const api = window.pipwerks && window.pipwerks.SCORM;
        if (!api) {
            showNotice("האתר פועל במצב תרגול. אפשר לבצע את הפעילויות, אך התשובות והציון לא יישמרו במודל.");
            return;
        }
        try {
            api.version = "1.2";
            state.closed = false;
            state.connected = api.init() === true;
            if (!state.connected) {
                showNotice("האתר פועל במצב תרגול. אפשר לבצע את הפעילויות, אך התשובות והציון לא יישמרו במודל.");
                return;
            }
            state.mode = api.get("cmi.core.lesson_mode") || "normal";
            const name = api.get("cmi.core.student_name") || "";
            if (greeting) {
                greeting.textContent = displayName(name);
                greeting.hidden = false;
            }
            if (state.mode === "review" || state.mode === "preview" || state.mode === "browse") {
                showNotice("היחידה פתוחה במצב צפייה או תצוגה מקדימה. נתוני ההערכה לא יישלחו למודל.");
            }
        } catch (error) {
            console.warn("SCORM initialization failed:", error);
            showNotice("לא ניתן להתחבר למודל. ניתן לתרגל באתר, אך התשובות והציון לא יישמרו.");
        }
    }

    function close() {
        if (!state.connected || state.closed) return;
        window.kubiyaProgress?.save();
        state.closed = true;
        state.connected = false;
        try {
            const api = window.pipwerks && window.pipwerks.SCORM;
            if (api) api.quit();
        } catch (error) {
            console.warn("SCORM session closing failed:", error);
        }
    }
    document.addEventListener("DOMContentLoaded", start);
    window.addEventListener("pagehide", close);
    // A page restored from the back/forward cache needs a fresh LMS session.
    window.addEventListener("pageshow", event => {
        if (event.persisted && state.closed) start();
    });
}());
