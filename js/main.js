/**
 * KUVIYA ("קובייה") - Interactive Sales Training Unit
 * Course: Programming 3 (Stage 1)
 * Vanilla JavaScript Module (ES6+)
 * Assessment results are reported to the LMS through SCORM 1.2.
 */

// ============================================================================
// 1. CATEGORY DEFINITIONS & GAME CATALOG DATA
// ============================================================================

/**
 * Metadata and explanations for the game categories in the store.
 */
// הגדרת categoriesMeta לשימוש בתהליך הנוכחי.
const categoriesMeta = {
    // ערך השדה cooperative ברשומת הנתונים.
    cooperative: {
        // ערך השדה id ברשומת הנתונים.
        id: "cooperative",
        // ערך השדה title ברשומת הנתונים.
        title: "משחקים קואופרטיביים",
        // ערך השדה shortName ברשומת הנתונים.
        shortName: "קואופרטיביים",
        // ערך השדה explanation ברשומת הנתונים.
        explanation: "משחקים שיתופיים שבהם המשתתפים פועלים יחד להשגת מטרה משותפת, ומנצחים או מפסידים כקבוצה.\nמתאימים ללקוחות שנהנים מעבודת צוות, מהתייעצות ומשיתוף פעולה.",
        // ערך השדה themeClass ברשומת הנתונים.
        themeClass: "theme-cooperative",
        // ערך השדה bannerColorClass ברשומת הנתונים.
        bannerColorClass: "banner-green"
    // סיום הבלוק או מבנה הנתונים הנוכחי.
    },
    // ערך השדה strategy ברשומת הנתונים.
    strategy: {
        // ערך השדה id ברשומת הנתונים.
        id: "strategy",
        // ערך השדה title ברשומת הנתונים.
        title: "משחקי אסטרטגיה",
        // ערך השדה shortName ברשומת הנתונים.
        shortName: "אסטרטגיה",
        // ערך השדה explanation ברשומת הנתונים.
        explanation: "משחקים שבהם מתכננים מהלכים מראש, מנהלים משאבים ומקבלים החלטות בהתאם להתפתחות המשחק.\nמתאימים ללקוחות שנהנים מתכנון, משקילת אפשרויות ומחשיבה כמה צעדים קדימה.",
        // ערך השדה themeClass ברשומת הנתונים.
        themeClass: "theme-strategy",
        // ערך השדה bannerColorClass ברשומת הנתונים.
        bannerColorClass: "banner-purple"
    // סיום הבלוק או מבנה הנתונים הנוכחי.
    },
    // ערך השדה speed ברשומת הנתונים.
    speed: {
        // ערך השדה id ברשומת הנתונים.
        id: "speed",
        // ערך השדה title ברשומת הנתונים.
        title: "משחקי זריזות",
        // ערך השדה shortName ברשומת הנתונים.
        shortName: "זריזות",
        // ערך השדה explanation ברשומת הנתונים.
        explanation: "משחקים המבוססים על זיהוי מהיר, תשומת לב ותגובה בזמן.\nמתאימים ללקוחות שמחפשים חוויית משחק קצבית, דינמית ומלאת אקשן.",
        // ערך השדה themeClass ברשומת הנתונים.
        themeClass: "theme-speed",
        // ערך השדה bannerColorClass ברשומת הנתונים.
        bannerColorClass: "banner-orange"
    // סיום הבלוק או מבנה הנתונים הנוכחי.
    },
    // ערך השדה thinking ברשומת הנתונים.
    thinking: {
        // ערך השדה id ברשומת הנתונים.
        id: "thinking",
        // ערך השדה title ברשומת הנתונים.
        title: "משחקי חשיבה",
        // ערך השדה shortName ברשומת הנתונים.
        shortName: "חשיבה",
        // ערך השדה explanation ברשומת הנתונים.
        explanation: "משחקים המשלבים היגיון, זיכרון וזיהוי דפוסים לצורך פתרון אתגרים.\nמתאימים ללקוחות שנהנים מחידות, מהסקת מסקנות ומפתרון בעיות.",
        // ערך השדה themeClass ברשומת הנתונים.
        themeClass: "theme-thinking",
        // ערך השדה bannerColorClass ברשומת הנתונים.
        bannerColorClass: "banner-blue"
    // סיום הבלוק או מבנה הנתונים הנוכחי.
    }
// סיום הבלוק או מבנה הנתונים הנוכחי.
};

/**
 * Returns the box-art URL of a game.
 * @param {Object} game - Game object from gamesCatalog.
 * @returns {string} Image URL.
 */
// הגדרת getGameImage לשימוש בתהליך הנוכחי.
function getGameImage(game) {
    // בחירת הפעולה לפי מצב הנתונים או הממשק.
    if (game.imageUrl) return game.imageUrl;
    // הגדרת fileName לשימוש בתהליך הנוכחי.
    const fileName = game.imageFile || game.id + ".png";
    // החזרת תוצאת הפעולה לקוד שקרא לה.
    return `assets/images/games/${fileName}?v=20261114-4`;
// סיום הבלוק או מבנה הנתונים הנוכחי.
}

// הגדרת renderGameImage לשימוש בתהליך הנוכחי.
function renderGameImage(game, className, alt = "", lazy = false) {
    // הגדרת fallback לשימוש בתהליך הנוכחי.
    const fallback = game.imageUrl ? " data-box-photo" : "";
    // הגדרת loading לשימוש בתהליך הנוכחי.
    const loading = lazy ? ' loading="lazy"' : "";
    // החזרת תוצאת הפעולה לקוד שקרא לה.
    return `<img src="${getGameImage(game)}" alt="${alt}" class="${className}"${fallback}${loading}>`;
// סיום הבלוק או מבנה הנתונים הנוכחי.
}

// הגדרת renderShelfGameImage לשימוש בתהליך הנוכחי.
function renderShelfGameImage(game, lazy = false, square = false) {
    // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
    const { shelfFront } = game;
    // בחירת הפעולה לפי מצב הנתונים או הממשק.
    if (!shelfFront) {
        // החזרת תוצאת הפעולה לקוד שקרא לה.
        return `<div class="flip-card-img-wrapper">${renderGameImage(game, "flip-card-img", game.name, lazy)}</div>`;
    // סיום הבלוק או מבנה הנתונים הנוכחי.
    }

    // הגדרת loading לשימוש בתהליך הנוכחי.
    const loading = lazy ? ' loading="lazy"' : "";
    // החזרת תוצאת הפעולה לקוד שקרא לה.
    return `
        <div class="flip-card-img-wrapper">
            <svg class="flip-card-img" viewBox="0 0 230 230" role="img" aria-label="${game.name}">
                <foreignObject width="230" height="230">
                    <img src="${getGameImage(game)}" class="shelf-front-source shelf-front-${game.id}${square ? "-square" : ""}" alt=""${loading}>
                </foreignObject>
            </svg>
        </div>
    `;
// סיום הבלוק או מבנה הנתונים הנוכחי.
}

// הגדרת formatPlayerRange לשימוש בתהליך הנוכחי.
function formatPlayerRange(game) {
    // החזרת תוצאת הפעולה לקוד שקרא לה.
    return game.maxPlayers === Infinity ? `${game.minPlayers} ומעלה` : `${game.maxPlayers}–${game.minPlayers}`;
// סיום הבלוק או מבנה הנתונים הנוכחי.
}

/**
 * Store catalog and games used by the simulation.
 * Used across Section 2 (On the Shelves), Section 4 (Simulation), and Section 5 (Takeaway Finder).
 */
