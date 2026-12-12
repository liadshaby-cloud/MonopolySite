// Define verifyAccessibilityKeyboard for the current operation.
function verifyAccessibilityKeyboard() {
    // Define events for the current operation.
    const events = {};
    // Define effects for the current operation.
    const effects = {closed: 0, toggleFocused: 0, destinationFocused: 0};
    // Define menu for the current operation.
    const menu = {classList: {contains: () => true}, addEventListener: (type, listener) => {events[type] = listener;}};
    // Define toggle for the current operation.
    const toggle = {focus: () => effects.toggleFocused++};
    // Define destination for the current operation.
    const destination = {setAttribute: (name, value) => {effects[name] = value;}, focus: () => effects.destinationFocused++};
    // Define link for the current operation.
    const link = {hash: '#takeaway', addEventListener: (type, listener) => {events.link = listener;}};
    // Define document for the current operation.
    const document = {addEventListener: (type, listener) => {events.ready = listener;}, getElementById: id => id === 'navbarContent' ? menu : destination, querySelector: () => toggle, querySelectorAll: () => [link]};
    // Define bootstrap for the current operation.
    const bootstrap = {Collapse: {getOrCreateInstance: () => ({hide: () => effects.closed++})}};
    // Apply the next step of the current operation.
    new Function('document', 'bootstrap', 'requestAnimationFrame', ACCESSIBILITY_SOURCE)(document, bootstrap, callback => callback());
    // Apply the next step of the current operation.
    events.ready();
    // Apply the next step of the current operation.
    events.keydown({key: 'Escape', preventDefault() {}});
    // Choose the next step from the current state.
    if (effects.closed !== 1 || effects.toggleFocused !== 1) throw new Error('Escape/menu focus regression');
    // Apply the next step of the current operation.
    events.link();
    // Choose the next step from the current state.
    if (effects.destinationFocused !== 1 || effects.tabindex !== '-1') throw new Error('Section navigation focus regression');
    // Return the result to the caller.
    return 'Keyboard tests passed: menu Escape, focus return, section focus';
// Finish the current block or data structure.
}
// Apply the next step of the current operation.
verifyAccessibilityKeyboard();
