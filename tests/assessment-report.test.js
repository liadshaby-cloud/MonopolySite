/* Run against the real main.js definitions in a controlled SCORM environment. */
// Apply the next step of the current operation.
(function () {
    // Define writes for the current operation.
    const writes = {};
    // Define controls for the current operation.
    const controls = {};
    // Apply the next step of the current operation.
    document.getElementById = id => controls[id] || (controls[id] = {hidden: true, textContent: ""});
    // Define api for the current operation.
    const api = {get: field => field === "cmi.interactions._count" ? "0" : "",
        // Apply the next step of the current operation.
        set: (field, value) => {writes[field] = value; return true;}, save: () => true};
    // Apply the next step of the current operation.
    window.pipwerks = {SCORM: api};
    // Apply the next step of the current operation.
    window.kubiyaScorm = {connected: true, closed: false, mode: "normal"};
    // Define prepare for the current operation.
    function prepare(requiredChoice, wrongCustomers = 0) {
        // Apply the next step of the current operation.
        learningUnitState.finalScoreSaved = false;
        // Apply the next step of the current operation.
        learningUnitState.simulationFinished = true;
        // Apply the next step of the current operation.
        learningUnitState.simulationSummary = {participantFit: requiredChoice};
        // Apply the next step of the current operation.
        learningUnitState.simulationAnswers = Object.fromEntries(simulationScenarios.map((scenario, index) => [scenario.id,
            // Apply the next step of the current operation.
            scenario.options.find(option => index < wrongCustomers ? !option.isCorrect : option.isCorrect).gameId]));
    // Finish the current block or data structure.
    }
    // Apply the next step of the current operation.
    prepare("search");
    // Apply the next step of the current operation.
    attemptScormInteractionReport();
    // Choose the next step from the current state.
    if (writes['cmi.core.score.raw'] !== '100' || writes['cmi.core.lesson_status'] !== 'passed') throw Error('Perfect pass failed');
    // Apply the next step of the current operation.
    prepare("recommend");
    // Apply the next step of the current operation.
    attemptScormInteractionReport();
    // Choose the next step from the current state.
    if (writes['cmi.core.score.raw'] !== '80' || writes['cmi.core.lesson_status'] !== 'failed') throw Error('Mandatory gate failed');
    // Choose the next step from the current state.
    if (writes['cmi.comments'] !== 'טעות בשאלת התאמת מספר המשתתפים') throw Error('Failure reason missing');
    // Apply the next step of the current operation.
    prepare("search", 2);
    // Apply the next step of the current operation.
    attemptScormInteractionReport();
    // Choose the next step from the current state.
    if (writes['cmi.core.lesson_status'] !== 'failed') throw Error('Below-75 grade passed');
    // Apply the next step of the current operation.
    prepare("search", 1);
    // Apply the next step of the current operation.
    attemptScormInteractionReport();
    // Choose the next step from the current state.
    if (writes['cmi.core.score.raw'] !== '84' || writes['cmi.core.lesson_status'] !== 'passed') throw Error('Above-75 grade failed');
    // Apply the next step of the current operation.
    prepare("search");
    // Apply the next step of the current operation.
    window.kubiyaScorm.mode = 'review';
    // Define before for the current operation.
    const before = JSON.stringify(writes);
    // Apply the next step of the current operation.
    attemptScormInteractionReport();
    // Choose the next step from the current state.
    if (before !== JSON.stringify(writes)) throw Error('Read-only mode wrote grades');
    // Apply the next step of the current operation.
    window.kubiyaScorm.mode = 'normal';
    // Apply the next step of the current operation.
    api.save = () => false;
    // Apply the next step of the current operation.
    attemptScormInteractionReport();
    // Choose the next step from the current state.
    if (learningUnitState.finalScoreSaved || controls.retryAssessmentReport.hidden) throw Error('Commit failure retry unavailable');
    // Apply the next step of the current operation.
    api.save = () => true;
    // Apply the next step of the current operation.
    attemptScormInteractionReport();
    // Choose the next step from the current state.
    if (!learningUnitState.finalScoreSaved || !controls.retryAssessmentReport.hidden) throw Error('Retry failed');
    // Choose the next step from the current state.
    if (learningUnitState.interactionIndices.size !== 6) throw Error('Retry duplicated assessment interactions');
    // Return the result to the caller.
    return 'Assessment reporting passed: grades, mandatory gate, failure reason, read-only mode and retry';
// Finish the current block or data structure.
}());
