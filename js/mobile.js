/* Adapt existing interactions without duplicating their state. */
document.addEventListener('DOMContentLoaded', () => {
 const mobile = matchMedia('(max-width:767.98px)');
 const tools = document.querySelector('.floating-tools');
 const toolsHome = document.createComment('floating-tools-position');
 const menuToggle = document.querySelector('#mainNavbar .navbar-toggler');
 tools.before(toolsHome);

 function placeTools() {
  if (mobile.matches) menuToggle.after(tools);
  else toolsHome.after(tools);
 }

 placeTools();
 mobile.addEventListener('change', placeTools);

 const short = (selector, texts) => document.querySelectorAll(selector).forEach((node,i) => {
  const original=node.innerHTML;
  const update=()=>{node.innerHTML=mobile.matches && typeof texts[i] === "string" ? texts[i] : original;};
  update(); mobile.addEventListener('change',update);
 });
 short('.game-value-card .game-value-description', ['לומדים לספור ולקרוא, מפתחים זיכרון ומגלים נושאים חדשים.','מתרגלים הקשבה, שיתוף פעולה וקבלת החלטות יחד.','משחקים בכל מקום, בלי מסכים ובלי ציוד מיוחד.','מפתחים סבלנות, מתרגלים המתנה ומחזקים את הריכוז.']);
 short('.game-value-subtitle',['ארבע סיבות לבחור במשחקי קופסה.<br>החליקו וגלו מה הם נותנים ללקוח.']);
 short('#shelfInstructions',['בחרו קטגוריה ולחצו על משחק לפרטים.']);
 short('#takeaway .section-intro > p',['הזינו את העדפות הלקוח<br>ומצאו את המשחק המתאים.']);
 short('.hero-subtitle',['מכירים משחקים ומתאימים אותם ללקוח.']);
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
 const position = document.createElement('p');
 position.className = 'mobile-carousel-position';
 position.setAttribute('role','status');
 position.setAttribute('aria-live','polite');
 const arrows = [];
 grid.id = 'mobileValueCards';
 function pages() {
  const two = matchMedia('(min-width:360px) and (max-width:767.98px)').matches && !document.documentElement.hasAttribute('data-large-text');
  return cards.filter((_,index)=>!two || index%2===0);
 }
 function nearestPage() {
  const items=pages(), right=grid.getBoundingClientRect().right;
  return items.reduce((best,card,index)=>Math.abs(card.getBoundingClientRect().right-right)<Math.abs(items[best].getBoundingClientRect().right-right)?index:best,0);
 }
 function updateCarousel() {
  const items=pages(), active=nearestPage();
  arrows[0].disabled=active===0;
  arrows[1].disabled=active===items.length-1;
  position.textContent=`${active+1} מתוך ${items.length}`;
 }
 for(const [label,arrow,change] of [['הכרטיסיות הקודמות','→',-1],['הכרטיסיות הבאות','←',1]]) {
  const button=document.createElement('button');
  button.type='button';button.textContent=arrow;
  button.setAttribute('aria-label',label);button.setAttribute('aria-controls',grid.id);
  button.addEventListener('click',()=>{
   const items=pages(),target=items[Math.max(0,Math.min(items.length-1,nearestPage()+change))];
   const delta=target.getBoundingClientRect().right-grid.getBoundingClientRect().right;
   grid.scrollBy({left:delta,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});
  });
  arrows.push(button);controls.append(button);
 }
 let carouselFrame;
 grid.addEventListener('scroll',()=>{cancelAnimationFrame(carouselFrame);carouselFrame=requestAnimationFrame(updateCarousel);},{passive:true});
 window.addEventListener('resize',updateCarousel);
 new MutationObserver(()=>requestAnimationFrame(updateCarousel)).observe(document.documentElement,{attributes:true,attributeFilter:['data-large-text']});
 carousel.append(controls,position);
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

// Keep shelf covers compact; show their complete details at a readable size.
document.addEventListener('DOMContentLoaded', () => {
 const shelf = document.getElementById('gamesCardsContainer');
 const dialog = document.createElement('dialog');
 dialog.className = 'mobile-dialog shelf-detail-dialog';
 dialog.setAttribute('aria-labelledby', 'mobileShelfTitle');
 const close = document.createElement('button');
 close.type = 'button';
 close.className = 'mobile-dialog-close';
 close.textContent = '×';
 close.setAttribute('aria-label', 'סגירת פרטי המשחק');
 const content = document.createElement('div');
 dialog.append(close, content);
 document.body.append(dialog);
 close.addEventListener('click', () => dialog.close());
 shelf.addEventListener('click', event => {
  if (!matchMedia('(max-width:767.98px)').matches) return;
  const trigger = event.target.closest('.flip-card-trigger');
  if (!trigger) return;
  event.preventDefault();
  event.stopImmediatePropagation();
  const detail = trigger.querySelector('.flip-card-back').cloneNode(true);
  detail.removeAttribute('id');
  detail.removeAttribute('aria-hidden');
  detail.querySelector('.flip-back-title').id = 'mobileShelfTitle';
  const style = getComputedStyle(trigger);
  for (const property of ['--category-ink', '--category-title-color']) {
   dialog.style.setProperty(property, style.getPropertyValue(property));
  }
  content.replaceChildren(detail);
  dialog.showModal();
 }, true);
 matchMedia('(max-width:767.98px)').addEventListener('change', event => {
  if (!event.matches && dialog.open) dialog.close();
 });
});

// Split the game finder into three mobile steps without duplicating fields or changing values.
function initMobileFinderSteps() {
    const form = document.getElementById('takeawayForm');
    const fields = document.getElementById('finderNeedsFields');
    const submitArea = document.querySelector('.finder-submit-area');
    if (!form || !fields || !submitArea) return;
    const mobile = matchMedia('(max-width:767.98px)');
    const steps = [fields.querySelector('.finder-numeric-group'), fields.querySelector('[data-question="duration"]'), fields.querySelector('[data-question="category"]')];
    if (steps.some(step => !step)) return;
    const titles = ['מי משחקים?', 'כמה זמן משחקים?', 'איזה סוג משחק מחפשים?'];
    let currentStep = 0;
    // Announce the current step to screen readers.
    const heading = document.createElement('p');
    heading.className = 'finder-step-heading';
    heading.tabIndex = -1;
    heading.setAttribute('role', 'status');
    fields.before(heading);
    const controls = document.createElement('div');
    controls.className = 'finder-step-controls';
    const previous = document.createElement('button');
    previous.type = 'button';
    previous.textContent = 'הקודם';
    const next = document.createElement('button');
    next.type = 'button';
    next.textContent = 'הבא';
    controls.append(previous, next);
    fields.after(controls);
    // Show all fields on desktop and only the active step on mobile.
    function renderStep(focus = false) {
        steps.forEach((step, index) => step.classList.toggle('finder-step-hidden', mobile.matches && index !== currentStep));
        submitArea.classList.toggle('finder-step-hidden', mobile.matches && currentStep !== steps.length - 1);
        heading.textContent = `שלב ${currentStep + 1} מתוך ${steps.length}: ${titles[currentStep]}`;
        previous.hidden = currentStep === 0;
        next.hidden = currentStep === steps.length - 1;
        if (focus && mobile.matches) heading.focus({preventScroll:true});
    }
    // Validate input before advancing to the next step.
    function advanceStep() {
        const questions = currentStep === 0 ? steps[0].querySelectorAll('[data-question]') : [steps[currentStep]];
        const invalid = Array.from(questions, question => validateTakeawayQuestion(question)).find(Boolean);
        if (invalid) { invalid.focus(); return; }
        currentStep = Math.min(currentStep + 1, steps.length - 1);
        renderStep(true);
    }
    next.addEventListener('click', advanceStep);
    previous.addEventListener('click', () => { currentStep = Math.max(0, currentStep - 1); renderStep(true); });
    // Pressing Enter in an earlier step advances instead of submitting the search.
    form.addEventListener('submit', event => {
        if (!mobile.matches) return;
        if (currentStep < steps.length - 1) {
            event.preventDefault();
            event.stopImmediatePropagation();
            advanceStep();
            return;
        }
        const invalid = Array.from(fields.querySelectorAll('[data-question]'), question => validateTakeawayQuestion(question)).find(Boolean);
        if (invalid) {
            event.preventDefault();
            event.stopImmediatePropagation();
            currentStep = steps.findIndex(step => step.contains(invalid));
            renderStep();
            invalid.focus();
        }
    }, true);
    // Reset to the first step for a new search and update when the viewport changes.
    form.addEventListener('reset', () => { currentStep = 0; renderStep(); });
    document.getElementById('editFinderBtn')?.addEventListener('click', () => { currentStep = 0; renderStep(); }, true);
    mobile.addEventListener('change', () => renderStep());
    renderStep();
}
document.addEventListener('DOMContentLoaded', initMobileFinderSteps);

/* Page through the shelf without changing card selection or detail dialogs. */
document.addEventListener('DOMContentLoaded',()=>{
 const track=document.getElementById('gamesCardsContainer');
 const previous=document.querySelector('[data-shelf-prev]'),next=document.querySelector('[data-shelf-next]');
 if(!track||!previous||!next)return;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 function update(){const p=Math.abs(track.scrollLeft),max=Math.max(0,track.scrollWidth-track.clientWidth);previous.disabled=p<2;next.disabled=p>=max-2;}
 function move(direction){
  const cards=[...track.children],last=Math.max(0,cards.length-2),starts=cards.filter((_,i)=>i<=last&&i%2===0);
  if(last%2)starts.push(cards[last]);if(starts.length<2)return;
  const right=track.getBoundingClientRect().right,distance=c=>c.getBoundingClientRect().right-right;
  const current=starts.reduce((best,c,i)=>Math.abs(distance(c))<Math.abs(distance(starts[best]))?i:best,0);
  const target=starts[Math.max(0,Math.min(starts.length-1,current+direction))];
  track.scrollBy({left:distance(target),behavior:reduced.matches?'auto':'smooth'});
 }
 previous.addEventListener('click',()=>move(-1));next.addEventListener('click',()=>move(1));
 track.addEventListener('scroll',update,{passive:true});
 new ResizeObserver(update).observe(track);
 new MutationObserver(()=>{track.scrollLeft=0;requestAnimationFrame(update);}).observe(track,{childList:true});
 update();
});
