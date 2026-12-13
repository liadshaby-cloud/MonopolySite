/* Adapt existing interactions without duplicating their state. */
document.addEventListener('DOMContentLoaded', () => {
 const mobile = matchMedia('(max-width:767.98px)');
 const short = (selector, texts) => document.querySelectorAll(selector).forEach((node,i) => {
  const original=node.innerHTML;
  const update=()=>{node.innerHTML=mobile.matches && typeof texts[i] === "string" ? texts[i] : original;};
  update(); mobile.addEventListener('change',update);
 });
 short('.game-value-card .game-value-description', ['לומדים לספור ולקרוא, מפתחים זיכרון ומגלים נושאים חדשים.','מתרגלים הקשבה, שיתוף פעולה וקבלת החלטות יחד.','משחקים בכל מקום, בלי מסכים ובלי ציוד מיוחד.','מפתחים סבלנות, מתרגלים המתנה ומחזקים את הריכוז.']);
 short('#shelfInstructions',['בחרו קטגוריה ולחצו על משחק לפרטים.']);
 short('#takeaway .section-intro > p',['הזינו את העדפות הלקוח<br>ומצאו את המשחק המתאים.']);
 short('#simulationInstructions',['למעבר: ציון 75 ומעלה ותשובה נכונה בשאלת החובה.']);
 short('#participantFitScenario',['הלקוח מחפש משחק לשישה. המשחק מתאים ל-2-4 משתתפים, והגיל והזמן מתאימים. מה תעשו?']);
 short('#simulationFinalHeading',['שאלת סיכום']);
 const hotspotCopy = {
  players: ['מספר השחקנים שהמשחק מתאים להם. בדקו שכל המשתתפים יכולים לשחק יחד.', 'מונופול דיל מתאים ל-2-4 משתתפים.'],
  duration: ['הזמן המשוער לסבב אחד. התאימו אותו לזמן שהלקוח רוצה להקדיש.', 'מונופול דיל נמשך כ-15 דקות.'],
  age: ['הגיל המינימלי המומלץ למשחק. התאימו אותו לשחקן הצעיר ביותר.', 'מונופול דיל מומלץ מגיל 8.']
 };
 for (const [key, texts] of Object.entries(hotspotCopy)) {
  short(`#box-${key}-explanation [data-hotspot-field="definition"]`, [texts[0]]);
  short(`#box-${key}-explanation [data-hotspot-field="example"]`, [texts[1]]);
 }
 const categoryCopy = {
  cooperative: 'משחקים יחד למען מטרה משותפת. מתאימים לאוהבי עבודת צוות.',
  strategy: 'מתכננים מהלכים ומקבלים החלטות. מתאימים לאוהבי תכנון ואתגר.',
  speed: 'מזהים מהר ומגיבים בזמן. מתאימים למי שמחפש משחק קצבי.',
  thinking: 'פותרים אתגרים בעזרת היגיון וזיכרון. מתאימים לאוהבי חידות.'
 };
 const categoryDescription = document.getElementById('currentCategoryDescription');
 function updateCategoryCopy() {
  const key = document.querySelector('.category-tab-btn[aria-selected="true"]').dataset.category;
  const text = mobile.matches ? categoryCopy[key] : categoriesMeta[key].explanation;
  if (categoryDescription.textContent !== text) categoryDescription.textContent = text;
 }
 new MutationObserver(updateCategoryCopy).observe(categoryDescription, {childList:true});
 mobile.addEventListener('change',updateCategoryCopy);
 updateCategoryCopy();
 const grid = document.querySelector('.game-value-grid');
 const carousel = document.createElement('div');
 carousel.className = 'mobile-value-carousel';
 grid.before(carousel);
 carousel.append(grid);
 const controls = document.createElement('div');
 controls.className = 'mobile-carousel-controls';
 const cards = [...grid.children];
 const pageSize = 2;
 const pages = cards.filter((_, index) => index % pageSize === 0);
 let activePage = 0;
 const arrows = [];

 grid.id = 'mobileValueCards';

 function updateCarousel() {
  arrows[0].disabled = activePage === 0;
  arrows[1].disabled = activePage === pages.length - 1;
 }

 function nearestPage() {
  const right = grid.getBoundingClientRect().right;
  return pages.reduce((nearest, card, index) => {
   const distance = Math.abs(card.getBoundingClientRect().right - right);
   const nearestDistance = Math.abs(pages[nearest].getBoundingClientRect().right - right);
   return distance < nearestDistance ? index : nearest;
  }, 0);
 }

 for (const [label, arrow, change] of [['הכרטיסיות הקודמות', '→', -1], ['הכרטיסיות הבאות', '←', 1]]) {
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = arrow;
  button.setAttribute('aria-label', label);
  button.setAttribute('aria-controls', grid.id);
  button.addEventListener('click', () => {
   activePage = Math.max(0, Math.min(pages.length - 1, nearestPage() + change));
   const target = pages[activePage];
   const delta = target.getBoundingClientRect().right - grid.getBoundingClientRect().right;
   grid.scrollBy({left: delta, behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth'});
   updateCarousel();
  });
  arrows.push(button);
  controls.append(button);
 }
 let carouselFrame;
 grid.addEventListener('scroll', () => {
  cancelAnimationFrame(carouselFrame);
  carouselFrame = requestAnimationFrame(() => { activePage = nearestPage(); updateCarousel(); });
 }, {passive: true});
 carousel.append(controls);
 updateCarousel();
 const dialog=document.createElement('dialog');dialog.className='mobile-dialog';dialog.setAttribute('aria-label','פרטי הבחירה');
 const close=document.createElement('button');close.type='button';close.className='mobile-dialog-close';close.textContent='×';close.setAttribute('aria-label','סגירה');dialog.append(close);document.body.append(dialog);
 let restore=null;
 const finish=()=>{if(restore){restore();restore=null;}};
 close.onclick=()=>{dialog.close();finish();};dialog.addEventListener('close',()=>{if(!dialog.open)finish();});
 function show(node,onClose=()=>{}) {
  if(dialog.open)dialog.close();finish();
  const marker=document.createComment('mobile-dialog-position');node.before(marker);dialog.append(node);
  restore=()=>{marker.replaceWith(node);onClose();};dialog.showModal();
 }
 document.querySelectorAll('.hotspot-lens button').forEach(button=>button.addEventListener('click',()=>{
  if(!mobile.matches)return;
  const panel=document.getElementById(button.getAttribute('aria-controls'));
  document.querySelectorAll('.hotspot-lens button').forEach(other=>{if(other!==button){other.setAttribute('aria-expanded','false');document.getElementById(other.getAttribute('aria-controls')).hidden=true;}});
  if(!panel.hidden)show(panel,()=>{panel.hidden=true;button.setAttribute('aria-expanded','false');});
 }));
 const result = document.getElementById('takeawayResultPanel');
 const chest = document.getElementById('finderLuckyChest');
 const decision = document.getElementById('finderDecisionPanel');
 const question = document.getElementById('finderStockQuestion');
 const submit = document.getElementById('findGameBtn');
 const reopen = document.createElement('button');
 reopen.type = 'button';
 reopen.className = 'btn btn-primary mobile-result-reopen';
 reopen.textContent = 'הצגת המשחק שנמצא';
 reopen.hidden = true;
 chest.before(reopen);

 const pause = document.createElement('button');
 pause.type = 'button';
 pause.className = 'btn btn-outline-primary mobile-finder-pause';
 pause.textContent = 'השהיית מעבר אוטומטי';
 pause.hidden = true;
 const alternateDelay = 7000;
 let alternateTimer;
 let pausedResult;
 let wasSearching = false;

 function stopAutoAdvance() {
  clearTimeout(alternateTimer);
  alternateTimer = undefined;
  pause.hidden = true;
 }

 function openResult() {
  if (dialog.contains(chest)) return;
  const marker = document.createComment('decision-position');
  decision.before(marker);
  show(chest, () => {
   stopAutoAdvance();
   // Restore the general-purpose dialog styling when the finder closes.
   dialog.classList.remove("mobile-finder-dialog");
   marker.replaceWith(decision);
   pause.remove();
   if (mobile.matches) {
    if (!question.hidden) question.focus({ preventScroll: true });
    else if (!reopen.hidden) reopen.focus({ preventScroll: true });
    else if (!submit.disabled) submit.focus({ preventScroll: true });
   }
  });
  // The detached finder needs its own layout and action-color variables.
  dialog.classList.add("mobile-finder-dialog");
  // Keep the decision controls outside the independently scrollable game details.
  dialog.append(decision, pause);
 }

 // Remember original fit-paragraph locations without retaining discarded search results.
 const finderCopyHomes = new WeakMap();
 // Keep optional prose available without forcing it into the initial mobile result view.
 function compactFinderCopy() {
  // Desktop results retain their original markup and full description.
  if (!mobile.matches) return;
  // Operate only on the currently displayed result card.
  const card = result.querySelector('.matched-game-card');
  // Repeated mutation notifications must not add duplicate disclosures.
  if (!card || card.querySelector('.finder-description-details')) return;
  // Preserve the original nodes so their complete wording remains accessible.
  const description = card.querySelector('.finder-game-description');
  const fit = card.querySelector('.finder-game-fit');
  // Cards without a description need no additional disclosure control.
  if (!description) return;
  // Use a native disclosure element for keyboard and touch access.
  const details = document.createElement('details');
  // Scope the compact result styling to this optional content area.
  details.className = 'finder-description-details';
  // Give the disclosure a concise, descriptive label.
  const summary = document.createElement('summary');
  // Keep the label meaningful even when no fit explanation is available.
  summary.textContent = fit ? 'פרטי המשחק וההתאמה' : 'פרטים על המשחק';
  // Insert the disclosure at the description's original position.
  description.before(details);
  // Move the original prose without copying or truncating it.
  details.append(summary, description);
  // Keep a partial-fit warning visible before the user accepts a game.
  if (fit) {
   // Show the fit conclusion while retaining the detailed reasoning in the disclosure.
   const note = document.createElement('p');
   // Mark the short note for desktop cleanup and compact styling.
   note.className = 'mobile-finder-fit-summary';
   // Never present a nearest-match result as a complete fit.
   note.textContent = fit.textContent.includes('התאמה מלאה!')
    ? 'המשחק מתאים לנתונים שהזנתם.'
    : 'התאמה חלקית - בדקו את נתוני המשחק לפני הבחירה.';
   // Keep the conclusion above the optional prose.
   details.before(note);
   // Preserve the full explanation inside the accessible disclosure.
   // Mark the explanation's original position so desktop ordering is preserved exactly.
   const fitHome = document.createComment('finder-fit-position');
   // Keep the marker next to the existing metrics until the paragraph is restored.
   fit.before(fitHome);
   // Associate the original location with this disclosure only.
   finderCopyHomes.set(details, {fit, fitHome});
   details.append(fit);
  }
 }
 // Restore the exact original description nodes when returning to desktop layout.
 function restoreFinderCopy() {
  // Remove mobile-only fit summaries after restoring the full explanation.
  document.querySelectorAll('.mobile-finder-fit-summary').forEach(note => note.remove());
  // Unwrap the original paragraphs without retaining the mobile disclosure summary.
  document.querySelectorAll('.finder-description-details').forEach(details => {
   // Return the fit explanation to its original position after the metrics.
   const original = finderCopyHomes.get(details);
   // Move the original node rather than recreating its content.
   if (original) original.fitHome.replaceWith(original.fit);
   // Release the location metadata after restoration.
   finderCopyHomes.delete(details);
   // Restore content nodes in their existing order.
   details.replaceWith(...Array.from(details.children).filter(child => child.tagName !== 'SUMMARY'));
  });
 }
 // Apply desktop cleanup whenever the mobile breakpoint is left.
 mobile.addEventListener('change', () => { if (!mobile.matches) restoreFinderCopy(); });
 function syncResult() {
  const searching = chest.getAttribute('aria-busy') === 'true';
  const hasResult = !result.classList.contains('d-none');
  // Keep each newly rendered mobile result compact without hiding its actions.
  if (hasResult) compactFinderCopy();
  reopen.hidden = !hasResult;
  const started = searching && !wasSearching;
  wasSearching = searching;
  if (!mobile.matches) return;
  if (started) openResult();
  if (!dialog.open || !dialog.contains(chest)) return;

  if (!question.hidden || (!hasResult && !searching && !document.getElementById('luckyChestStatus').textContent)) {
   dialog.close();
   finish();
   return;
  }

  const nextGame = hasResult && document.getElementById('rerollFinderGame');
  if (!nextGame || nextGame.disabled || nextGame.dataset.outOfStock !== 'true') {
   stopAutoAdvance();
   return;
  }
  if (alternateTimer !== undefined || nextGame === pausedResult) return;
  pause.hidden = false;
  alternateTimer = setTimeout(() => {
   stopAutoAdvance();
   if (dialog.open && nextGame.isConnected && !nextGame.disabled) nextGame.click();
  }, alternateDelay);
 }

 pause.addEventListener('click', () => {
  pausedResult = document.getElementById('rerollFinderGame');
  stopAutoAdvance();
  pausedResult.focus();
 });
 reopen.addEventListener('click', () => {
  openResult();
  syncResult();
 });
 const finderObserver = new MutationObserver(syncResult);
 finderObserver.observe(chest, { attributes: true, attributeFilter: ['aria-busy'] });
 finderObserver.observe(result, { attributes: true, attributeFilter: ['class'] });

 mobile.addEventListener('change', () => {
  if (!mobile.matches && dialog.open) {
   dialog.close();
   finish();
  }
 });
});

// Display the existing finder inputs in three mobile steps without copying their state.
function initMobileFinderSteps() {
    // Keep the desktop form unchanged when any required part is absent.
    const form = document.getElementById('takeawayForm');
    // Reuse the actual input groups so selected values survive navigation.
    const fields = document.getElementById('finderNeedsFields');
    // The search action is outside the form and appears only on the last mobile step.
    const submitArea = document.querySelector('.finder-submit-area');
    // Stop safely if this page does not contain the finder.
    if (!form || !fields || !submitArea) return;
    // Follow the same breakpoint as the other mobile interactions.
    const mobile = matchMedia('(max-width:767.98px)');
    // Preserve the existing age and player controls as a single first step.
    const steps = [fields.querySelector('.finder-numeric-group'), fields.querySelector('[data-question="duration"]'), fields.querySelector('[data-question="category"]')];
    // Avoid partially hiding an incomplete form.
    if (steps.some(step => !step)) return;
    // Track only the visible step; the form owns all answers.
    let currentStep = 0;
    // Group the step navigation under the active inputs.
    const controls = document.createElement('div');
    // Apply the mobile navigation layout.
    controls.className = 'finder-step-controls';
    // Create a native keyboard-operable previous button.
    const previous = document.createElement('button');
    // Previous navigation must not submit the form.
    previous.type = 'button';
    // Give the control its visible accessible name.
    previous.textContent = 'הקודם';
    // Create a separate next button for the early steps.
    const next = document.createElement('button');
    // Validate the active step before advancing instead of submitting early.
    next.type = 'button';
    // Give the control its visible accessible name.
    next.textContent = 'הבא';
    // Keep navigation order consistent with the right-to-left layout.
    controls.append(previous, next);
    // Keep both buttons inside the existing form.
    fields.after(controls);
    // Apply visibility after navigation, reset, and breakpoint changes.
    function renderStep(focus = false) {
        // Restore every original group when returning to desktop.
        steps.forEach((step, index) => step.classList.toggle('finder-step-hidden', mobile.matches && index !== currentStep));
        // Keep search available on desktop and on the final mobile step.
        submitArea.classList.toggle('finder-step-hidden', mobile.matches && currentStep !== steps.length - 1);
        // No previous step exists at the beginning.
        previous.hidden = currentStep === 0;
        // The existing search action replaces Next on the last step.
        next.hidden = currentStep === steps.length - 1;
        // Focus the new context without forcing extra page scrolling.
        if (focus && mobile.matches) (steps[currentStep].querySelector('input:checked') || steps[currentStep].querySelector('input'))?.focus({preventScroll:true});
    }
    // Validate the real controls before hiding their current step.
    function advanceStep() {
        // The first step contains two questions; later steps contain one each.
        const questions = currentStep === 0 ? steps[0].querySelectorAll('[data-question]') : [steps[currentStep]];
        // Validate all current questions while remembering the first error.
        const invalid = Array.from(questions, question => validateTakeawayQuestion(question)).find(Boolean);
        // Leave invalid input visible and reachable by keyboard.
        if (invalid) { invalid.focus(); return; }
        // Advance at most to the final selection step.
        currentStep = Math.min(currentStep + 1, steps.length - 1);
        // Announce the newly visible step.
        renderStep(true);
    }
    // Advance using the native button's click and keyboard behavior.
    next.addEventListener('click', advanceStep);
    // Returning to a previous step keeps all previously entered values.
    previous.addEventListener('click', () => { currentStep = Math.max(0, currentStep - 1); renderStep(true); });
    // Intercept early Enter submissions before the existing search handler runs.
    form.addEventListener('submit', event => {
        // Leave desktop submission untouched.
        if (!mobile.matches) return;
        // Treat Enter on an early step exactly like Next.
        if (currentStep < steps.length - 1) {
            // Prevent both browser submission and the application's search handler.
            event.preventDefault();
            // Stop the existing bubbling handler from searching incomplete criteria.
            event.stopImmediatePropagation();
            // Reuse the same validation and navigation behavior.
            advanceStep();
            // Wait until the learner reaches the last step.
            return;
        }
        // Recheck every step before allowing the existing full-form submission.
        const invalid = Array.from(fields.querySelectorAll('[data-question]'), question => validateTakeawayQuestion(question)).find(Boolean);
        // Reveal a previous invalid answer before the existing handler can focus it.
        if (invalid) {
            // Cancel search until all criteria are valid.
            event.preventDefault();
            // Prevent a second validation pass from focusing a hidden control.
            event.stopImmediatePropagation();
            // Find the step containing the invalid control.
            currentStep = steps.findIndex(step => step.contains(invalid));
            // Restore its full question and error message.
            renderStep();
            // Move keyboard focus to the question needing attention.
            invalid.focus();
        }
    }, true);
    // A reset starts a new search at the first step.
    form.addEventListener('reset', () => { currentStep = 0; renderStep(); });
    // Reveal age before the existing Edit handler focuses it.
    document.getElementById('editFinderBtn')?.addEventListener('click', () => { currentStep = 0; renderStep(); }, true);
    // Restore the full desktop layout immediately when resizing.
    mobile.addEventListener('change', () => renderStep());
    // Apply the correct initial layout without moving the user's focus.
    renderStep();
}
// Initialize after the original form has attached its validation handlers.
document.addEventListener('DOMContentLoaded', initMobileFinderSteps);

document.addEventListener('DOMContentLoaded', () => {
 const track = document.getElementById('gamesCardsContainer');
 const previous = document.querySelector('[data-shelf-prev]');
 const next = document.querySelector('[data-shelf-next]');
 const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

 function updateArrows() {
  const position = Math.abs(track.scrollLeft);
  previous.disabled = position < 1;
  next.disabled = position >= track.scrollWidth - track.clientWidth - 1;
 }

 function move(direction) {
  const cards = [...track.children];
  const last = Math.max(0, cards.length - 2);
  const starts = cards.filter((_, index) => index <= last && index % 2 === 0);
  if (last % 2 !== 0) starts.push(cards[last]);
  if (starts.length < 2) return;

  const trackRight = track.getBoundingClientRect().right;
  const distance = card => card.getBoundingClientRect().right - trackRight;
  const current = starts.reduce((nearest, card, index) =>
   Math.abs(distance(card)) < Math.abs(distance(starts[nearest])) ? index : nearest, 0);
  const target = starts[Math.max(0, Math.min(starts.length - 1, current + direction))];

  track.scrollBy({
   left: distance(target),
   behavior: reducedMotion.matches ? 'instant' : 'smooth'
  });
  updateArrows();
 }

 previous.addEventListener('click', () => move(-1));
 next.addEventListener('click', () => move(1));
 track.addEventListener('scroll', updateArrows, { passive: true });
 new ResizeObserver(updateArrows).observe(track);
 new MutationObserver(() => {
  track.scrollTo({ left: 0, behavior: 'instant' });
  updateArrows();
 }).observe(track, { childList: true });
 updateArrows();
});
