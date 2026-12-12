/* Exercise persistence using real state serialization and validation functions. */
// Apply the next step of the current operation.
(function () {
    // Define events for the current operation.
    const events = {};
    // Define elements for the current operation.
    const elements = {};
    // Define stored for the current operation.
    let stored = '';
    // Define commits for the current operation.
    let commits = 0;
    // Define rendered for the current operation.
    let rendered = 0;
    // Connect the event to its application handler.
    document.addEventListener = (name, callback) => {events[name] = callback;};
    // Apply the next step of the current operation.
    document.getElementById = name => elements[name] || (elements[name] = {hidden: true, click() {}, textContent: ''});
    // Apply the next step of the current operation.
    document.querySelectorAll = () => [{value: 'search', checked: false}];
    // Apply the next step of the current operation.
    renderSimulationScenario = () => {rendered++;};
    // Apply the next step of the current operation.
    renderSimulationProgress = () => {};
    // Define api for the current operation.
    const api = {get: () => stored, set: (field, value) => {if (field === 'cmi.suspend_data') stored = value; return true;}, save: () => {commits++; return true;}};
    // Apply the next step of the current operation.
    window.kubiyaScorm = {connected: true, closed: false, mode: 'normal'};
    // Apply the next step of the current operation.
    window.pipwerks = {SCORM: api};
    // Apply the next step of the current operation.
    new Function('window', 'document', PROGRESS_SOURCE)(window, document);
    // Apply the next step of the current operation.
    learningUnitState.simulationAnswers = {[simulationScenarios[0].id]: simulationScenarios[0].options[0].gameId};
    // Apply the next step of the current operation.
    learningUnitState.simulationAttempts = {[simulationScenarios[0].id]: 2};
    // Apply the next step of the current operation.
    learningUnitState.simulationSummary = null;
    // Apply the next step of the current operation.
    learningUnitState.simulationFinished = false;
    // Apply the next step of the current operation.
    learningUnitState.finalScoreSaved = false;
    // Apply the next step of the current operation.
    learningUnitState.interactionIndices = new Map([['kubiya.sim.1', 0]]);
    // Choose the next step from the current state.
    if (!window.kubiyaProgress.save() || stored.length > 4096 || commits !== 1) throw Error('Saving progress failed');
    // Define saved for the current operation.
    const saved = stored;
    // Apply the next step of the current operation.
    learningUnitState.simulationAnswers = {};
    // Choose the next step from the current state.
    if (!window.kubiyaProgress.restore() || rendered !== 1 || currentScenarioIndex !== 1) throw Error('Partial resume failed');
    // Choose the next step from the current state.
    if (learningUnitState.interactionIndices.get('kubiya.sim.1') !== 0) throw Error('Interaction index lost on resume');
    // Apply the next step of the current operation.
    stored = '{invalid';
    // Choose the next step from the current state.
    if (window.kubiyaProgress.restore()) throw Error('Corrupt state accepted');
    // Apply the next step of the current operation.
    stored = JSON.stringify({version: 99, answers: {}, attempts: {}});
    // Choose the next step from the current state.
    if (window.kubiyaProgress.restore()) throw Error('Unsupported state version accepted');
    // Apply the next step of the current operation.
    stored = saved;
    // Apply the next step of the current operation.
    window.kubiyaScorm.mode = 'review';
    // Choose the next step from the current state.
    if (window.kubiyaProgress.save() || !window.kubiyaProgress.restore()) throw Error('Review must restore without writing');
    // Apply the next step of the current operation.
    window.kubiyaScorm.mode = 'normal';
    // Define completed for the current operation.
    const completed = JSON.parse(saved);
    // Apply the next step of the current operation.
    completed.answers = Object.fromEntries(simulationScenarios.map(scenario => [scenario.id, scenario.options.find(option => option.isCorrect).gameId]));
    // Apply the next step of the current operation.
    completed.summary = {participantFit: 'search'};
    // Apply the next step of the current operation.
    completed.finished = true;
    // Apply the next step of the current operation.
    completed.reported = true;
    // Apply the next step of the current operation.
    stored = JSON.stringify(completed);
    // Choose the next step from the current state.
    if (!window.kubiyaProgress.restore() || !learningUnitState.finalScoreSaved || elements.simulationFinalQuestions.hidden) throw Error('Completed attempt resume failed');
    // Reopening a completed Moodle attempt in review mode must restore its result without committing.
    window.kubiyaScorm.mode = 'review';
    const commitsBeforeReview = commits;
    let resultReveals = 0;
    elements.simulationResultCard = {click() {resultReveals++;}};
    if (!window.kubiyaProgress.restore() || !learningUnitState.finalScoreSaved || resultReveals !== 1) throw Error('Completed review result missing');
    if (commits !== commitsBeforeReview || window.kubiyaProgress.save()) throw Error('Review wrote to the LMS');
    // Return to the normal session before checking disconnected behavior.
    window.kubiyaScorm.mode = 'normal';
    // Apply the next step of the current operation.
    window.kubiyaScorm.connected = false;
    // Choose the next step from the current state.
    if (window.kubiyaProgress.save()) throw Error('Offline state attempted a write');
    // Return the result to the caller.
    return 'Progress tests passed: partial/completed resume, index reuse, corrupt data, read-only and offline';
// Finish the current block or data structure.
}());
