/* Verify missing, partial, incorrect and complete multiple-response submissions. */
(function () {
    const handlers = {};
    const feedback = {textContent: ''};
    const choices = finderStockOptions.map(() => ({checked: false, focus() {}}));
    const panel = {hidden: true, innerHTML: '', querySelector: selector => selector === '#finderAlternativeFeedback' ? feedback : {addEventListener: (event, callback) => {handlers[selector] = callback;}}, querySelectorAll: () => choices};
    const chosen = {innerHTML: '', hidden: true};
    document.getElementById = id => id === 'finderStockQuestion' ? panel : chosen;
    window.kubiyaScorm = {connected: false};
    showFinderStockQuestion(gamesCatalog[0]);
    if (/\n\s*\/\//.test(panel.innerHTML + chosen.innerHTML)) throw Error('Source comments leaked into learner content');
    function submit(indices) {
        choices.forEach((choice, index) => {choice.checked = indices.includes(index);});
        handlers['#submitFinderStockAnswer']();
        return feedback.textContent;
    }
    if (!submit([]).includes('תשובה חסרה')) throw Error('Missing response validation');
    if (!submit([0]).includes('תשובה חלקית')) throw Error('Partial response feedback');
    if (!submit([2]).includes('לא נכון')) throw Error('Wrong response feedback');
    if (!submit([0, 1, 3]).includes('נכון מאוד')) throw Error('Complete response feedback');
    return 'Practice tests passed: missing, partial, wrong, correct and clean generated markup';
}());
