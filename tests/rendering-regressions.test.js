/* Catch the display defects observed during the real Chrome/Moodle test. */
(function () {
    // Participant ranges must remain ascending even inside an LTR isolation span.
    if (formatPlayerRange({minPlayers: 3, maxPlayers: 4}) !== '3-4') throw Error('Participant range reversed');
    // A fixed number of players should not repeat the same number twice.
    if (formatPlayerRange({minPlayers: 2, maxPlayers: 2}) !== '2') throw Error('Fixed participant count repeated');
    // Open-ended games retain their descriptive upper bound.
    if (formatPlayerRange({minPlayers: 4, maxPlayers: Infinity}) !== '4 ומעלה') throw Error('Open-ended range changed');
    // Extract the actual responsive-copy function rather than reimplementing its logic.
    const helper = MOBILE_SOURCE.match(/const short = \(selector, texts\)[\s\S]*?\n \}\);/);
    const invocation = MOBILE_SOURCE.match(/short\('(\.game-value-card[^']*)', (\[[^\n]+\])/);
    if (!helper || !invocation) throw Error('Responsive card-copy implementation not found');
    // Match the page's heading/body structure, including the semantic heading change to paragraphs.
    const nodes = ['אמצעי למידה', 'original learning', 'כישורים חברתיים', 'original social', 'פתרון יעיל', 'original portable', 'פיתוח ריכוז', 'original focus']
        .map((text, index) => ({innerHTML: text, bodyCopy: index % 2 === 1}));
    const original = nodes.map(node => node.innerHTML);
    const callbacks = [];
    const mobile = {matches: true, addEventListener: (event, callback) => callbacks.push(callback)};
    const document = {querySelectorAll: selector => selector.includes('.game-value-description') ? nodes.filter(node => node.bodyCopy) : nodes};
    // Run the real helper and its real call against the controlled heading/body DOM structure.
    new Function('document', 'mobile', helper[0] + '\nshort(' + JSON.stringify(invocation[1]) + ',' + invocation[2] + ');')(document, mobile);
    if (nodes.some(node => typeof node.innerHTML !== 'string' || node.innerHTML.includes('undefined'))) throw Error('Missing mobile card text');
    if (nodes.some((node, index) => !node.bodyCopy && node.innerHTML !== original[index])) throw Error('Mobile descriptions replaced card headings');
    // Returning to desktop must restore the exact original descriptions and headings.
    mobile.matches = false;
    callbacks.forEach(callback => callback());
    if (nodes.some((node, index) => node.innerHTML !== original[index])) throw Error('Desktop copy changed after mobile switch');
    // Confirm the real HTML assigns one explicit description marker to each of the four cards.
    if ((PAGE_SOURCE.match(/class="game-value-description"/g) || []).length !== 4) throw Error('Card description marker mismatch');
    // Report successful reproduction-based coverage to the validation runner.
    return 'Rendering regressions passed: ascending ranges, four mobile cards, preserved headings and desktop restore';
}());