// הגדרת gamesCatalog לשימוש בתהליך הנוכחי.
const gamesCatalog = [
    // Cooperative games
    // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
    {
        // ערך השדה id ברשומת הנתונים.
        id: "coop-minecraft",
        // ערך השדה name ברשומת הנתונים.
        name: "מיינקראפט",
        // ערך השדה category ברשומת הנתונים.
        category: "cooperative",
        // ערך השדה imageFile ברשומת הנתונים.
        imageFile: "coop-minecraft-cover.jpg",
        // ערך השדה shelfFront ברשומת הנתונים.
        shelfFront: { aspect: 1.001, corners: [[0, 10], [227, 10], [227, 228], [0, 228]] },
        // ערך השדה minPlayers ברשומת הנתונים.
        minPlayers: 2,
        // ערך השדה maxPlayers ברשומת הנתונים.
        maxPlayers: 4,
        // ערך השדה minAge ברשומת הנתונים.
        minAge: 7,
        // ערך השדה durationMinutes ברשומת הנתונים.
        durationMinutes: 25,
        // ערך השדה durationBucket ברשומת הנתונים.
        durationBucket: "30",
        // ערך השדה description ברשומת הנתונים.
        description: "אוספים משאבים ובונים מבנים יחד כדי להגן על הכפר מפני הפושטים.",
        // ערך השדה inStock ברשומת הנתונים.
        inStock: true,
        // ערך השדה alternativeId ברשומת הנתונים.
        alternativeId: "coop-mysterium"
    // סיום הבלוק או מבנה הנתונים הנוכחי.
    },
    // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
    {
        // ערך השדה id ברשומת הנתונים.
        id: "coop-dinosaur-escape",
        // ערך השדה name ברשומת הנתונים.
        name: "בריחת הדינוזאורים",
        // ערך השדה category ברשומת הנתונים.
        category: "cooperative",
        // ערך השדה imageFile ברשומת הנתונים.
        imageFile: "dinosaourescape_update.png",
        // ערך השדה minPlayers ברשומת הנתונים.
        minPlayers: 2,
        // ערך השדה maxPlayers ברשומת הנתונים.
        maxPlayers: 4,
        // ערך השדה minAge ברשומת הנתונים.
        minAge: 4,
        // ערך השדה durationMinutes ברשומת הנתונים.
        durationMinutes: 10,
        // ערך השדה durationBucket ברשומת הנתונים.
        durationBucket: "15",
        // ערך השדה description ברשומת הנתונים.
        description: "זוכרים איפה מסתתרים הדינוזאורים ומחלצים את כולם לפני שהר הגעש מתפרץ.",
        // ערך השדה inStock ברשומת הנתונים.
        inStock: true,
        // ערך השדה alternativeId ברשומת הנתונים.
        alternativeId: "coop-hoot-owl-hoot"
    // סיום הבלוק או מבנה הנתונים הנוכחי.
    },
    // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
    {
        // ערך השדה id ברשומת הנתונים.
        id: "coop-mysterium",
        // ערך השדה name ברשומת הנתונים.
        name: "מיסטריום",
        // ערך השדה category ברשומת הנתונים.
        category: "cooperative",
        // ערך השדה imageFile ברשומת הנתונים.
        imageFile: "coop-mysterium-cover.jpg",
        // ערך השדה shelfFront ברשומת הנתונים.
        shelfFront: { aspect: 1.0, corners: [[5, 5], [225, 5], [225, 225], [5, 225]] },
        // ערך השדה minPlayers ברשומת הנתונים.
        minPlayers: 2,
        // ערך השדה maxPlayers ברשומת הנתונים.
        maxPlayers: 7,
        // ערך השדה minAge ברשומת הנתונים.
        minAge: 10,
        // ערך השדה durationMinutes ברשומת הנתונים.
        durationMinutes: 42,
        // ערך השדה durationBucket ברשומת הנתונים.
        durationBucket: "60",
        // ערך השדה description ברשומת הנתונים.
        description: "אחד המשתתפים מגלם רוח ושולח חזיונות. האחרים מפענחים יחד את הרמזים כדי לפתור תעלומה.",
        // ערך השדה inStock ברשומת הנתונים.
        inStock: true,
        // ערך השדה alternativeId ברשומת הנתונים.
        alternativeId: "coop-sherlock"
    // סיום הבלוק או מבנה הנתונים הנוכחי.
    },
    // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
    {
        // ערך השדה id ברשומת הנתונים.
        id: "coop-hoot-owl-hoot",
        // ערך השדה name ברשומת הנתונים.
        name: "ינשופים, הביתה!",
        // ערך השדה category ברשומת הנתונים.
        category: "cooperative",
        // ערך השדה imageFile ברשומת הנתונים.
        imageFile: "hothowl_update.png",
        // ערך השדה minPlayers ברשומת הנתונים.
        minPlayers: 2,
        // ערך השדה maxPlayers ברשומת הנתונים.
        maxPlayers: 4,
        // ערך השדה minAge ברשומת הנתונים.
        minAge: 4,
        // ערך השדה durationMinutes ברשומת הנתונים.
        durationMinutes: 15,
        // ערך השדה durationBucket ברשומת הנתונים.
        durationBucket: "15",
        // ערך השדה description ברשומת הנתונים.
        description: "משתמשים בקלפי צבע כדי לעזור לכל הינשופים לחזור לקן לפני הזריחה.",
        // ערך השדה inStock ברשומת הנתונים.
        inStock: true,
        // ערך השדה alternativeId ברשומת הנתונים.
        alternativeId: "coop-dinosaur-escape"
    // סיום הבלוק או מבנה הנתונים הנוכחי.
    },
    // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
    {
        // ערך השדה id ברשומת הנתונים.
        id: "coop-sherlock",
        // ערך השדה name ברשומת הנתונים.
        name: "שרלוק הולמס",
        // ערך השדה category ברשומת הנתונים.
        category: "cooperative",
        // ערך השדה imageFile ברשומת הנתונים.
        imageFile: "שרלוקהולמס_מעודכן.png",
        // ערך השדה minPlayers ברשומת הנתונים.
        minPlayers: 1,
        // ערך השדה maxPlayers ברשומת הנתונים.
        maxPlayers: 8,
        // ערך השדה minAge ברשומת הנתונים.
        minAge: 14,
        // ערך השדה durationMinutes ברשומת הנתונים.
        durationMinutes: 90,
        // ערך השדה durationBucket ברשומת הנתונים.
        durationBucket: "60+",
        // ערך השדה description ברשומת הנתונים.
        description: "עוברים יחד על עיתונים, מפות ועדויות מלונדון ומנסים לפתור את התעלומה לפני שמשווים את המסקנות לאלה של הולמס.",
        // ערך השדה inStock ברשומת הנתונים.
        inStock: true,
        // ערך השדה alternativeId ברשומת הנתונים.
        alternativeId: "coop-mysterium"
    // סיום הבלוק או מבנה הנתונים הנוכחי.
    },
    // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
    {
        // ערך השדה id ברשומת הנתונים.
        id: "coop-magic-maze",
        // ערך השדה showOnShelf ברשומת הנתונים.
        showOnShelf: false,
        // ערך השדה name ברשומת הנתונים.
        name: "מבוך הקסם",
        // ערך השדה category ברשומת הנתונים.
        category: "cooperative",
        // ערך השדה minPlayers ברשומת הנתונים.
        minPlayers: 2,
        // ערך השדה maxPlayers ברשומת הנתונים.
        maxPlayers: 8,
        // ערך השדה minAge ברשומת הנתונים.
        minAge: 8,
        // ערך השדה durationMinutes ברשומת הנתונים.
        durationMinutes: 15,
        // ערך השדה durationBucket ברשומת הנתונים.
        durationBucket: "15",
        // ערך השדה description ברשומת הנתונים.
        description: "קואופרטיבי בדממה מוחלטת ומול שעון חול! כל שחקן מזיז את הגיבורים רק לכיוון אחד.",
        // ערך השדה accent ברשומת הנתונים.
        accent: "#1E7E48",
        // ערך השדה inStock ברשומת הנתונים.
        inStock: true,
        // ערך השדה alternativeId ברשומת הנתונים.
        alternativeId: "coop-minecraft"
    // סיום הבלוק או מבנה הנתונים הנוכחי.
    },

    // Strategy games
    // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
    {
        // ערך השדה id ברשומת הנתונים.
        id: "strat-catan",
        // ערך השדה name ברשומת הנתונים.
        name: "קטאן",
        // ערך השדה category ברשומת הנתונים.
        category: "strategy",
        // ערך השדה imageFile ברשומת הנתונים.
        imageFile: "strat-catan-toysrus.jpg",
        // ערך השדה shelfFront ברשומת הנתונים.
        shelfFront: { aspect: 0.796, corners: [[1, 1], [197, 6], [195, 228], [13, 191]] },
        // ערך השדה minPlayers ברשומת הנתונים.
        minPlayers: 3,
        // ערך השדה maxPlayers ברשומת הנתונים.
        maxPlayers: 4,
        // ערך השדה minAge ברשומת הנתונים.
        minAge: 10,
        // ערך השדה durationMinutes ברשומת הנתונים.
        durationMinutes: 60,
        // ערך השדה durationBucket ברשומת הנתונים.
        durationBucket: "60",
        // ערך השדה description ברשומת הנתונים.
        description: "משחק האסטרטגיה האייקוני של סחר במשאבים, סלילת דרכים ובניית מושבות וערים על האי קטאן.",
        // ערך השדה accent ברשומת הנתונים.
        accent: "#6D28D9",
        // ערך השדה inStock ברשומת הנתונים.
        inStock: false, // Out of stock to demonstrate an alternative
        // ערך השדה alternativeId ברשומת הנתונים.
        alternativeId: "strat-taki"
    // סיום הבלוק או מבנה הנתונים הנוכחי.
    },
    // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
    {
        // ערך השדה id ברשומת הנתונים.
        id: "strat-falafel",
        // ערך השדה name ברשומת הנתונים.
        name: "מלך הפלאפל",
        // ערך השדה category ברשומת הנתונים.
        category: "strategy",
        // ערך השדה imageFile ברשומת הנתונים.
        imageFile: "strat-falafel-front.png",
        // ערך השדה minPlayers ברשומת הנתונים.
        minPlayers: 2,
        // ערך השדה maxPlayers ברשומת הנתונים.
        maxPlayers: 6,
        // ערך השדה minAge ברשומת הנתונים.
        minAge: 5,
        // ערך השדה durationMinutes ברשומת הנתונים.
        durationMinutes: 15,
        // ערך השדה durationBucket ברשומת הנתונים.
        durationBucket: "15",
        // ערך השדה description ברשומת הנתונים.
        description: "אוספים מרכיבים למנת פלאפל ומחליטים בכל תור אם להמשיך למשוך קלפים או לעצור. משך סיבוב משוער.",
        // ערך השדה inStock ברשומת הנתונים.
        inStock: true,
        // ערך השדה alternativeId ברשומת הנתונים.
        alternativeId: "strat-checkers"
    // סיום הבלוק או מבנה הנתונים הנוכחי.
    },
    // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
    {
        // ערך השדה id ברשומת הנתונים.
        id: "strat-taki",
        // ערך השדה name ברשומת הנתונים.
        name: "טאקי",
        // ערך השדה category ברשומת הנתונים.
        category: "strategy",
        // ערך השדה imageFile ברשומת הנתונים.
        imageFile: "taki-upload.png",
        // ערך השדה shelfFront ברשומת הנתונים.
        shelfFront: { aspect: 0.778, corners: [[10, 7], [220, 7], [220, 225], [10, 225]] },
        // ערך השדה minPlayers ברשומת הנתונים.
        minPlayers: 2,
        // ערך השדה maxPlayers ברשומת הנתונים.
        maxPlayers: 10,
        // ערך השדה minAge ברשומת הנתונים.
        minAge: 6,
        // ערך השדה durationMinutes ברשומת הנתונים.
        durationMinutes: 20,
        // ערך השדה durationBucket ברשומת הנתונים.
        durationBucket: "30",
        // ערך השדה description ברשומת הנתונים.
        description: "מתאימים קלף לפי צבע או מספר ומשתמשים בקלפי פעולה כדי להיפטר ראשונים מכל הקלפים.",
        // ערך השדה inStock ברשומת הנתונים.
        inStock: true,
        // ערך השדה alternativeId ברשומת הנתונים.
        alternativeId: "strat-checkers"
    // סיום הבלוק או מבנה הנתונים הנוכחי.
    },
    // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
    {
        // ערך השדה id ברשומת הנתונים.
        id: "strat-checkers",
        // ערך השדה name ברשומת הנתונים.
        name: "דמקה",
        // ערך השדה category ברשומת הנתונים.
        category: "strategy",
        // ערך השדה imageFile ברשומת הנתונים.
        imageFile: "checkers-upload.png",
        // ערך השדה shelfFront ברשומת הנתונים.
        shelfFront: { aspect: 0.992, corners: [[0, 0], [230, 0], [230, 230], [0, 230]] },
        // ערך השדה minPlayers ברשומת הנתונים.
        minPlayers: 2,
        // ערך השדה maxPlayers ברשומת הנתונים.
        maxPlayers: 2,
        // ערך השדה minAge ברשומת הנתונים.
        minAge: 6,
        // ערך השדה durationMinutes ברשומת הנתונים.
        durationMinutes: 15,
        // ערך השדה durationBucket ברשומת הנתונים.
        durationBucket: "15",
        // ערך השדה description ברשומת הנתונים.
        description: "מזיזים כלים באלכסון, לוכדים את כלי היריב והופכים כלי למלך כשהוא מגיע לקצה הלוח. זמן משחק משוער.",
        // ערך השדה inStock ברשומת הנתונים.
        inStock: true,
        // ערך השדה alternativeId ברשומת הנתונים.
        alternativeId: "strat-taki"
    // סיום הבלוק או מבנה הנתונים הנוכחי.
    },
    // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
    {
        // ערך השדה id ברשומת הנתונים.
        id: "strat-monopoly",
        // ערך השדה name ברשומת הנתונים.
        name: "מונופול",
        // ערך השדה category ברשומת הנתונים.
        category: "strategy",
        // ערך השדה imageFile ברשומת הנתונים.
        imageFile: "strat-monopoly-toysrus.jpg",
        // ערך השדה shelfFront ברשומת הנתונים.
        shelfFront: { aspect: 1.344, corners: [[14, 50], [202, 45], [202, 189], [15, 185]] },
        // ערך השדה minPlayers ברשומת הנתונים.
        minPlayers: 2,
        // ערך השדה maxPlayers ברשומת הנתונים.
        maxPlayers: 6,
        // ערך השדה minAge ברשומת הנתונים.
        minAge: 8,
        // ערך השדה durationMinutes ברשומת הנתונים.
        durationMinutes: 120,
        // ערך השדה durationBucket ברשומת הנתונים.
        durationBucket: "60+",
        // ערך השדה description ברשומת הנתונים.
        description: "קונים נכסים, סוחרים עם שחקנים אחרים ובונים בתים ומלונות כדי לגבות דמי שכירות.",
        // ערך השדה accent ברשומת הנתונים.
        accent: "#6D28D9",
        // ערך השדה inStock ברשומת הנתונים.
        inStock: true,
        // ערך השדה alternativeId ברשומת הנתונים.
        alternativeId: "strat-taki"
    // סיום הבלוק או מבנה הנתונים הנוכחי.
    },
    // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
    {
        // ערך השדה id ברשומת הנתונים.
        id: "strat-ticket",
        // ערך השדה showOnShelf ברשומת הנתונים.
        showOnShelf: false,
        // ערך השדה name ברשומת הנתונים.
        name: "טיקט טו רייד אירופה",
        // ערך השדה category ברשומת הנתונים.
        category: "strategy",
        // ערך השדה minPlayers ברשומת הנתונים.
        minPlayers: 2,
        // ערך השדה maxPlayers ברשומת הנתונים.
        maxPlayers: 5,
        // ערך השדה minAge ברשומת הנתונים.
        minAge: 8,
        // ערך השדה durationMinutes ברשומת הנתונים.
        durationMinutes: 60,
        // ערך השדה durationBucket ברשומת הנתונים.
        durationBucket: "60",
        // ערך השדה description ברשומת הנתונים.
        description: "תכנון נתיבי רכבות אסטרטגיים בין ערי אירופה, השלמת כרטיסי יעד וחסימת מסילות של היריבים.",
        // ערך השדה accent ברשומת הנתונים.
        accent: "#6D28D9",
        // ערך השדה inStock ברשומת הנתונים.
        inStock: true,
        // ערך השדה alternativeId ברשומת הנתונים.
        alternativeId: "strat-falafel"
    // סיום הבלוק או מבנה הנתונים הנוכחי.
    },
    // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
    {
        // ערך השדה id ברשומת הנתונים.
        id: "strat-uno",
        // ערך השדה showOnShelf ברשומת הנתונים.
        showOnShelf: false,
        // ערך השדה name ברשומת הנתונים.
        name: "אונו",
        // ערך השדה category ברשומת הנתונים.
        category: "strategy",
        // ערך השדה imageUrl ברשומת הנתונים.
        imageUrl: "https://images.mattel.net/image/upload/w_480,f_auto,c_scale/shop-us-prod/files/k33zfqfgrq9bwdfuxu7k.png",
        // ערך השדה minPlayers ברשומת הנתונים.
        minPlayers: 2,
        // ערך השדה maxPlayers ברשומת הנתונים.
        maxPlayers: 10,
        // ערך השדה minAge ברשומת הנתונים.
        minAge: 7,
        // ערך השדה durationMinutes ברשומת הנתונים.
        durationMinutes: 30,
        // ערך השדה durationBucket ברשומת הנתונים.
        durationBucket: "30",
        // ערך השדה description ברשומת הנתונים.
        description: "מתאימים קלפים לפי צבע או מספר ומשתמשים בקלפי פעולה כדי להיפטר ראשונים מכל הקלפים שביד.",
        // ערך השדה accent ברשומת הנתונים.
        accent: "#6D28D9",
        // ערך השדה inStock ברשומת הנתונים.
        inStock: true,
        // ערך השדה alternativeId ברשומת הנתונים.
        alternativeId: "strat-taki"
    // סיום הבלוק או מבנה הנתונים הנוכחי.
    },
    // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
    {
        // ערך השדה id ברשומת הנתונים.
        id: "strat-monopoly-deal",
        // ערך השדה showOnShelf ברשומת הנתונים.
        showOnShelf: false,
        // ערך השדה name ברשומת הנתונים.
        name: "מונופול דיל",
        // ערך השדה category ברשומת הנתונים.
        category: "strategy",
        // ערך השדה imageFile ברשומת הנתונים.
        imageFile: "monopoly-deal-box.jpg",
        // ערך השדה minPlayers ברשומת הנתונים.
        minPlayers: 2,
        // ערך השדה maxPlayers ברשומת הנתונים.
        maxPlayers: 4,
        // ערך השדה minAge ברשומת הנתונים.
        minAge: 8,
        // ערך השדה durationMinutes ברשומת הנתונים.
        durationMinutes: 15,
        // ערך השדה durationBucket ברשומת הנתונים.
        durationBucket: "15",
        // ערך השדה description ברשומת הנתונים.
        description: "משחק קלפים שבו אוספים סדרות של נכסים ומשתמשים בקלפי פעולה. הראשון שמשלים שלוש סדרות שונות מנצח.",
        // ערך השדה accent ברשומת הנתונים.
        accent: "#6D28D9",
        // ערך השדה inStock ברשומת הנתונים.
        inStock: true,
        // ערך השדה alternativeId ברשומת הנתונים.
        alternativeId: "strat-falafel"
    // סיום הבלוק או מבנה הנתונים הנוכחי.
    },

    // Speed and agility games
    // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
    {
        // ערך השדה id ברשומת הנתונים.
        id: "speed-eretz-ir",
        // ערך השדה name ברשומת הנתונים.
        name: "ארץ עיר",
        // ערך השדה category ברשומת הנתונים.
        category: "speed",
        // ערך השדה imageFile ברשומת הנתונים.
        imageFile: "speed-eretz-ir-toysrus.jpg",
        // ערך השדה shelfFront ברשומת הנתונים.
        shelfFront: { aspect: 0.718, corners: [[27, 4], [177, 17], [177, 229], [28, 211]] },
        // ערך השדה minPlayers ברשומת הנתונים.
        minPlayers: 2,
        // ערך השדה maxPlayers ברשומת הנתונים.
        maxPlayers: 6,
        // ערך השדה minAge ברשומת הנתונים.
        minAge: 9,
        // ערך השדה durationMinutes ברשומת הנתונים.
        durationMinutes: 15,
        // ערך השדה durationBucket ברשומת הנתונים.
        durationBucket: "15",
        // ערך השדה description ברשומת הנתונים.
        description: "חושפים אות וממהרים למצוא מילה שמתחילה בה ומתאימה לאחת הקטגוריות שעל השולחן.",
        // ערך השדה inStock ברשומת הנתונים.
        inStock: true,
        // ערך השדה alternativeId ברשומת הנתונים.
        alternativeId: "speed-piccolo"
    // סיום הבלוק או מבנה הנתונים הנוכחי.
    },
    // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
    {
        // ערך השדה id ברשומת הנתונים.
        id: "speed-jungle",
        // ערך השדה name ברשומת הנתונים.
        name: "ג׳ונגל ספיד",
        // ערך השדה category ברשומת הנתונים.
        category: "speed",
        // ערך השדה imageFile ברשומת הנתונים.
        imageFile: "jungle-upload.png",
        // ערך השדה shelfFront ברשומת הנתונים.
        shelfFront: { aspect: 1.0, corners: [[0, 0], [230, 0], [230, 230], [0, 230]] },
        // ערך השדה minPlayers ברשומת הנתונים.
        minPlayers: 2,
        // ערך השדה maxPlayers ברשומת הנתונים.
        maxPlayers: 8,
        // ערך השדה minAge ברשומת הנתונים.
        minAge: 7,
        // ערך השדה durationMinutes ברשומת הנתונים.
        durationMinutes: 15,
        // ערך השדה durationBucket ברשומת הנתונים.
        durationBucket: "15",
        // ערך השדה description ברשומת הנתונים.
        description: "כששני קלפים עם צורה זהה נפתחים – הראשון שחוטף את הטוטם ממרכז השולחן מנצח בסיבוב!",
        // ערך השדה accent ברשומת הנתונים.
        accent: "#A85520",
        // ערך השדה inStock ברשומת הנתונים.
        inStock: false, // Out of stock to demonstrate an alternative
        // ערך השדה alternativeId ברשומת הנתונים.
        alternativeId: "speed-piccolo"
    // סיום הבלוק או מבנה הנתונים הנוכחי.
    },
    // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
    {
        // ערך השדה id ברשומת הנתונים.
        id: "speed-alias",
        // ערך השדה name ברשומת הנתונים.
        name: "אליאס",
        // ערך השדה category ברשומת הנתונים.
        category: "speed",
        // ערך השדה imageFile ברשומת הנתונים.
        imageFile: "speed-alias-front.png",
        // ערך השדה shelfFront ברשומת הנתונים.
        shelfFront: { aspect: 1.009, corners: [[33, 37], [201, 37], [198, 201], [35, 201]] },
        // ערך השדה minPlayers ברשומת הנתונים.
        minPlayers: 4,
        // ערך השדה maxPlayers ברשומת הנתונים.
        maxPlayers: Infinity,
        // ערך השדה minAge ברשומת הנתונים.
        minAge: 10,
        // ערך השדה durationMinutes ברשומת הנתונים.
        durationMinutes: 30,
        // ערך השדה durationBucket ברשומת הנתונים.
        durationBucket: "30",
        // ערך השדה description ברשומת הנתונים.
        description: "מסבירים לחברי הקבוצה כמה שיותר מילים לפני שהזמן נגמר, בלי לומר את המילים עצמן.",
        // ערך השדה inStock ברשומת הנתונים.
        inStock: true,
        // ערך השדה alternativeId ברשומת הנתונים.
        alternativeId: "speed-piccolo"
    // סיום הבלוק או מבנה הנתונים הנוכחי.
    },
    // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
    {
        // ערך השדה id ברשומת הנתונים.
        id: "speed-twister",
        // ערך השדה name ברשומת הנתונים.
        name: "פלונטר",
        // ערך השדה category ברשומת הנתונים.
        category: "speed",
        // ערך השדה imageFile ברשומת הנתונים.
        imageFile: "speed-twister-toysrus.jpg",
        // ערך השדה shelfFront ברשומת הנתונים.
        shelfFront: { aspect: 0.929, corners: [[26, 30], [194, 24], [194, 210], [26, 206]] },
        // ערך השדה minPlayers ברשומת הנתונים.
        minPlayers: 2,
        // ערך השדה maxPlayers ברשומת הנתונים.
        maxPlayers: 4,
        // ערך השדה minAge ברשומת הנתונים.
        minAge: 6,
        // ערך השדה durationMinutes ברשומת הנתונים.
        durationMinutes: 15,
        // ערך השדה durationBucket ברשומת הנתונים.
        durationBucket: "15",
        // ערך השדה description ברשומת הנתונים.
        description: "מניחים ידיים ורגליים על העיגולים לפי המחוג ומנסים להישאר יציבים. זמן משחק משוער.",
        // ערך השדה inStock ברשומת הנתונים.
        inStock: true,
        // ערך השדה alternativeId ברשומת הנתונים.
        alternativeId: "speed-piccolo"
    // סיום הבלוק או מבנה הנתונים הנוכחי.
    },
    // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
    {
        // ערך השדה id ברשומת הנתונים.
        id: "speed-piccolo",
        // ערך השדה name ברשומת הנתונים.
        name: "פיקולו",
        // ערך השדה category ברשומת הנתונים.
        category: "speed",
        // ערך השדה imageFile ברשומת הנתונים.
        imageFile: "piccolo-upload.png",
        // ערך השדה shelfFront ברשומת הנתונים.
        shelfFront: { aspect: 0.745, corners: [[20, 16], [208, 16], [208, 225], [20, 225]] },
        // ערך השדה minPlayers ברשומת הנתונים.
        minPlayers: 2,
        // ערך השדה maxPlayers ברשומת הנתונים.
        maxPlayers: 5,
        // ערך השדה minAge ברשומת הנתונים.
        minAge: 6,
        // ערך השדה durationMinutes ברשומת הנתונים.
        durationMinutes: 15,
        // ערך השדה durationBucket ברשומת הנתונים.
        durationBucket: "15",
        // ערך השדה description ברשומת הנתונים.
        description: "פותחים קלפים בתור וממהרים לצלצל בפעמון כשסך הפירות מאותו סוג הוא בדיוק חמישה.",
        // ערך השדה inStock ברשומת הנתונים.
        inStock: true,
        // ערך השדה alternativeId ברשומת הנתונים.
        alternativeId: "speed-twister"
    // סיום הבלוק או מבנה הנתונים הנוכחי.
    },
    // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
    {
        // ערך השדה id ברשומת הנתונים.
        id: "speed-dobble",
        // ערך השדה name ברשומת הנתונים.
        name: "דאבל",
        // ערך השדה showOnShelf ברשומת הנתונים.
        showOnShelf: false,
        // ערך השדה category ברשומת הנתונים.
        category: "speed",
        // ערך השדה imageFile ברשומת הנתונים.
        imageFile: "speed-dobble-toysrus.jpg",
        // ערך השדה minPlayers ברשומת הנתונים.
        minPlayers: 2,
        // ערך השדה maxPlayers ברשומת הנתונים.
        maxPlayers: 8,
        // ערך השדה minAge ברשומת הנתונים.
        minAge: 6,
        // ערך השדה durationMinutes ברשומת הנתונים.
        durationMinutes: 15,
        // ערך השדה durationBucket ברשומת הנתונים.
        durationBucket: "15",
        // ערך השדה description ברשומת הנתונים.
        description: "מחפשים את הסמל היחיד שמופיע על שני הקלפים. מי שמזהה אותו ראשון ומכריז עליו זוכה בסיבוב.",
        // ערך השדה inStock ברשומת הנתונים.
        inStock: true,
        // ערך השדה alternativeId ברשומת הנתונים.
        alternativeId: "speed-alias"
    // סיום הבלוק או מבנה הנתונים הנוכחי.
    },

    // Thinking games
    // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
    {
        // ערך השדה id ברשומת הנתונים.
        id: "think-hat-hatul",
        // ערך השדה name ברשומת הנתונים.
        name: "חתחתול",
        // ערך השדה category ברשומת הנתונים.
        category: "thinking",
        // ערך השדה imageFile ברשומת הנתונים.
        imageFile: "think-hat-hatul-toysrus.jpg",
        // ערך השדה shelfFront ברשומת הנתונים.
        shelfFront: { aspect: 0.759, corners: [[23, 14], [177, 5], [177, 224], [22, 204]] },
        // ערך השדה minPlayers ברשומת הנתונים.
        minPlayers: 2,
        // ערך השדה maxPlayers ברשומת הנתונים.
        maxPlayers: 6,
        // ערך השדה minAge ברשומת הנתונים.
        minAge: 6,
        // ערך השדה durationMinutes ברשומת הנתונים.
        durationMinutes: 15,
        // ערך השדה durationBucket ברשומת הנתונים.
        durationBucket: "15",
        // ערך השדה description ברשומת הנתונים.
        description: "משחק קלפים שמשלב זיכרון ובחירה. מנסים לזכור אילו קלפים מסתתרים לפנינו ולהחליף אותם כדי לסיים עם כמה שפחות נקודות.",
        // ערך השדה accent ברשומת הנתונים.
        accent: "#3B4CCA",
        // ערך השדה inStock ברשומת הנתונים.
        inStock: true,
        // ערך השדה alternativeId ברשומת הנתונים.
        alternativeId: "think-rummikub"
    // סיום הבלוק או מבנה הנתונים הנוכחי.
    },
    // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
    {
        // ערך השדה id ברשומת הנתונים.
        id: "think-codenames",
        // ערך השדה name ברשומת הנתונים.
        name: "שם קוד",
        // ערך השדה category ברשומת הנתונים.
        category: "thinking",
        // ערך השדה imageFile ברשומת הנתונים.
        imageFile: "שםקוד_עדכני.png",
        // ערך השדה minPlayers ברשומת הנתונים.
        minPlayers: 2,
        // ערך השדה maxPlayers ברשומת הנתונים.
        maxPlayers: 8,
        // ערך השדה minAge ברשומת הנתונים.
        minAge: 10,
        // ערך השדה durationMinutes ברשומת הנתונים.
        durationMinutes: 30,
        // ערך השדה durationBucket ברשומת הנתונים.
        durationBucket: "30",
        // ערך השדה description ברשומת הנתונים.
        description: "משחק אסוציאציות והיקשים לוגיים בין שתי קבוצות מרגלים שמנסות לפצח אילו מילים שייכות לסוכנים שלהן.",
        // ערך השדה accent ברשומת הנתונים.
        accent: "#3B4CCA",
        // ערך השדה inStock ברשומת הנתונים.
        inStock: true,
        // ערך השדה alternativeId ברשומת הנתונים.
        alternativeId: "think-domino"
    // סיום הבלוק או מבנה הנתונים הנוכחי.
    },
    // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
    {
        // ערך השדה id ברשומת הנתונים.
        id: "think-clue",
        // ערך השדה name ברשומת הנתונים.
        name: "הרמז",
        // ערך השדה category ברשומת הנתונים.
        category: "thinking",
        // ערך השדה imageFile ברשומת הנתונים.
        imageFile: "think-clue-toysrus.jpg",
        // ערך השדה shelfFront ברשומת הנתונים.
        shelfFront: { aspect: 1.473, corners: [[27, 33], [205, 34], [205, 200], [27, 199]] },
        // ערך השדה minPlayers ברשומת הנתונים.
        minPlayers: 2,
        // ערך השדה maxPlayers ברשומת הנתונים.
        maxPlayers: 6,
        // ערך השדה minAge ברשומת הנתונים.
        minAge: 8,
        // ערך השדה durationMinutes ברשומת הנתונים.
        durationMinutes: 20,
        // ערך השדה durationBucket ברשומת הנתונים.
        durationBucket: "30",
        // ערך השדה description ברשומת הנתונים.
        description: "אוספים רמזים ופוסלים אפשרויות כדי לגלות מי ביצע את הפשע, באיזה חדר ובאיזה כלי.",
        // ערך השדה accent ברשומת הנתונים.
        accent: "#3B4CCA",
        // ערך השדה inStock ברשומת הנתונים.
        inStock: true,
        // ערך השדה alternativeId ברשומת הנתונים.
        alternativeId: "think-codenames"
    // סיום הבלוק או מבנה הנתונים הנוכחי.
    },
    // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
    {
        // ערך השדה id ברשומת הנתונים.
        id: "think-domino",
        // ערך השדה name ברשומת הנתונים.
        name: "דומינו",
        // ערך השדה category ברשומת הנתונים.
        category: "thinking",
        // ערך השדה imageFile ברשומת הנתונים.
        imageFile: "דומינו_מעודכן.png",
        // ערך השדה minPlayers ברשומת הנתונים.
        minPlayers: 2,
        // ערך השדה maxPlayers ברשומת הנתונים.
        maxPlayers: 4,
        // ערך השדה minAge ברשומת הנתונים.
        minAge: 6,
        // ערך השדה durationMinutes ברשומת הנתונים.
        durationMinutes: 15,
        // ערך השדה durationBucket ברשומת הנתונים.
        durationBucket: "15",
        // ערך השדה description ברשומת הנתונים.
        description: "מחברים אבנים לפי מספר הנקודות בקצוות ומנסים להיפטר מכל האבנים לפני שאר המשתתפים.",
        // ערך השדה inStock ברשומת הנתונים.
        inStock: true,
        // ערך השדה alternativeId ברשומת הנתונים.
        alternativeId: "think-codenames"
    // סיום הבלוק או מבנה הנתונים הנוכחי.
    },
    // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
    {
        // ערך השדה id ברשומת הנתונים.
        id: "think-rummikub",
        // ערך השדה name ברשומת הנתונים.
        name: "רמיקוב",
        // ערך השדה category ברשומת הנתונים.
        category: "thinking",
        // ערך השדה imageFile ברשומת הנתונים.
        imageFile: "rummikub-update.png",
        // ערך השדה minPlayers ברשומת הנתונים.
        minPlayers: 2,
        // ערך השדה maxPlayers ברשומת הנתונים.
        maxPlayers: 4,
        // ערך השדה minAge ברשומת הנתונים.
        minAge: 7,
        // ערך השדה durationMinutes ברשומת הנתונים.
        durationMinutes: 60,
        // ערך השדה durationBucket ברשומת הנתונים.
        durationBucket: "60",
        // ערך השדה description ברשומת הנתונים.
        description: "משחק המספרים והסדרות הישראלי המצליח בעולם – תמרון לוגי של אריחים על השולחן עד שהלוח מתרוקן.",
        // ערך השדה accent ברשומת הנתונים.
        accent: "#3B4CCA",
        // ערך השדה inStock ברשומת הנתונים.
        inStock: true,
        // ערך השדה alternativeId ברשומת הנתונים.
        alternativeId: "think-hat-hatul"
    // סיום הבלוק או מבנה הנתונים הנוכחי.
    }
// סיום הבלוק או מבנה הנתונים הנוכחי.
];

