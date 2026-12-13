/* Persist only assessment state in the SCORM 1.2 suspend-data field. */
(function () {
    "use strict";
    // Review mode may read saved results, but must never send new data to the LMS.
    function readableApi() {
        // Accept only a connected session that has not already terminated.
        const session = window.kubiyaScorm;
        // Separate read access from the stricter write permissions below.
        return session?.connected && !session.closed ? window.pipwerks?.SCORM : null;
    }
    // Return an active writable session without depending on a surrounding LMS frame.
    function writableApi() {
        const session = window.kubiyaScorm;
        return session?.connected && !session.closed && session.mode === "normal"
            ? window.pipwerks?.SCORM : null;
    }
    // Keep the saved payload well below SCORM 1.2's 4096-character limit.
    function saveProgress() {
        const api = writableApi();
        if (!api) return false;
        try {
            const snapshot = JSON.stringify({version: 1,
                answers: learningUnitState.simulationAnswers,
                attempts: learningUnitState.simulationAttempts,
                summary: learningUnitState.simulationSummary,
                finished: learningUnitState.simulationFinished,
                reported: learningUnitState.finalScoreSaved,
                indices: Array.from(learningUnitState.interactionIndices.entries())});
            if (snapshot.length > 4096) return false;
            if (api.set("cmi.suspend_data", snapshot) !== true) return false;
            if (api.set("cmi.core.exit", "suspend") !== true) return false;
            return api.save() === true;
        } catch (error) {
            console.warn("Assessment progress could not be saved:", error);
            return false;
        }
    }
    // Validate external saved data before assigning it to the assessment state.
    function restoreProgress() {
        const api = readableApi();
        if (!api) return false;
        try {
            const serialized = api.get("cmi.suspend_data");
            if (!serialized || serialized.length > 4096) return false;
            const snapshot = JSON.parse(serialized);
            if (snapshot.version !== 1 || !snapshot.answers || !snapshot.attempts) return false;
            const answers = {};
            const attempts = {};
            for (const scenario of simulationScenarios) {
                const savedAnswer = snapshot.answers[scenario.id];
                if (scenario.options.some(option => option.gameId === savedAnswer)) answers[scenario.id] = savedAnswer;
                const attemptCount = snapshot.attempts[scenario.id];
                if (Number.isInteger(attemptCount) && attemptCount >= 0 && attemptCount <= 2) attempts[scenario.id] = attemptCount;
            }
            learningUnitState.simulationAnswers = answers;
            learningUnitState.simulationAttempts = attempts;
            learningUnitState.interactionIndices = new Map((Array.isArray(snapshot.indices) ? snapshot.indices : [])
                .filter(entry => Array.isArray(entry) && /^kubiya\./.test(entry[0]) && Number.isInteger(entry[1]) && entry[1] >= 0));
            learningUnitState.completedScenarios = new Set(simulationScenarios
                .filter(scenario => scenario.options.some(option => option.gameId === answers[scenario.id] && option.isCorrect))
                .map(scenario => scenario.id));
            const firstUnanswered = simulationScenarios.findIndex(scenario => !answers[scenario.id]);
            currentScenarioIndex = firstUnanswered < 0 ? simulationScenarios.length - 1 : firstUnanswered;
            renderSimulationScenario(currentScenarioIndex);
            if (firstUnanswered < 0) {
                document.getElementById("simulationScenario").hidden = true;
                document.getElementById("simulationFinalQuestions").hidden = false;
                const selection = snapshot.summary?.participantFit;
                const radio = Array.from(document.querySelectorAll('input[name="participantFit"]'))
                    .find(input => input.value === selection);
                if (radio && snapshot.finished) {
                    radio.checked = true;
                    learningUnitState.finalScoreSaved = snapshot.reported === true;
                    document.getElementById("simulationCheckAnswers").click();
                    // Reveal the previous result immediately when Moodle reopens a completed attempt in review mode.
                    if (window.kubiyaScorm.mode !== "normal") document.getElementById("simulationResultCard").click();
                    if (learningUnitState.finalScoreSaved) document.getElementById("assessmentReport").textContent = "התוצאה השמורה נטענה ממערכת הלמידה.";
                }
            }
            renderSimulationProgress();
            return true;
        } catch (error) {
            console.warn("Saved assessment state was ignored:", error);
            return false;
        }
    }
    // Expose a close hook so saving happens before the SCORM session terminates.
    window.kubiyaProgress = {save: saveProgress, restore: restoreProgress};
    // The main initializer runs first and creates the controls used during restore.
    document.addEventListener("DOMContentLoaded", () => {
        restoreProgress();
        document.getElementById("client-simulation").addEventListener("click", () => queueMicrotask(saveProgress));
        document.getElementById("client-simulation").addEventListener("change", () => queueMicrotask(saveProgress));
    });
}());
