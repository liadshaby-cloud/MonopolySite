/* The runner injects SCORM_SOURCE before evaluating these browser-free lifecycle tests. */
// Define testScormSession for the current operation.
function testScormSession(options = {}) {
    // Define documentEvents for the current operation.
    const documentEvents = {};
    // Define windowEvents for the current operation.
    const windowEvents = {};
    // Define greeting for the current operation.
    const greeting = { textContent: "", hidden: true };
    // Define notice for the current operation.
    const notice = { textContent: "", hidden: true };
    // Define calls for the current operation.
    const calls = { initialize: 0, terminate: 0 };
    // Define sessionWindow for the current operation.
    const sessionWindow = { addEventListener: (name, listener) => { windowEvents[name] = listener; } };
    // Define sessionDocument for the current operation.
    const sessionDocument = {
        // Apply the next step of the current operation.
        getElementById: identifier => identifier === "scormLearnerGreeting" ? greeting : notice,
        // Connect the event to its application handler.
        addEventListener: (name, listener) => { documentEvents[name] = listener; }
    // Finish the current block or data structure.
    };
    // Choose the next step from the current state.
    if (!options.missingApi) {
        // Apply the next step of the current operation.
        sessionWindow.pipwerks = { SCORM: {
            // Apply the next step of the current operation.
            init: () => {
                // Apply the next step of the current operation.
                calls.initialize++;
                // Choose the next step from the current state.
                if (options.throwOnInit) throw new Error("LMS unavailable");
                // Return the result to the caller.
                return !options.rejectConnection;
            // Finish the current block or data structure.
            },
            // Apply the next step of the current operation.
            get: field => field === "cmi.core.student_name" ? options.name : (options.mode || "normal"),
            // Apply the next step of the current operation.
            quit: () => { calls.terminate++; }
        // Finish the current block or data structure.
        } };
    // Finish the current block or data structure.
    }
    // Evaluate only the project's trusted initializer against the controlled test objects.
    // Apply the next step of the current operation.
    new Function("window", "document", "console", SCORM_SOURCE)(sessionWindow, sessionDocument, {warn: () => {}});
    // Apply the next step of the current operation.
    documentEvents.DOMContentLoaded();
    // Return the result to the caller.
    return { sessionWindow, windowEvents, greeting, notice, calls };
// Finish the current block or data structure.
}
// Define assertScorm for the current operation.
function assertScorm(condition, message) {
    // Choose the next step from the current state.
    if (!condition) throw new Error(message);
// Finish the current block or data structure.
}
// Define scenario for the current operation.
let scenario = testScormSession({name: "כהן, דנה"});
// Update readable text without interpreting HTML.
assertScorm(scenario.greeting.textContent === "ברוכים הבאים, דנה כהן!", "LMS family/given name order");
// Apply the next step of the current operation.
assertScorm(!scenario.greeting.hidden, "Greeting is visible");
// Apply the next step of the current operation.
assertScorm(scenario.sessionWindow.pipwerks.SCORM.version === "1.2", "SCORM 1.2 is explicit");
// Define name for the current operation.
for (const name of [undefined, null, "", "   ", ",", " , ", 123]) {
    // Apply the next step of the current operation.
    scenario = testScormSession({name});
    // Update readable text without interpreting HTML.
    assertScorm(scenario.greeting.textContent === "ברוכים הבאים!", "Missing/malformed name is safe");
// Finish the current block or data structure.
}
// Apply the next step of the current operation.
scenario = testScormSession({name: "דנה"});
// Update readable text without interpreting HTML.
assertScorm(scenario.greeting.textContent === "ברוכים הבאים, דנה!", "Unseparated name");
// Define options for the current operation.
for (const options of [{missingApi: true}, {rejectConnection: true}, {throwOnInit: true}]) {
    // Apply the next step of the current operation.
    scenario = testScormSession(options);
    // Apply the next step of the current operation.
    assertScorm(!scenario.sessionWindow.kubiyaScorm.connected, "Offline session stays disconnected");
    // Apply the next step of the current operation.
    assertScorm(!scenario.notice.hidden, "Offline learner receives notice");
// Finish the current block or data structure.
}
// Define mode for the current operation.
for (const mode of ["review", "preview", "browse"]) {
    // Apply the next step of the current operation.
    scenario = testScormSession({mode});
    // Apply the next step of the current operation.
    assertScorm(scenario.sessionWindow.kubiyaScorm.mode === mode, "Read-only mode retained");
    // Apply the next step of the current operation.
    assertScorm(!scenario.notice.hidden, "Read-only notice displayed");
// Finish the current block or data structure.
}
// Apply the next step of the current operation.
scenario = testScormSession({name: "דנה"});
// Apply the next step of the current operation.
scenario.windowEvents.pagehide();
// Apply the next step of the current operation.
scenario.windowEvents.pagehide();
// Apply the next step of the current operation.
assertScorm(scenario.calls.terminate === 1, "Terminate once");
// Apply the next step of the current operation.
assertScorm(!scenario.sessionWindow.kubiyaScorm.connected, "Disconnected after close");
// Apply the next step of the current operation.
scenario.windowEvents.pageshow({persisted: true});
// Apply the next step of the current operation.
assertScorm(scenario.calls.initialize === 2, "Restore reconnects");
// Apply the next step of the current operation.
assertScorm(!scenario.sessionWindow.kubiyaScorm.closed, "Restore clears closed state");
// Apply the next step of the current operation.
"SCORM tests passed: names, offline/error cases, read-only modes, termination, cache restore";