// ============================================================================
// 2. HOTSPOT DATA (Section 3: The Secret on the Box)
// ============================================================================

// הגדרת hotspotData לשימוש בתהליך הנוכחי.
const hotspotData = {
    // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
    "players": {
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        "title": "כמות משתתפים",
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        "definition": "בהוראות המשחק מופיע טווח משתתפים מוגדר, החל ממשחקים המיועדים לשחקן יחיד או לזוג ועד למשחקים המתאימים לקבוצות גדולות. חשוב לברר עם הלקוח כמה אנשים צפויים להשתתף במשחק, מכיוון שמספר המשתתפים משפיע על הדינמיקה וחוויית המשחק.",
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        "example": "מונופול דיל מיועד ל־2–4 משתתפים. במשחק הכולל ארבעה חיילים, לכל שחקן נדרש חייל משלו כדי להתקדם על הלוח."
    // סיום הבלוק או מבנה הנתונים הנוכחי.
    },
    // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
    "duration": {
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        "title": "זמן המשחק",
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        "definition": "זמן המשחק מציין את משך הזמן המשוער הנדרש להשלמת משחק אחד. חשוב לברר עם הלקוח כמה זמן הוא רוצה לשחק מכיוון שישנם משחקים קצרים המתאימים לרוב לילדים הידועים בקושי להתרכז לאורך הזמן, לעומת משחקים ארוכים יותר הדורשים יותר ריכוז.",
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        "example": "מונופול דיל נמשך כ-15 דקות. כשיש ללקוחות חצי שעה, נשאר זמן גם להסבר הכללים או לסבב נוסף."
    // סיום הבלוק או מבנה הנתונים הנוכחי.
    },
    // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
    "age": {
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        "title": "גיל מומלץ",
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        "definition": "גיל המשתתפים מציין את טווח הגילים או את הגיל המינימלי המומלץ למשחק. חשוב לברר עם הלקוח מה גיל המשתתפים, מכיוון שמשחקים שונים דורשים יכולות חשיבה, הבנה ומיומנויות. גיל המשתתפים הוא אחד הקריטריונים המרכזיים בהתאמת המשחק ללקוח הרלוונטי ברמת קושי המתאימה ליכולות המשתתפים.",
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        "example": "מונופול דיל מומלץ מגיל 8. למשפחה שבה ילד בן 6 נחפש משחק שמומלץ לגילו, גם אם שאר המשתתפים מבוגרים יותר."
    // סיום הבלוק או מבנה הנתונים הנוכחי.
    }
// סיום הבלוק או מבנה הנתונים הנוכחי.
};

// ============================================================================
// 3. CLIENT SIMULATION SCENARIOS (Section 4: Matching Screenshot & Catalog)
// ============================================================================

/**
 * 5 Interactive customer scenarios.
 * Every option links to a game on the shelf in Section 2 ("על המדפים").
 */
// הגדרת simulationScenarios לשימוש בתהליך הנוכחי.
const simulationScenarios = [
    // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
    {
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        "id": "scenario-friends-17",
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        "customerQuote": "\"אנחנו 5 חברים בני 17, מחפשים משחק לערב שלא ייקח יותר מרבע שעה.\"",
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        "mobileQuote": "אנחנו 5 בני 17. מחפשים משחק לערב עד רבע שעה.",
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        "options": [
            // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
            {
                // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
                "gameId": "think-domino",
                // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
                "isCorrect": false,
                // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
                "feedbackBody": "דומינו מתאים לעד ארבעה משתתפים, והקבוצה מונה חמישה."
            // סיום הבלוק או מבנה הנתונים הנוכחי.
            },
            // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
            {
                // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
                "gameId": "think-hat-hatul",
                // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
                "isCorrect": true,
                // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
                "feedbackBody": "חתחתול מתאים לחמישה בני 17 ונמשך כרבע שעה."
            // סיום הבלוק או מבנה הנתונים הנוכחי.
            },
            // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
            {
                // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
                "gameId": "think-clue",
                // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
                "isCorrect": false,
                // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
                "feedbackBody": "הרמז נמשך כ־20 דקות, ולחברים יש רבע שעה."
            // סיום הבלוק או מבנה הנתונים הנוכחי.
            }
        // סיום הבלוק או מבנה הנתונים הנוכחי.
        ]
    // סיום הבלוק או מבנה הנתונים הנוכחי.
    },
    // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
    {
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        "id": "scenario-family-8",
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        "customerQuote": "\"אנחנו זוג הורים עם שני ילדים (הצעיר בן 8), מחפשים משחק קצבי וקצר של כ־15 דקות לשחק יחד (4 שחקנים).\"",
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        "mobileQuote": "אנחנו 4, הצעיר בן 8. מחפשים משחק קצבי לכ־15 דקות.",
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        "options": [
            // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
            {
                // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
                "gameId": "speed-piccolo",
                // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
                "isCorrect": true,
                // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
                "feedbackBody": "פיקולו מתאים לארבעה משתתפים מגיל 6 ונמשך כרבע שעה."
            // סיום הבלוק או מבנה הנתונים הנוכחי.
            },
            // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
            {
                // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
                "gameId": "strat-taki",
                // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
                "isCorrect": false,
                // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
                "feedbackBody": "טאקי נמשך כ־20 דקות, והמשפחה ביקשה משחק של כרבע שעה."
            // סיום הבלוק או מבנה הנתונים הנוכחי.
            },
            // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
            {
                // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
                "gameId": "think-codenames",
                // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
                "isCorrect": false,
                // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
                "feedbackBody": "שם קוד מתאים מגיל 10, והילד הצעיר בן 8."
            // סיום הבלוק או מבנה הנתונים הנוכחי.
            }
        // סיום הבלוק או מבנה הנתונים הנוכחי.
        ]
    // סיום הבלוק או מבנה הנתונים הנוכחי.
    },
    // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
    {
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        "id": "scenario-strategy-evening",
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        "customerQuote": "\"אנחנו 4 חברים בני 16, מחפשים משחק אסטרטגיה מושקע של שעה שלמה (60 דקות) לערב שישי.\"",
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        "mobileQuote": "אנחנו 4 בני 16. מחפשים משחק אסטרטגיה לשעה.",
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        "options": [
            // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
            {
                // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
                "gameId": "coop-minecraft",
                // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
                "isCorrect": false,
                // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
                "feedbackBody": "מיינקראפט הוא משחק שיתופי של כ־25 דקות, והלקוחות ביקשו משחק אסטרטגיה של שעה."
            // סיום הבלוק או מבנה הנתונים הנוכחי.
            },
            // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
            {
                // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
                "gameId": "strat-catan",
                // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
                "isCorrect": true,
                // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
                "feedbackBody": "המתיישבים של קטאן הוא משחק אסטרטגיה של כשעה שמתאים לארבעה בני 16."
            // סיום הבלוק או מבנה הנתונים הנוכחי.
            },
            // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
            {
                // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
                "gameId": "strat-monopoly",
                // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
                "isCorrect": false,
                // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
                "feedbackBody": "מונופול קלאסי נמשך כשעתיים, ולחברים יש שעה."
            // סיום הבלוק או מבנה הנתונים הנוכחי.
            }
        // סיום הבלוק או מבנה הנתונים הנוכחי.
        ]
    // סיום הבלוק או מבנה הנתונים הנוכחי.
    },
    // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
    {
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        "id": "scenario-thinking-hour",
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        "customerQuote": "\"אנחנו ארבעה בני 12 ומחפשים משחק חשיבה של כשעה.\"",
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        "mobileQuote": "אנחנו 4 בני 12. מחפשים משחק חשיבה לכשעה.",
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        "options": [
            // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
            {
                // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
                "gameId": "think-hat-hatul",
                // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
                "isCorrect": false,
                // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
                "feedbackBody": "חתחתול נמשך כרבע שעה, והלקוחות מחפשים משחק של כשעה."
            // סיום הבלוק או מבנה הנתונים הנוכחי.
            },
            // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
            {
                // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
                "gameId": "think-rummikub",
                // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
                "isCorrect": true,
                // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
                "feedbackBody": "רמיקוב מתאים לארבעה בני 12, משלב חשיבה ונמשך כשעה."
            // סיום הבלוק או מבנה הנתונים הנוכחי.
            },
            // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
            {
                // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
                "gameId": "think-clue",
                // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
                "isCorrect": false,
                // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
                "feedbackBody": "הרמז נמשך כ־20 דקות, והלקוחות מחפשים משחק של כשעה."
            // סיום הבלוק או מבנה הנתונים הנוכחי.
            }
        // סיום הבלוק או מבנה הנתונים הנוכחי.
        ]
    // סיום הבלוק או מבנה הנתונים הנוכחי.
    },
    // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
    {
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        "id": "scenario-coop-young",
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        "customerQuote": "\"אנחנו ארבעה משתתפים, הצעיר בן 4. מחפשים משחק שיתופי קצר של כעשר דקות.\"",
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        "mobileQuote": "אנחנו 4, הצעיר בן 4. מחפשים משחק שיתופי לכ־10 דקות.",
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        "options": [
            // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
            {
                // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
                "gameId": "coop-minecraft",
                // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
                "isCorrect": false,
                // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
                "feedbackBody": "מיינקראפט מומלץ מגיל 7 ונמשך כ־25 דקות, ולכן אינו מתאים לבקשה."
            // סיום הבלוק או מבנה הנתונים הנוכחי.
            },
            // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
            {
                // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
                "gameId": "coop-mysterium",
                // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
                "isCorrect": false,
                // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
                "feedbackBody": "מיסטריום מומלץ מגיל 10 ונמשך כ־42 דקות, ולכן אינו מתאים לבקשה."
            // סיום הבלוק או מבנה הנתונים הנוכחי.
            },
            // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
            {
                // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
                "gameId": "coop-dinosaur-escape",
                // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
                "isCorrect": true,
                // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
                "feedbackBody": "בריחת הדינוזאורים הוא משחק שיתופי מגיל 4, לארבעה משתתפים ובמשך כעשר דקות."
            // סיום הבלוק או מבנה הנתונים הנוכחי.
            }
        // סיום הבלוק או מבנה הנתונים הנוכחי.
        ]
    // סיום הבלוק או מבנה הנתונים הנוכחי.
    }
// סיום הבלוק או מבנה הנתונים הנוכחי.
];

// ============================================================================
// 4. LEARNING STATE AND ASSESSMENT RULES
// ============================================================================

// הגדרת PASSING_SCORE לשימוש בתהליך הנוכחי.
const PASSING_SCORE = 75;
// הגדרת REQUIRED_QUESTION_POINTS לשימוש בתהליך הנוכחי.
const REQUIRED_QUESTION_POINTS = 20;
// הגדרת CUSTOMER_QUESTION_POINTS לשימוש בתהליך הנוכחי.
const CUSTOMER_QUESTION_POINTS = (100 - REQUIRED_QUESTION_POINTS) / simulationScenarios.length;

// הגדרת learningUnitState לשימוש בתהליך הנוכחי.
const learningUnitState = {
    // ערך השדה visitedCategories ברשומת הנתונים.
    visitedCategories: new Set(),
    // ערך השדה completedScenarios ברשומת הנתונים.
    completedScenarios: new Set(),
    // ערך השדה simulationAnswers ברשומת הנתונים.
    simulationAnswers: {},
    // ערך השדה simulationAttempts ברשומת הנתונים.
    simulationAttempts: {},
    // ערך השדה simulationSummary ברשומת הנתונים.
    simulationSummary: null,
    // ערך השדה simulationFinished ברשומת הנתונים.
    simulationFinished: false,
    // ערך השדה takeawayAnswers ברשומת הנתונים.
    takeawayAnswers: null,
    // ערך השדה interactionIndices ברשומת הנתונים.
    interactionIndices: new Map(),
    // ערך השדה finalScoreSaved ברשומת הנתונים.
    finalScoreSaved: false
// סיום הבלוק או מבנה הנתונים הנוכחי.
};

// ============================================================================
// 5. DOM INITIALIZATION & EVENT LISTENERS
// ============================================================================

// חיבור פעולת המשתמש או אירוע הדפדפן לטיפול המתאים.
document.addEventListener("error", function (event) {
    // הגדרת image לשימוש בתהליך הנוכחי.
    const image = event.target;
    // בחירת הפעולה לפי מצב הנתונים או הממשק.
    if (!(image instanceof HTMLImageElement) || !image.hasAttribute("data-box-photo")) return;
    // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
    image.removeAttribute("data-box-photo");
    // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
    image.src = "assets/images/icons/kubiya-cube.png";
// סיום הבלוק או מבנה הנתונים הנוכחי.
}, true);

// חיבור פעולת המשתמש או אירוע הדפדפן לטיפול המתאים.
document.addEventListener("DOMContentLoaded", function () {
    // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
    initUnitAccessibility();
    // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
    initNavigationPawn();
    // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
    initCategoryTabs();
    // הגדרת activeCategoryTab לשימוש בתהליך הנוכחי.
    const activeCategoryTab = document.querySelector('.category-tab-btn[aria-selected="true"]');
    // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
    learningUnitState.visitedCategories.add(activeCategoryTab.dataset.category);
    // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
    renderCategorySection(activeCategoryTab.dataset.category);

    // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
    initHotspots();

    // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
    initSimulationSection();
    // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
    renderSimulationScenario(currentScenarioIndex);

    // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
    initTakeawayForm();
    // חיבור פעולת המשתמש או אירוע הדפדפן לטיפול המתאים.
    document.getElementById("retryAssessmentReport").addEventListener("click", attemptScormInteractionReport);
// סיום הבלוק או מבנה הנתונים הנוכחי.
});

// הגדרת initNavigationPawn לשימוש בתהליך הנוכחי.
function initNavigationPawn() {
    // הגדרת menu לשימוש בתהליך הנוכחי.
    const menu = document.getElementById("navbarContent");
    // הגדרת pawn לשימוש בתהליך הנוכחי.
    const pawn = menu.querySelector(".nav-pawn");
    // הגדרת links לשימוש בתהליך הנוכחי.
    const links = Array.from(menu.querySelectorAll(".nav-link"));
    // הגדרת sections לשימוש בתהליך הנוכחי.
    const sections = links.map(link => document.querySelector(link.hash));
    // הגדרת desktop לשימוש בתהליך הנוכחי.
    const desktop = window.matchMedia("(min-width: 992px)");
    // הגדרת reducedMotion לשימוש בתהליך הנוכחי.
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    // הגדרת hop לשימוש בתהליך הנוכחי.
    let hop = null;
    // הגדרת positioned לשימוש בתהליך הנוכחי.
    let positioned = false;
    // הגדרת updatePending לשימוש בתהליך הנוכחי.
    let updatePending = false;
    // הגדרת currentLink לשימוש בתהליך הנוכחי.
    let currentLink = menu.querySelector(".nav-link.active") || links[0];

    // הגדרת placePawn לשימוש בתהליך הנוכחי.
    function placePawn(animate = false) {
        // הגדרת link לשימוש בתהליך הנוכחי.
        const link = currentLink.getBoundingClientRect();
        // בחירת הפעולה לפי מצב הנתונים או הממשק.
        if (!link.width) return;

        // הגדרת from לשימוש בתהליך הנוכחי.
        const from = positioned ? new DOMMatrixReadOnly(getComputedStyle(pawn).transform) : null;
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        hop?.cancel();
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        hop = null;
        // הגדרת origin לשימוש בתהליך הנוכחי.
        const origin = menu.getBoundingClientRect();
        // הגדרת x לשימוש בתהליך הנוכחי.
        const x = desktop.matches ? link.left + link.width / 2 : link.left;
        // הגדרת y לשימוש בתהליך הנוכחי.
        const y = desktop.matches ? link.top : link.top + link.height / 2;
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        pawn.style.setProperty("--nav-pawn-x", `${x - origin.left}px`);
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        pawn.style.setProperty("--nav-pawn-y", `${y - origin.top}px`);
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        pawn.hidden = false;
        // הגדרת to לשימוש בתהליך הנוכחי.
        const to = new DOMMatrixReadOnly(getComputedStyle(pawn).transform);
        // בחירת הפעולה לפי מצב הנתונים או הממשק.
        if (animate === true && from && !reducedMotion.matches &&
            // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
            Math.hypot(to.m41 - from.m41, to.m42 - from.m42) > 1) {
            // הגדרת dx לשימוש בתהליך הנוכחי.
            const dx = to.m41 - from.m41;
            // הגדרת dy לשימוש בתהליך הנוכחי.
            const dy = to.m42 - from.m42;
            // הגדרת lift לשימוש בתהליך הנוכחי.
            const lift = Math.min(16, Math.max(10, Math.abs(dx) * 0.05));
            // הגדרת tilt לשימוש בתהליך הנוכחי.
            const tilt = dx < 0 ? -3 : 3;
            // הגדרת frame לשימוש בתהליך הנוכחי.
            const frame = (t, rise, scaleX = 1, scaleY = 1, rotate = 0) =>
                // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
                `translate(${from.m41 + dx * t}px, ${from.m42 + dy * t - rise}px) rotate(${rotate}deg) scale(${scaleX}, ${scaleY})`;
            // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
            hop = pawn.animate([
                // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
                { transform: frame(0, 0), offset: 0 },
                // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
                { transform: frame(0.03, 0, 1.04, 0.96), offset: 0.12 },
                // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
                { transform: frame(0.5, lift, 0.99, 1.02, tilt), offset: 0.48 },
                // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
                { transform: frame(1, 0, 1.05, 0.95), offset: 0.82 },
                // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
                { transform: frame(1, 1, 0.99, 1.01), offset: 0.92 },
                // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
                { transform: frame(1, 0), offset: 1 }
            // סיום הבלוק או מבנה הנתונים הנוכחי.
            ], { duration: 540, easing: "ease-in-out" });
        // סיום הבלוק או מבנה הנתונים הנוכחי.
        }
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        positioned = true;
    // סיום הבלוק או מבנה הנתונים הנוכחי.
    }

    // הגדרת setCurrentLink לשימוש בתהליך הנוכחי.
    function setCurrentLink(link) {
        // הגדרת changed לשימוש בתהליך הנוכחי.
        const changed = currentLink !== link;
        // הגדרת item לשימוש בתהליך הנוכחי.
        for (const item of links) {
            // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
            item.classList.toggle("active", item === link);
            // בחירת הפעולה לפי מצב הנתונים או הממשק.
            if (item === link) item.setAttribute("aria-current", "location");
            // בחירת הפעולה לפי מצב הנתונים או הממשק.
            else item.removeAttribute("aria-current");
        // סיום הבלוק או מבנה הנתונים הנוכחי.
        }
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        currentLink = link;
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        placePawn(changed);
    // סיום הבלוק או מבנה הנתונים הנוכחי.
    }

    // הגדרת updateActiveSection לשימוש בתהליך הנוכחי.
    function updateActiveSection() {
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        updatePending = false;
        // הגדרת page לשימוש בתהליך הנוכחי.
        const page = document.scrollingElement;
        // הגדרת atBottom לשימוש בתהליך הנוכחי.
        const atBottom = page.scrollTop > 0 && page.scrollHeight - page.clientHeight - page.scrollTop <= 2;
        // הגדרת scrollPadding לשימוש בתהליך הנוכחי.
        const scrollPadding = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop);
        // הגדרת top לשימוש בתהליך הנוכחי.
        const top = (Number.isFinite(scrollPadding) ? scrollPadding : menu.closest("nav").offsetHeight) + 2;
        // הגדרת index לשימוש בתהליך הנוכחי.
        const index = atBottom ? sections.length - 1 : sections.findLastIndex(section => section.getBoundingClientRect().top <= top);
        // הגדרת link לשימוש בתהליך הנוכחי.
        const link = links[Math.max(index, 0)];
        // בחירת הפעולה לפי מצב הנתונים או הממשק.
        if (link !== currentLink) setCurrentLink(link);
    // סיום הבלוק או מבנה הנתונים הנוכחי.
    }

    // הגדרת scheduleSectionUpdate לשימוש בתהליך הנוכחי.
    function scheduleSectionUpdate() {
        // בחירת הפעולה לפי מצב הנתונים או הממשק.
        if (updatePending) return;
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        updatePending = true;
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        requestAnimationFrame(updateActiveSection);
    // סיום הבלוק או מבנה הנתונים הנוכחי.
    }

    // חיבור פעולת המשתמש או אירוע הדפדפן לטיפול המתאים.
    window.addEventListener("scroll", scheduleSectionUpdate, { passive: true });
    // חיבור פעולת המשתמש או אירוע הדפדפן לטיפול המתאים.
    window.addEventListener("resize", scheduleSectionUpdate);
    // חיבור פעולת המשתמש או אירוע הדפדפן לטיפול המתאים.
    window.addEventListener("pageshow", scheduleSectionUpdate);
    // הגדרת pageObserver לשימוש בתהליך הנוכחי.
    const pageObserver = new ResizeObserver(scheduleSectionUpdate);
    // גישה לרכיב בדף לצורך בנייה או עדכון של הממשק.
    pageObserver.observe(document.body);
    // הגדרת observer לשימוש בתהליך הנוכחי.
    const observer = new ResizeObserver(placePawn);
    // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
    observer.observe(menu);
    // חיבור פעולת המשתמש או אירוע הדפדפן לטיפול המתאים.
    menu.addEventListener("shown.bs.collapse", placePawn);
    // חיבור פעולת המשתמש או אירוע הדפדפן לטיפול המתאים.
    desktop.addEventListener("change", placePawn);
    // חיבור פעולת המשתמש או אירוע הדפדפן לטיפול המתאים.
    reducedMotion.addEventListener("change", () => { hop?.cancel(); hop = null; });
    // גישה לרכיב בדף לצורך בנייה או עדכון של הממשק.
    document.fonts?.ready.then(placePawn);
    // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
    setCurrentLink(currentLink);
    // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
    scheduleSectionUpdate();
