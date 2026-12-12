/* SCORM 1.2 session lifecycle and learner personalization. */
// Apply the next step of the current operation.
(function () {
    // Apply the next step of the current operation.
    "use strict";
    // Define state for the current operation.
    const state = { connected: false, closed: false, mode: "normal" };
    // Apply the next step of the current operation.
    window.kubiyaScorm = state;

    // Define showNotice for the current operation.
    function showNotice(message) {
        // Define notice for the current operation.
        const notice = document.getElementById("scormConnectionNotice");
        // Choose the next step from the current state.
        if (!notice) return;
        // Update readable text without interpreting HTML.
        notice.textContent = message;
        // Apply the next step of the current operation.
        notice.hidden = false;
    // Finish the current block or data structure.
    }

    // Define displayName for the current operation.
    function displayName(rawName) {
        // Choose the next step from the current state.
        if (typeof rawName !== "string" || !rawName.trim()) return "ברוכים הבאים!";
        // Define parts for the current operation.
        const parts = rawName.split(",");
        // Choose the next step from the current state.
        if (parts.length < 2) return "ברוכים הבאים, " + rawName.trim() + "!";
        // Define given for the current operation.
        const given = parts.slice(1).join(",").trim();
        // Define family for the current operation.
        const family = parts[0].trim();
        // Define fullName for the current operation.
        const fullName = [given, family].filter(Boolean).join(" ");
        // Return the result to the caller.
        return fullName ? "ברוכים הבאים, " + fullName + "!" : "ברוכים הבאים!";
    // Finish the current block or data structure.
    }

    // Define start for the current operation.
    function start() {
        // Define greeting for the current operation.
        const greeting = document.getElementById("scormLearnerGreeting");
        // Define api for the current operation.
        const api = window.pipwerks && window.pipwerks.SCORM;
        // Choose the next step from the current state.
        if (!api) {
            // Apply the next step of the current operation.
            showNotice("האתר פועל במצב תרגול. אפשר לבצע את הפעילויות, אך התשובות והציון לא יישמרו במודל.");
            // Return the result to the caller.
            return;
        // Finish the current block or data structure.
        }
        // Apply the next step of the current operation.
        try {
            // Apply the next step of the current operation.
            api.version = "1.2";
            // Apply the next step of the current operation.
            state.closed = false;
            // Apply the next step of the current operation.
            state.connected = api.init() === true;
            // Choose the next step from the current state.
            if (!state.connected) {
                // Apply the next step of the current operation.
                showNotice("האתר פועל במצב תרגול. אפשר לבצע את הפעילויות, אך התשובות והציון לא יישמרו במודל.");
                // Return the result to the caller.
                return;
            // Finish the current block or data structure.
            }
            // Apply the next step of the current operation.
            state.mode = api.get("cmi.core.lesson_mode") || "normal";
            // Define name for the current operation.
            const name = api.get("cmi.core.student_name") || "";
            // Choose the next step from the current state.
            if (greeting) {
                // Update readable text without interpreting HTML.
                greeting.textContent = displayName(name);
                // Apply the next step of the current operation.
                greeting.hidden = false;
            // Finish the current block or data structure.
            }
            // Choose the next step from the current state.
            if (state.mode === "review" || state.mode === "preview" || state.mode === "browse") {
                // Apply the next step of the current operation.
                showNotice("היחידה פתוחה במצב צפייה או תצוגה מקדימה. נתוני ההערכה לא יישלחו למודל.");
            // Finish the current block or data structure.
            }
        // Finish the current block or data structure.
        } catch (error) {
            // Apply the next step of the current operation.
            console.warn("SCORM initialization failed:", error);
            // Apply the next step of the current operation.
            showNotice("לא ניתן להתחבר למודל. ניתן לתרגל באתר, אך התשובות והציון לא יישמרו.");
        // Finish the current block or data structure.
        }
    // Finish the current block or data structure.
    }

    // Define close for the current operation.
    function close() {
        // Choose the next step from the current state.
        if (!state.connected || state.closed) return;
        // Apply the next step of the current operation.
        window.kubiyaProgress?.save();
        // Apply the next step of the current operation.
        state.closed = true;
        // Apply the next step of the current operation.
        state.connected = false;
        // Apply the next step of the current operation.
        try {
            // Define api for the current operation.
            const api = window.pipwerks && window.pipwerks.SCORM;
            // Choose the next step from the current state.
            if (api) api.quit();
        // Finish the current block or data structure.
        } catch (error) {
            // Apply the next step of the current operation.
            console.warn("SCORM session closing failed:", error);
        // Finish the current block or data structure.
        }
    // Finish the current block or data structure.
    }
    // Connect the event to its application handler.
    document.addEventListener("DOMContentLoaded", start);
    // Connect the event to its application handler.
    window.addEventListener("pagehide", close);
    // A page restored from the back/forward cache needs a fresh LMS session.
    // Connect the event to its application handler.
    window.addEventListener("pageshow", event => {
        // Choose the next step from the current state.
        if (event.persisted && state.closed) start();
    // Finish the current block or data structure.
    });
// Finish the current block or data structure.
}());
