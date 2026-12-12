// בדיקת התנהגות המקלדת והמיקוד בהתאם לשלב הבא.
function verifyAccessibilityKeyboard() {
    // בדיקת התנהגות המקלדת והמיקוד בהתאם לשלב הבא.
    const events = {};
    // בדיקת התנהגות המקלדת והמיקוד בהתאם לשלב הבא.
    const effects = {closed: 0, toggleFocused: 0, destinationFocused: 0};
    // בדיקת התנהגות המקלדת והמיקוד בהתאם לשלב הבא.
    const menu = {classList: {contains: () => true}, addEventListener: (type, listener) => {events[type] = listener;}};
    // בדיקת התנהגות המקלדת והמיקוד בהתאם לשלב הבא.
    const toggle = {focus: () => effects.toggleFocused++};
    // בדיקת התנהגות המקלדת והמיקוד בהתאם לשלב הבא.
    const destination = {setAttribute: (name, value) => {effects[name] = value;}, focus: () => effects.destinationFocused++};
    // בדיקת התנהגות המקלדת והמיקוד בהתאם לשלב הבא.
    const link = {hash: '#takeaway', addEventListener: (type, listener) => {events.link = listener;}};
    // בדיקת התנהגות המקלדת והמיקוד בהתאם לשלב הבא.
    const document = {addEventListener: (type, listener) => {events.ready = listener;}, getElementById: id => id === 'navbarContent' ? menu : destination, querySelector: () => toggle, querySelectorAll: () => [link]};
    // בדיקת התנהגות המקלדת והמיקוד בהתאם לשלב הבא.
    const bootstrap = {Collapse: {getOrCreateInstance: () => ({hide: () => effects.closed++})}};
    // בדיקת התנהגות המקלדת והמיקוד בהתאם לשלב הבא.
    new Function('document', 'bootstrap', 'requestAnimationFrame', ACCESSIBILITY_SOURCE)(document, bootstrap, callback => callback());
    // בדיקת התנהגות המקלדת והמיקוד בהתאם לשלב הבא.
    events.ready();
    // בדיקת התנהגות המקלדת והמיקוד בהתאם לשלב הבא.
    events.keydown({key: 'Escape', preventDefault() {}});
    // בדיקת התנהגות המקלדת והמיקוד בהתאם לשלב הבא.
    if (effects.closed !== 1 || effects.toggleFocused !== 1) throw new Error('Escape/menu focus regression');
    // בדיקת התנהגות המקלדת והמיקוד בהתאם לשלב הבא.
    events.link();
    // בדיקת התנהגות המקלדת והמיקוד בהתאם לשלב הבא.
    if (effects.destinationFocused !== 1 || effects.tabindex !== '-1') throw new Error('Section navigation focus regression');
    // בדיקת התנהגות המקלדת והמיקוד בהתאם לשלב הבא.
    return 'Keyboard tests passed: menu Escape, focus return, section focus';
}
// בדיקת התנהגות המקלדת והמיקוד בהתאם לשלב הבא.
verifyAccessibilityKeyboard();