// סיום הבלוק או מבנה הנתונים הנוכחי.
}

// הגדרת initUnitAccessibility לשימוש בתהליך הנוכחי.
function initUnitAccessibility() {
    // הגדרת glossaryTerms לשימוש בתהליך הנוכחי.
    const glossaryTerms = document.getElementById("glossaryTerms");
    // הגדרת terms לשימוש בתהליך הנוכחי.
    const terms = [
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        { title: hotspotData.age.title, definition: "טווח הגילים או הגיל המינימלי המומלץ למשחק, בהתאם ליכולות המשתתפים." },
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        { title: hotspotData.players.title, definition: "טווח המשתתפים המוגדר בהוראות המשחק. בהתאמה ללקוח מבררים כמה אנשים ישחקו." },
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        { title: hotspotData.duration.title, definition: "הזמן המשוער להשלמת משחק אחד. בוחרים משחק בהתאם לזמן שהלקוח רוצה להקדיש." },
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        { title: categoriesMeta.cooperative.title, definition: "משחקים שבהם פועלים יחד להשגת מטרה משותפת ומנצחים או מפסידים כקבוצה." },
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        { title: categoriesMeta.strategy.title, definition: "משחקים שבהם מתכננים מהלכים מראש, מנהלים משאבים ומקבלים החלטות בהתאם להתפתחות המשחק." },
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        { title: categoriesMeta.speed.title, definition: "משחקים המבוססים על זיהוי מהיר, תשומת לב ותגובה בזמן, לחוויית משחק קצבית ודינמית." },
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        { title: categoriesMeta.thinking.title, definition: "משחקים המשלבים היגיון, זיכרון וזיהוי דפוסים לפתרון אתגרים, חידות ובעיות." }
    // סיום הבלוק או מבנה הנתונים הנוכחי.
    ];
    // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
    glossaryTerms.replaceChildren(...terms.map(term => {
        // הגדרת details לשימוש בתהליך הנוכחי.
        const details = document.createElement("details");
        // עדכון מאפיין האלמנט, כולל מידע נגיש בעת הצורך.
        details.setAttribute("name", "glossary-terms");
        // הגדרת summary לשימוש בתהליך הנוכחי.
        const summary = document.createElement("summary");
        // עדכון טקסט האלמנט ללא פירוש תוכן כקוד HTML.
        summary.textContent = term.title;
        // הגדרת paragraph לשימוש בתהליך הנוכחי.
        const paragraph = document.createElement("p");
        // עדכון טקסט האלמנט ללא פירוש תוכן כקוד HTML.
        paragraph.textContent = term.definition;
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        details.append(summary, paragraph);
        // חיבור פעולת המשתמש או אירוע הדפדפן לטיפול המתאים.
        details.addEventListener("toggle", () => {
            // בחירת הפעולה לפי מצב הנתונים או הממשק.
            if (!details.open) return;
            // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
            glossaryTerms.querySelectorAll("details").forEach(other => {
                // בחירת הפעולה לפי מצב הנתונים או הממשק.
                if (other !== details) other.open = false;
            // סיום הבלוק או מבנה הנתונים הנוכחי.
            });
        // סיום הבלוק או מבנה הנתונים הנוכחי.
        });
        // החזרת תוצאת הפעולה לקוד שקרא לה.
        return details;
    // סיום הבלוק או מבנה הנתונים הנוכחי.
    }));

    // Arrow keys and Home/End move between glossary terms; Enter/Space use native summary behavior.
    // חיבור פעולת המשתמש או אירוע הדפדפן לטיפול המתאים.
    glossaryTerms.addEventListener("keydown", event => {
        // הגדרת summaries לשימוש בתהליך הנוכחי.
        const summaries = Array.from(glossaryTerms.querySelectorAll("summary"));
        // הגדרת currentIndex לשימוש בתהליך הנוכחי.
        const currentIndex = summaries.indexOf(document.activeElement);
        // בחירת הפעולה לפי מצב הנתונים או הממשק.
        if (currentIndex < 0) return;
        // הגדרת nextIndex לשימוש בתהליך הנוכחי.
        let nextIndex;
        // בחירת הפעולה לפי מצב הנתונים או הממשק.
        if (event.key === "ArrowDown") nextIndex = (currentIndex + 1) % summaries.length;
        // בחירת הפעולה לפי מצב הנתונים או הממשק.
        else if (event.key === "ArrowUp") nextIndex = (currentIndex - 1 + summaries.length) % summaries.length;
        // בחירת הפעולה לפי מצב הנתונים או הממשק.
        else if (event.key === "Home") nextIndex = 0;
        // בחירת הפעולה לפי מצב הנתונים או הממשק.
        else if (event.key === "End") nextIndex = summaries.length - 1;
        // בחירת הפעולה לפי מצב הנתונים או הממשק.
        else return;
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        event.preventDefault();
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        summaries[nextIndex].focus();
    // סיום הבלוק או מבנה הנתונים הנוכחי.
    });

    // הגדרת root לשימוש בתהליך הנוכחי.
    const root = document.documentElement;
    // הגדרת textSizeButton לשימוש בתהליך הנוכחי.
    const textSizeButton = document.getElementById("unitTextSize");
    // הגדרת preferenceKey לשימוש בתהליך הנוכחי.
    const preferenceKey = "kubiya.text-size";

    // הגדרת setLargeText לשימוש בתהליך הנוכחי.
    function setLargeText(enabled) {
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        root.toggleAttribute("data-large-text", enabled);
        // עדכון מאפיין האלמנט, כולל מידע נגיש בעת הצורך.
        textSizeButton.setAttribute("aria-pressed", String(enabled));
        // עדכון טקסט האלמנט ללא פירוש תוכן כקוד HTML.
        textSizeButton.textContent = enabled ? "הקטן כתב" : "הגדל כתב";
    // סיום הבלוק או מבנה הנתונים הנוכחי.
    }

    // ניסיון לבצע פעולה שעלולה להיכשל בסביבת המשתמש.
    try {
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        setLargeText(window.localStorage.getItem(preferenceKey) === "large");
    // סיום הבלוק או מבנה הנתונים הנוכחי.
    } catch {
        // The setting is still available for this page if storage is blocked.
    // סיום הבלוק או מבנה הנתונים הנוכחי.
    }

    // חיבור פעולת המשתמש או אירוע הדפדפן לטיפול המתאים.
    textSizeButton.addEventListener("click", function () {
        // הגדרת enabled לשימוש בתהליך הנוכחי.
        const enabled = !root.hasAttribute("data-large-text");
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        setLargeText(enabled);
        // ניסיון לבצע פעולה שעלולה להיכשל בסביבת המשתמש.
        try {
            // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
            window.localStorage.setItem(preferenceKey, enabled ? "large" : "normal");
        // סיום הבלוק או מבנה הנתונים הנוכחי.
        } catch {
            // Keep the current setting without writing to storage.
        // סיום הבלוק או מבנה הנתונים הנוכחי.
        }
    // סיום הבלוק או מבנה הנתונים הנוכחי.
    });

    // הגדרת buttonId לשימוש בתהליך הנוכחי.
    for (const buttonId of ["openAccessibility", "openGlossary"]) {
        // הגדרת button לשימוש בתהליך הנוכחי.
        const button = document.getElementById(buttonId);
        // הגדרת dialog לשימוש בתהליך הנוכחי.
        const dialog = document.getElementById(button.getAttribute("aria-controls"));
        // הגדרת opener לשימוש בתהליך הנוכחי.
        let opener = button;
        // חיבור פעולת המשתמש או אירוע הדפדפן לטיפול המתאים.
        button.addEventListener("click", () => {
            // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
            opener = button;
            // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
            dialog.querySelectorAll("details").forEach(detail => { detail.hidden = false; detail.open = false; });
            // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
            dialog.showModal();
            // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
            dialog.querySelector("button, summary")?.focus();
        // סיום הבלוק או מבנה הנתונים הנוכחי.
        });
        // חיבור פעולת המשתמש או אירוע הדפדפן לטיפול המתאים.
        dialog.addEventListener("close", () => opener.focus({ preventScroll: true }));

    // סיום הבלוק או מבנה הנתונים הנוכחי.
    }

    // הגדרת navbar לשימוש בתהליך הנוכחי.
    const navbar = document.getElementById("mainNavbar");
    // הגדרת menu לשימוש בתהליך הנוכחי.
    const menu = document.getElementById("navbarContent");
    // הגדרת observer לשימוש בתהליך הנוכחי.
    const observer = new ResizeObserver(function () {
        // בחירת הפעולה לפי מצב הנתונים או הממשק.
        if (menu.matches(".show, .collapsing")) return;
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        root.style.setProperty("--unit-nav-height", navbar.offsetHeight + "px");
    // סיום הבלוק או מבנה הנתונים הנוכחי.
    });
    // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
    observer.observe(navbar);

    // חיבור פעולת המשתמש או אירוע הדפדפן לטיפול המתאים.
    menu.addEventListener("click", function (event) {
        // בחירת הפעולה לפי מצב הנתונים או הממשק.
        if (menu.classList.contains("show") && event.target.closest("a[href^='#']")) {
            // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
            window.bootstrap.Collapse.getInstance(menu)?.hide();
        // סיום הבלוק או מבנה הנתונים הנוכחי.
        }
    // סיום הבלוק או מבנה הנתונים הנוכחי.
    });
// סיום הבלוק או מבנה הנתונים הנוכחי.
}

// הגדרת moveWithinControl לשימוש בתהליך הנוכחי.
function moveWithinControl(event, controls, currentIndex, vertical = false) {
    // הגדרת offsets לשימוש בתהליך הנוכחי.
    const offsets = { ArrowLeft: 1, ArrowRight: -1 };
    // בחירת הפעולה לפי מצב הנתונים או הממשק.
    if (vertical) {
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        offsets.ArrowDown = 1;
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        offsets.ArrowUp = -1;
    // סיום הבלוק או מבנה הנתונים הנוכחי.
    }

    // הגדרת nextIndex לשימוש בתהליך הנוכחי.
    let nextIndex;
    // בחירת הפעולה לפי מצב הנתונים או הממשק.
    if (event.key === "Home") nextIndex = 0;
    // בחירת הפעולה לפי מצב הנתונים או הממשק.
    else if (event.key === "End") nextIndex = controls.length - 1;
    // בחירת הפעולה לפי מצב הנתונים או הממשק.
    else if (Object.hasOwn(offsets, event.key)) {
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        nextIndex = (currentIndex + offsets[event.key] + controls.length) % controls.length;
    // סיום הבלוק או מבנה הנתונים הנוכחי.
    } else return;

    // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
    event.preventDefault();
    // הגדרת next לשימוש בתהליך הנוכחי.
    const next = controls[nextIndex];
    // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
    next.focus();
    // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
    next.click();
// סיום הבלוק או מבנה הנתונים הנוכחי.
}

// ============================================================================
// 6. SECTION 2 LOGIC: CATEGORY TABS & 20 GAME CARDS
// ============================================================================

/**
 * Sets up click and keyboard listeners on the 4 category tab buttons.
 */
// הגדרת initCategoryTabs לשימוש בתהליך הנוכחי.
function initCategoryTabs() {
    // הגדרת tabButtons לשימוש בתהליך הנוכחי.
    const tabButtons = document.querySelectorAll(".category-tab-btn");

    // הגדרת i לשימוש בתהליך הנוכחי.
    for (let i = 0; i < tabButtons.length; i++) {
        // חיבור פעולת המשתמש או אירוע הדפדפן לטיפול המתאים.
        tabButtons[i].addEventListener("keydown", event => moveWithinControl(event, tabButtons, i));
        // חיבור פעולת המשתמש או אירוע הדפדפן לטיפול המתאים.
        tabButtons[i].addEventListener("click", function (event) {
            // הגדרת selectedBtn לשימוש בתהליך הנוכחי.
            const selectedBtn = event.currentTarget;
            // הגדרת categoryKey לשימוש בתהליך הנוכחי.
            const categoryKey = selectedBtn.getAttribute("data-category");

            // Update ARIA attributes and active class on all tabs
            // הגדרת j לשימוש בתהליך הנוכחי.
            for (let j = 0; j < tabButtons.length; j++) {
                // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
                tabButtons[j].classList.remove("active");
                // עדכון מאפיין האלמנט, כולל מידע נגיש בעת הצורך.
                tabButtons[j].setAttribute("aria-selected", "false");
                // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
                tabButtons[j].tabIndex = -1;
            // סיום הבלוק או מבנה הנתונים הנוכחי.
            }

            // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
            selectedBtn.classList.add("active");
            // עדכון מאפיין האלמנט, כולל מידע נגיש בעת הצורך.
            selectedBtn.setAttribute("aria-selected", "true");
            // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
            selectedBtn.tabIndex = 0;

            // Update aria-labelledby on tabpanel
            // הגדרת panel לשימוש בתהליך הנוכחי.
            const panel = document.getElementById("categoryPanel");
            // בחירת הפעולה לפי מצב הנתונים או הממשק.
            if (panel) {
                // עדכון מאפיין האלמנט, כולל מידע נגיש בעת הצורך.
                panel.setAttribute("aria-labelledby", selectedBtn.id);
            // סיום הבלוק או מבנה הנתונים הנוכחי.
            }

            // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
            learningUnitState.visitedCategories.add(categoryKey);
            // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
            renderCategorySection(categoryKey);
        // סיום הבלוק או מבנה הנתונים הנוכחי.
        });
    // סיום הבלוק או מבנה הנתונים הנוכחי.
    }
// סיום הבלוק או מבנה הנתונים הנוכחי.
}

/**
 * Renders the explanation banner and the game cards for the chosen category.
 * @param {string} categoryKey - Key in categoriesMeta.
 */
// הגדרת renderCategorySection לשימוש בתהליך הנוכחי.
function renderCategorySection(categoryKey) {
    // הגדרת meta לשימוש בתהליך הנוכחי.
    const meta = categoriesMeta[categoryKey];
    // בחירת הפעולה לפי מצב הנתונים או הממשק.
    if (!meta) return;

    // Update the inline category title and its short explanation line
    // עדכון טקסט האלמנט ללא פירוש תוכן כקוד HTML.
    document.getElementById("currentCategoryTitle").textContent = meta.title;
    // עדכון טקסט האלמנט ללא פירוש תוכן כקוד HTML.
    document.getElementById("currentCategoryDescription").textContent = meta.explanation;

    // Filter the games belonging to this category
    // הגדרת filteredGames לשימוש בתהליך הנוכחי.
    const filteredGames = gamesCatalog.filter(function (game) {
        // החזרת תוצאת הפעולה לקוד שקרא לה.
        return game.category === categoryKey && game.showOnShelf !== false;
    // סיום הבלוק או מבנה הנתונים הנוכחי.
    });

    // הגדרת container לשימוש בתהליך הנוכחי.
    const container = document.getElementById("gamesCardsContainer");
    // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
    container.innerHTML = "";

    // הגדרת i לשימוש בתהליך הנוכחי.
    for (let i = 0; i < filteredGames.length; i++) {
        // הגדרת game לשימוש בתהליך הנוכחי.
        const game = filteredGames[i];
        // הגדרת title לשימוש בתהליך הנוכחי.
        const title = game.shelfName || game.name;
        // הגדרת col לשימוש בתהליך הנוכחי.
        const col = document.createElement("div");
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        col.className = "col";

        // Flip card: front = photo + name, back = description + matching criteria
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        col.innerHTML = `
            <div class="flip-card-scene">
                <button type="button" class="flip-card-trigger" aria-pressed="false"
                    aria-label="${game.name} – הצגת פרטי המשחק">
                    <div class="flip-card-face flip-card-front">
                        <p class="content-heading flip-card-title">${title}</p>
                        ${renderShelfGameImage(game, true, categoryKey === "thinking" || categoryKey === "strategy")}
                        <span class="flip-hint"><i class="fi fi-rr-refresh" aria-hidden="true"></i> לחצו להפיכה</span>
                    </div>
                    <div class="flip-card-face flip-card-back ${meta.themeClass}" aria-hidden="true" id="details-${game.id}">
                        <p class="content-heading flip-back-title">${title}</p>
                        <p class="flip-back-desc">${game.description}</p>
                        <dl class="flip-back-metrics">
                            <div><dt>משתתפים</dt><dd>${formatPlayerRange(game)}</dd></div>
                            <div><dt>גיל</dt><dd>+${game.minAge}</dd></div>
                            <div><dt>משך משחק</dt><dd>${game.durationMinutes} דקות</dd></div>
                        </dl>
                    </div>
                </button>
            </div>
        `;

        // Toggle flip on click / Enter / Space (keyboard & touch accessible)
        // הגדרת trigger לשימוש בתהליך הנוכחי.
        const trigger = col.querySelector(".flip-card-trigger");
        // חיבור פעולת המשתמש או אירוע הדפדפן לטיפול המתאים.
        trigger.addEventListener("click", function () {
            // הגדרת flipped לשימוש בתהליך הנוכחי.
            const flipped = trigger.classList.toggle("is-flipped");
            // עדכון מאפיין האלמנט, כולל מידע נגיש בעת הצורך.
            trigger.setAttribute("aria-pressed", String(flipped));
            // עדכון מאפיין האלמנט, כולל מידע נגיש בעת הצורך.
            trigger.querySelector(".flip-card-front").setAttribute("aria-hidden", String(flipped));
            // עדכון מאפיין האלמנט, כולל מידע נגיש בעת הצורך.
            trigger.querySelector(".flip-card-back").setAttribute("aria-hidden", String(!flipped));
            // בחירת הפעולה לפי מצב הנתונים או הממשק.
            if (flipped) trigger.setAttribute("aria-describedby", "details-" + game.id);
            // בחירת הפעולה לפי מצב הנתונים או הממשק.
            else trigger.removeAttribute("aria-describedby");
        // סיום הבלוק או מבנה הנתונים הנוכחי.
        });

        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        container.appendChild(col);
    // סיום הבלוק או מבנה הנתונים הנוכחי.
    }
// סיום הבלוק או מבנה הנתונים הנוכחי.
}

