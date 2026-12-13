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
    // Reproduce the reported mismatch and check every result across age/player boundaries.
    for (const category of Object.keys(categoriesMeta)) {
        for (const duration of ['15', '30', '60', 'unlimited']) {
            if (findBestMatchingGame(4, 12, duration, category) !== null) throw Error('Unsuitable game offered to age 4 / 12 players');
            for (const age of [4, 5, 8, 18, 99]) {
                for (let players = 1; players <= 12; players++) {
                    const result = findBestMatchingGame(age, players, duration, category);
                    const eligible = gamesCatalog.filter(game => game.category === category && game.showOnShelf !== false &&
                        age >= game.minAge && players >= game.minPlayers && players <= game.maxPlayers &&
                        (duration === 'unlimited' || game.durationBucket === duration));
                    if (Boolean(result) !== Boolean(eligible.length)) throw Error('Missing or false exact match');
                    if (result && (!result.isExactFit || !eligible.includes(result.primaryGame))) throw Error('Finder accepted an unsuitable game');
                    const excluded = new Set();
                    let current = result;
                    while (current) {
                        const game = current.primaryGame;
                        if (excluded.has(game.id) || !eligible.includes(game) || (excluded.size && !game.inStock)) throw Error('Invalid reroll result');
                        excluded.add(game.id);
                        current = findBestMatchingGame(age, players, duration, category, excluded);
                    }
                }
            }
        }
    }
    return 'Practice tests passed: response feedback and strict finder eligibility, no-match and reroll boundaries';
}());
