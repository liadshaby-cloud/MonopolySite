/* Verify that compact mobile results preserve content and exact desktop ordering. */
(function () {
    // Model only the DOM operations used by the real responsive-copy helpers.
    class Element {
        constructor(tag, className = '', text = '') { this.tagName = tag.toUpperCase(); this.className = className; this.textContent = text; this.childNodes = []; this.parent = null; }
        get children() { return this.childNodes.filter(node => node.tagName !== '#COMMENT'); }
        append(...nodes) { nodes.forEach(node => {node.remove(); node.parent = this; this.childNodes.push(node);}); }
        before(...nodes) { const parent = this.parent; let index = parent.childNodes.indexOf(this); nodes.forEach(node => {node.remove(); node.parent = parent; parent.childNodes.splice(index++, 0, node);}); }
        remove() { if (this.parent) { const siblings = this.parent.childNodes; siblings.splice(siblings.indexOf(this), 1); this.parent = null; } }
        replaceWith(...nodes) { this.before(...nodes); this.remove(); }
        querySelectorAll(selector) { const className = selector.slice(1); return this.children.flatMap(node => [...(node.className.split(' ').includes(className) ? [node] : []), ...node.querySelectorAll(selector)]); }
        querySelector(selector) { return this.querySelectorAll(selector)[0] || null; }
    }
    // Use the real helper bodies from the shipped mobile implementation.
    const compact = MOBILE_SOURCE.match(/function compactFinderCopy\(\) \{[\s\S]*?\n \}/);
    const restore = MOBILE_SOURCE.match(/function restoreFinderCopy\(\) \{[\s\S]*?\n \}/);
    if (!compact || !restore) throw Error('Mobile finder helpers unavailable');
    // Test both an exact match and a nearest-match warning.
    for (const exact of [true, false]) {
        const root = new Element('main');
        const result = new Element('div');
        const card = new Element('div', 'matched-game-card');
        const identity = new Element('div', 'finder-game-identity');
        const description = new Element('p', 'finder-game-description', 'Full original description');
        const metrics = new Element('div', 'finder-game-metrics');
        const fit = new Element('p', 'finder-game-fit', exact ? 'נימוק ההתאמה ללקוח: התאמה מלאה!' : 'זהו המשחק הקרוב ביותר');
        card.append(identity, description, metrics, fit); result.append(card); root.append(result);
        const originalOrder = [...card.children];
        const document = {createElement: tag => new Element(tag), createComment: () => new Element('#comment'), querySelectorAll: selector => root.querySelectorAll(selector)};
        const mobile = {matches: true};
        const api = new Function('document', 'result', 'mobile', 'const finderCopyHomes = new WeakMap();\n' + compact[0] + '\n' + restore[0] + '\nreturn {compactFinderCopy, restoreFinderCopy};')(document, result, mobile);
        api.compactFinderCopy(); api.compactFinderCopy();
        // Mutation notifications must not repeatedly wrap the same result.
        if (card.querySelectorAll('.finder-description-details').length !== 1) throw Error('Duplicate finder disclosure');
        if (!card.querySelector('.finder-description-details').children.includes(description)) throw Error('Original description lost');
        const note = card.querySelector('.mobile-finder-fit-summary');
        if (!note || (!exact && !note.textContent.includes('התאמה חלקית'))) throw Error('Partial-fit warning hidden');
        // Returning to desktop must preserve the exact original node identity and order.
        mobile.matches = false; api.restoreFinderCopy();
        if (card.children.length !== originalOrder.length || card.children.some((node, index) => node !== originalOrder[index])) throw Error('Desktop result order changed');
        if (card.childNodes.length !== originalOrder.length) throw Error('Finder position marker left behind');
    }
    return 'Mobile finder tests passed: compact disclosure, visible partial-fit warning, exact desktop restoration';
}());