// ============================================================================
// 7. SECTION 3 LOGIC: INTERACTIVE BOX HOTSPOTS
// ============================================================================

/**
 * Initializes event listeners for the interactive game box hotspot buttons.
 */
// הגדרת initHotspots לשימוש בתהליך הנוכחי.
function initHotspots() {
    // הגדרת layout לשימוש בתהליך הנוכחי.
    const layout = document.querySelector(".box-learning-layout");
    // הגדרת buttons לשימוש בתהליך הנוכחי.
    const buttons = Array.from(layout.querySelectorAll(".hotspot-lens [data-spot]"));
    // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
    buttons.forEach(button => {
        // הגדרת panel לשימוש בתהליך הנוכחי.
        const panel = document.getElementById(button.getAttribute("aria-controls"));
        // הגדרת explanation לשימוש בתהליך הנוכחי.
        const explanation = hotspotData[button.dataset.spot];
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        panel.querySelectorAll("[data-hotspot-field]").forEach(field => {
            // עדכון טקסט האלמנט ללא פירוש תוכן כקוד HTML.
            field.textContent = explanation[field.dataset.hotspotField];
        // סיום הבלוק או מבנה הנתונים הנוכחי.
        });
        // חיבור פעולת המשתמש או אירוע הדפדפן לטיפול המתאים.
        button.addEventListener("click", function () {
            // הגדרת expanded לשימוש בתהליך הנוכחי.
            const expanded = button.getAttribute("aria-expanded") === "true";
            // עדכון מאפיין האלמנט, כולל מידע נגיש בעת הצורך.
            button.setAttribute("aria-expanded", String(!expanded));
            // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
            panel.hidden = expanded;
            // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
            layout.classList.toggle("has-open-explanation", buttons.some(control => control.getAttribute("aria-expanded") === "true"));
        // סיום הבלוק או מבנה הנתונים הנוכחי.
        });
    // סיום הבלוק או מבנה הנתונים הנוכחי.
    });
// סיום הבלוק או מבנה הנתונים הנוכחי.
}

// ============================================================================
// 8. SECTION 4 LOGIC: CLIENT SIMULATION ("פיצוח הלקוח")
// ============================================================================

// הגדרת currentScenarioIndex לשימוש בתהליך הנוכחי.
let currentScenarioIndex = 0;

// הגדרת initSimulationSection לשימוש בתהליך הנוכחי.
function initSimulationSection() {
    // הגדרת nextButton לשימוש בתהליך הנוכחי.
    const nextButton = document.getElementById("simulationNext");
    // הגדרת revealButton לשימוש בתהליך הנוכחי.
    const revealButton = document.getElementById("simulationReveal");
    // חיבור פעולת המשתמש או אירוע הדפדפן לטיפול המתאים.
    revealButton.addEventListener("click", function () {
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        setSimulationRevealed(true);
        // גישה לרכיב בדף לצורך בנייה או עדכון של הממשק.
        document.getElementById("simulationInstructions").hidden = true;
        // גישה לרכיב בדף לצורך בנייה או עדכון של הממשק.
        document.getElementById("simCustomerQuote").focus();
    // סיום הבלוק או מבנה הנתונים הנוכחי.
    });
    // חיבור פעולת המשתמש או אירוע הדפדפן לטיפול המתאים.
    nextButton.addEventListener("click", function () {
        // בחירת הפעולה לפי מצב הנתונים או הממשק.
        if (nextButton.disabled || currentScenarioIndex >= simulationScenarios.length - 1) return;
        // הגדרת current לשימוש בתהליך הנוכחי.
        const current = simulationScenarios[currentScenarioIndex];
        // בחירת הפעולה לפי מצב הנתונים או הממשק.
        if (!learningUnitState.simulationAnswers[current.id]) return;
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        currentScenarioIndex++;
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        renderSimulationScenario(currentScenarioIndex);
        // גישה לרכיב בדף לצורך בנייה או עדכון של הממשק.
        document.getElementById("simCustomerQuote").focus();
    // סיום הבלוק או מבנה הנתונים הנוכחי.
    });
    // חיבור פעולת המשתמש או אירוע הדפדפן לטיפול המתאים.
    document.getElementById("simulationFinish").addEventListener("click", function (event) {
        // בחירת הפעולה לפי מצב הנתונים או הממשק.
        if (event.currentTarget.getAttribute("aria-disabled") === "true") {
            // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
            event.preventDefault();
            // החזרת תוצאת הפעולה לקוד שקרא לה.
            return;
        // סיום הבלוק או מבנה הנתונים הנוכחי.
        }
        // גישה לרכיב בדף לצורך בנייה או עדכון של הממשק.
        document.getElementById("simulationScenario").hidden = true;
        // גישה לרכיב בדף לצורך בנייה או עדכון של הממשק.
        document.getElementById("simulationFinalQuestions").hidden = false;
        // גישה לרכיב בדף לצורך בנייה או עדכון של הממשק.
        document.getElementById("simulationFinalHeading").focus();
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        renderSimulationProgress();
    // סיום הבלוק או מבנה הנתונים הנוכחי.
    });
    // הגדרת finalQuestions לשימוש בתהליך הנוכחי.
    const finalQuestions = document.getElementById("simulationFinalQuestions");
    // חיבור פעולת המשתמש או אירוע הדפדפן לטיפול המתאים.
    finalQuestions.addEventListener("input", function (event) {
        // הגדרת question לשימוש בתהליך הנוכחי.
        const question = event.target.closest("[data-question]");
        // בחירת הפעולה לפי מצב הנתונים או הממשק.
        if (question) validateTakeawayQuestion(question);
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        learningUnitState.simulationFinished = false;
        // גישה לרכיב בדף לצורך בנייה או עדכון של הממשק.
        document.getElementById("simulationReplay").hidden = true;
    // סיום הבלוק או מבנה הנתונים הנוכחי.
    });
    // חיבור פעולת המשתמש או אירוע הדפדפן לטיפול המתאים.
    document.getElementById("simulationCheckAnswers").addEventListener("click", function () {
        // הגדרת firstInvalid לשימוש בתהליך הנוכחי.
        let firstInvalid = null;
        // הגדרת question לשימוש בתהליך הנוכחי.
        for (const question of finalQuestions.querySelectorAll("[data-question]")) {
            // הגדרת invalid לשימוש בתהליך הנוכחי.
            const invalid = validateTakeawayQuestion(question);
            // בחירת הפעולה לפי מצב הנתונים או הממשק.
            if (!firstInvalid && invalid) firstInvalid = invalid;
        // סיום הבלוק או מבנה הנתונים הנוכחי.
        }
        // בחירת הפעולה לפי מצב הנתונים או הממשק.
        if (firstInvalid) { firstInvalid.focus(); return; }
        // הגדרת selected לשימוש בתהליך הנוכחי.
        const selected = document.querySelector('input[name="participantFit"]:checked').value;
        // הגדרת correct לשימוש בתהליך הנוכחי.
        const correct = selected === "search";
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        learningUnitState.simulationSummary = { participantFit: selected };
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        learningUnitState.simulationFinished = true;
        // הגדרת score לשימוש בתהליך הנוכחי.
        const score = calculateSimulationScore(learningUnitState.simulationAnswers, learningUnitState.simulationSummary);
        // הגדרת passed לשימוש בתהליך הנוכחי.
        const passed = score >= PASSING_SCORE && correct;
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        finalQuestions.hidden = true;
        // גישה לרכיב בדף לצורך בנייה או עדכון של הממשק.
        document.getElementById("simulationResultPanel").hidden = false;
        // גישה לרכיב בדף לצורך בנייה או עדכון של הממשק.
        document.getElementById("simulationResultCard").hidden = false;
        // עדכון מאפיין האלמנט, כולל מידע נגיש בעת הצורך.
        document.getElementById("simulationResultCard").setAttribute("aria-expanded", "false");
        // גישה לרכיב בדף לצורך בנייה או עדכון של הממשק.
        document.getElementById("simulationResultScore").hidden = true;
        // גישה לרכיב בדף לצורך בנייה או עדכון של הממשק.
        document.getElementById("simulationResultDetails").hidden = true;
        // גישה לרכיב בדף לצורך בנייה או עדכון של הממשק.
        document.getElementById("simulationResultMark").hidden = false;
        // גישה לרכיב בדף לצורך בנייה או עדכון של הממשק.
        document.getElementById("simulationResultPrompt").hidden = false;
        // עדכון טקסט האלמנט ללא פירוש תוכן כקוד HTML.
        document.getElementById("simulationResultScore").textContent = `${score} מתוך 100`;
        // הגדרת resultFeedback לשימוש בתהליך הנוכחי.
        const resultFeedback = document.getElementById("simulationResultFeedback");
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        resultFeedback.className = passed ? "feedback-correct" : "feedback-wrong";
        // עדכון טקסט האלמנט ללא פירוש תוכן כקוד HTML.
        document.getElementById("simulationResultTitle").textContent =
            // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
            passed ? "עברת בהצלחה!" : "לא הצלחת, נסה שוב";
        // הגדרת explanation לשימוש בתהליך הנוכחי.
        const explanation = [];
        // בחירת הפעולה לפי מצב הנתונים או הממשק.
        if (passed) {
            // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
            explanation.push("הגעת לציון הסף בהצלחה וענית נכון על שאלת החובה.");
        // סיום הבלוק או מבנה הנתונים הנוכחי.
        } else {
            // בחירת הפעולה לפי מצב הנתונים או הממשק.
            if (score < PASSING_SCORE) {
                // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
                explanation.push(correct
                    // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
                    ? `לצערנו, למרות שהצלחת בשאלת המעבר הציון שלך נמוך מציון הסף (${PASSING_SCORE}).`
                    // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
                    : `לצערנו הציון שלך נמוך מציון המעבר (${PASSING_SCORE}).`);
            // סיום הבלוק או מבנה הנתונים הנוכחי.
            }
            // בחירת הפעולה לפי מצב הנתונים או הממשק.
            if (!correct) {
                // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
                explanation.push(score < PASSING_SCORE
                    // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
                    ? "ובנוסף טעית בשאלת החובה."
                    // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
                    : `לצערנו, טעית בשאלת החובה למרות שהציון שלך גדול מ-${PASSING_SCORE}.`);
            // סיום הבלוק או מבנה הנתונים הנוכחי.
            }
        // סיום הבלוק או מבנה הנתונים הנוכחי.
        }
        // עדכון טקסט האלמנט ללא פירוש תוכן כקוד HTML.
        document.getElementById("simulationResultExplanation").textContent = explanation.join(" ");
        // בחירת הפעולה לפי מצב הנתונים או הממשק.
        if (learningUnitState.takeawayAnswers && !learningUnitState.finalScoreSaved) {
            // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
            learningUnitState.takeawayAnswers.participantFit = selected;
        // סיום הבלוק או מבנה הנתונים הנוכחי.
        }
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        attemptScormInteractionReport();
        // גישה לרכיב בדף לצורך בנייה או עדכון של הממשק.
        document.getElementById("simulationReplay").hidden = passed;
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        renderSimulationProgress();
        // גישה לרכיב בדף לצורך בנייה או עדכון של הממשק.
        document.getElementById("simulationResultCard").focus();
    // סיום הבלוק או מבנה הנתונים הנוכחי.
    });
    // חיבור פעולת המשתמש או אירוע הדפדפן לטיפול המתאים.
    document.getElementById("simulationResultCard").addEventListener("click", function () {
        // בחירת הפעולה לפי מצב הנתונים או הממשק.
        if (this.getAttribute("aria-expanded") === "true") return;
        // עדכון מאפיין האלמנט, כולל מידע נגיש בעת הצורך.
        this.setAttribute("aria-expanded", "true");
        // גישה לרכיב בדף לצורך בנייה או עדכון של הממשק.
        document.getElementById("simulationResultScore").hidden = false;
        // גישה לרכיב בדף לצורך בנייה או עדכון של הממשק.
        document.getElementById("simulationResultDetails").hidden = false;
        // גישה לרכיב בדף לצורך בנייה או עדכון של הממשק.
        document.getElementById("simulationResultMark").hidden = true;
        // גישה לרכיב בדף לצורך בנייה או עדכון של הממשק.
        document.getElementById("simulationResultPrompt").hidden = true;
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        renderSimulationProgress();
    // סיום הבלוק או מבנה הנתונים הנוכחי.
    });
    // חיבור פעולת המשתמש או אירוע הדפדפן לטיפול המתאים.
    document.getElementById("simulationReplay").addEventListener("click", function () {
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        learningUnitState.finalScoreSaved = false;
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        learningUnitState.simulationAnswers = {};
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        learningUnitState.simulationAttempts = {};
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        learningUnitState.simulationSummary = null;
        // גישה לרכיב בדף לצורך בנייה או עדכון של הממשק.
        document.getElementById("simulationResultPanel").hidden = true;
        // גישה לרכיב בדף לצורך בנייה או עדכון של הממשק.
        document.getElementById("simulationResultCard").hidden = true;
        // עדכון טקסט האלמנט ללא פירוש תוכן כקוד HTML.
        document.getElementById("assessmentReport").textContent = "";
        // גישה לרכיב בדף לצורך בנייה או עדכון של הממשק.
        document.getElementById("retryAssessmentReport").hidden = true;
        // עדכון טקסט האלמנט ללא פירוש תוכן כקוד HTML.
        document.getElementById("simulationResultTitle").textContent = "";
        // עדכון טקסט האלמנט ללא פירוש תוכן כקוד HTML.
        document.getElementById("simulationResultExplanation").textContent = "";
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        learningUnitState.completedScenarios.clear();
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        learningUnitState.simulationFinished = false;
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        currentScenarioIndex = 0;
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        renderSimulationScenario(currentScenarioIndex);
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        revealButton.focus();
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        finalQuestions.hidden = true;
        // הגדרת input לשימוש בתהליך הנוכחי.
        for (const input of finalQuestions.querySelectorAll("input")) input.checked = false;
        // הגדרת question לשימוש בתהליך הנוכחי.
        for (const question of finalQuestions.querySelectorAll("[data-question]")) setTakeawayQuestionError(question, "");
        // גישה לרכיב בדף לצורך בנייה או עדכון של הממשק.
        document.getElementById("simulationReplay").hidden = true;
    // סיום הבלוק או מבנה הנתונים הנוכחי.
    });
// סיום הבלוק או מבנה הנתונים הנוכחי.
}

// הגדרת setSimulationRevealed לשימוש בתהליך הנוכחי.
function setSimulationRevealed(revealed) {
    // גישה לרכיב בדף לצורך בנייה או עדכון של הממשק.
    document.getElementById("simulationRevealPanel").hidden = revealed;
    // גישה לרכיב בדף לצורך בנייה או עדכון של הממשק.
    document.getElementById("simulationScenario").hidden = !revealed;
    // עדכון מאפיין האלמנט, כולל מידע נגיש בעת הצורך.
    document.getElementById("simulationReveal").setAttribute("aria-expanded", String(revealed));
// סיום הבלוק או מבנה הנתונים הנוכחי.
}

// הגדרת calculateSimulationScore לשימוש בתהליך הנוכחי.
function calculateSimulationScore(answers, summary) {
    // הגדרת customers לשימוש בתהליך הנוכחי.
    const customers = simulationScenarios.reduce((points, scenario) => {
        // הגדרת correct לשימוש בתהליך הנוכחי.
        const correct = scenario.options.find(option => option.isCorrect).gameId;
        // החזרת תוצאת הפעולה לקוד שקרא לה.
        return points + (answers[scenario.id] === correct ? CUSTOMER_QUESTION_POINTS : 0);
    // סיום הבלוק או מבנה הנתונים הנוכחי.
    }, 0);
    // הגדרת required לשימוש בתהליך הנוכחי.
    const required = summary?.participantFit === "search" ? REQUIRED_QUESTION_POINTS : 0;
    // החזרת תוצאת הפעולה לקוד שקרא לה.
    return customers + required;
// סיום הבלוק או מבנה הנתונים הנוכחי.
}

// הגדרת renderSimulationProgress לשימוש בתהליך הנוכחי.
function renderSimulationProgress() {
    // הגדרת progress לשימוש בתהליך הנוכחי.
    const progress = document.getElementById("simulationProgress");
    // הגדרת total לשימוש בתהליך הנוכחי.
    const total = simulationScenarios.length;
    // הגדרת answered לשימוש בתהליך הנוכחי.
    const answered = simulationScenarios.filter(scenario => learningUnitState.simulationAnswers[scenario.id]).length;
    // הגדרת stages לשימוש בתהליך הנוכחי.
    const stages = total + 2;
    // הגדרת submitted לשימוש בתהליך הנוכחי.
    const submitted = learningUnitState.simulationFinished;
    // הגדרת revealed לשימוש בתהליך הנוכחי.
    const revealed = submitted && document.getElementById("simulationResultCard").getAttribute("aria-expanded") === "true";
    // הגדרת completed לשימוש בתהליך הנוכחי.
    const completed = answered + Number(submitted) + Number(revealed);
    // הגדרת current לשימוש בתהליך הנוכחי.
    const current = submitted ? stages - 1 :
        // גישה לרכיב בדף לצורך בנייה או עדכון של הממשק.
        !document.getElementById("simulationFinalQuestions").hidden ? total : currentScenarioIndex;
    // עדכון מאפיין האלמנט, כולל מידע נגיש בעת הצורך.
    progress.setAttribute("aria-valuemax", stages);
    // עדכון מאפיין האלמנט, כולל מידע נגיש בעת הצורך.
    progress.setAttribute("aria-valuenow", completed);
    // עדכון מאפיין האלמנט, כולל מידע נגיש בעת הצורך.
    progress.setAttribute("aria-valuetext", submitted
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        ? `שלב ${stages}: סיכום וציון`
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        : `שאלה ${current + 1} מתוך ${stages - 1}`);
    // בחירת הפעולה לפי מצב הנתונים או הממשק.
    if (progress.querySelectorAll(".simulation-progress-dot").length !== stages) {
        // הגדרת fill לשימוש בתהליך הנוכחי.
        const fill = document.createElement("span");
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        fill.className = "simulation-progress-fill";
        // עדכון מאפיין האלמנט, כולל מידע נגיש בעת הצורך.
        fill.setAttribute("aria-hidden", "true");
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        progress.replaceChildren(fill, ...Array.from({ length: stages }, (_, index) => {
            // הגדרת dot לשימוש בתהליך הנוכחי.
            const dot = document.createElement("span");
            // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
            dot.className = "simulation-progress-dot";
            // עדכון טקסט האלמנט ללא פירוש תוכן כקוד HTML.
            dot.textContent = String(index + 1);
            // עדכון מאפיין האלמנט, כולל מידע נגיש בעת הצורך.
            dot.setAttribute("aria-hidden", "true");
            // החזרת תוצאת הפעולה לקוד שקרא לה.
            return dot;
        // סיום הבלוק או מבנה הנתונים הנוכחי.
        }));
    // סיום הבלוק או מבנה הנתונים הנוכחי.
    }
    // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
    progress.querySelector(".simulation-progress-fill").style.transform = `scaleX(${(current + 1) / stages})`;
    // הגדרת dots לשימוש בתהליך הנוכחי.
    const dots = progress.querySelectorAll(".simulation-progress-dot");
    // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
    simulationScenarios.forEach((scenario, index) => {
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        dots[index].classList.toggle("is-complete", Boolean(learningUnitState.simulationAnswers[scenario.id]));
    // סיום הבלוק או מבנה הנתונים הנוכחי.
    });
    // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
    dots[total].classList.toggle("is-complete", submitted);
    // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
    dots[total + 1].classList.toggle("is-complete", revealed);
    // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
    dots.forEach((dot, index) => {
        // בחירת הפעולה לפי מצב הנתונים או הממשק.
        if (index === current) dot.setAttribute("aria-current", "step");
        // בחירת הפעולה לפי מצב הנתונים או הממשק.
        else dot.removeAttribute("aria-current");
    // סיום הבלוק או מבנה הנתונים הנוכחי.
    });
// סיום הבלוק או מבנה הנתונים הנוכחי.
}

