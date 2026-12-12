/* The runner injects SCORM_SOURCE before evaluating these browser-free lifecycle tests. */
// הגדרת testScormSession לשימוש בתהליך הנוכחי.
function testScormSession(options = {}) {
    // הגדרת documentEvents לשימוש בתהליך הנוכחי.
    const documentEvents = {};
    // הגדרת windowEvents לשימוש בתהליך הנוכחי.
    const windowEvents = {};
    // הגדרת greeting לשימוש בתהליך הנוכחי.
    const greeting = { textContent: "", hidden: true };
    // הגדרת notice לשימוש בתהליך הנוכחי.
    const notice = { textContent: "", hidden: true };
    // הגדרת calls לשימוש בתהליך הנוכחי.
    const calls = { initialize: 0, terminate: 0 };
    // הגדרת sessionWindow לשימוש בתהליך הנוכחי.
    const sessionWindow = { addEventListener: (name, listener) => { windowEvents[name] = listener; } };
    // הגדרת sessionDocument לשימוש בתהליך הנוכחי.
    const sessionDocument = {
        // ערך השדה getElementById ברשומת הנתונים.
        getElementById: identifier => identifier === "scormLearnerGreeting" ? greeting : notice,
        // חיבור פעולת המשתמש או אירוע הדפדפן לטיפול המתאים.
        addEventListener: (name, listener) => { documentEvents[name] = listener; }
    // סיום הבלוק או מבנה הנתונים הנוכחי.
    };
    // בחירת הפעולה לפי מצב הנתונים או הממשק.
    if (!options.missingApi) {
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        sessionWindow.pipwerks = { SCORM: {
            // ערך השדה init ברשומת הנתונים.
            init: () => {
                // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
                calls.initialize++;
                // בחירת הפעולה לפי מצב הנתונים או הממשק.
                if (options.throwOnInit) throw new Error("LMS unavailable");
                // החזרת תוצאת הפעולה לקוד שקרא לה.
                return !options.rejectConnection;
            // סיום הבלוק או מבנה הנתונים הנוכחי.
            },
            // ערך השדה get ברשומת הנתונים.
            get: field => field === "cmi.core.student_name" ? options.name : (options.mode || "normal"),
            // ערך השדה quit ברשומת הנתונים.
            quit: () => { calls.terminate++; }
        // סיום הבלוק או מבנה הנתונים הנוכחי.
        } };
    // סיום הבלוק או מבנה הנתונים הנוכחי.
    }
    // Evaluate only the project's trusted initializer against the controlled test objects.
    // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
    new Function("window", "document", "console", SCORM_SOURCE)(sessionWindow, sessionDocument, {warn: () => {}});
    // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
    documentEvents.DOMContentLoaded();
    // החזרת תוצאת הפעולה לקוד שקרא לה.
    return { sessionWindow, windowEvents, greeting, notice, calls };
// סיום הבלוק או מבנה הנתונים הנוכחי.
}
// הגדרת assertScorm לשימוש בתהליך הנוכחי.
function assertScorm(condition, message) {
    // בחירת הפעולה לפי מצב הנתונים או הממשק.
    if (!condition) throw new Error(message);
// סיום הבלוק או מבנה הנתונים הנוכחי.
}
// הגדרת scenario לשימוש בתהליך הנוכחי.
let scenario = testScormSession({name: "כהן, דנה"});
// עדכון טקסט האלמנט ללא פירוש תוכן כקוד HTML.
assertScorm(scenario.greeting.textContent === "ברוכים הבאים, דנה כהן!", "LMS family/given name order");
// ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
assertScorm(!scenario.greeting.hidden, "Greeting is visible");
// ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
assertScorm(scenario.sessionWindow.pipwerks.SCORM.version === "1.2", "SCORM 1.2 is explicit");
// הגדרת name לשימוש בתהליך הנוכחי.
for (const name of [undefined, null, "", "   ", 123]) {
    // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
    scenario = testScormSession({name});
    // עדכון טקסט האלמנט ללא פירוש תוכן כקוד HTML.
    assertScorm(scenario.greeting.textContent === "ברוכים הבאים!", "Missing/malformed name is safe");
// סיום הבלוק או מבנה הנתונים הנוכחי.
}
// ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
scenario = testScormSession({name: "דנה"});
// עדכון טקסט האלמנט ללא פירוש תוכן כקוד HTML.
assertScorm(scenario.greeting.textContent === "ברוכים הבאים, דנה!", "Unseparated name");
// הגדרת options לשימוש בתהליך הנוכחי.
for (const options of [{missingApi: true}, {rejectConnection: true}, {throwOnInit: true}]) {
    // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
    scenario = testScormSession(options);
    // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
    assertScorm(!scenario.sessionWindow.kubiyaScorm.connected, "Offline session stays disconnected");
    // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
    assertScorm(!scenario.notice.hidden, "Offline learner receives notice");
// סיום הבלוק או מבנה הנתונים הנוכחי.
}
// הגדרת mode לשימוש בתהליך הנוכחי.
for (const mode of ["review", "preview", "browse"]) {
    // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
    scenario = testScormSession({mode});
    // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
    assertScorm(scenario.sessionWindow.kubiyaScorm.mode === mode, "Read-only mode retained");
    // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
    assertScorm(!scenario.notice.hidden, "Read-only notice displayed");
// סיום הבלוק או מבנה הנתונים הנוכחי.
}
// ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
scenario = testScormSession({name: "דנה"});
// ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
scenario.windowEvents.pagehide();
// ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
scenario.windowEvents.pagehide();
// ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
assertScorm(scenario.calls.terminate === 1, "Terminate once");
// ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
assertScorm(!scenario.sessionWindow.kubiyaScorm.connected, "Disconnected after close");
// ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
scenario.windowEvents.pageshow({persisted: true});
// ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
assertScorm(scenario.calls.initialize === 2, "Restore reconnects");
// ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
assertScorm(!scenario.sessionWindow.kubiyaScorm.closed, "Restore clears closed state");
// ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
"SCORM tests passed: names, offline/error cases, read-only modes, termination, cache restore";
