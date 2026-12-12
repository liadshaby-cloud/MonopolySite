/* Adapt existing interactions without duplicating their state. */
// Connect the event to its application handler.
document.addEventListener('DOMContentLoaded', () => {
 // Define mobile for the current operation.
 const mobile = matchMedia('(max-width:767.98px)');
 // Define tools for the current operation.
 const tools = document.querySelector('.floating-tools');
 // Define toolsHome for the current operation.
 const toolsHome = document.createComment('floating-tools-position');
 // Define menuToggle for the current operation.
 const menuToggle = document.querySelector('#mainNavbar .navbar-toggler');
 // Apply the next step of the current operation.
 tools.before(toolsHome);

 // Define placeTools for the current operation.
 function placeTools() {
  // Choose the next step from the current state.
  if (mobile.matches) menuToggle.before(tools);
  // Choose the next step from the current state.
  else toolsHome.after(tools);
 // Finish the current block or data structure.
 }

 // Apply the next step of the current operation.
 placeTools();
 // Connect the event to its application handler.
 mobile.addEventListener('change', placeTools);

 // Define short for the current operation.
 const short = (selector, texts) => document.querySelectorAll(selector).forEach((node,i) => {
  // Define original for the current operation.
  const original=node.innerHTML;
  // Define update for the current operation.
  const update=()=>{node.innerHTML=mobile.matches && typeof texts[i] === "string" ? texts[i] : original;};
  // Connect the event to its application handler.
  update(); mobile.addEventListener('change',update);
 // Finish the current block or data structure.
 });
 // Apply the next step of the current operation.
 short('.game-value-card .game-value-description', ['לומדים לספור ולקרוא, מפתחים זיכרון ומגלים נושאים חדשים.','מתרגלים הקשבה, שיתוף פעולה וקבלת החלטות יחד.','משחקים בכל מקום, בלי מסכים ובלי ציוד מיוחד.','מפתחים סבלנות, מתרגלים המתנה ומחזקים את הריכוז.']);
 // Apply the next step of the current operation.
 short('.game-value-subtitle',['ארבע סיבות לבחור במשחקי קופסה.<br>החליקו וגלו מה הם נותנים ללקוח.']);
 // Apply the next step of the current operation.
 short('#shelfInstructions',['בחרו קטגוריה ולחצו על משחק לפרטים.']);
 // Apply the next step of the current operation.
 short('#takeaway .section-intro > p',['הזינו את העדפות הלקוח<br>ומצאו את המשחק המתאים.']);
 // Apply the next step of the current operation.
 short('.hero-subtitle',['מכירים משחקים ומתאימים אותם ללקוח.']);
 // Apply the next step of the current operation.
 short('#simulationInstructions',['למעבר: ציון 75 ומעלה ותשובה נכונה בשאלת החובה.']);
 // Apply the next step of the current operation.
 short('#participantFitScenario',['הלקוח מחפש משחק לשישה. המשחק מתאים ל-2-4 משתתפים, והגיל והזמן מתאימים. מה תעשו?']);
 // Apply the next step of the current operation.
 short('#simulationFinalHeading',['שאלת סיכום']);
 // Define hotspotCopy for the current operation.
 const hotspotCopy = {
  // Apply the next step of the current operation.
  players: ['מספר השחקנים שהמשחק מתאים להם. בדקו שכל המשתתפים יכולים לשחק יחד.', 'מונופול דיל מתאים ל-2-4 משתתפים.'],
  // Apply the next step of the current operation.
  duration: ['הזמן המשוער לסבב אחד. התאימו אותו לזמן שהלקוח רוצה להקדיש.', 'מונופול דיל נמשך כ-15 דקות.'],
  // Apply the next step of the current operation.
  age: ['הגיל המינימלי המומלץ למשחק. התאימו אותו לשחקן הצעיר ביותר.', 'מונופול דיל מומלץ מגיל 8.']
 // Finish the current block or data structure.
 };
 // Process each relevant item.
 for (const [key, texts] of Object.entries(hotspotCopy)) {
  // Apply the next step of the current operation.
  short(`#box-${key}-explanation [data-hotspot-field="definition"]`, [texts[0]]);
  // Apply the next step of the current operation.
  short(`#box-${key}-explanation [data-hotspot-field="example"]`, [texts[1]]);
 // Finish the current block or data structure.
 }
 // Define categoryCopy for the current operation.
 const categoryCopy = {
  // Apply the next step of the current operation.
  cooperative: 'משחקים יחד למען מטרה משותפת. מתאימים לאוהבי עבודת צוות.',
  // Apply the next step of the current operation.
  strategy: 'מתכננים מהלכים ומקבלים החלטות. מתאימים לאוהבי תכנון ואתגר.',
  // Apply the next step of the current operation.
  speed: 'מזהים מהר ומגיבים בזמן. מתאימים למי שמחפש משחק קצבי.',
  // Apply the next step of the current operation.
  thinking: 'פותרים אתגרים בעזרת היגיון וזיכרון. מתאימים לאוהבי חידות.'
 // Finish the current block or data structure.
 };
 // Define categoryDescription for the current operation.
 const categoryDescription = document.getElementById('currentCategoryDescription');
 // Define updateCategoryCopy for the current operation.
 function updateCategoryCopy() {
  // Define key for the current operation.
  const key = document.querySelector('.category-tab-btn[aria-selected="true"]').dataset.category;
  // Define text for the current operation.
  const text = mobile.matches ? categoryCopy[key] : categoriesMeta[key].explanation;
  // Choose the next step from the current state.
  if (categoryDescription.textContent !== text) categoryDescription.textContent = text;
 // Finish the current block or data structure.
 }
 // Apply the next step of the current operation.
 new MutationObserver(updateCategoryCopy).observe(categoryDescription, {childList:true});
 // Connect the event to its application handler.
 mobile.addEventListener('change',updateCategoryCopy);
 // Apply the next step of the current operation.
 updateCategoryCopy();
 // Define grid for the current operation.
 const grid = document.querySelector('.game-value-grid');
 // Define carousel for the current operation.
 const carousel = document.createElement('div');
 // Apply the next step of the current operation.
 carousel.className = 'mobile-value-carousel';
 // Apply the next step of the current operation.
 grid.before(carousel);
 // Apply the next step of the current operation.
 carousel.append(grid);
 // Define controls for the current operation.
 const controls = document.createElement('div');
 // Apply the next step of the current operation.
 controls.className = 'mobile-carousel-controls';
 // Define cards for the current operation.
 const cards = [...grid.children];
 // Define position for the current operation.
 const position = document.createElement('p');
 // Apply the next step of the current operation.
 position.className = 'mobile-carousel-position';
 // Update the element attribute and accessible state.
 position.setAttribute('role', 'status');
 // Update the element attribute and accessible state.
 position.setAttribute('aria-live', 'polite');
 // Define arrows for the current operation.
 const arrows = [];
 // Define activeCard for the current operation.
 let activeCard = 0;
 // Apply the next step of the current operation.
 grid.id = 'mobileValueCards';
 // Define updateCarousel for the current operation.
 function updateCarousel() {
  // Apply the next step of the current operation.
  arrows[0].disabled = activeCard === 0;
  // Apply the next step of the current operation.
  arrows[1].disabled = activeCard === cards.length - 1;
  // Update readable text without interpreting HTML.
  position.textContent = `${activeCard + 1} מתוך ${cards.length}`;
 // Finish the current block or data structure.
 }
 // Define nearestCard for the current operation.
 function nearestCard() {
  // Define center for the current operation.
  const center = grid.getBoundingClientRect().left + grid.clientWidth / 2;
  // Define nearest for the current operation.
  let nearest = 0;
  // Define distance for the current operation.
  let distance = Infinity;
  // Apply the next step of the current operation.
  cards.forEach((card, index) => {
   // Define rect for the current operation.
   const rect = card.getBoundingClientRect();
   // Define delta for the current operation.
   const delta = Math.abs(rect.left + rect.width / 2 - center);
   // Choose the next step from the current state.
   if (delta < distance) { nearest = index; distance = delta; }
  // Finish the current block or data structure.
  });
  // Return the result to the caller.
  return nearest;
 // Finish the current block or data structure.
 }
 // Process each relevant item.
 for (const [label, arrow, change] of [['היתרון הקודם', '→', -1], ['היתרון הבא', '←', 1]]) {
  // Define button for the current operation.
  const button = document.createElement('button');
  // Apply the next step of the current operation.
  button.type = 'button';
  // Update readable text without interpreting HTML.
  button.textContent = arrow;
  // Update the element attribute and accessible state.
  button.setAttribute('aria-label', label);
  // Update the element attribute and accessible state.
  button.setAttribute('aria-controls', grid.id);
  // Connect the event to its application handler.
  button.addEventListener('click', () => {
   // Apply the next step of the current operation.
   activeCard = Math.max(0, Math.min(cards.length - 1, nearestCard() + change));
   // Define target for the current operation.
   const target = cards[activeCard];
   // Define delta for the current operation.
   const delta = target.getBoundingClientRect().left - grid.getBoundingClientRect().left;
   // Apply the next step of the current operation.
   grid.scrollBy({left: delta, behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth'});
   // Apply the next step of the current operation.
   updateCarousel();
  // Finish the current block or data structure.
  });
  // Apply the next step of the current operation.
  arrows.push(button);
  // Apply the next step of the current operation.
  controls.append(button);
 // Finish the current block or data structure.
 }
 // Define carouselFrame for the current operation.
 let carouselFrame;
 // Connect the event to its application handler.
 grid.addEventListener('scroll', () => {
  // Apply the next step of the current operation.
  cancelAnimationFrame(carouselFrame);
  // Apply the next step of the current operation.
  carouselFrame = requestAnimationFrame(() => { activeCard = nearestCard(); updateCarousel(); });
 // Finish the current block or data structure.
 }, {passive: true});
 // Apply the next step of the current operation.
 carousel.append(controls, position);
 // Apply the next step of the current operation.
 updateCarousel();
 // Define dialog for the current operation.
 const dialog=document.createElement('dialog');dialog.className='mobile-dialog';dialog.setAttribute('aria-label','פרטי הבחירה');
 // Define close for the current operation.
 const close=document.createElement('button');close.type='button';close.className='mobile-dialog-close';close.textContent='×';close.setAttribute('aria-label','סגירה');dialog.append(close);document.body.append(dialog);
 // Define restore for the current operation.
 let restore=null;
 // Define finish for the current operation.
 const finish=()=>{if(restore){restore();restore=null;}};
 // Connect the event to its application handler.
 close.onclick=()=>{dialog.close();finish();};dialog.addEventListener('close',()=>{if(!dialog.open)finish();});
 // Define show for the current operation.
 function show(node,onClose=()=>{}) {
  // Choose the next step from the current state.
  if(dialog.open)dialog.close();finish();
  // Define marker for the current operation.
  const marker=document.createComment('mobile-dialog-position');node.before(marker);dialog.append(node);
  // Apply the next step of the current operation.
  restore=()=>{marker.replaceWith(node);onClose();};dialog.showModal();
 // Finish the current block or data structure.
 }
 // Connect the event to its application handler.
 document.querySelectorAll('.hotspot-lens button').forEach(button=>button.addEventListener('click',()=>{
  // Choose the next step from the current state.
  if(!mobile.matches)return;
  // Define panel for the current operation.
  const panel=document.getElementById(button.getAttribute('aria-controls'));
  // Update the element attribute and accessible state.
  document.querySelectorAll('.hotspot-lens button').forEach(other=>{if(other!==button){other.setAttribute('aria-expanded','false');document.getElementById(other.getAttribute('aria-controls')).hidden=true;}});
  // Choose the next step from the current state.
  if(!panel.hidden)show(panel,()=>{panel.hidden=true;button.setAttribute('aria-expanded','false');});
 // Finish the current block or data structure.
 }));
 // Define result for the current operation.
 const result = document.getElementById('takeawayResultPanel');
 // Define chest for the current operation.
 const chest = document.getElementById('finderLuckyChest');
 // Define decision for the current operation.
 const decision = document.getElementById('finderDecisionPanel');
 // Define question for the current operation.
 const question = document.getElementById('finderStockQuestion');
 // Define submit for the current operation.
 const submit = document.getElementById('findGameBtn');
 // Define reopen for the current operation.
 const reopen = document.createElement('button');
 // Apply the next step of the current operation.
 reopen.type = 'button';
 // Apply the next step of the current operation.
 reopen.className = 'btn btn-primary mobile-result-reopen';
 // Update readable text without interpreting HTML.
 reopen.textContent = 'הצגת המשחק שנמצא';
 // Apply the next step of the current operation.
 reopen.hidden = true;
 // Apply the next step of the current operation.
 chest.before(reopen);

 // Define pause for the current operation.
 const pause = document.createElement('button');
 // Apply the next step of the current operation.
 pause.type = 'button';
 // Apply the next step of the current operation.
 pause.className = 'btn btn-outline-primary mobile-finder-pause';
 // Update readable text without interpreting HTML.
 pause.textContent = 'השהיית מעבר אוטומטי';
 // Apply the next step of the current operation.
 pause.hidden = true;
 // Define alternateDelay for the current operation.
 const alternateDelay = 7000;
 // Define alternateTimer for the current operation.
 let alternateTimer;
 // Define pausedResult for the current operation.
 let pausedResult;
 // Define wasSearching for the current operation.
 let wasSearching = false;

 // Define stopAutoAdvance for the current operation.
 function stopAutoAdvance() {
  // Apply the next step of the current operation.
  clearTimeout(alternateTimer);
  // Apply the next step of the current operation.
  alternateTimer = undefined;
  // Apply the next step of the current operation.
  pause.hidden = true;
 // Finish the current block or data structure.
 }

 // Define openResult for the current operation.
 function openResult() {
  // Choose the next step from the current state.
  if (dialog.contains(chest)) return;
  // Define marker for the current operation.
  const marker = document.createComment('decision-position');
  // Apply the next step of the current operation.
  decision.before(marker);
  // Apply the next step of the current operation.
  show(chest, () => {
   // Apply the next step of the current operation.
   stopAutoAdvance();
   // Apply the next step of the current operation.
   marker.replaceWith(decision);
   // Apply the next step of the current operation.
   pause.remove();
   // Choose the next step from the current state.
   if (mobile.matches) {
    // Choose the next step from the current state.
    if (!question.hidden) question.focus({ preventScroll: true });
    // Choose the next step from the current state.
    else if (!reopen.hidden) reopen.focus({ preventScroll: true });
    // Choose the next step from the current state.
    else if (!submit.disabled) submit.focus({ preventScroll: true });
   // Finish the current block or data structure.
   }
  // Finish the current block or data structure.
  });
  // Apply the next step of the current operation.
  dialog.append(decision, pause);
 // Finish the current block or data structure.
 }

 // Define syncResult for the current operation.
 function syncResult() {
  // Define searching for the current operation.
  const searching = chest.getAttribute('aria-busy') === 'true';
  // Define hasResult for the current operation.
  const hasResult = !result.classList.contains('d-none');
  // Apply the next step of the current operation.
  reopen.hidden = !hasResult;
  // Define started for the current operation.
  const started = searching && !wasSearching;
  // Apply the next step of the current operation.
  wasSearching = searching;
  // Choose the next step from the current state.
  if (!mobile.matches) return;
  // Choose the next step from the current state.
  if (started) openResult();
  // Choose the next step from the current state.
  if (!dialog.open || !dialog.contains(chest)) return;

  // Choose the next step from the current state.
  if (!question.hidden || (!hasResult && !searching && !document.getElementById('luckyChestStatus').textContent)) {
   // Apply the next step of the current operation.
   dialog.close();
   // Apply the next step of the current operation.
   finish();
   // Return the result to the caller.
   return;
  // Finish the current block or data structure.
  }

  // Define nextGame for the current operation.
  const nextGame = hasResult && document.getElementById('rerollFinderGame');
  // Choose the next step from the current state.
  if (!nextGame || nextGame.disabled || nextGame.dataset.outOfStock !== 'true') {
   // Apply the next step of the current operation.
   stopAutoAdvance();
   // Return the result to the caller.
   return;
  // Finish the current block or data structure.
  }
  // Choose the next step from the current state.
  if (alternateTimer !== undefined || nextGame === pausedResult) return;
  // Apply the next step of the current operation.
  pause.hidden = false;
  // Apply the next step of the current operation.
  alternateTimer = setTimeout(() => {
   // Apply the next step of the current operation.
   stopAutoAdvance();
   // Choose the next step from the current state.
   if (dialog.open && nextGame.isConnected && !nextGame.disabled) nextGame.click();
  // Finish the current block or data structure.
  }, alternateDelay);
 // Finish the current block or data structure.
 }

 // Connect the event to its application handler.
 pause.addEventListener('click', () => {
  // Apply the next step of the current operation.
  pausedResult = document.getElementById('rerollFinderGame');
  // Apply the next step of the current operation.
  stopAutoAdvance();
  // Apply the next step of the current operation.
  pausedResult.focus();
 // Finish the current block or data structure.
 });
 // Connect the event to its application handler.
 reopen.addEventListener('click', () => {
  // Apply the next step of the current operation.
  openResult();
  // Apply the next step of the current operation.
  syncResult();
 // Finish the current block or data structure.
 });
 // Define finderObserver for the current operation.
 const finderObserver = new MutationObserver(syncResult);
 // Apply the next step of the current operation.
 finderObserver.observe(chest, { attributes: true, attributeFilter: ['aria-busy'] });
 // Apply the next step of the current operation.
 finderObserver.observe(result, { attributes: true, attributeFilter: ['class'] });

 // Connect the event to its application handler.
 mobile.addEventListener('change', () => {
  // Choose the next step from the current state.
  if (!mobile.matches && dialog.open) {
   // Apply the next step of the current operation.
   dialog.close();
   // Apply the next step of the current operation.
   finish();
  // Finish the current block or data structure.
  }
 // Finish the current block or data structure.
 });
// Finish the current block or data structure.
});

// Keep shelf covers compact; show their complete details at a readable size.
// Connect the event to its application handler.
document.addEventListener('DOMContentLoaded', () => {
 // Define shelf for the current operation.
 const shelf = document.getElementById('gamesCardsContainer');
 // Define dialog for the current operation.
 const dialog = document.createElement('dialog');
 // Apply the next step of the current operation.
 dialog.className = 'mobile-dialog shelf-detail-dialog';
 // Update the element attribute and accessible state.
 dialog.setAttribute('aria-labelledby', 'mobileShelfTitle');
 // Define close for the current operation.
 const close = document.createElement('button');
 // Apply the next step of the current operation.
 close.type = 'button';
 // Apply the next step of the current operation.
 close.className = 'mobile-dialog-close';
 // Update readable text without interpreting HTML.
 close.textContent = '×';
 // Update the element attribute and accessible state.
 close.setAttribute('aria-label', 'סגירת פרטי המשחק');
 // Define content for the current operation.
 const content = document.createElement('div');
 // Apply the next step of the current operation.
 dialog.append(close, content);
 // Apply the next step of the current operation.
 document.body.append(dialog);
 // Connect the event to its application handler.
 close.addEventListener('click', () => dialog.close());
 // Connect the event to its application handler.
 shelf.addEventListener('click', event => {
  // Choose the next step from the current state.
  if (!matchMedia('(max-width:767.98px)').matches) return;
  // Define trigger for the current operation.
  const trigger = event.target.closest('.flip-card-trigger');
  // Choose the next step from the current state.
  if (!trigger) return;
  // Apply the next step of the current operation.
  event.preventDefault();
  // Apply the next step of the current operation.
  event.stopImmediatePropagation();
  // Define detail for the current operation.
  const detail = trigger.querySelector('.flip-card-back').cloneNode(true);
  // Apply the next step of the current operation.
  detail.removeAttribute('id');
  // Apply the next step of the current operation.
  detail.removeAttribute('aria-hidden');
  // Apply the next step of the current operation.
  detail.querySelector('.flip-back-title').id = 'mobileShelfTitle';
  // Define style for the current operation.
  const style = getComputedStyle(trigger);
  // Define property for the current operation.
  for (const property of ['--category-ink', '--category-title-color']) {
   // Apply the next step of the current operation.
   dialog.style.setProperty(property, style.getPropertyValue(property));
  // Finish the current block or data structure.
  }
  // Apply the next step of the current operation.
  content.replaceChildren(detail);
  // Apply the next step of the current operation.
  dialog.showModal();
 // Finish the current block or data structure.
 }, true);
 // Connect the event to its application handler.
 matchMedia('(max-width:767.98px)').addEventListener('change', event => {
  // Choose the next step from the current state.
  if (!event.matches && dialog.open) dialog.close();
 // Finish the current block or data structure.
 });
// Finish the current block or data structure.
});