/**
 * Renders the customer quote and the 3 game option cards for the selected simulation scenario.
 * @param {number} scenarioIdx - Index in simulationScenarios array.
 */
// הגדרת renderSimulationScenario לשימוש בתהליך הנוכחי.
function renderSimulationScenario(scenarioIdx) {
    // הגדרת scenario לשימוש בתהליך הנוכחי.
    const scenario = simulationScenarios[scenarioIdx];
    // בחירת הפעולה לפי מצב הנתונים או הממשק.
    if (!scenario) return;

    // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
    setSimulationRevealed(scenarioIdx > 0);
    // עדכון טקסט האלמנט ללא פירוש תוכן כקוד HTML.
    document.getElementById("simulationQuestionNumber").textContent =
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        `שאלה ${scenarioIdx + 1} מתוך ${simulationScenarios.length + 1} · ${CUSTOMER_QUESTION_POINTS} נקודות`;
    // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
    renderSimulationProgress();
    // הגדרת isLastScenario לשימוש בתהליך הנוכחי.
    const isLastScenario = scenarioIdx === simulationScenarios.length - 1;
    // הגדרת nextButton לשימוש בתהליך הנוכחי.
    const nextButton = document.getElementById("simulationNext");
    // הגדרת finishLink לשימוש בתהליך הנוכחי.
    const finishLink = document.getElementById("simulationFinish");
    // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
    nextButton.disabled = true;
    // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
    nextButton.classList.toggle("d-none", isLastScenario);
    // עדכון מאפיין האלמנט, כולל מידע נגיש בעת הצורך.
    finishLink.setAttribute("aria-disabled", "true");
    // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
    finishLink.tabIndex = -1;
    // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
    finishLink.classList.add("disabled");
    // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
    finishLink.classList.toggle("d-none", !isLastScenario);
    // הגדרת quote לשימוש בתהליך הנוכחי.
    const quote = document.getElementById("simCustomerQuote");
    // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
    quote.innerHTML = `<span class="sim-copy-desktop"></span><span class="sim-copy-mobile"></span>`;
    // עדכון טקסט האלמנט ללא פירוש תוכן כקוד HTML.
    quote.firstElementChild.textContent = scenario.customerQuote;
    // עדכון טקסט האלמנט ללא פירוש תוכן כקוד HTML.
    quote.lastElementChild.textContent = scenario.mobileQuote;

    // הגדרת optionsRow לשימוש בתהליך הנוכחי.
    const optionsRow = document.getElementById("simulationOptionsRow");
    // הגדרת feedbackBox לשימוש בתהליך הנוכחי.
    const feedbackBox = document.getElementById("simulationFeedbackBox");
    // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
    optionsRow.innerHTML = "";
    // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
    feedbackBox.replaceChildren();

    // הגדרת i לשימוש בתהליך הנוכחי.
    for (let i = 0; i < scenario.options.length; i++) {
        // הגדרת opt לשימוש בתהליך הנוכחי.
        const opt = scenario.options[i];
        // Find full game data from the main catalog to ensure 100% consistency
        // הגדרת catalogGame לשימוש בתהליך הנוכחי.
        const catalogGame = gamesCatalog.find(function (g) {
            // החזרת תוצאת הפעולה לקוד שקרא לה.
            return g.id === opt.gameId && g.showOnShelf !== false;
        // סיום הבלוק או מבנה הנתונים הנוכחי.
        });
        // הגדרת catMeta לשימוש בתהליך הנוכחי.
        const catMeta = catalogGame ? categoriesMeta[catalogGame.category] : null;

        // הגדרת col לשימוש בתהליך הנוכחי.
        const col = document.createElement("div");
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        col.className = "col";

        // הגדרת cardButton לשימוש בתהליך הנוכחי.
        const cardButton = document.createElement("button");
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        cardButton.type = "button";
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        cardButton.className = "sim-option-card h-100";
        // עדכון מאפיין האלמנט, כולל מידע נגיש בעת הצורך.
        cardButton.setAttribute("role", "radio");
        // עדכון מאפיין האלמנט, כולל מידע נגיש בעת הצורך.
        cardButton.setAttribute("aria-checked", "false");
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        cardButton.tabIndex = i === 0 ? 0 : -1;
        // עדכון מאפיין האלמנט, כולל מידע נגיש בעת הצורך.
        cardButton.setAttribute("data-option-index", i);

        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        cardButton.innerHTML = `
            <div class="sim-card-banner ${catMeta.bannerColorClass} w-100">
                <p class="content-heading sim-card-title">${catalogGame.name}</p>
                ${catalogGame ? renderShelfGameImage(catalogGame, false, catalogGame.category === "thinking" || catalogGame.category === "strategy") : ""}
            </div>
            <ul class="sim-metrics-list">
                ${catMeta ? `<li><span>קטגוריה</span><bdi>${catMeta.shortName}</bdi></li>` : ""}
                <li><span>משתתפים</span><bdi dir="ltr">${formatPlayerRange(catalogGame)}</bdi></li>
                <li><span>גיל</span><bdi dir="ltr">${catalogGame.minAge}+</bdi></li>
                <li><span>משך משחק</span><bdi>${catalogGame.durationMinutes} דקות</bdi></li>
            </ul>
        `;

        // חיבור פעולת המשתמש או אירוע הדפדפן לטיפול המתאים.
        cardButton.addEventListener("keydown", function (event) {
            // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
            moveWithinControl(event, optionsRow.querySelectorAll(".sim-option-card"), i, true);
        // סיום הבלוק או מבנה הנתונים הנוכחי.
        });
        // חיבור פעולת המשתמש או אירוע הדפדפן לטיפול המתאים.
        cardButton.addEventListener("click", function () {
            // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
            handleSimulationChoice(scenarioIdx, i);
        // סיום הבלוק או מבנה הנתונים הנוכחי.
        });

        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        col.appendChild(cardButton);
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        optionsRow.appendChild(col);
    // סיום הבלוק או מבנה הנתונים הנוכחי.
    }
// סיום הבלוק או מבנה הנתונים הנוכחי.
}

/**
 * Evaluates the user's choice in the simulation and shows detailed criterion-by-criterion feedback.
 * @param {number} scenarioIdx - Current scenario index.
 * @param {number} optionIdx - Chosen option index (0, 1, or 2).
 */
// הגדרת handleSimulationChoice לשימוש בתהליך הנוכחי.
function handleSimulationChoice(scenarioIdx, optionIdx) {
    // הגדרת scenario לשימוש בתהליך הנוכחי.
    const scenario = simulationScenarios[scenarioIdx];
    // בחירת הפעולה לפי מצב הנתונים או הממשק.
    if (scenarioIdx !== currentScenarioIndex || learningUnitState.simulationAnswers[scenario.id]) return;
    // הגדרת chosenOption לשימוש בתהליך הנוכחי.
    const chosenOption = scenario.options[optionIdx];
    // הגדרת attempts לשימוש בתהליך הנוכחי.
    const attempts = (learningUnitState.simulationAttempts[scenario.id] || 0) + 1;
    // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
    learningUnitState.simulationAttempts[scenario.id] = attempts;
    // הגדרת roundFinished לשימוש בתהליך הנוכחי.
    const roundFinished = chosenOption.isCorrect || attempts >= 2;
    // בחירת הפעולה לפי מצב הנתונים או הממשק.
    if (roundFinished) {
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        learningUnitState.simulationAnswers[scenario.id] = chosenOption.gameId;
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        renderSimulationProgress();
    // סיום הבלוק או מבנה הנתונים הנוכחי.
    }

    // הגדרת allCards לשימוש בתהליך הנוכחי.
    const allCards = document.querySelectorAll("#simulationOptionsRow .sim-option-card");
    // הגדרת i לשימוש בתהליך הנוכחי.
    for (let i = 0; i < allCards.length; i++) {
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        allCards[i].classList.remove("selected-correct", "selected-wrong");
        // עדכון מאפיין האלמנט, כולל מידע נגיש בעת הצורך.
        allCards[i].setAttribute("aria-checked", String(i === optionIdx));
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        allCards[i].tabIndex = i === optionIdx ? 0 : -1;
        // עדכון מאפיין האלמנט, כולל מידע נגיש בעת הצורך.
        allCards[i].setAttribute("aria-disabled", String(roundFinished));
    // סיום הבלוק או מבנה הנתונים הנוכחי.
    }

    // הגדרת activeCard לשימוש בתהליך הנוכחי.
    const activeCard = allCards[optionIdx];
    // בחירת הפעולה לפי מצב הנתונים או הממשק.
    if (chosenOption.isCorrect) {
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        activeCard.classList.add("selected-correct");
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        learningUnitState.completedScenarios.add(scenario.id);
    // סיום הבלוק או מבנה הנתונים הנוכחי.
    } else {
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        activeCard.classList.add("selected-wrong");
    // סיום הבלוק או מבנה הנתונים הנוכחי.
    }

    // הגדרת feedbackBox לשימוש בתהליך הנוכחי.
    const feedbackBox = document.getElementById("simulationFeedbackBox");
    // הגדרת alertStateClass לשימוש בתהליך הנוכחי.
    const alertStateClass = chosenOption.isCorrect ? "feedback-correct" : "feedback-wrong";

    // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
    feedbackBox.innerHTML = `
        <div class="sim-feedback-alert ${alertStateClass}">
            <p class="sim-copy-mobile mb-0">${chosenOption.isCorrect ? "נכון! המשחק מתאים ללקוח." : !roundFinished ? "נסו משחק אחר." : scenarioIdx === simulationScenarios.length - 1 ? "לא הפעם. המשיכו לשאלות הסיכום." : "לא הפעם. עברו ללקוח הבא."}</p>
            <p class="content-heading sim-copy-desktop h5 fw-bold mb-1">${chosenOption.isCorrect ? "תשובה נכונה" : "תשובה שגויה"}</p>
            <p class="sim-copy-desktop mb-0">${chosenOption.feedbackBody}</p>
            ${chosenOption.isCorrect ? "" : `<p class="sim-copy-desktop mt-2 mb-0">${!roundFinished ? "נשאר לכם ניסיון נוסף. בחרו משחק אחר." : scenarioIdx === simulationScenarios.length - 1 ? "שני הניסיונות הסתיימו. המשיכו לשאלות הסיכום." : "שני הניסיונות הסתיימו. המשיכו ללקוח הבא."}</p>`}
        </div>
    `;

    // גישה לרכיב בדף לצורך בנייה או עדכון של הממשק.
    document.getElementById("simulationNext").disabled = !roundFinished;
    // בחירת הפעולה לפי מצב הנתונים או הממשק.
    if (!roundFinished) return;
    // הגדרת finishLink לשימוש בתהליך הנוכחי.
    const finishLink = document.getElementById("simulationFinish");
    // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
    finishLink.removeAttribute("aria-disabled");
    // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
    finishLink.removeAttribute("tabindex");
    // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
    finishLink.classList.remove("disabled");

// סיום הבלוק או מבנה הנתונים הנוכחי.
}

// ============================================================================
// 9. SECTION 5 LOGIC: TAKEAWAY FORM, VALIDATION & SMART GAME FINDER ("צידה לדרך")
// ============================================================================

/**
 * Initializes the Takeaway assessment & game finder form, including reset and demo fill helpers.
 */
// הגדרת finderRevealSequence לשימוש בתהליך הנוכחי.
let finderRevealSequence = 0;
// הגדרת finderLoadingTimer לשימוש בתהליך הנוכחי.
let finderLoadingTimer = null;

// הגדרת resetLuckyChest לשימוש בתהליך הנוכחי.
function resetLuckyChest() {
    // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
    clearInterval(finderLoadingTimer);
    // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
    finderLoadingTimer = null;
    // גישה לרכיב בדף לצורך בנייה או עדכון של הממשק.
    document.getElementById("finderLoadingGame").innerHTML = "";
    // גישה לרכיב בדף לצורך בנייה או עדכון של הממשק.
    document.getElementById("finderDecisionPanel").hidden = true;
    // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
    finderRevealSequence++;
    // הגדרת chest לשימוש בתהליך הנוכחי.
    const chest = document.getElementById("finderLuckyChest");
    // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
    showFinderStockQuestion();
    // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
    chest.classList.remove("is-searching", "is-open");
    // עדכון מאפיין האלמנט, כולל מידע נגיש בעת הצורך.
    chest.setAttribute("aria-busy", "false");
    // עדכון טקסט האלמנט ללא פירוש תוכן כקוד HTML.
    document.getElementById("luckyChestStatus").textContent = "";
    // גישה לרכיב בדף לצורך בנייה או עדכון של הממשק.
    document.getElementById("findGameBtn").disabled = false;
    // עדכון טקסט האלמנט ללא פירוש תוכן כקוד HTML.
    document.getElementById("findGameBtnLabel").textContent = "מציאת המשחק";
// סיום הבלוק או מבנה הנתונים הנוכחי.
}

// הגדרת initTakeawayForm לשימוש בתהליך הנוכחי.
function initTakeawayForm() {
    // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
    showFinderStockQuestion();
    // הגדרת form לשימוש בתהליך הנוכחי.
    const form = document.getElementById("takeawayForm");
    // הגדרת demoBtn לשימוש בתהליך הנוכחי.
    const demoBtn = document.getElementById("fillDemoMissionBtn");
    // חיבור פעולת המשתמש או אירוע הדפדפן לטיפול המתאים.
    form.addEventListener("submit", function (event) {
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        event.preventDefault();
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        processTakeawaySubmission();
    // סיום הבלוק או מבנה הנתונים הנוכחי.
    });

    // הגדרת resultPanel לשימוש בתהליך הנוכחי.
    const resultPanel = document.getElementById("takeawayResultPanel");
    // הגדרת output לשימוש בתהליך הנוכחי.
    const output = document.getElementById("finderDynamicOutput");
    // הגדרת editButton לשימוש בתהליך הנוכחי.
    const editButton = document.getElementById("editFinderBtn");
    // חיבור פעולת המשתמש או אירוע הדפדפן לטיפול המתאים.
    form.addEventListener("input", function (event) {
        // בחירת הפעולה לפי מצב הנתונים או הממשק.
        if (event.target.closest("#finderStockQuestion")) return;
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        resetLuckyChest();
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        resultPanel.classList.add("d-none");
        // הגדרת question לשימוש בתהליך הנוכחי.
        const question = event.target.closest("[data-question]");
        // בחירת הפעולה לפי מצב הנתונים או הממשק.
        if (question && !question.querySelector(".question-error").hidden) {
            // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
            validateTakeawayQuestion(question);
        // סיום הבלוק או מבנה הנתונים הנוכחי.
        }
    // סיום הבלוק או מבנה הנתונים הנוכחי.
    });

    // חיבור פעולת המשתמש או אירוע הדפדפן לטיפול המתאים.
    form.addEventListener("focusout", function (event) {
        // הגדרת input לשימוש בתהליך הנוכחי.
        const input = event.target;
        // בחירת הפעולה לפי מצב הנתונים או הממשק.
        if (input.type === "number" && (input.value || input.validity.badInput)) {
            // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
            validateTakeawayQuestion(input.closest("[data-question]"));
        // סיום הבלוק או מבנה הנתונים הנוכחי.
        }
    // סיום הבלוק או מבנה הנתונים הנוכחי.
    });

    // חיבור פעולת המשתמש או אירוע הדפדפן לטיפול המתאים.
    form.addEventListener("reset", function () {
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        resetLuckyChest();
        // הגדרת question לשימוש בתהליך הנוכחי.
        for (const question of document.querySelectorAll("#takeawayForm [data-question]")) {
            // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
            setTakeawayQuestionError(question, "");
        // סיום הבלוק או מבנה הנתונים הנוכחי.
        }
        // בחירת הפעולה לפי מצב הנתונים או הממשק.
        if (!learningUnitState.finalScoreSaved) {
            // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
            learningUnitState.takeawayAnswers = null;
            // הגדרת report לשימוש בתהליך הנוכחי.
            const report = document.getElementById("assessmentReport");
            // בחירת הפעולה לפי מצב הנתונים או הממשק.
            if (report) report.textContent = "";
            // הגדרת retryButton לשימוש בתהליך הנוכחי.
            const retryButton = document.getElementById("retryAssessmentReport");
            // בחירת הפעולה לפי מצב הנתונים או הממשק.
            if (retryButton) retryButton.hidden = true;
        // סיום הבלוק או מבנה הנתונים הנוכחי.
        }
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        resultPanel.classList.add("d-none");
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        output.innerHTML = "";
    // סיום הבלוק או מבנה הנתונים הנוכחי.
    });

    // חיבור פעולת המשתמש או אירוע הדפדפן לטיפול המתאים.
    editButton.addEventListener("click", function () {
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        resetLuckyChest();
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        resultPanel.classList.add("d-none");
        // גישה לרכיב בדף לצורך בנייה או עדכון של הממשק.
        document.getElementById("inputAge").focus();
    // סיום הבלוק או מבנה הנתונים הנוכחי.
    });

    // חיבור פעולת המשתמש או אירוע הדפדפן לטיפול המתאים.
    demoBtn?.addEventListener("click", function () {
        // Pre-fills an out-of-stock scenario (Catan: Age 12, 3 players, 60 min, Strategy)
        // so the user can immediately see full validation + out-of-stock alternative suggestion!
        // גישה לרכיב בדף לצורך בנייה או עדכון של הממשק.
        document.getElementById("chkAge").checked = true;
        // גישה לרכיב בדף לצורך בנייה או עדכון של הממשק.
        document.getElementById("chkPlayers").checked = true;
        // גישה לרכיב בדף לצורך בנייה או עדכון של הממשק.
        document.getElementById("chkDuration").checked = true;
        // גישה לרכיב בדף לצורך בנייה או עדכון של הממשק.
        document.getElementById("chkCategory").checked = true;
        // גישה לרכיב בדף לצורך בנייה או עדכון של הממשק.
        document.getElementById("chkBoxColor").checked = false;
        // גישה לרכיב בדף לצורך בנייה או עדכון של הממשק.
        document.getElementById("chkWeather").checked = false;

        // גישה לרכיב בדף לצורך בנייה או עדכון של הממשק.
        document.getElementById("inputAge").value = "12";
        // גישה לרכיב בדף לצורך בנייה או עדכון של הממשק.
        document.getElementById("inputPlayers").value = "3";
        // גישה לרכיב בדף לצורך בנייה או עדכון של הממשק.
        document.getElementById("dur60").checked = true;
        // גישה לרכיב בדף לצורך בנייה או עדכון של הממשק.
        document.getElementById("catStrategy").checked = true;

        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        processTakeawaySubmission({ demo: true });
    // סיום הבלוק או מבנה הנתונים הנוכחי.
    });
// סיום הבלוק או מבנה הנתונים הנוכחי.
}

