/* Adapt existing interactions without duplicating their state. */
// חיבור פעולת המשתמש או אירוע הדפדפן לטיפול המתאים.
document.addEventListener('DOMContentLoaded', () => {
 // הגדרת mobile לשימוש בתהליך הנוכחי.
 const mobile = matchMedia('(max-width:767.98px)');
 // הגדרת tools לשימוש בתהליך הנוכחי.
 const tools = document.querySelector('.floating-tools');
 // הגדרת toolsHome לשימוש בתהליך הנוכחי.
 const toolsHome = document.createComment('floating-tools-position');
 // הגדרת menuToggle לשימוש בתהליך הנוכחי.
 const menuToggle = document.querySelector('#mainNavbar .navbar-toggler');
 // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
 tools.before(toolsHome);

 // הגדרת placeTools לשימוש בתהליך הנוכחי.
 function placeTools() {
  // בחירת הפעולה לפי מצב הנתונים או הממשק.
  if (mobile.matches) menuToggle.before(tools);
  // בחירת הפעולה לפי מצב הנתונים או הממשק.
  else toolsHome.after(tools);
 // סיום הבלוק או מבנה הנתונים הנוכחי.
 }

 // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
 placeTools();
 // חיבור פעולת המשתמש או אירוע הדפדפן לטיפול המתאים.
 mobile.addEventListener('change', placeTools);

 // הגדרת short לשימוש בתהליך הנוכחי.
 const short = (selector, texts) => document.querySelectorAll(selector).forEach((node,i) => {
  // הגדרת original לשימוש בתהליך הנוכחי.
  const original=node.innerHTML;
  // הגדרת update לשימוש בתהליך הנוכחי.
  const update=()=>{node.innerHTML=mobile.matches ? texts[i] : original;};
  // חיבור פעולת המשתמש או אירוע הדפדפן לטיפול המתאים.
  update(); mobile.addEventListener('change',update);
 // סיום הבלוק או מבנה הנתונים הנוכחי.
 });
 // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
 short('.game-value-card p', ['לומדים לספור ולקרוא, מפתחים זיכרון ומגלים נושאים חדשים.','מתרגלים הקשבה, שיתוף פעולה וקבלת החלטות יחד.','משחקים בכל מקום, בלי מסכים ובלי ציוד מיוחד.','מפתחים סבלנות, מתרגלים המתנה ומחזקים את הריכוז.']);
 // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
 short('.game-value-subtitle',['ארבע סיבות לבחור במשחקי קופסה.<br>החליקו וגלו מה הם נותנים ללקוח.']);
 // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
 short('#shelfInstructions',['בחרו קטגוריה ולחצו על משחק לפרטים.']);
 // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
 short('#takeaway .section-intro > p',['הזינו את העדפות הלקוח<br>ומצאו את המשחק המתאים.']);
 // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
 short('.hero-subtitle',['מכירים משחקים ומתאימים אותם ללקוח.']);
 // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
 short('#simulationInstructions',['למעבר: ציון 75 ומעלה ותשובה נכונה בשאלת החובה.']);
 // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
 short('#participantFitScenario',['הלקוח מחפש משחק לשישה. המשחק מתאים ל־2–4 משתתפים, והגיל והזמן מתאימים. מה תעשו?']);
 // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
 short('#simulationFinalHeading',['שאלת סיכום']);
 // הגדרת hotspotCopy לשימוש בתהליך הנוכחי.
 const hotspotCopy = {
  // ערך השדה players ברשומת הנתונים.
  players: ['מספר השחקנים שהמשחק מתאים להם. בדקו שכל המשתתפים יכולים לשחק יחד.', 'מונופול דיל מתאים ל־2–4 משתתפים.'],
  // ערך השדה duration ברשומת הנתונים.
  duration: ['הזמן המשוער לסבב אחד. התאימו אותו לזמן שהלקוח רוצה להקדיש.', 'מונופול דיל נמשך כ־15 דקות.'],
  // ערך השדה age ברשומת הנתונים.
  age: ['הגיל המינימלי המומלץ למשחק. התאימו אותו לשחקן הצעיר ביותר.', 'מונופול דיל מומלץ מגיל 8.']
 // סיום הבלוק או מבנה הנתונים הנוכחי.
 };
 // מעבר על הפריטים הנדרשים לעדכון או לבדיקה.
 for (const [key, texts] of Object.entries(hotspotCopy)) {
  // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
  short(`#box-${key}-explanation [data-hotspot-field="definition"]`, [texts[0]]);
  // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
  short(`#box-${key}-explanation [data-hotspot-field="example"]`, [texts[1]]);
 // סיום הבלוק או מבנה הנתונים הנוכחי.
 }
 // הגדרת categoryCopy לשימוש בתהליך הנוכחי.
 const categoryCopy = {
  // ערך השדה cooperative ברשומת הנתונים.
  cooperative: 'משחקים יחד למען מטרה משותפת. מתאימים לאוהבי עבודת צוות.',
  // ערך השדה strategy ברשומת הנתונים.
  strategy: 'מתכננים מהלכים ומקבלים החלטות. מתאימים לאוהבי תכנון ואתגר.',
  // ערך השדה speed ברשומת הנתונים.
  speed: 'מזהים מהר ומגיבים בזמן. מתאימים למי שמחפש משחק קצבי.',
  // ערך השדה thinking ברשומת הנתונים.
  thinking: 'פותרים אתגרים בעזרת היגיון וזיכרון. מתאימים לאוהבי חידות.'
 // סיום הבלוק או מבנה הנתונים הנוכחי.
 };
 // הגדרת categoryDescription לשימוש בתהליך הנוכחי.
 const categoryDescription = document.getElementById('currentCategoryDescription');
 // הגדרת updateCategoryCopy לשימוש בתהליך הנוכחי.
 function updateCategoryCopy() {
  // הגדרת key לשימוש בתהליך הנוכחי.
  const key = document.querySelector('.category-tab-btn[aria-selected="true"]').dataset.category;
  // הגדרת text לשימוש בתהליך הנוכחי.
  const text = mobile.matches ? categoryCopy[key] : categoriesMeta[key].explanation;
  // בחירת הפעולה לפי מצב הנתונים או הממשק.
  if (categoryDescription.textContent !== text) categoryDescription.textContent = text;
 // סיום הבלוק או מבנה הנתונים הנוכחי.
 }
 // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
 new MutationObserver(updateCategoryCopy).observe(categoryDescription, {childList:true});
 // חיבור פעולת המשתמש או אירוע הדפדפן לטיפול המתאים.
 mobile.addEventListener('change',updateCategoryCopy);
 // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
 updateCategoryCopy();
 // הגדרת grid לשימוש בתהליך הנוכחי.
 const grid = document.querySelector('.game-value-grid');
 // הגדרת carousel לשימוש בתהליך הנוכחי.
 const carousel = document.createElement('div');
 // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
 carousel.className = 'mobile-value-carousel';
 // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
 grid.before(carousel);
 // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
 carousel.append(grid);
 // הגדרת controls לשימוש בתהליך הנוכחי.
 const controls = document.createElement('div');
 // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
 controls.className = 'mobile-carousel-controls';
 // הגדרת cards לשימוש בתהליך הנוכחי.
 const cards = [...grid.children];
 // הגדרת position לשימוש בתהליך הנוכחי.
 const position = document.createElement('p');
 // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
 position.className = 'mobile-carousel-position';
 // עדכון מאפיין האלמנט, כולל מידע נגיש בעת הצורך.
 position.setAttribute('role', 'status');
 // עדכון מאפיין האלמנט, כולל מידע נגיש בעת הצורך.
 position.setAttribute('aria-live', 'polite');
 // הגדרת arrows לשימוש בתהליך הנוכחי.
 const arrows = [];
 // הגדרת activeCard לשימוש בתהליך הנוכחי.
 let activeCard = 0;
 // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
 grid.id = 'mobileValueCards';
 // הגדרת updateCarousel לשימוש בתהליך הנוכחי.
 function updateCarousel() {
  // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
  arrows[0].disabled = activeCard === 0;
  // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
  arrows[1].disabled = activeCard === cards.length - 1;
  // עדכון טקסט האלמנט ללא פירוש תוכן כקוד HTML.
  position.textContent = `${activeCard + 1} מתוך ${cards.length}`;
 // סיום הבלוק או מבנה הנתונים הנוכחי.
 }
 // הגדרת nearestCard לשימוש בתהליך הנוכחי.
 function nearestCard() {
  // הגדרת center לשימוש בתהליך הנוכחי.
  const center = grid.getBoundingClientRect().left + grid.clientWidth / 2;
  // הגדרת nearest לשימוש בתהליך הנוכחי.
  let nearest = 0;
  // הגדרת distance לשימוש בתהליך הנוכחי.
  let distance = Infinity;
  // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
  cards.forEach((card, index) => {
   // הגדרת rect לשימוש בתהליך הנוכחי.
   const rect = card.getBoundingClientRect();
   // הגדרת delta לשימוש בתהליך הנוכחי.
   const delta = Math.abs(rect.left + rect.width / 2 - center);
   // בחירת הפעולה לפי מצב הנתונים או הממשק.
   if (delta < distance) { nearest = index; distance = delta; }
  // סיום הבלוק או מבנה הנתונים הנוכחי.
  });
  // החזרת תוצאת הפעולה לקוד שקרא לה.
  return nearest;
 // סיום הבלוק או מבנה הנתונים הנוכחי.
 }
 // מעבר על הפריטים הנדרשים לעדכון או לבדיקה.
 for (const [label, arrow, change] of [['היתרון הקודם', '→', -1], ['היתרון הבא', '←', 1]]) {
  // הגדרת button לשימוש בתהליך הנוכחי.
  const button = document.createElement('button');
  // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
  button.type = 'button';
  // עדכון טקסט האלמנט ללא פירוש תוכן כקוד HTML.
  button.textContent = arrow;
  // עדכון מאפיין האלמנט, כולל מידע נגיש בעת הצורך.
  button.setAttribute('aria-label', label);
  // עדכון מאפיין האלמנט, כולל מידע נגיש בעת הצורך.
  button.setAttribute('aria-controls', grid.id);
  // חיבור פעולת המשתמש או אירוע הדפדפן לטיפול המתאים.
  button.addEventListener('click', () => {
   // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
   activeCard = Math.max(0, Math.min(cards.length - 1, nearestCard() + change));
   // הגדרת target לשימוש בתהליך הנוכחי.
   const target = cards[activeCard];
   // הגדרת delta לשימוש בתהליך הנוכחי.
   const delta = target.getBoundingClientRect().left - grid.getBoundingClientRect().left;
   // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
   grid.scrollBy({left: delta, behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth'});
   // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
   updateCarousel();
  // סיום הבלוק או מבנה הנתונים הנוכחי.
  });
  // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
  arrows.push(button);
  // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
  controls.append(button);
 // סיום הבלוק או מבנה הנתונים הנוכחי.
 }
 // הגדרת carouselFrame לשימוש בתהליך הנוכחי.
 let carouselFrame;
 // חיבור פעולת המשתמש או אירוע הדפדפן לטיפול המתאים.
 grid.addEventListener('scroll', () => {
  // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
  cancelAnimationFrame(carouselFrame);
  // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
  carouselFrame = requestAnimationFrame(() => { activeCard = nearestCard(); updateCarousel(); });
 // סיום הבלוק או מבנה הנתונים הנוכחי.
 }, {passive: true});
 // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
 carousel.append(controls, position);
 // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
 updateCarousel();
 // הגדרת dialog לשימוש בתהליך הנוכחי.
 const dialog=document.createElement('dialog');dialog.className='mobile-dialog';dialog.setAttribute('aria-label','פרטי הבחירה');
 // הגדרת close לשימוש בתהליך הנוכחי.
 const close=document.createElement('button');close.type='button';close.className='mobile-dialog-close';close.textContent='×';close.setAttribute('aria-label','סגירה');dialog.append(close);document.body.append(dialog);
 // הגדרת restore לשימוש בתהליך הנוכחי.
 let restore=null;
 // הגדרת finish לשימוש בתהליך הנוכחי.
 const finish=()=>{if(restore){restore();restore=null;}};
 // חיבור פעולת המשתמש או אירוע הדפדפן לטיפול המתאים.
 close.onclick=()=>{dialog.close();finish();};dialog.addEventListener('close',()=>{if(!dialog.open)finish();});
 // הגדרת show לשימוש בתהליך הנוכחי.
 function show(node,onClose=()=>{}) {
  // בחירת הפעולה לפי מצב הנתונים או הממשק.
  if(dialog.open)dialog.close();finish();
  // הגדרת marker לשימוש בתהליך הנוכחי.
  const marker=document.createComment('mobile-dialog-position');node.before(marker);dialog.append(node);
  // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
  restore=()=>{marker.replaceWith(node);onClose();};dialog.showModal();
 // סיום הבלוק או מבנה הנתונים הנוכחי.
 }
 // חיבור פעולת המשתמש או אירוע הדפדפן לטיפול המתאים.
 document.querySelectorAll('.hotspot-lens button').forEach(button=>button.addEventListener('click',()=>{
  // בחירת הפעולה לפי מצב הנתונים או הממשק.
  if(!mobile.matches)return;
  // הגדרת panel לשימוש בתהליך הנוכחי.
  const panel=document.getElementById(button.getAttribute('aria-controls'));
  // עדכון מאפיין האלמנט, כולל מידע נגיש בעת הצורך.
  document.querySelectorAll('.hotspot-lens button').forEach(other=>{if(other!==button){other.setAttribute('aria-expanded','false');document.getElementById(other.getAttribute('aria-controls')).hidden=true;}});
  // בחירת הפעולה לפי מצב הנתונים או הממשק.
  if(!panel.hidden)show(panel,()=>{panel.hidden=true;button.setAttribute('aria-expanded','false');});
 // סיום הבלוק או מבנה הנתונים הנוכחי.
 }));
 // הגדרת result לשימוש בתהליך הנוכחי.
 const result = document.getElementById('takeawayResultPanel');
 // הגדרת chest לשימוש בתהליך הנוכחי.
 const chest = document.getElementById('finderLuckyChest');
 // הגדרת decision לשימוש בתהליך הנוכחי.
 const decision = document.getElementById('finderDecisionPanel');
 // הגדרת question לשימוש בתהליך הנוכחי.
 const question = document.getElementById('finderStockQuestion');
 // הגדרת submit לשימוש בתהליך הנוכחי.
 const submit = document.getElementById('findGameBtn');
 // הגדרת reopen לשימוש בתהליך הנוכחי.
 const reopen = document.createElement('button');
 // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
 reopen.type = 'button';
 // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
 reopen.className = 'btn btn-primary mobile-result-reopen';
 // עדכון טקסט האלמנט ללא פירוש תוכן כקוד HTML.
 reopen.textContent = 'הצגת המשחק שנמצא';
 // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
 reopen.hidden = true;
 // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
 chest.before(reopen);

 // הגדרת pause לשימוש בתהליך הנוכחי.
 const pause = document.createElement('button');
 // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
 pause.type = 'button';
 // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
 pause.className = 'btn btn-outline-primary mobile-finder-pause';
 // עדכון טקסט האלמנט ללא פירוש תוכן כקוד HTML.
 pause.textContent = 'השהיית מעבר אוטומטי';
 // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
 pause.hidden = true;
 // הגדרת alternateDelay לשימוש בתהליך הנוכחי.
 const alternateDelay = 7000;
 // הגדרת alternateTimer לשימוש בתהליך הנוכחי.
 let alternateTimer;
 // הגדרת pausedResult לשימוש בתהליך הנוכחי.
 let pausedResult;
 // הגדרת wasSearching לשימוש בתהליך הנוכחי.
 let wasSearching = false;

 // הגדרת stopAutoAdvance לשימוש בתהליך הנוכחי.
 function stopAutoAdvance() {
  // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
  clearTimeout(alternateTimer);
  // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
  alternateTimer = undefined;
  // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
  pause.hidden = true;
 // סיום הבלוק או מבנה הנתונים הנוכחי.
 }

 // הגדרת openResult לשימוש בתהליך הנוכחי.
 function openResult() {
  // בחירת הפעולה לפי מצב הנתונים או הממשק.
  if (dialog.contains(chest)) return;
  // הגדרת marker לשימוש בתהליך הנוכחי.
  const marker = document.createComment('decision-position');
  // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
  decision.before(marker);
  // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
  show(chest, () => {
   // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
   stopAutoAdvance();
   // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
   marker.replaceWith(decision);
   // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
   pause.remove();
   // בחירת הפעולה לפי מצב הנתונים או הממשק.
   if (mobile.matches) {
    // בחירת הפעולה לפי מצב הנתונים או הממשק.
    if (!question.hidden) question.focus({ preventScroll: true });
    // בחירת הפעולה לפי מצב הנתונים או הממשק.
    else if (!reopen.hidden) reopen.focus({ preventScroll: true });
    // בחירת הפעולה לפי מצב הנתונים או הממשק.
    else if (!submit.disabled) submit.focus({ preventScroll: true });
   // סיום הבלוק או מבנה הנתונים הנוכחי.
   }
  // סיום הבלוק או מבנה הנתונים הנוכחי.
  });
  // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
  dialog.append(decision, pause);
 // סיום הבלוק או מבנה הנתונים הנוכחי.
 }

 // הגדרת syncResult לשימוש בתהליך הנוכחי.
 function syncResult() {
  // הגדרת searching לשימוש בתהליך הנוכחי.
  const searching = chest.getAttribute('aria-busy') === 'true';
  // הגדרת hasResult לשימוש בתהליך הנוכחי.
  const hasResult = !result.classList.contains('d-none');
  // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
  reopen.hidden = !hasResult;
  // הגדרת started לשימוש בתהליך הנוכחי.
  const started = searching && !wasSearching;
  // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
  wasSearching = searching;
  // בחירת הפעולה לפי מצב הנתונים או הממשק.
  if (!mobile.matches) return;
  // בחירת הפעולה לפי מצב הנתונים או הממשק.
  if (started) openResult();
  // בחירת הפעולה לפי מצב הנתונים או הממשק.
  if (!dialog.open || !dialog.contains(chest)) return;

  // בחירת הפעולה לפי מצב הנתונים או הממשק.
  if (!question.hidden || (!hasResult && !searching && !document.getElementById('luckyChestStatus').textContent)) {
   // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
   dialog.close();
   // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
   finish();
   // החזרת תוצאת הפעולה לקוד שקרא לה.
   return;
  // סיום הבלוק או מבנה הנתונים הנוכחי.
  }

  // הגדרת nextGame לשימוש בתהליך הנוכחי.
  const nextGame = hasResult && document.getElementById('rerollFinderGame');
  // בחירת הפעולה לפי מצב הנתונים או הממשק.
  if (!nextGame || nextGame.disabled || nextGame.dataset.outOfStock !== 'true') {
   // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
   stopAutoAdvance();
   // החזרת תוצאת הפעולה לקוד שקרא לה.
   return;
  // סיום הבלוק או מבנה הנתונים הנוכחי.
  }
  // בחירת הפעולה לפי מצב הנתונים או הממשק.
  if (alternateTimer !== undefined || nextGame === pausedResult) return;
  // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
  pause.hidden = false;
  // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
  alternateTimer = setTimeout(() => {
   // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
   stopAutoAdvance();
   // בחירת הפעולה לפי מצב הנתונים או הממשק.
   if (dialog.open && nextGame.isConnected && !nextGame.disabled) nextGame.click();
  // סיום הבלוק או מבנה הנתונים הנוכחי.
  }, alternateDelay);
 // סיום הבלוק או מבנה הנתונים הנוכחי.
 }

 // חיבור פעולת המשתמש או אירוע הדפדפן לטיפול המתאים.
 pause.addEventListener('click', () => {
  // גישה לרכיב בדף לצורך בנייה או עדכון של הממשק.
  pausedResult = document.getElementById('rerollFinderGame');
  // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
  stopAutoAdvance();
  // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
  pausedResult.focus();
 // סיום הבלוק או מבנה הנתונים הנוכחי.
 });
 // חיבור פעולת המשתמש או אירוע הדפדפן לטיפול המתאים.
 reopen.addEventListener('click', () => {
  // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
  openResult();
  // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
  syncResult();
 // סיום הבלוק או מבנה הנתונים הנוכחי.
 });
 // הגדרת finderObserver לשימוש בתהליך הנוכחי.
 const finderObserver = new MutationObserver(syncResult);
 // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
 finderObserver.observe(chest, { attributes: true, attributeFilter: ['aria-busy'] });
 // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
 finderObserver.observe(result, { attributes: true, attributeFilter: ['class'] });

 // חיבור פעולת המשתמש או אירוע הדפדפן לטיפול המתאים.
 mobile.addEventListener('change', () => {
  // בחירת הפעולה לפי מצב הנתונים או הממשק.
  if (!mobile.matches && dialog.open) {
   // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
   dialog.close();
   // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
   finish();
  // סיום הבלוק או מבנה הנתונים הנוכחי.
  }
 // סיום הבלוק או מבנה הנתונים הנוכחי.
 });
// סיום הבלוק או מבנה הנתונים הנוכחי.
});

// Keep shelf covers compact; show their complete details at a readable size.
// חיבור פעולת המשתמש או אירוע הדפדפן לטיפול המתאים.
document.addEventListener('DOMContentLoaded', () => {
 // הגדרת shelf לשימוש בתהליך הנוכחי.
 const shelf = document.getElementById('gamesCardsContainer');
 // הגדרת dialog לשימוש בתהליך הנוכחי.
 const dialog = document.createElement('dialog');
 // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
 dialog.className = 'mobile-dialog shelf-detail-dialog';
 // עדכון מאפיין האלמנט, כולל מידע נגיש בעת הצורך.
 dialog.setAttribute('aria-labelledby', 'mobileShelfTitle');
 // הגדרת close לשימוש בתהליך הנוכחי.
 const close = document.createElement('button');
 // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
 close.type = 'button';
 // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
 close.className = 'mobile-dialog-close';
 // עדכון טקסט האלמנט ללא פירוש תוכן כקוד HTML.
 close.textContent = '×';
 // עדכון מאפיין האלמנט, כולל מידע נגיש בעת הצורך.
 close.setAttribute('aria-label', 'סגירת פרטי המשחק');
 // הגדרת content לשימוש בתהליך הנוכחי.
 const content = document.createElement('div');
 // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
 dialog.append(close, content);
 // גישה לרכיב בדף לצורך בנייה או עדכון של הממשק.
 document.body.append(dialog);
 // חיבור פעולת המשתמש או אירוע הדפדפן לטיפול המתאים.
 close.addEventListener('click', () => dialog.close());
 // חיבור פעולת המשתמש או אירוע הדפדפן לטיפול המתאים.
 shelf.addEventListener('click', event => {
  // בחירת הפעולה לפי מצב הנתונים או הממשק.
  if (!matchMedia('(max-width:767.98px)').matches) return;
  // הגדרת trigger לשימוש בתהליך הנוכחי.
  const trigger = event.target.closest('.flip-card-trigger');
  // בחירת הפעולה לפי מצב הנתונים או הממשק.
  if (!trigger) return;
  // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
  event.preventDefault();
  // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
  event.stopImmediatePropagation();
  // הגדרת detail לשימוש בתהליך הנוכחי.
  const detail = trigger.querySelector('.flip-card-back').cloneNode(true);
  // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
  detail.removeAttribute('id');
  // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
  detail.removeAttribute('aria-hidden');
  // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
  detail.querySelector('.flip-back-title').id = 'mobileShelfTitle';
  // הגדרת style לשימוש בתהליך הנוכחי.
  const style = getComputedStyle(trigger);
  // הגדרת property לשימוש בתהליך הנוכחי.
  for (const property of ['--category-ink', '--category-title-color']) {
   // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
   dialog.style.setProperty(property, style.getPropertyValue(property));
  // סיום הבלוק או מבנה הנתונים הנוכחי.
  }
  // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
  content.replaceChildren(detail);
  // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
  dialog.showModal();
 // סיום הבלוק או מבנה הנתונים הנוכחי.
 }, true);
 // חיבור פעולת המשתמש או אירוע הדפדפן לטיפול המתאים.
 matchMedia('(max-width:767.98px)').addEventListener('change', event => {
  // בחירת הפעולה לפי מצב הנתונים או הממשק.
  if (!event.matches && dialog.open) dialog.close();
 // סיום הבלוק או מבנה הנתונים הנוכחי.
 });
// סיום הבלוק או מבנה הנתונים הנוכחי.
});
