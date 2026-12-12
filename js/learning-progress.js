/* Persist only assessment state in the SCORM 1.2 suspend-data field. */
// Apply the next step of the current operation.
(function () {
    // Apply the next step of the current operation.
    "use strict";
    // Review mode may read saved results, but must never send new data to the LMS.
    function readableApi() {
        // Accept only a connected session that has not already terminated.
        const session = window.kubiyaScorm;
        // Separate read access from the stricter write permissions below.
        return session?.connected && !session.closed ? window.pipwerks?.SCORM : null;
    }
    // Return an active writable session without depending on a surrounding LMS frame.
    // Define writableApi for the current operation.
    function writableApi() {
        // Define session for the current operation.
        const session = window.kubiyaScorm;
        // Return the result to the caller.
        return session?.connected && !session.closed && session.mode === "normal"
            // Apply the next step of the current operation.
            ? window.pipwerks?.SCORM : null;
    // Finish the current block or data structure.
    }
    // Keep the saved payload well below SCORM 1.2's 4096-character limit.
    // Define saveProgress for the current operation.
    function saveProgress() {
        // Define api for the current operation.
        const api = writableApi();
        // Choose the next step from the current state.
        if (!api) return false;
        // Apply the next step of the current operation.
        try {
            // Define snapshot for the current operation.
            const snapshot = JSON.stringify({version: 1,
                // Apply the next step of the current operation.
                answers: learningUnitState.simulationAnswers,
                // Apply the next step of the current operation.
                attempts: learningUnitState.simulationAttempts,
                // Apply the next step of the current operation.
                summary: learningUnitState.simulationSummary,
                // Apply the next step of the current operation.
                finished: learningUnitState.simulationFinished,
                // Apply the next step of the current operation.
                reported: learningUnitState.finalScoreSaved,
                // Apply the next step of the current operation.
                indices: Array.from(learningUnitState.interactionIndices.entries())});
            // Choose the next step from the current state.
            if (snapshot.length > 4096) return false;
            // Choose the next step from the current state.
            if (api.set("cmi.suspend_data", snapshot) !== true) return false;
            // Choose the next step from the current state.
            if (api.set("cmi.core.exit", "suspend") !== true) return false;
            // Return the result to the caller.
            return api.save() === true;
        // Finish the current block or data structure.
        } catch (error) {
            // Apply the next step of the current operation.
            console.warn("Assessment progress could not be saved:", error);
            // Return the result to the caller.
            return false;
        // Finish the current block or data structure.
        }
    // Finish the current block or data structure.
    }
    // Validate external saved data before assigning it to the assessment state.
    // Define restoreProgress for the current operation.
    function restoreProgress() {
        // Define api for the current operation.
        const api = readableApi();
        // Choose the next step from the current state.
        if (!api) return false;
        // Apply the next step of the current operation.
        try {
            // Define serialized for the current operation.
            const serialized = api.get("cmi.suspend_data");
            // Choose the next step from the current state.
            if (!serialized || serialized.length > 4096) return false;
            // Define snapshot for the current operation.
            const snapshot = JSON.parse(serialized);
            // Choose the next step from the current state.
            if (snapshot.version !== 1 || !snapshot.answers || !snapshot.attempts) return false;
            // Define answers for the current operation.
            const answers = {};
            // Define attempts for the current operation.
            const attempts = {};
            // Define scenario for the current operation.
            for (const scenario of simulationScenarios) {
                // Define savedAnswer for the current operation.
                const savedAnswer = snapshot.answers[scenario.id];
                // Choose the next step from the current state.
                if (scenario.options.some(option => option.gameId === savedAnswer)) answers[scenario.id] = savedAnswer;
                // Define attemptCount for the current operation.
                const attemptCount = snapshot.attempts[scenario.id];
                // Choose the next step from the current state.
                if (Number.isInteger(attemptCount) && attemptCount >= 0 && attemptCount <= 2) attempts[scenario.id] = attemptCount;
            // Finish the current block or data structure.
            }
            // Apply the next step of the current operation.
            learningUnitState.simulationAnswers = answers;
            // Apply the next step of the current operation.
            learningUnitState.simulationAttempts = attempts;
            // Apply the next step of the current operation.
            learningUnitState.interactionIndices = new Map((Array.isArray(snapshot.indices) ? snapshot.indices : [])
                // Apply the next step of the current operation.
                .filter(entry => Array.isArray(entry) && /^kubiya\./.test(entry[0]) && Number.isInteger(entry[1]) && entry[1] >= 0));
            // Apply the next step of the current operation.
            learningUnitState.completedScenarios = new Set(simulationScenarios
                // Apply the next step of the current operation.
                .filter(scenario => scenario.options.some(option => option.gameId === answers[scenario.id] && option.isCorrect))
                // Apply the next step of the current operation.
                .map(scenario => scenario.id));
            // Define firstUnanswered for the current operation.
            const firstUnanswered = simulationScenarios.findIndex(scenario => !answers[scenario.id]);
            // Apply the next step of the current operation.
            currentScenarioIndex = firstUnanswered < 0 ? simulationScenarios.length - 1 : firstUnanswered;
            // Apply the next step of the current operation.
            renderSimulationScenario(currentScenarioIndex);
            // Choose the next step from the current state.
            if (firstUnanswered < 0) {
                // Apply the next step of the current operation.
                document.getElementById("simulationScenario").hidden = true;
                // Apply the next step of the current operation.
                document.getElementById("simulationFinalQuestions").hidden = false;
                // Define selection for the current operation.
                const selection = snapshot.summary?.participantFit;
                // Define radio for the current operation.
                const radio = Array.from(document.querySelectorAll('input[name="participantFit"]'))
                    // Apply the next step of the current operation.
                    .find(input => input.value === selection);
                // Choose the next step from the current state.
                if (radio && snapshot.finished) {
                    // Apply the next step of the current operation.
                    radio.checked = true;
                    // Apply the next step of the current operation.
                    learningUnitState.finalScoreSaved = snapshot.reported === true;
                    // Apply the next step of the current operation.
                    document.getElementById("simulationCheckAnswers").click();
                    // Reveal the previous result immediately when Moodle reopens a completed attempt in review mode.
                    if (window.kubiyaScorm.mode !== "normal") document.getElementById("simulationResultCard").click();
                    // Choose the next step from the current state.
                    if (learningUnitState.finalScoreSaved) document.getElementById("assessmentReport").textContent = "התוצאה השמורה נטענה ממערכת הלמידה.";
                // Finish the current block or data structure.
                }
            // Finish the current block or data structure.
            }
            // Apply the next step of the current operation.
            renderSimulationProgress();
            // Return the result to the caller.
            return true;
        // Finish the current block or data structure.
        } catch (error) {
            // Apply the next step of the current operation.
            console.warn("Saved assessment state was ignored:", error);
            // Return the result to the caller.
            return false;
        // Finish the current block or data structure.
        }
    // Finish the current block or data structure.
    }
    // Expose a close hook so saving happens before the SCORM session terminates.
    // Apply the next step of the current operation.
    window.kubiyaProgress = {save: saveProgress, restore: restoreProgress};
    // The main initializer runs first and creates the controls used during restore.
    // Connect the event to its application handler.
    document.addEventListener("DOMContentLoaded", () => {
        // Apply the next step of the current operation.
        restoreProgress();
        // Connect the event to its application handler.
        document.getElementById("client-simulation").addEventListener("click", () => queueMicrotask(saveProgress));
        // Connect the event to its application handler.
        document.getElementById("client-simulation").addEventListener("change", () => queueMicrotask(saveProgress));
    // Finish the current block or data structure.
    });
// Finish the current block or data structure.
}());