// הגדרת validateTakeawayQuestion לשימוש בתהליך הנוכחי.
function validateTakeawayQuestion(question) {
    // הגדרת firstInput לשימוש בתהליך הנוכחי.
    const firstInput = question.querySelector("input, textarea");
    // הגדרת message לשימוש בתהליך הנוכחי.
    let message = "";

    // בחירת הפעולה לפי מצב הנתונים או הממשק.
    if (firstInput.tagName === "TEXTAREA") {
        // בחירת הפעולה לפי מצב הנתונים או הממשק.
        if (!firstInput.value.trim()) message = question.dataset.requiredMessage;
    // סיום הבלוק או מבנה הנתונים הנוכחי.
    } else if (firstInput.type === "number") {
        // בחירת הפעולה לפי מצב הנתונים או הממשק.
        if (firstInput.validity.badInput || firstInput.validity.rangeUnderflow ||
            // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
            firstInput.validity.rangeOverflow || firstInput.validity.stepMismatch) {
            // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
            message = `יש להזין מספר שלם בין ${firstInput.min} ל־${firstInput.max}.`;
        // סיום הבלוק או מבנה הנתונים הנוכחי.
        } else if (firstInput.validity.valueMissing) {
            // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
            message = question.dataset.requiredMessage;
        // סיום הבלוק או מבנה הנתונים הנוכחי.
        }
    // סיום הבלוק או מבנה הנתונים הנוכחי.
    } else if (!question.querySelector("input:checked")) {
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        message = question.dataset.requiredMessage;
    // סיום הבלוק או מבנה הנתונים הנוכחי.
    }

    // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
    setTakeawayQuestionError(question, message);
    // החזרת תוצאת הפעולה לקוד שקרא לה.
    return message ? firstInput : null;
// סיום הבלוק או מבנה הנתונים הנוכחי.
}

// הגדרת setTakeawayQuestionError לשימוש בתהליך הנוכחי.
function setTakeawayQuestionError(question, message) {
    // הגדרת error לשימוש בתהליך הנוכחי.
    const error = question.querySelector(".question-error");
    // עדכון טקסט האלמנט ללא פירוש תוכן כקוד HTML.
    error.textContent = message;
    // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
    error.hidden = !message;

    // הגדרת input לשימוש בתהליך הנוכחי.
    for (const input of question.querySelectorAll("input, textarea")) {
        // הגדרת descriptions לשימוש בתהליך הנוכחי.
        const descriptions = (input.getAttribute("aria-describedby") || "").split(/\s+/)
            // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
            .filter(id => id && id !== error.id);
        // בחירת הפעולה לפי מצב הנתונים או הממשק.
        if (message) {
            // עדכון מאפיין האלמנט, כולל מידע נגיש בעת הצורך.
            input.setAttribute("aria-invalid", "true");
            // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
            descriptions.push(error.id);
        // סיום הבלוק או מבנה הנתונים הנוכחי.
        } else {
            // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
            input.removeAttribute("aria-invalid");
        // סיום הבלוק או מבנה הנתונים הנוכחי.
        }
        // בחירת הפעולה לפי מצב הנתונים או הממשק.
        if (descriptions.length) input.setAttribute("aria-describedby", descriptions.join(" "));
        // בחירת הפעולה לפי מצב הנתונים או הממשק.
        else input.removeAttribute("aria-describedby");
    // סיום הבלוק או מבנה הנתונים הנוכחי.
    }
// סיום הבלוק או מבנה הנתונים הנוכחי.
}

// הגדרת readTakeawayMatch לשימוש בתהליך הנוכחי.
function readTakeawayMatch() {
    // הגדרת age לשימוש בתהליך הנוכחי.
    const age = document.getElementById("inputAge");
    // הגדרת players לשימוש בתהליך הנוכחי.
    const players = document.getElementById("inputPlayers");
    // הגדרת desiredDuration לשימוש בתהליך הנוכחי.
    const desiredDuration = document.querySelector('input[name="desiredDuration"]:checked')?.value;
    // הגדרת desiredCategory לשימוש בתהליך הנוכחי.
    const desiredCategory = document.querySelector('input[name="desiredCategory"]:checked')?.value;
    // בחירת הפעולה לפי מצב הנתונים או הממשק.
    if (!age.validity.valid || !players.validity.valid || !desiredDuration || !desiredCategory) return null;

    // הגדרת ageNum לשימוש בתהליך הנוכחי.
    const ageNum = age.valueAsNumber;
    // הגדרת playersNum לשימוש בתהליך הנוכחי.
    const playersNum = players.valueAsNumber;
    // החזרת תוצאת הפעולה לקוד שקרא לה.
    return {
        // ערך השדה criteria ברשומת הנתונים.
        criteria: { ageNum, playersNum, desiredDuration, desiredCategory },
        // ערך השדה matchResult ברשומת הנתונים.
        matchResult: findBestMatchingGame(ageNum, playersNum, desiredDuration, desiredCategory)
    // סיום הבלוק או מבנה הנתונים הנוכחי.
    };
// סיום הבלוק או מבנה הנתונים הנוכחי.
}

// הגדרת processTakeawaySubmission לשימוש בתהליך הנוכחי.
function processTakeawaySubmission({ demo = false } = {}) {
    // הגדרת match לשימוש בתהליך הנוכחי.
    const match = readTakeawayMatch();
    // הגדרת questions לשימוש בתהליך הנוכחי.
    const questions = document.querySelectorAll("#takeawayForm [data-question]");
    // הגדרת firstInvalid לשימוש בתהליך הנוכחי.
    let firstInvalid = null;
    // הגדרת question לשימוש בתהליך הנוכחי.
    for (const question of questions) {
        // בחירת הפעולה לפי מצב הנתונים או הממשק.
        if (question.disabled || question.closest("[hidden]")) continue;
        // בחירת הפעולה לפי מצב הנתונים או הממשק.
        if (demo && question.dataset.question === "participant-fit") {
            // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
            setTakeawayQuestionError(question, "");
        // סיום הבלוק או מבנה הנתונים הנוכחי.
        } else {
            // הגדרת invalidInput לשימוש בתהליך הנוכחי.
            const invalidInput = validateTakeawayQuestion(question);
            // בחירת הפעולה לפי מצב הנתונים או הממשק.
            if (!firstInvalid && invalidInput) firstInvalid = invalidInput;
        // סיום הבלוק או מבנה הנתונים הנוכחי.
        }
    // סיום הבלוק או מבנה הנתונים הנוכחי.
    }
    // בחירת הפעולה לפי מצב הנתונים או הממשק.
    if (firstInvalid) {
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        firstInvalid.closest("[data-question]").scrollIntoView({ block: "start" });
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        firstInvalid.focus({ preventScroll: true });
        // החזרת תוצאת הפעולה לקוד שקרא לה.
        return;
    // סיום הבלוק או מבנה הנתונים הנוכחי.
    }

    // הגדרת checkedClarifications לשימוש בתהליך הנוכחי.
    const checkedClarifications = Array.from(
        // גישה לרכיב בדף לצורך בנייה או עדכון של הממשק.
        document.querySelectorAll('input[name="clarifyQuestions"]:checked'),
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        input => input.value
    // סיום הבלוק או מבנה הנתונים הנוכחי.
    );
    // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
    const { criteria, matchResult } = match;
    // בחירת הפעולה לפי מצב הנתונים או הממשק.
    if (!criteria) {
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        renderFinderResult(null, matchResult);
        // החזרת תוצאת הפעולה לקוד שקרא לה.
        return;
    // סיום הבלוק או מבנה הנתונים הנוכחי.
    }
    // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
    const { ageNum, playersNum, desiredDuration, desiredCategory } = criteria;

    // 3. Evaluate Question 1 (Multi-select clarification questions) for Correct / Partial / Wrong feedback
    // הגדרת requiredCorrectKeys לשימוש בתהליך הנוכחי.
    const requiredCorrectKeys = ["age", "players", "duration", "category"];
    // הגדרת distractorKeys לשימוש בתהליך הנוכחי.
    const distractorKeys = ["boxColor", "weather"];

    // הגדרת chosenCorrectCount לשימוש בתהליך הנוכחי.
    let chosenCorrectCount = 0;
    // הגדרת chosenDistractorCount לשימוש בתהליך הנוכחי.
    let chosenDistractorCount = 0;

    // הגדרת i לשימוש בתהליך הנוכחי.
    for (let i = 0; i < checkedClarifications.length; i++) {
        // הגדרת val לשימוש בתהליך הנוכחי.
        const val = checkedClarifications[i];
        // בחירת הפעולה לפי מצב הנתונים או הממשק.
        if (requiredCorrectKeys.indexOf(val) !== -1) {
            // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
            chosenCorrectCount++;
        // סיום הבלוק או מבנה הנתונים הנוכחי.
        } else if (distractorKeys.indexOf(val) !== -1) {
            // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
            chosenDistractorCount++;
        // סיום הבלוק או מבנה הנתונים הנוכחי.
        }
    // סיום הבלוק או מבנה הנתונים הנוכחי.
    }

    // הגדרת clarificationStatus לשימוש בתהליך הנוכחי.
    let clarificationStatus = "correct"; // "correct" | "partial" | "wrong"
    // הגדרת calculatedScore לשימוש בתהליך הנוכחי.
    let calculatedScore = 100;

    // בחירת הפעולה לפי מצב הנתונים או הממשק.
    if (chosenCorrectCount === 4 && chosenDistractorCount === 0) {
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        clarificationStatus = "correct";
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        calculatedScore = 100;
    // סיום הבלוק או מבנה הנתונים הנוכחי.
    } else if (chosenCorrectCount === 0 && chosenDistractorCount > 0) {
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        clarificationStatus = "wrong";
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        calculatedScore = 30;
    // סיום הבלוק או מבנה הנתונים הנוכחי.
    } else {
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        clarificationStatus = "partial";
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        calculatedScore = 70;
    // סיום הבלוק או מבנה הנתונים הנוכחי.
    }

    // בחירת הפעולה לפי מצב הנתונים או הממשק.
    if (!demo && !learningUnitState.finalScoreSaved) {
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        learningUnitState.takeawayAnswers = {
            // ערך השדה clarifications ברשומת הנתונים.
            clarifications: checkedClarifications,
            // ערך השדה age ברשומת הנתונים.
            age: ageNum,
            // ערך השדה players ברשומת הנתונים.
            players: playersNum,
            // ערך השדה duration ברשומת הנתונים.
            duration: desiredDuration,
            // ערך השדה category ברשומת הנתונים.
            category: desiredCategory,
            // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
            clarificationStatus,
            // ערך השדה score ברשומת הנתונים.
            score: calculatedScore,
            // גישה לרכיב בדף לצורך בנייה או עדכון של הממשק.
            participantFit: document.querySelector('input[name="participantFit"]:checked')?.value || null
        // סיום הבלוק או מבנה הנתונים הנוכחי.
        };
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        attemptScormInteractionReport();
    // סיום הבלוק או מבנה הנתונים הנוכחי.
    }

    // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
    renderFinderResult(criteria, matchResult);
// סיום הבלוק או מבנה הנתונים הנוכחי.
}

/**
 * Searches the shelf catalog for the best match in the chosen category.
 * Later rounds exclude games already shown and search available stock only.
 */
// הגדרת findBestMatchingGame לשימוש בתהליך הנוכחי.
function findBestMatchingGame(ageNum, playersNum, desiredDuration, desiredCategory, excludedIds = new Set()) {
    // הגדרת durationFits לשימוש בתהליך הנוכחי.
    const durationFits = game => desiredDuration === "unlimited" || game.durationBucket === desiredDuration;
    // הגדרת categoryGames לשימוש בתהליך הנוכחי.
    const categoryGames = gamesCatalog.filter(function (g) {
        // החזרת תוצאת הפעולה לקוד שקרא לה.
        return g.category === desiredCategory && g.showOnShelf !== false &&
            // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
            !excludedIds.has(g.id) && (excludedIds.size === 0 || g.inStock);
    // סיום הבלוק או מבנה הנתונים הנוכחי.
    });
    // בחירת הפעולה לפי מצב הנתונים או הממשק.
    if (!categoryGames.length) return null;

    // Score each game in the requested category by how closely it matches players, age, and duration
    // הגדרת bestGame לשימוש בתהליך הנוכחי.
    let bestGame = categoryGames[0];
    // הגדרת bestScore לשימוש בתהליך הנוכחי.
    let bestScore = -1;

    // הגדרת i לשימוש בתהליך הנוכחי.
    for (let i = 0; i < categoryGames.length; i++) {
        // הגדרת game לשימוש בתהליך הנוכחי.
        const game = categoryGames[i];
        // הגדרת score לשימוש בתהליך הנוכחי.
        let score = 0;

        // הגדרת playersFit לשימוש בתהליך הנוכחי.
        const playersFit = playersNum >= game.minPlayers && playersNum <= game.maxPlayers;
        // הגדרת ageFit לשימוש בתהליך הנוכחי.
        const ageFit = ageNum >= game.minAge;

        // בחירת הפעולה לפי מצב הנתונים או הממשק.
        if (playersFit) score += 4;
        // בחירת הפעולה לפי מצב הנתונים או הממשק.
        if (ageFit) score += 3;
        // בחירת הפעולה לפי מצב הנתונים או הממשק.
        if (durationFits(game)) score += 3;

        // בחירת הפעולה לפי מצב הנתונים או הממשק.
        if (score > bestScore) {
            // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
            bestScore = score;
            // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
            bestGame = game;
        // סיום הבלוק או מבנה הנתונים הנוכחי.
        }
    // סיום הבלוק או מבנה הנתונים הנוכחי.
    }

    // הגדרת isExactFit לשימוש בתהליך הנוכחי.
    const isExactFit =
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        playersNum >= bestGame.minPlayers &&
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        playersNum <= bestGame.maxPlayers &&
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        ageNum >= bestGame.minAge &&
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        durationFits(bestGame);

    // החזרת תוצאת הפעולה לקוד שקרא לה.
    return buildFinderMatch(bestGame, isExactFit);
// סיום הבלוק או מבנה הנתונים הנוכחי.
}

// הגדרת buildFinderMatch לשימוש בתהליך הנוכחי.
function buildFinderMatch(bestGame, isExactFit = false) {
    // החזרת תוצאת הפעולה לקוד שקרא לה.
    return {
        // ערך השדה primaryGame ברשומת הנתונים.
        primaryGame: bestGame,
        // ערך השדה isExactFit ברשומת הנתונים.
        isExactFit: isExactFit
    // סיום הבלוק או מבנה הנתונים הנוכחי.
    };
// סיום הבלוק או מבנה הנתונים הנוכחי.
}

// הגדרת renderFinderGameCard לשימוש בתהליך הנוכחי.
function renderFinderGameCard(primary, fitExplanation = "", heading = "המשחק שנמצא במאגר קובייה") {
    // הגדרת catMeta לשימוש בתהליך הנוכחי.
    const catMeta = categoriesMeta[primary.category];
    // הגדרת stockBadgeHtml לשימוש בתהליך הנוכחי.
    const stockBadgeHtml = primary.inStock
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        ? '<span class="badge bg-success text-white px-3 py-2 rounded-pill">במלאי</span>'
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        : '<span class="badge bg-danger text-white px-3 py-2 rounded-pill">אזל מהמלאי</span>';
    // החזרת תוצאת הפעולה לקוד שקרא לה.
    return `
        <div class="matched-game-card">
            <div class="finder-game-header d-flex justify-content-between align-items-center flex-wrap gap-2 mb-3">
                <span class="small fw-bold text-muted">${heading}</span>
                ${stockBadgeHtml}
            </div>

            <div class="finder-game-identity mb-3">
                <div class="game-svg-thumb">
                    ${renderGameImage(primary, "result-game-photo", primary.name)}
                </div>
                <p class="content-heading finder-game-title h4 fw-bold mb-1">${primary.name}</p>
                <span class="finder-game-category badge bg-white text-dark border">${catMeta.title}</span>
            </div>

            <p class="finder-game-description small text-secondary-emphasis mb-3">${primary.description}</p>

            <div class="finder-game-metrics row g-2 small mb-3">
                <div class="col-4">
                    <div class="p-2 rounded-3 bg-light border">
                        <div class="fw-bold">משתתפים</div>
                        <div>${formatPlayerRange(primary)}</div>
                    </div>
                </div>
                <div class="col-4">
                    <div class="p-2 rounded-3 bg-light border">
                        <div class="fw-bold">גילאי המשתתפים</div>
                        <div>+${primary.minAge}</div>
                    </div>
                </div>
                <div class="col-4">
                    <div class="p-2 rounded-3 bg-light border">
                        <div class="fw-bold">זמן המשחק</div>
                        <div>${primary.durationMinutes} דק׳</div>
                    </div>
                </div>
            </div>

            ${fitExplanation ? `<p class="finder-game-fit small mb-0">
                // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
                <strong>נימוק ההתאמה ללקוח:</strong> ${fitExplanation}
            // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
            </p>` : ""}
        </div>
    `;
// סיום הבלוק או מבנה הנתונים הנוכחי.
}

// הגדרת finderStockOptions לשימוש בתהליך הנוכחי.
const finderStockOptions = [
    // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
    { text: "וידאנו שהמשחק זמין במלאי.", correct: true },
    // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
    { text: "בדקנו את ההתאמה לגיל, למספר המשתתפים, למשך המשחק ולסגנון המועדף.", correct: true },
    // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
    { text: "המשחק נמצא במלאי, ולכן בחרנו בו בלי לבדוק את צורכי הלקוח.", correct: false },
    // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
    { text: "יכולנו להסביר ללקוח כיצד המשחק עונה על הצרכים שלו.", correct: true },
    // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
    { text: "בחרנו לפי מראה הקופסה, בלי לבדוק את פרטי המשחק.", correct: false }
// סיום הבלוק או מבנה הנתונים הנוכחי.
];

// הגדרת showFinderStockQuestion לשימוש בתהליך הנוכחי.
function showFinderStockQuestion(game) {
    // הגדרת panel לשימוש בתהליך הנוכחי.
    const panel = document.getElementById("finderStockQuestion");
    // הגדרת chosenGame לשימוש בתהליך הנוכחי.
    const chosenGame = document.getElementById("finderChosenGame");
    // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
    chosenGame.innerHTML = game ? renderFinderGameCard(game, "", "המשחק שבחרתם") : "";
    // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
    chosenGame.hidden = !game;
    // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
    panel.hidden = !game;
    // בחירת הפעולה לפי מצב הנתונים או הממשק.
    if (!game) {
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        panel.innerHTML = "";
        // החזרת תוצאת הפעולה לקוד שקרא לה.
        return;
    // סיום הבלוק או מבנה הנתונים הנוכחי.
    }
    // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
    panel.innerHTML = `
        <div class="mt-4">
            <fieldset class="form-section-box p-3 rounded-3 mb-3" aria-labelledby="finderReasonHeading">
                <p id="finderReasonHeading" class="content-heading h5 fw-bold">5. מה גרם לכם להבין שזה המשחק המתאים ללקוח?</p>
                <p id="finderStockFitHelp" class="form-text">סמנו את כל התשובות הנכונות. אפשר לבחור יותר מתשובה אחת.</p>
                ${finderStockOptions.map((option, index) => `
                    // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
                    <div class="form-check">
                        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
                        <input class="form-check-input" type="checkbox" name="finderStockFit" id="finderStockFit${index}" aria-describedby="finderStockFitHelp">
                        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
                        <label class="form-check-label" for="finderStockFit${index}">${option.text}</label>
                    // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
                    </div>`).join("")}
            </fieldset>
            <button type="button" id="submitFinderStockAnswer" class="btn btn-primary custom-btn-primary">הגשת תשובה</button>
            <button type="button" id="restartFinderSearch" class="btn btn-outline-primary ms-2">חזור לחיפוש משחק</button>
            <p id="finderAlternativeFeedback" class="mt-2 mb-0" role="status"></p>
        </div>`;
    // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
    panel.hidden = false;
    // חיבור פעולת המשתמש או אירוע הדפדפן לטיפול המתאים.
    panel.querySelector("#restartFinderSearch").addEventListener("click", function () {
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        resetLuckyChest();
        // גישה לרכיב בדף לצורך בנייה או עדכון של הממשק.
        document.getElementById("takeawayResultPanel").classList.add("d-none");
        // הגדרת input לשימוש בתהליך הנוכחי.
        const input = document.getElementById("inputAge");
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        input.scrollIntoView({ block: "center", behavior: "smooth" });
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        input.focus({ preventScroll: true });
    // סיום הבלוק או מבנה הנתונים הנוכחי.
    });
    // חיבור פעולת המשתמש או אירוע הדפדפן לטיפול המתאים.
    panel.querySelector("#submitFinderStockAnswer").addEventListener("click", function () {
        // הגדרת choices לשימוש בתהליך הנוכחי.
        const choices = Array.from(panel.querySelectorAll('input[name="finderStockFit"]'));
        // הגדרת feedback לשימוש בתהליך הנוכחי.
        const feedback = panel.querySelector("#finderAlternativeFeedback");
        // בחירת הפעולה לפי מצב הנתונים או הממשק.
        if (!choices.some(choice => choice.checked)) {
            // עדכון טקסט האלמנט ללא פירוש תוכן כקוד HTML.
            feedback.textContent = "תשובה חסרה. סמנו לפחות אפשרות אחת.";
            // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
            choices[0].focus();
        // סיום הבלוק או מבנה הנתונים הנוכחי.
        } else if (finderStockOptions.some((option, index) => choices[index].checked && !option.correct)) {
            // עדכון טקסט האלמנט ללא פירוש תוכן כקוד HTML.
            feedback.textContent = "לא נכון, נסו שוב";
        // סיום הבלוק או מבנה הנתונים הנוכחי.
        } else if (finderStockOptions.some((option, index) => option.correct && !choices[index].checked)) {
            // עדכון טקסט האלמנט ללא פירוש תוכן כקוד HTML.
            feedback.textContent = "תשובה חלקית. סמנו גם את האפשרויות הנכונות שחסרות.";
        // סיום הבלוק או מבנה הנתונים הנוכחי.
        } else {
            // עדכון טקסט האלמנט ללא פירוש תוכן כקוד HTML.
            feedback.textContent = "נכון מאוד! בדיקת הזמינות במלאי וההתאמה לצורכי הלקוח מאפשרת להסביר מדוע המשחק מתאים לו.";
        // סיום הבלוק או מבנה הנתונים הנוכחי.
        }
    // סיום הבלוק או מבנה הנתונים הנוכחי.
    });
// סיום הבלוק או מבנה הנתונים הנוכחי.
}

// הגדרת renderFinderResult לשימוש בתהליך הנוכחי.
async function renderFinderResult(criteria, matchResult, shownIds = new Set()) {
    // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
    resetLuckyChest();
    // הגדרת revealSequence לשימוש בתהליך הנוכחי.
    const revealSequence = finderRevealSequence;
    // הגדרת chest לשימוש בתהליך הנוכחי.
    const chest = document.getElementById("finderLuckyChest");
    // הגדרת status לשימוש בתהליך הנוכחי.
    const status = document.getElementById("luckyChestStatus");
    // הגדרת submitButton לשימוש בתהליך הנוכחי.
    const submitButton = document.getElementById("findGameBtn");
    // גישה לרכיב בדף לצורך בנייה או עדכון של הממשק.
    document.getElementById("takeawayResultPanel").classList.add("d-none");
    // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
    submitButton.disabled = true;
    // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
    chest.classList.add("is-searching");
    // עדכון מאפיין האלמנט, כולל מידע נגיש בעת הצורך.
    chest.setAttribute("aria-busy", "true");
    // עדכון טקסט האלמנט ללא פירוש תוכן כקוד HTML.
    status.textContent = "מחפשים משחק מתאים במאגר…";
    // הגדרת loadingGames לשימוש בתהליך הנוכחי.
    const loadingGames = gamesCatalog.filter(game => game.showOnShelf !== false &&
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        (!criteria || game.category === criteria.desiredCategory));
    // הגדרת loadingIndex לשימוש בתהליך הנוכחי.
    let loadingIndex = 0;
    // הגדרת showLoadingGame לשימוש בתהליך הנוכחי.
    const showLoadingGame = () => {
        // בחירת הפעולה לפי מצב הנתונים או הממשק.
        if (!loadingGames.length) return;
        // הגדרת game לשימוש בתהליך הנוכחי.
        const game = loadingGames[loadingIndex++ % loadingGames.length];
        // גישה לרכיב בדף לצורך בנייה או עדכון של הממשק.
        document.getElementById("finderLoadingGame").innerHTML = renderGameImage(game, "finder-loading-cover", "");
    // סיום הבלוק או מבנה הנתונים הנוכחי.
    };
    // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
    showLoadingGame();
    // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
    finderLoadingTimer = setInterval(showLoadingGame, 400);
    // בחירת הפעולה לפי מצב הנתונים או הממשק.
    if (!window.matchMedia("(max-width:767.98px)").matches) {
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        chest.scrollIntoView({ block: "nearest", behavior: "smooth" });
    // סיום הבלוק או מבנה הנתונים הנוכחי.
    }

    // The local catalog match is already resolved; allow a short anticipation
    // before revealing it. A newer search, edit or reset cancels this reveal.
    // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
    await new Promise(resolve => setTimeout(resolve, 1400));
    // בחירת הפעולה לפי מצב הנתונים או הממשק.
    if (revealSequence !== finderRevealSequence) return;
    // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
    clearInterval(finderLoadingTimer);
    // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
    finderLoadingTimer = null;
    // גישה לרכיב בדף לצורך בנייה או עדכון של הממשק.
    document.getElementById("finderLoadingGame").innerHTML = "";
    // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
    chest.classList.remove("is-searching");
    // בחירת הפעולה לפי מצב הנתונים או הממשק.
    if (!matchResult?.primaryGame) {
        // עדכון מאפיין האלמנט, כולל מידע נגיש בעת הצורך.
        chest.setAttribute("aria-busy", "false");
        // עדכון טקסט האלמנט ללא פירוש תוכן כקוד HTML.
        status.textContent = "לא נמצא משחק מתאים. נסו לשנות את פרטי החיפוש.";
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        submitButton.disabled = false;
        // עדכון טקסט האלמנט ללא פירוש תוכן כקוד HTML.
        document.getElementById("findGameBtnLabel").textContent = "מציאת המשחק";
        // החזרת תוצאת הפעולה לקוד שקרא לה.
        return;
    // סיום הבלוק או מבנה הנתונים הנוכחי.
    }
    // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
    chest.classList.add("is-open");
    // עדכון מאפיין האלמנט, כולל מידע נגיש בעת הצורך.
    chest.setAttribute("aria-busy", "false");
    // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
    submitButton.disabled = false;
    // עדכון טקסט האלמנט ללא פירוש תוכן כקוד HTML.
    document.getElementById("findGameBtnLabel").textContent = "מציאת המשחק";
    // עדכון טקסט האלמנט ללא פירוש תוכן כקוד HTML.
    status.textContent = "";
    // הגדרת output לשימוש בתהליך הנוכחי.
    const output = document.getElementById("finderDynamicOutput");

    // הגדרת primary לשימוש בתהליך הנוכחי.
    const primary = matchResult.primaryGame;
    // הגדרת catMeta לשימוש בתהליך הנוכחי.
    const catMeta = categoriesMeta[primary.category];

    // הגדרת timeExplanation לשימוש בתהליך הנוכחי.
    const timeExplanation = criteria?.desiredDuration === "unlimited"
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        ? " לא הוגדרה מגבלת זמן."
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        : " המשחק מתאים גם למסגרת הזמן המבוקשת.";
    // הגדרת fitExplanation לשימוש בתהליך הנוכחי.
    const fitExplanation = !criteria ? "" : matchResult.isExactFit
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        ? `התאמה מלאה! המשחק מתאים לגיל ${criteria.ageNum} (דירוג +${primary.minAge}) ול-${criteria.playersNum} משתתפים (טווח ${formatPlayerRange(primary)}).${timeExplanation}`
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        : `זהו המשחק הקרוב ביותר בקטגוריית ${catMeta.shortName} לנתונים שהזנתם. שימו לב על הקופסה שנתוני המשחק: משתתפים ${formatPlayerRange(primary)}, גיל +${primary.minAge} ומשך ${primary.durationMinutes} דקות.`;

    // הגדרת seen לשימוש בתהליך הנוכחי.
    const seen = new Set(shownIds);
    // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
    seen.add(primary.id);
    // הגדרת nextResult לשימוש בתהליך הנוכחי.
    const nextResult = findBestMatchingGame(
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        criteria?.ageNum ?? primary.minAge,
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        criteria?.playersNum ?? primary.minPlayers,
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        criteria?.desiredDuration ?? primary.durationBucket,
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        criteria?.desiredCategory ?? primary.category,
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        seen
    // סיום הבלוק או מבנה הנתונים הנוכחי.
    );
    // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
    output.innerHTML = renderFinderGameCard(primary, fitExplanation);
    // הגדרת decision לשימוש בתהליך הנוכחי.
    const decision = document.getElementById("finderDecisionOutput");
    // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
    decision.innerHTML = `
        <div class="finder-round-actions">
            <p class="fw-bold">${primary.inStock ? "המשחק הזה מתאים לכם?" : "המשחק לא במלאי — חפש משחק אחר"}</p>
            <div class="d-flex flex-wrap gap-2">
                ${primary.inStock ? '<button type="button" id="acceptFinderGame" class="btn btn-primary custom-btn-primary">כן, זה המשחק שלנו!</button>' : ""}
                <button type="button" id="rerollFinderGame" data-out-of-stock="${!primary.inStock}" class="btn btn-outline-primary" ${nextResult ? "" : "disabled"}>${primary.inStock ? "לא מתאים, סיבוב נוסף" : "חפש משחק אחר"}</button>
            </div>
            <p id="finderRoundFeedback" class="mt-2 mb-0" role="status">${nextResult ? "" : "ראיתם את כל המשחקים הזמינים בקטגוריה. חזרו לטופס ושנו את ההעדפות לסיבוב חדש."}</p>
        </div>
    `;
    // חיבור פעולת המשתמש או אירוע הדפדפן לטיפול המתאים.
    decision.querySelector("#acceptFinderGame")?.addEventListener("click", function () {
        // גישה לרכיב בדף לצורך בנייה או עדכון של הממשק.
        document.getElementById("finderDecisionPanel").hidden = true;
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        showFinderStockQuestion(primary);
        // גישה לרכיב בדף לצורך בנייה או עדכון של הממשק.
        document.getElementById("takeawayResultPanel").classList.add("d-none");
        // הגדרת question לשימוש בתהליך הנוכחי.
        const question = document.getElementById("finderStockQuestion");
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        question.scrollIntoView({ block: "nearest", behavior: "smooth" });
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        question.focus({ preventScroll: true });
    // סיום הבלוק או מבנה הנתונים הנוכחי.
    });
    // חיבור פעולת המשתמש או אירוע הדפדפן לטיפול המתאים.
    decision.querySelector("#rerollFinderGame").addEventListener("click", function () {
        // בחירת הפעולה לפי מצב הנתונים או הממשק.
        if (!nextResult) return;
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        this.disabled = true;
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        renderFinderResult(criteria, nextResult, seen);
    // סיום הבלוק או מבנה הנתונים הנוכחי.
    });
    // גישה לרכיב בדף לצורך בנייה או עדכון של הממשק.
    document.getElementById("finderDecisionPanel").hidden = false;
    // גישה לרכיב בדף לצורך בנייה או עדכון של הממשק.
    document.getElementById("takeawayResultPanel").classList.remove("d-none");
    // הגדרת editButton לשימוש בתהליך הנוכחי.
    const editButton = document.getElementById("editFinderBtn");
    // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
    editButton.classList.remove("d-none");
    // בחירת הפעולה לפי מצב הנתונים או הממשק.
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        output.animate([
            // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
            { opacity: 0, transform: "translateY(1rem)" },
            // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
            { opacity: 1, transform: "translateY(0)" }
        // סיום הבלוק או מבנה הנתונים הנוכחי.
        ], { duration: 350, easing: "ease-out" });
    // סיום הבלוק או מבנה הנתונים הנוכחי.
    }
    // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
    output.focus({ preventScroll: true });
// סיום הבלוק או מבנה הנתונים הנוכחי.
}

// ============================================================================
// SCORM 1.2 - Milestone 3: detailed interactions and final score/status
// ============================================================================
// הגדרת attemptScormInteractionReport לשימוש בתהליך הנוכחי.
function attemptScormInteractionReport() {
    // הגדרת state לשימוש בתהליך הנוכחי.
    const state = learningUnitState;
    // הגדרת answer לשימוש בתהליך הנוכחי.
    const answer = state.simulationSummary;
    // בחירת הפעולה לפי מצב הנתונים או הממשק.
    if (state.finalScoreSaved || !state.simulationFinished || !answer) return;
    // בחירת הפעולה לפי מצב הנתונים או הממשק.
    if (simulationScenarios.some(scenario => !state.simulationAnswers[scenario.id])) return;

    // הגדרת rows לשימוש בתהליך הנוכחי.
    const rows = simulationScenarios.map(function (scenario, i) {
        // הגדרת chosen לשימוש בתהליך הנוכחי.
        const chosen = state.simulationAnswers[scenario.id];
        // הגדרת correct לשימוש בתהליך הנוכחי.
        const correct = scenario.options.find(option => option.isCorrect).gameId;
        // החזרת תוצאת הפעולה לקוד שקרא לה.
        return {
            // ערך השדה id ברשומת הנתונים.
            id: "kubiya.sim." + (i + 1), type: "choice", response: chosen,
            // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
            correct, result: chosen === correct ? "correct" : "wrong"
        // סיום הבלוק או מבנה הנתונים הנוכחי.
        };
    // סיום הבלוק או מבנה הנתונים הנוכחי.
    });
    // הגדרת finalScore לשימוש בתהליך הנוכחי.
    const finalScore = calculateSimulationScore(state.simulationAnswers, answer);
    // הגדרת requiredAnswerProvided לשימוש בתהליך הנוכחי.
    const requiredAnswerProvided = answer.participantFit === "search";
    // הגדרת lessonStatus לשימוש בתהליך הנוכחי.
    const lessonStatus = finalScore >= PASSING_SCORE && requiredAnswerProvided ? "passed" : "failed";
    // הגדרת failureReason לשימוש בתהליך הנוכחי.
    const failureReason = requiredAnswerProvided ? "" : "טעות בשאלת התאמת מספר המשתתפים";

    // הגדרת report לשימוש בתהליך הנוכחי.
    const report = document.getElementById("assessmentReport");
    // הגדרת retryButton לשימוש בתהליך הנוכחי.
    const retryButton = document.getElementById("retryAssessmentReport");
    // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
    retryButton.hidden = true;

    // הגדרת session לשימוש בתהליך הנוכחי.
    const session = window.kubiyaScorm;
    // הגדרת api לשימוש בתהליך הנוכחי.
    const api = window.pipwerks && window.pipwerks.SCORM;
    // בחירת הפעולה לפי מצב הנתונים או הממשק.
    if (!session || !session.connected || session.closed || session.mode !== "normal" || !api) {
        // עדכון טקסט האלמנט ללא פירוש תוכן כקוד HTML.
        report.textContent = "התוצאה מוצגת לתרגול בלבד.";
        // החזרת תוצאת הפעולה לקוד שקרא לה.
        return;
    // סיום הבלוק או מבנה הנתונים הנוכחי.
    }

    // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
    rows.push({id: "kubiya.takeaway.participant-fit", type: "choice", response: answer.participantFit,
        // ערך השדה correct ברשומת הנתונים.
        correct: "search", result: requiredAnswerProvided ? "correct" : "wrong"});


    // ניסיון לבצע פעולה שעלולה להיכשל בסביבת המשתמש.
    try {
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        writeScormInteractions(api, rows, state.interactionIndices);

        // The SCO decides pass/fail. A manifest mastery score could override the required question.
        // הגדרת finalFields לשימוש בתהליך הנוכחי.
        const finalFields = [
            // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
            ["cmi.core.score.min", "0"],
            // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
            ["cmi.core.score.max", "100"],
            // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
            ["cmi.core.score.raw", String(finalScore)],
            // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
            ["cmi.core.lesson_status", lessonStatus],
            // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
            ["cmi.core.exit", "logout"]
        // סיום הבלוק או מבנה הנתונים הנוכחי.
        ];
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        finalFields.unshift(["cmi.comments", failureReason]);
        // מעבר על הפריטים הנדרשים לעדכון או לבדיקה.
        for (const [name, value] of finalFields) {
            // בחירת הפעולה לפי מצב הנתונים או הממשק.
            if (api.set(name, value) !== true) throw new Error("SCORM write failed: " + name);
        // סיום הבלוק או מבנה הנתונים הנוכחי.
        }
        // בחירת הפעולה לפי מצב הנתונים או הממשק.
        if (api.save() !== true) throw new Error("SCORM commit failed");

        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        state.finalScoreSaved = true;
        // עדכון טקסט האלמנט ללא פירוש תוכן כקוד HTML.
        report.textContent = "התוצאה נשמרה במודל.";
    // סיום הבלוק או מבנה הנתונים הנוכחי.
    } catch (error) {
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        console.warn(error);
        // עדכון טקסט האלמנט ללא פירוש תוכן כקוד HTML.
        report.textContent = "השמירה במודל נכשלה. אפשר לנסות לשלוח שוב.";
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        retryButton.hidden = false;
    // סיום הבלוק או מבנה הנתונים הנוכחי.
    }
// סיום הבלוק או מבנה הנתונים הנוכחי.
}

// הגדרת writeScormInteractions לשימוש בתהליך הנוכחי.
function writeScormInteractions(api, rows, indices) {
    // הגדרת rawCount לשימוש בתהליך הנוכחי.
    const rawCount = api.get("cmi.interactions._count");
    // הגדרת count לשימוש בתהליך הנוכחי.
    const count = Number(rawCount);
    // בחירת הפעולה לפי מצב הנתונים או הממשק.
    if (rawCount === "" || !Number.isInteger(count) || count < 0) {
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        throw new Error("SCORM interaction count unavailable");
    // סיום הבלוק או מבנה הנתונים הנוכחי.
    }

    // Reuse available records from resumed attempts and from this session's failed writes.
    // הגדרת index לשימוש בתהליך הנוכחי.
    for (let index = 0; index < count; index++) {
        // הגדרת id לשימוש בתהליך הנוכחי.
        const id = api.get("cmi.interactions." + index + ".id");
        // בחירת הפעולה לפי מצב הנתונים או הממשק.
        if (typeof id === "string" && id.startsWith("kubiya.")) indices.set(id, index);
    // סיום הבלוק או מבנה הנתונים הנוכחי.
    }
    // הגדרת nextIndex לשימוש בתהליך הנוכחי.
    let nextIndex = count;
    // הגדרת row לשימוש בתהליך הנוכחי.
    for (const row of rows) {
        // הגדרת index לשימוש בתהליך הנוכחי.
        const index = indices.has(row.id) ? indices.get(row.id) : nextIndex++;
        // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
        nextIndex = Math.max(nextIndex, index + 1);
        // הגדרת base לשימוש בתהליך הנוכחי.
        const base = "cmi.interactions." + index + ".";
        // הגדרת fields לשימוש בתהליך הנוכחי.
        const fields = [["id", row.id], ["type", row.type],
            // ביצוע שלב נוסף בפעולה הנוכחית של היחידה.
            ["student_response", row.response.slice(0, 255)], ["result", row.result]];
        // בחירת הפעולה לפי מצב הנתונים או הממשק.
        if (row.correct) fields.splice(2, 0, ["correct_responses.0.pattern", row.correct]);
        // מעבר על הפריטים הנדרשים לעדכון או לבדיקה.
        for (const [name, value] of fields) {
            // בחירת הפעולה לפי מצב הנתונים או הממשק.
            if (api.set(base + name, value) !== true) throw new Error("SCORM write failed: " + base + name);
            // בחירת הפעולה לפי מצב הנתונים או הממשק.
            if (name === "id") indices.set(row.id, index);
        // סיום הבלוק או מבנה הנתונים הנוכחי.
        }
    // סיום הבלוק או מבנה הנתונים הנוכחי.
    }
// סיום הבלוק או מבנה הנתונים הנוכחי.
}
