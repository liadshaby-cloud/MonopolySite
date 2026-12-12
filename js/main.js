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
// Define categoriesMeta for the current operation.
const categoriesMeta = {
    // Apply the next step of the current operation.
    cooperative: {
        // Apply the next step of the current operation.
        id: "cooperative",
        // Apply the next step of the current operation.
        title: "משחקים קואופרטיביים",
        // Apply the next step of the current operation.
        shortName: "קואופרטיביים",
        // Apply the next step of the current operation.
        explanation: "משחקים שיתופיים שבהם המשתתפים פועלים יחד להשגת מטרה משותפת, ומנצחים או מפסידים כקבוצה.\nמתאימים ללקוחות שנהנים מעבודת צוות, מהתייעצות ומשיתוף פעולה.",
        // Apply the next step of the current operation.
        themeClass: "theme-cooperative",
        // Apply the next step of the current operation.
        bannerColorClass: "banner-green"
    // Finish the current block or data structure.
    },
    // Apply the next step of the current operation.
    strategy: {
        // Apply the next step of the current operation.
        id: "strategy",
        // Apply the next step of the current operation.
        title: "משחקי אסטרטגיה",
        // Apply the next step of the current operation.
        shortName: "אסטרטגיה",
        // Apply the next step of the current operation.
        explanation: "משחקים שבהם מתכננים מהלכים מראש, מנהלים משאבים ומקבלים החלטות בהתאם להתפתחות המשחק.\nמתאימים ללקוחות שנהנים מתכנון, משקילת אפשרויות ומחשיבה כמה צעדים קדימה.",
        // Apply the next step of the current operation.
        themeClass: "theme-strategy",
        // Apply the next step of the current operation.
        bannerColorClass: "banner-purple"
    // Finish the current block or data structure.
    },
    // Apply the next step of the current operation.
    speed: {
        // Apply the next step of the current operation.
        id: "speed",
        // Apply the next step of the current operation.
        title: "משחקי זריזות",
        // Apply the next step of the current operation.
        shortName: "זריזות",
        // Apply the next step of the current operation.
        explanation: "משחקים המבוססים על זיהוי מהיר, תשומת לב ותגובה בזמן.\nמתאימים ללקוחות שמחפשים חוויית משחק קצבית, דינמית ומלאת אקשן.",
        // Apply the next step of the current operation.
        themeClass: "theme-speed",
        // Apply the next step of the current operation.
        bannerColorClass: "banner-orange"
    // Finish the current block or data structure.
    },
    // Apply the next step of the current operation.
    thinking: {
        // Apply the next step of the current operation.
        id: "thinking",
        // Apply the next step of the current operation.
        title: "משחקי חשיבה",
        // Apply the next step of the current operation.
        shortName: "חשיבה",
        // Apply the next step of the current operation.
        explanation: "משחקים המשלבים היגיון, זיכרון וזיהוי דפוסים לצורך פתרון אתגרים.\nמתאימים ללקוחות שנהנים מחידות, מהסקת מסקנות ומפתרון בעיות.",
        // Apply the next step of the current operation.
        themeClass: "theme-thinking",
        // Apply the next step of the current operation.
        bannerColorClass: "banner-blue"
    // Finish the current block or data structure.
    }
// Finish the current block or data structure.
};

/**
 * Returns the box-art URL of a game.
 * @param {Object} game - Game object from gamesCatalog.
 * @returns {string} Image URL.
 */
// Define getGameImage for the current operation.
function getGameImage(game) {
    // Choose the next step from the current state.
    if (game.imageUrl) return game.imageUrl;
    // Define fileName for the current operation.
    const fileName = game.imageFile || game.id + ".png";
    // Return the result to the caller.
    return `assets/images/games/${fileName}?v=20261114-4`;
// Finish the current block or data structure.
}

// Define renderGameImage for the current operation.
function renderGameImage(game, className, alt = "", lazy = false) {
    // Define fallback for the current operation.
    const fallback = game.imageUrl ? " data-box-photo" : "";
    // Define loading for the current operation.
    const loading = lazy ? ' loading="lazy"' : "";
    // Return the result to the caller.
    return `<img src="${getGameImage(game)}" alt="${alt}" class="${className}"${fallback}${loading}>`;
// Finish the current block or data structure.
}

// Define renderShelfGameImage for the current operation.
function renderShelfGameImage(game, lazy = false, square = false) {
    // Apply the next step of the current operation.
    const { shelfFront } = game;
    // Choose the next step from the current state.
    if (!shelfFront) {
        // Return the result to the caller.
        return `<div class="flip-card-img-wrapper">${renderGameImage(game, "flip-card-img", game.name, lazy)}</div>`;
    // Finish the current block or data structure.
    }

    // Define loading for the current operation.
    const loading = lazy ? ' loading="lazy"' : "";
    // Return the result to the caller.
    return `
        <div class="flip-card-img-wrapper">
            <svg class="flip-card-img" viewBox="0 0 230 230" role="img" aria-label="${game.name}">
                <foreignObject width="230" height="230">
                    <img src="${getGameImage(game)}" class="shelf-front-source shelf-front-${game.id}${square ? "-square" : ""}" alt=""${loading}>
                </foreignObject>
            </svg>
        </div>
    `;
// Finish the current block or data structure.
}

// Define formatPlayerRange for the current operation.
function formatPlayerRange(game) {
    // Return the result to the caller.
    return game.maxPlayers === Infinity ? `${game.minPlayers} ומעלה` :
        game.minPlayers === game.maxPlayers ? String(game.minPlayers) : `${game.minPlayers}-${game.maxPlayers}`;
// Finish the current block or data structure.
}

/**
 * Store catalog and games used by the simulation.
 * Used across Section 2 (On the Shelves), Section 4 (Simulation), and Section 5 (Takeaway Finder).
 */
// Define gamesCatalog for the current operation.
const gamesCatalog = [
    // Cooperative games
    // Apply the next step of the current operation.
    {
        // Apply the next step of the current operation.
        id: "coop-minecraft",
        // Apply the next step of the current operation.
        name: "מיינקראפט",
        // Apply the next step of the current operation.
        category: "cooperative",
        // Apply the next step of the current operation.
        imageFile: "coop-minecraft-cover.jpg",
        // Apply the next step of the current operation.
        shelfFront: { aspect: 1.001, corners: [[0, 10], [227, 10], [227, 228], [0, 228]] },
        // Apply the next step of the current operation.
        minPlayers: 2,
        // Apply the next step of the current operation.
        maxPlayers: 4,
        // Apply the next step of the current operation.
        minAge: 7,
        // Apply the next step of the current operation.
        durationMinutes: 25,
        // Apply the next step of the current operation.
        durationBucket: "30",
        // Apply the next step of the current operation.
        description: "אוספים משאבים ובונים מבנים יחד כדי להגן על הכפר מפני הפושטים.",
        // Apply the next step of the current operation.
        inStock: true,
        // Apply the next step of the current operation.
        alternativeId: "coop-mysterium"
    // Finish the current block or data structure.
    },
    // Apply the next step of the current operation.
    {
        // Apply the next step of the current operation.
        id: "coop-dinosaur-escape",
        // Apply the next step of the current operation.
        name: "בריחת הדינוזאורים",
        // Apply the next step of the current operation.
        category: "cooperative",
        // Apply the next step of the current operation.
        imageFile: "dinosaourescape_update.png",
        // Apply the next step of the current operation.
        minPlayers: 2,
        // Apply the next step of the current operation.
        maxPlayers: 4,
        // Apply the next step of the current operation.
        minAge: 4,
        // Apply the next step of the current operation.
        durationMinutes: 10,
        // Apply the next step of the current operation.
        durationBucket: "15",
        // Apply the next step of the current operation.
        description: "זוכרים איפה מסתתרים הדינוזאורים ומחלצים את כולם לפני שהר הגעש מתפרץ.",
        // Apply the next step of the current operation.
        inStock: true,
        // Apply the next step of the current operation.
        alternativeId: "coop-hoot-owl-hoot"
    // Finish the current block or data structure.
    },
    // Apply the next step of the current operation.
    {
        // Apply the next step of the current operation.
        id: "coop-mysterium",
        // Apply the next step of the current operation.
        name: "מיסטריום",
        // Apply the next step of the current operation.
        category: "cooperative",
        // Apply the next step of the current operation.
        imageFile: "coop-mysterium-cover.jpg",
        // Apply the next step of the current operation.
        shelfFront: { aspect: 1.0, corners: [[5, 5], [225, 5], [225, 225], [5, 225]] },
        // Apply the next step of the current operation.
        minPlayers: 2,
        // Apply the next step of the current operation.
        maxPlayers: 7,
        // Apply the next step of the current operation.
        minAge: 10,
        // Apply the next step of the current operation.
        durationMinutes: 42,
        // Apply the next step of the current operation.
        durationBucket: "60",
        // Apply the next step of the current operation.
        description: "אחד המשתתפים מגלם רוח ושולח חזיונות. האחרים מפענחים יחד את הרמזים כדי לפתור תעלומה.",
        // Apply the next step of the current operation.
        inStock: true,
        // Apply the next step of the current operation.
        alternativeId: "coop-sherlock"
    // Finish the current block or data structure.
    },
    // Apply the next step of the current operation.
    {
        // Apply the next step of the current operation.
        id: "coop-hoot-owl-hoot",
        // Apply the next step of the current operation.
        name: "ינשופים, הביתה!",
        // Apply the next step of the current operation.
        category: "cooperative",
        // Apply the next step of the current operation.
        imageFile: "hothowl_update.png",
        // Apply the next step of the current operation.
        minPlayers: 2,
        // Apply the next step of the current operation.
        maxPlayers: 4,
        // Apply the next step of the current operation.
        minAge: 4,
        // Apply the next step of the current operation.
        durationMinutes: 15,
        // Apply the next step of the current operation.
        durationBucket: "15",
        // Apply the next step of the current operation.
        description: "משתמשים בקלפי צבע כדי לעזור לכל הינשופים לחזור לקן לפני הזריחה.",
        // Apply the next step of the current operation.
        inStock: true,
        // Apply the next step of the current operation.
        alternativeId: "coop-dinosaur-escape"
    // Finish the current block or data structure.
    },
    // Apply the next step of the current operation.
    {
        // Apply the next step of the current operation.
        id: "coop-sherlock",
        // Apply the next step of the current operation.
        name: "שרלוק הולמס",
        // Apply the next step of the current operation.
        category: "cooperative",
        // Apply the next step of the current operation.
        imageFile: "sherlock-front.png",
        // Apply the next step of the current operation.
        minPlayers: 1,
        // Apply the next step of the current operation.
        maxPlayers: 8,
        // Apply the next step of the current operation.
        minAge: 14,
        // Apply the next step of the current operation.
        durationMinutes: 90,
        // Apply the next step of the current operation.
        durationBucket: "60+",
        // Apply the next step of the current operation.
        description: "עוברים יחד על עיתונים, מפות ועדויות מלונדון ומנסים לפתור את התעלומה לפני שמשווים את המסקנות לאלה של הולמס.",
        // Apply the next step of the current operation.
        inStock: true,
        // Apply the next step of the current operation.
        alternativeId: "coop-mysterium"
    // Finish the current block or data structure.
    },
    // Apply the next step of the current operation.
    {
        // Apply the next step of the current operation.
        id: "coop-magic-maze",
        // Apply the next step of the current operation.
        showOnShelf: false,
        // Apply the next step of the current operation.
        name: "מבוך הקסם",
        // Apply the next step of the current operation.
        category: "cooperative",
        // Apply the next step of the current operation.
        minPlayers: 2,
        // Apply the next step of the current operation.
        maxPlayers: 8,
        // Apply the next step of the current operation.
        minAge: 8,
        // Apply the next step of the current operation.
        durationMinutes: 15,
        // Apply the next step of the current operation.
        durationBucket: "15",
        // Apply the next step of the current operation.
        description: "קואופרטיבי בדממה מוחלטת ומול שעון חול! כל שחקן מזיז את הגיבורים רק לכיוון אחד.",
        // Apply the next step of the current operation.
        accent: "#1E7E48",
        // Apply the next step of the current operation.
        inStock: true,
        // Apply the next step of the current operation.
        alternativeId: "coop-minecraft"
    // Finish the current block or data structure.
    },

    // Strategy games
    // Apply the next step of the current operation.
    {
        // Apply the next step of the current operation.
        id: "strat-catan",
        // Apply the next step of the current operation.
        name: "קטאן",
        // Apply the next step of the current operation.
        category: "strategy",
        // Apply the next step of the current operation.
        imageFile: "strat-catan-toysrus.jpg",
        // Apply the next step of the current operation.
        shelfFront: { aspect: 0.796, corners: [[1, 1], [197, 6], [195, 228], [13, 191]] },
        // Apply the next step of the current operation.
        minPlayers: 3,
        // Apply the next step of the current operation.
        maxPlayers: 4,
        // Apply the next step of the current operation.
        minAge: 10,
        // Apply the next step of the current operation.
        durationMinutes: 60,
        // Apply the next step of the current operation.
        durationBucket: "60",
        // Apply the next step of the current operation.
        description: "משחק האסטרטגיה האייקוני של סחר במשאבים, סלילת דרכים ובניית מושבות וערים על האי קטאן.",
        // Apply the next step of the current operation.
        accent: "#6D28D9",
        // Apply the next step of the current operation.
        inStock: false, // Out of stock to demonstrate an alternative
        // Apply the next step of the current operation.
        alternativeId: "strat-taki"
    // Finish the current block or data structure.
    },
    // Apply the next step of the current operation.
    {
        // Apply the next step of the current operation.
        id: "strat-falafel",
        // Apply the next step of the current operation.
        name: "מלך הפלאפל",
        // Apply the next step of the current operation.
        category: "strategy",
        // Apply the next step of the current operation.
        imageFile: "strat-falafel-front.png",
        // Apply the next step of the current operation.
        minPlayers: 2,
        // Apply the next step of the current operation.
        maxPlayers: 6,
        // Apply the next step of the current operation.
        minAge: 5,
        // Apply the next step of the current operation.
        durationMinutes: 15,
        // Apply the next step of the current operation.
        durationBucket: "15",
        // Apply the next step of the current operation.
        description: "אוספים מרכיבים למנת פלאפל ומחליטים בכל תור אם להמשיך למשוך קלפים או לעצור. משך סיבוב משוער.",
        // Apply the next step of the current operation.
        inStock: true,
        // Apply the next step of the current operation.
        alternativeId: "strat-checkers"
    // Finish the current block or data structure.
    },
    // Apply the next step of the current operation.
    {
        // Apply the next step of the current operation.
        id: "strat-taki",
        // Apply the next step of the current operation.
        name: "טאקי",
        // Apply the next step of the current operation.
        category: "strategy",
        // Apply the next step of the current operation.
        imageFile: "taki-upload.png",
        // Apply the next step of the current operation.
        shelfFront: { aspect: 0.778, corners: [[10, 7], [220, 7], [220, 225], [10, 225]] },
        // Apply the next step of the current operation.
        minPlayers: 2,
        // Apply the next step of the current operation.
        maxPlayers: 10,
        // Apply the next step of the current operation.
        minAge: 6,
        // Apply the next step of the current operation.
        durationMinutes: 20,
        // Apply the next step of the current operation.
        durationBucket: "30",
        // Apply the next step of the current operation.
        description: "מתאימים קלף לפי צבע או מספר ומשתמשים בקלפי פעולה כדי להיפטר ראשונים מכל הקלפים.",
        // Apply the next step of the current operation.
        inStock: true,
        // Apply the next step of the current operation.
        alternativeId: "strat-checkers"
    // Finish the current block or data structure.
    },
    // Apply the next step of the current operation.
    {
        // Apply the next step of the current operation.
        id: "strat-checkers",
        // Apply the next step of the current operation.
        name: "דמקה",
        // Apply the next step of the current operation.
        category: "strategy",
        // Apply the next step of the current operation.
        imageFile: "checkers-upload.png",
        // Apply the next step of the current operation.
        shelfFront: { aspect: 0.992, corners: [[0, 0], [230, 0], [230, 230], [0, 230]] },
        // Apply the next step of the current operation.
        minPlayers: 2,
        // Apply the next step of the current operation.
        maxPlayers: 2,
        // Apply the next step of the current operation.
        minAge: 6,
        // Apply the next step of the current operation.
        durationMinutes: 15,
        // Apply the next step of the current operation.
        durationBucket: "15",
        // Apply the next step of the current operation.
        description: "מזיזים כלים באלכסון, לוכדים את כלי היריב והופכים כלי למלך כשהוא מגיע לקצה הלוח. זמן משחק משוער.",
        // Apply the next step of the current operation.
        inStock: true,
        // Apply the next step of the current operation.
        alternativeId: "strat-taki"
    // Finish the current block or data structure.
    },
    // Apply the next step of the current operation.
    {
        // Apply the next step of the current operation.
        id: "strat-monopoly",
        // Apply the next step of the current operation.
        name: "מונופול",
        // Apply the next step of the current operation.
        category: "strategy",
        // Apply the next step of the current operation.
        imageFile: "strat-monopoly-toysrus.jpg",
        // Apply the next step of the current operation.
        shelfFront: { aspect: 1.344, corners: [[14, 50], [202, 45], [202, 189], [15, 185]] },
        // Apply the next step of the current operation.
        minPlayers: 2,
        // Apply the next step of the current operation.
        maxPlayers: 6,
        // Apply the next step of the current operation.
        minAge: 8,
        // Apply the next step of the current operation.
        durationMinutes: 120,
        // Apply the next step of the current operation.
        durationBucket: "60+",
        // Apply the next step of the current operation.
        description: "קונים נכסים, סוחרים עם שחקנים אחרים ובונים בתים ומלונות כדי לגבות דמי שכירות.",
        // Apply the next step of the current operation.
        accent: "#6D28D9",
        // Apply the next step of the current operation.
        inStock: true,
        // Apply the next step of the current operation.
        alternativeId: "strat-taki"
    // Finish the current block or data structure.
    },
    // Apply the next step of the current operation.
    {
        // Apply the next step of the current operation.
        id: "strat-ticket",
        // Apply the next step of the current operation.
        showOnShelf: false,
        // Apply the next step of the current operation.
        name: "טיקט טו רייד אירופה",
        // Apply the next step of the current operation.
        category: "strategy",
        // Apply the next step of the current operation.
        minPlayers: 2,
        // Apply the next step of the current operation.
        maxPlayers: 5,
        // Apply the next step of the current operation.
        minAge: 8,
        // Apply the next step of the current operation.
        durationMinutes: 60,
        // Apply the next step of the current operation.
        durationBucket: "60",
        // Apply the next step of the current operation.
        description: "תכנון נתיבי רכבות אסטרטגיים בין ערי אירופה, השלמת כרטיסי יעד וחסימת מסילות של היריבים.",
        // Apply the next step of the current operation.
        accent: "#6D28D9",
        // Apply the next step of the current operation.
        inStock: true,
        // Apply the next step of the current operation.
        alternativeId: "strat-falafel"
    // Finish the current block or data structure.
    },
    // Apply the next step of the current operation.
    {
        // Apply the next step of the current operation.
        id: "strat-uno",
        // Apply the next step of the current operation.
        showOnShelf: false,
        // Apply the next step of the current operation.
        name: "אונו",
        // Apply the next step of the current operation.
        category: "strategy",
        // Apply the next step of the current operation.
        imageUrl: "https://images.mattel.net/image/upload/w_480,f_auto,c_scale/shop-us-prod/files/k33zfqfgrq9bwdfuxu7k.png",
        // Apply the next step of the current operation.
        minPlayers: 2,
        // Apply the next step of the current operation.
        maxPlayers: 10,
        // Apply the next step of the current operation.
        minAge: 7,
        // Apply the next step of the current operation.
        durationMinutes: 30,
        // Apply the next step of the current operation.
        durationBucket: "30",
        // Apply the next step of the current operation.
        description: "מתאימים קלפים לפי צבע או מספר ומשתמשים בקלפי פעולה כדי להיפטר ראשונים מכל הקלפים שביד.",
        // Apply the next step of the current operation.
        accent: "#6D28D9",
        // Apply the next step of the current operation.
        inStock: true,
        // Apply the next step of the current operation.
        alternativeId: "strat-taki"
    // Finish the current block or data structure.
    },
    // Apply the next step of the current operation.
    {
        // Apply the next step of the current operation.
        id: "strat-monopoly-deal",
        // Apply the next step of the current operation.
        showOnShelf: false,
        // Apply the next step of the current operation.
        name: "מונופול דיל",
        // Apply the next step of the current operation.
        category: "strategy",
        // Apply the next step of the current operation.
        imageFile: "monopoly-deal-box.jpg",
        // Apply the next step of the current operation.
        minPlayers: 2,
        // Apply the next step of the current operation.
        maxPlayers: 4,
        // Apply the next step of the current operation.
        minAge: 8,
        // Apply the next step of the current operation.
        durationMinutes: 15,
        // Apply the next step of the current operation.
        durationBucket: "15",
        // Apply the next step of the current operation.
        description: "משחק קלפים שבו אוספים סדרות של נכסים ומשתמשים בקלפי פעולה. הראשון שמשלים שלוש סדרות שונות מנצח.",
        // Apply the next step of the current operation.
        accent: "#6D28D9",
        // Apply the next step of the current operation.
        inStock: true,
        // Apply the next step of the current operation.
        alternativeId: "strat-falafel"
    // Finish the current block or data structure.
    },

    // Speed and agility games
    // Apply the next step of the current operation.
    {
        // Apply the next step of the current operation.
        id: "speed-eretz-ir",
        // Apply the next step of the current operation.
        name: "ארץ עיר",
        // Apply the next step of the current operation.
        category: "speed",
        // Apply the next step of the current operation.
        imageFile: "speed-eretz-ir-toysrus.jpg",
        // Apply the next step of the current operation.
        shelfFront: { aspect: 0.718, corners: [[27, 4], [177, 17], [177, 229], [28, 211]] },
        // Apply the next step of the current operation.
        minPlayers: 2,
        // Apply the next step of the current operation.
        maxPlayers: 6,
        // Apply the next step of the current operation.
        minAge: 9,
        // Apply the next step of the current operation.
        durationMinutes: 15,
        // Apply the next step of the current operation.
        durationBucket: "15",
        // Apply the next step of the current operation.
        description: "חושפים אות וממהרים למצוא מילה שמתחילה בה ומתאימה לאחת הקטגוריות שעל השולחן.",
        // Apply the next step of the current operation.
        inStock: true,
        // Apply the next step of the current operation.
        alternativeId: "speed-piccolo"
    // Finish the current block or data structure.
    },
    // Apply the next step of the current operation.
    {
        // Apply the next step of the current operation.
        id: "speed-jungle",
        // Apply the next step of the current operation.
        name: "ג׳ונגל ספיד",
        // Apply the next step of the current operation.
        category: "speed",
        // Apply the next step of the current operation.
        imageFile: "jungle-upload.png",
        // Apply the next step of the current operation.
        shelfFront: { aspect: 1.0, corners: [[0, 0], [230, 0], [230, 230], [0, 230]] },
        // Apply the next step of the current operation.
        minPlayers: 2,
        // Apply the next step of the current operation.
        maxPlayers: 8,
        // Apply the next step of the current operation.
        minAge: 7,
        // Apply the next step of the current operation.
        durationMinutes: 15,
        // Apply the next step of the current operation.
        durationBucket: "15",
        // Apply the next step of the current operation.
        description: "כששני קלפים עם צורה זהה נפתחים - הראשון שחוטף את הטוטם ממרכז השולחן מנצח בסיבוב!",
        // Apply the next step of the current operation.
        accent: "#A85520",
        // Apply the next step of the current operation.
        inStock: false, // Out of stock to demonstrate an alternative
        // Apply the next step of the current operation.
        alternativeId: "speed-piccolo"
    // Finish the current block or data structure.
    },
    // Apply the next step of the current operation.
    {
        // Apply the next step of the current operation.
        id: "speed-alias",
        // Apply the next step of the current operation.
        name: "אליאס",
        // Apply the next step of the current operation.
        category: "speed",
        // Apply the next step of the current operation.
        imageFile: "speed-alias-front.png",
        // Apply the next step of the current operation.
        shelfFront: { aspect: 1.009, corners: [[33, 37], [201, 37], [198, 201], [35, 201]] },
        // Apply the next step of the current operation.
        minPlayers: 4,
        // Apply the next step of the current operation.
        maxPlayers: Infinity,
        // Apply the next step of the current operation.
        minAge: 10,
        // Apply the next step of the current operation.
        durationMinutes: 30,
        // Apply the next step of the current operation.
        durationBucket: "30",
        // Apply the next step of the current operation.
        description: "מסבירים לחברי הקבוצה כמה שיותר מילים לפני שהזמן נגמר, בלי לומר את המילים עצמן.",
        // Apply the next step of the current operation.
        inStock: true,
        // Apply the next step of the current operation.
        alternativeId: "speed-piccolo"
    // Finish the current block or data structure.
    },
    // Apply the next step of the current operation.
    {
        // Apply the next step of the current operation.
        id: "speed-twister",
        // Apply the next step of the current operation.
        name: "פלונטר",
        // Apply the next step of the current operation.
        category: "speed",
        // Apply the next step of the current operation.
        imageFile: "speed-twister-toysrus.jpg",
        // Apply the next step of the current operation.
        shelfFront: { aspect: 0.929, corners: [[26, 30], [194, 24], [194, 210], [26, 206]] },
        // Apply the next step of the current operation.
        minPlayers: 2,
        // Apply the next step of the current operation.
        maxPlayers: 4,
        // Apply the next step of the current operation.
        minAge: 6,
        // Apply the next step of the current operation.
        durationMinutes: 15,
        // Apply the next step of the current operation.
        durationBucket: "15",
        // Apply the next step of the current operation.
        description: "מניחים ידיים ורגליים על העיגולים לפי המחוג ומנסים להישאר יציבים. זמן משחק משוער.",
        // Apply the next step of the current operation.
        inStock: true,
        // Apply the next step of the current operation.
        alternativeId: "speed-piccolo"
    // Finish the current block or data structure.
    },
    // Apply the next step of the current operation.
    {
        // Apply the next step of the current operation.
        id: "speed-piccolo",
        // Apply the next step of the current operation.
        name: "פיקולו",
        // Apply the next step of the current operation.
        category: "speed",
        // Apply the next step of the current operation.
        imageFile: "piccolo-upload.png",
        // Apply the next step of the current operation.
        shelfFront: { aspect: 0.745, corners: [[20, 16], [208, 16], [208, 225], [20, 225]] },
        // Apply the next step of the current operation.
        minPlayers: 2,
        // Apply the next step of the current operation.
        maxPlayers: 5,
        // Apply the next step of the current operation.
        minAge: 6,
        // Apply the next step of the current operation.
        durationMinutes: 15,
        // Apply the next step of the current operation.
        durationBucket: "15",
        // Apply the next step of the current operation.
        description: "פותחים קלפים בתור וממהרים לצלצל בפעמון כשסך הפירות מאותו סוג הוא בדיוק חמישה.",
        // Apply the next step of the current operation.
        inStock: true,
        // Apply the next step of the current operation.
        alternativeId: "speed-twister"
    // Finish the current block or data structure.
    },
    // Apply the next step of the current operation.
    {
        // Apply the next step of the current operation.
        id: "speed-dobble",
        // Apply the next step of the current operation.
        name: "דאבל",
        // Apply the next step of the current operation.
        showOnShelf: false,
        // Apply the next step of the current operation.
        category: "speed",
        // Apply the next step of the current operation.
        imageFile: "speed-dobble-toysrus.jpg",
        // Apply the next step of the current operation.
        minPlayers: 2,
        // Apply the next step of the current operation.
        maxPlayers: 8,
        // Apply the next step of the current operation.
        minAge: 6,
        // Apply the next step of the current operation.
        durationMinutes: 15,
        // Apply the next step of the current operation.
        durationBucket: "15",
        // Apply the next step of the current operation.
        description: "מחפשים את הסמל היחיד שמופיע על שני הקלפים. מי שמזהה אותו ראשון ומכריז עליו זוכה בסיבוב.",
        // Apply the next step of the current operation.
        inStock: true,
        // Apply the next step of the current operation.
        alternativeId: "speed-alias"
    // Finish the current block or data structure.
    },

    // Thinking games
    // Apply the next step of the current operation.
    {
        // Apply the next step of the current operation.
        id: "think-hat-hatul",
        // Apply the next step of the current operation.
        name: "חתחתול",
        // Apply the next step of the current operation.
        category: "thinking",
        // Apply the next step of the current operation.
        imageFile: "think-hat-hatul-toysrus.jpg",
        // Apply the next step of the current operation.
        shelfFront: { aspect: 0.759, corners: [[23, 14], [177, 5], [177, 224], [22, 204]] },
        // Apply the next step of the current operation.
        minPlayers: 2,
        // Apply the next step of the current operation.
        maxPlayers: 6,
        // Apply the next step of the current operation.
        minAge: 6,
        // Apply the next step of the current operation.
        durationMinutes: 15,
        // Apply the next step of the current operation.
        durationBucket: "15",
        // Apply the next step of the current operation.
        description: "משחק קלפים שמשלב זיכרון ובחירה. מנסים לזכור אילו קלפים מסתתרים לפנינו ולהחליף אותם כדי לסיים עם כמה שפחות נקודות.",
        // Apply the next step of the current operation.
        accent: "#3B4CCA",
        // Apply the next step of the current operation.
        inStock: true,
        // Apply the next step of the current operation.
        alternativeId: "think-rummikub"
    // Finish the current block or data structure.
    },
    // Apply the next step of the current operation.
    {
        // Apply the next step of the current operation.
        id: "think-codenames",
        // Apply the next step of the current operation.
        name: "שם קוד",
        // Apply the next step of the current operation.
        category: "thinking",
        // Apply the next step of the current operation.
        imageFile: "codenames-front.png",
        // Apply the next step of the current operation.
        minPlayers: 2,
        // Apply the next step of the current operation.
        maxPlayers: 8,
        // Apply the next step of the current operation.
        minAge: 10,
        // Apply the next step of the current operation.
        durationMinutes: 30,
        // Apply the next step of the current operation.
        durationBucket: "30",
        // Apply the next step of the current operation.
        description: "משחק אסוציאציות והיקשים לוגיים בין שתי קבוצות מרגלים שמנסות לפצח אילו מילים שייכות לסוכנים שלהן.",
        // Apply the next step of the current operation.
        accent: "#3B4CCA",
        // Apply the next step of the current operation.
        inStock: true,
        // Apply the next step of the current operation.
        alternativeId: "think-domino"
    // Finish the current block or data structure.
    },
    // Apply the next step of the current operation.
    {
        // Apply the next step of the current operation.
        id: "think-clue",
        // Apply the next step of the current operation.
        name: "הרמז",
        // Apply the next step of the current operation.
        category: "thinking",
        // Apply the next step of the current operation.
        imageFile: "think-clue-toysrus.jpg",
        // Apply the next step of the current operation.
        shelfFront: { aspect: 1.473, corners: [[27, 33], [205, 34], [205, 200], [27, 199]] },
        // Apply the next step of the current operation.
        minPlayers: 2,
        // Apply the next step of the current operation.
        maxPlayers: 6,
        // Apply the next step of the current operation.
        minAge: 8,
        // Apply the next step of the current operation.
        durationMinutes: 20,
        // Apply the next step of the current operation.
        durationBucket: "30",
        // Apply the next step of the current operation.
        description: "אוספים רמזים ופוסלים אפשרויות כדי לגלות מי ביצע את הפשע, באיזה חדר ובאיזה כלי.",
        // Apply the next step of the current operation.
        accent: "#3B4CCA",
        // Apply the next step of the current operation.
        inStock: true,
        // Apply the next step of the current operation.
        alternativeId: "think-codenames"
    // Finish the current block or data structure.
    },
    // Apply the next step of the current operation.
    {
        // Apply the next step of the current operation.
        id: "think-domino",
        // Apply the next step of the current operation.
        name: "דומינו",
        // Apply the next step of the current operation.
        category: "thinking",
        // Apply the next step of the current operation.
        imageFile: "domino-front.png",
        // Apply the next step of the current operation.
        minPlayers: 2,
        // Apply the next step of the current operation.
        maxPlayers: 4,
        // Apply the next step of the current operation.
        minAge: 6,
        // Apply the next step of the current operation.
        durationMinutes: 15,
        // Apply the next step of the current operation.
        durationBucket: "15",
        // Apply the next step of the current operation.
        description: "מחברים אבנים לפי מספר הנקודות בקצוות ומנסים להיפטר מכל האבנים לפני שאר המשתתפים.",
        // Apply the next step of the current operation.
        inStock: true,
        // Apply the next step of the current operation.
        alternativeId: "think-codenames"
    // Finish the current block or data structure.
    },
    // Apply the next step of the current operation.
    {
        // Apply the next step of the current operation.
        id: "think-rummikub",
        // Apply the next step of the current operation.
        name: "רמיקוב",
        // Apply the next step of the current operation.
        category: "thinking",
        // Apply the next step of the current operation.
        imageFile: "rummikub-update.png",
        // Apply the next step of the current operation.
        minPlayers: 2,
        // Apply the next step of the current operation.
        maxPlayers: 4,
        // Apply the next step of the current operation.
        minAge: 7,
        // Apply the next step of the current operation.
        durationMinutes: 60,
        // Apply the next step of the current operation.
        durationBucket: "60",
        // Apply the next step of the current operation.
        description: "משחק המספרים והסדרות הישראלי המצליח בעולם - תמרון לוגי של אריחים על השולחן עד שהלוח מתרוקן.",
        // Apply the next step of the current operation.
        accent: "#3B4CCA",
        // Apply the next step of the current operation.
        inStock: true,
        // Apply the next step of the current operation.
        alternativeId: "think-hat-hatul"
    // Finish the current block or data structure.
    }
// Finish the current block or data structure.
];

// ============================================================================
// 2. HOTSPOT DATA (Section 3: The Secret on the Box)
// ============================================================================

// Define hotspotData for the current operation.
const hotspotData = {
    // Apply the next step of the current operation.
    "players": {
        // Apply the next step of the current operation.
        "title": "כמות משתתפים",
        // Apply the next step of the current operation.
        "definition": "בהוראות המשחק מופיע טווח משתתפים מוגדר, החל ממשחקים המיועדים לשחקן יחיד או לזוג ועד למשחקים המתאימים לקבוצות גדולות. חשוב לברר עם הלקוח כמה אנשים צפויים להשתתף במשחק, מכיוון שמספר המשתתפים משפיע על הדינמיקה וחוויית המשחק.",
        // Apply the next step of the current operation.
        "example": "מונופול דיל מיועד ל-2-4 משתתפים. במשחק הכולל ארבעה חיילים, לכל שחקן נדרש חייל משלו כדי להתקדם על הלוח."
    // Finish the current block or data structure.
    },
    // Apply the next step of the current operation.
    "duration": {
        // Apply the next step of the current operation.
        "title": "זמן המשחק",
        // Apply the next step of the current operation.
        "definition": "זמן המשחק מציין את משך הזמן המשוער הנדרש להשלמת משחק אחד. חשוב לברר עם הלקוח כמה זמן הוא רוצה לשחק מכיוון שישנם משחקים קצרים המתאימים לרוב לילדים הידועים בקושי להתרכז לאורך הזמן, לעומת משחקים ארוכים יותר הדורשים יותר ריכוז.",
        // Apply the next step of the current operation.
        "example": "מונופול דיל נמשך כ-15 דקות. כשיש ללקוחות חצי שעה, נשאר זמן גם להסבר הכללים או לסבב נוסף."
    // Finish the current block or data structure.
    },
    // Apply the next step of the current operation.
    "age": {
        // Apply the next step of the current operation.
        "title": "גיל מומלץ",
        // Apply the next step of the current operation.
        "definition": "גיל המשתתפים מציין את טווח הגילים או את הגיל המינימלי המומלץ למשחק. חשוב לברר עם הלקוח מה גיל המשתתפים, מכיוון שמשחקים שונים דורשים יכולות חשיבה, הבנה ומיומנויות. גיל המשתתפים הוא אחד הקריטריונים המרכזיים בהתאמת המשחק ללקוח הרלוונטי ברמת קושי המתאימה ליכולות המשתתפים.",
        // Apply the next step of the current operation.
        "example": "מונופול דיל מומלץ מגיל 8. למשפחה שבה ילד בן 6 נחפש משחק שמומלץ לגילו, גם אם שאר המשתתפים מבוגרים יותר."
    // Finish the current block or data structure.
    }
// Finish the current block or data structure.
};

// ============================================================================
// 3. CLIENT SIMULATION SCENARIOS (Section 4: Matching Screenshot & Catalog)
// ============================================================================

/**
 * 5 Interactive customer scenarios.
 * Every option links to a game on the shelf in Section 2 ("על המדפים").
 */
// Define simulationScenarios for the current operation.
const simulationScenarios = [
    // Apply the next step of the current operation.
    {
        // Apply the next step of the current operation.
        "id": "scenario-friends-17",
        // Apply the next step of the current operation.
        "customerQuote": "\"אנחנו 5 חברים בני 17, מחפשים משחק לערב שלא ייקח יותר מרבע שעה.\"",
        // Apply the next step of the current operation.
        "mobileQuote": "אנחנו 5 בני 17. מחפשים משחק לערב עד רבע שעה.",
        // Apply the next step of the current operation.
        "options": [
            // Apply the next step of the current operation.
            {
                // Apply the next step of the current operation.
                "gameId": "think-domino",
                // Apply the next step of the current operation.
                "isCorrect": false,
                // Apply the next step of the current operation.
                "feedbackBody": "דומינו מתאים לעד ארבעה משתתפים, והקבוצה מונה חמישה."
            // Finish the current block or data structure.
            },
            // Apply the next step of the current operation.
            {
                // Apply the next step of the current operation.
                "gameId": "think-hat-hatul",
                // Apply the next step of the current operation.
                "isCorrect": true,
                // Apply the next step of the current operation.
                "feedbackBody": "חתחתול מתאים לחמישה בני 17 ונמשך כרבע שעה."
            // Finish the current block or data structure.
            },
            // Apply the next step of the current operation.
            {
                // Apply the next step of the current operation.
                "gameId": "think-clue",
                // Apply the next step of the current operation.
                "isCorrect": false,
                // Apply the next step of the current operation.
                "feedbackBody": "הרמז נמשך כ-20 דקות, ולחברים יש רבע שעה."
            // Finish the current block or data structure.
            }
        // Finish the current block or data structure.
        ]
    // Finish the current block or data structure.
    },
    // Apply the next step of the current operation.
    {
        // Apply the next step of the current operation.
        "id": "scenario-family-8",
        // Apply the next step of the current operation.
        "customerQuote": "\"אנחנו זוג הורים עם שני ילדים (הצעיר בן 8), מחפשים משחק קצבי וקצר של כ-15 דקות לשחק יחד (4 שחקנים).\"",
        // Apply the next step of the current operation.
        "mobileQuote": "אנחנו 4, הצעיר בן 8. מחפשים משחק קצבי לכ-15 דקות.",
        // Apply the next step of the current operation.
        "options": [
            // Apply the next step of the current operation.
            {
                // Apply the next step of the current operation.
                "gameId": "speed-piccolo",
                // Apply the next step of the current operation.
                "isCorrect": true,
                // Apply the next step of the current operation.
                "feedbackBody": "פיקולו מתאים לארבעה משתתפים מגיל 6 ונמשך כרבע שעה."
            // Finish the current block or data structure.
            },
            // Apply the next step of the current operation.
            {
                // Apply the next step of the current operation.
                "gameId": "strat-taki",
                // Apply the next step of the current operation.
                "isCorrect": false,
                // Apply the next step of the current operation.
                "feedbackBody": "טאקי נמשך כ-20 דקות, והמשפחה ביקשה משחק של כרבע שעה."
            // Finish the current block or data structure.
            },
            // Apply the next step of the current operation.
            {
                // Apply the next step of the current operation.
                "gameId": "think-codenames",
                // Apply the next step of the current operation.
                "isCorrect": false,
                // Apply the next step of the current operation.
                "feedbackBody": "שם קוד מתאים מגיל 10, והילד הצעיר בן 8."
            // Finish the current block or data structure.
            }
        // Finish the current block or data structure.
        ]
    // Finish the current block or data structure.
    },
    // Apply the next step of the current operation.
    {
        // Apply the next step of the current operation.
        "id": "scenario-strategy-evening",
        // Apply the next step of the current operation.
        "customerQuote": "\"אנחנו 4 חברים בני 16, מחפשים משחק אסטרטגיה מושקע של שעה שלמה (60 דקות) לערב שישי.\"",
        // Apply the next step of the current operation.
        "mobileQuote": "אנחנו 4 בני 16. מחפשים משחק אסטרטגיה לשעה.",
        // Apply the next step of the current operation.
        "options": [
            // Apply the next step of the current operation.
            {
                // Apply the next step of the current operation.
                "gameId": "coop-minecraft",
                // Apply the next step of the current operation.
                "isCorrect": false,
                // Apply the next step of the current operation.
                "feedbackBody": "מיינקראפט הוא משחק שיתופי של כ-25 דקות, והלקוחות ביקשו משחק אסטרטגיה של שעה."
            // Finish the current block or data structure.
            },
            // Apply the next step of the current operation.
            {
                // Apply the next step of the current operation.
                "gameId": "strat-catan",
                // Apply the next step of the current operation.
                "isCorrect": true,
                // Apply the next step of the current operation.
                "feedbackBody": "המתיישבים של קטאן הוא משחק אסטרטגיה של כשעה שמתאים לארבעה בני 16."
            // Finish the current block or data structure.
            },
            // Apply the next step of the current operation.
            {
                // Apply the next step of the current operation.
                "gameId": "strat-monopoly",
                // Apply the next step of the current operation.
                "isCorrect": false,
                // Apply the next step of the current operation.
                "feedbackBody": "מונופול קלאסי נמשך כשעתיים, ולחברים יש שעה."
            // Finish the current block or data structure.
            }
        // Finish the current block or data structure.
        ]
    // Finish the current block or data structure.
    },
    // Apply the next step of the current operation.
    {
        // Apply the next step of the current operation.
        "id": "scenario-thinking-hour",
        // Apply the next step of the current operation.
        "customerQuote": "\"אנחנו ארבעה בני 12 ומחפשים משחק חשיבה של כשעה.\"",
        // Apply the next step of the current operation.
        "mobileQuote": "אנחנו 4 בני 12. מחפשים משחק חשיבה לכשעה.",
        // Apply the next step of the current operation.
        "options": [
            // Apply the next step of the current operation.
            {
                // Apply the next step of the current operation.
                "gameId": "think-hat-hatul",
                // Apply the next step of the current operation.
                "isCorrect": false,
                // Apply the next step of the current operation.
                "feedbackBody": "חתחתול נמשך כרבע שעה, והלקוחות מחפשים משחק של כשעה."
            // Finish the current block or data structure.
            },
            // Apply the next step of the current operation.
            {
                // Apply the next step of the current operation.
                "gameId": "think-rummikub",
                // Apply the next step of the current operation.
                "isCorrect": true,
                // Apply the next step of the current operation.
                "feedbackBody": "רמיקוב מתאים לארבעה בני 12, משלב חשיבה ונמשך כשעה."
            // Finish the current block or data structure.
            },
            // Apply the next step of the current operation.
            {
                // Apply the next step of the current operation.
                "gameId": "think-clue",
                // Apply the next step of the current operation.
                "isCorrect": false,
                // Apply the next step of the current operation.
                "feedbackBody": "הרמז נמשך כ-20 דקות, והלקוחות מחפשים משחק של כשעה."
            // Finish the current block or data structure.
            }
        // Finish the current block or data structure.
        ]
    // Finish the current block or data structure.
    },
    // Apply the next step of the current operation.
    {
        // Apply the next step of the current operation.
        "id": "scenario-coop-young",
        // Apply the next step of the current operation.
        "customerQuote": "\"אנחנו ארבעה משתתפים, הצעיר בן 4. מחפשים משחק שיתופי קצר של כעשר דקות.\"",
        // Apply the next step of the current operation.
        "mobileQuote": "אנחנו 4, הצעיר בן 4. מחפשים משחק שיתופי לכ-10 דקות.",
        // Apply the next step of the current operation.
        "options": [
            // Apply the next step of the current operation.
            {
                // Apply the next step of the current operation.
                "gameId": "coop-minecraft",
                // Apply the next step of the current operation.
                "isCorrect": false,
                // Apply the next step of the current operation.
                "feedbackBody": "מיינקראפט מומלץ מגיל 7 ונמשך כ-25 דקות, ולכן אינו מתאים לבקשה."
            // Finish the current block or data structure.
            },
            // Apply the next step of the current operation.
            {
                // Apply the next step of the current operation.
                "gameId": "coop-mysterium",
                // Apply the next step of the current operation.
                "isCorrect": false,
                // Apply the next step of the current operation.
                "feedbackBody": "מיסטריום מומלץ מגיל 10 ונמשך כ-42 דקות, ולכן אינו מתאים לבקשה."
            // Finish the current block or data structure.
            },
            // Apply the next step of the current operation.
            {
                // Apply the next step of the current operation.
                "gameId": "coop-dinosaur-escape",
                // Apply the next step of the current operation.
                "isCorrect": true,
                // Apply the next step of the current operation.
                "feedbackBody": "בריחת הדינוזאורים הוא משחק שיתופי מגיל 4, לארבעה משתתפים ובמשך כעשר דקות."
            // Finish the current block or data structure.
            }
        // Finish the current block or data structure.
        ]
    // Finish the current block or data structure.
    }
// Finish the current block or data structure.
];

// ============================================================================
// 4. LEARNING STATE AND ASSESSMENT RULES
// ============================================================================

// Define PASSING_SCORE for the current operation.
const PASSING_SCORE = 75;
// Define REQUIRED_QUESTION_POINTS for the current operation.
const REQUIRED_QUESTION_POINTS = 20;
// Define CUSTOMER_QUESTION_POINTS for the current operation.
const CUSTOMER_QUESTION_POINTS = (100 - REQUIRED_QUESTION_POINTS) / simulationScenarios.length;

// Define learningUnitState for the current operation.
const learningUnitState = {
    // Apply the next step of the current operation.
    visitedCategories: new Set(),
    // Apply the next step of the current operation.
    completedScenarios: new Set(),
    // Apply the next step of the current operation.
    simulationAnswers: {},
    // Apply the next step of the current operation.
    simulationAttempts: {},
    // Apply the next step of the current operation.
    simulationSummary: null,
    // Apply the next step of the current operation.
    simulationFinished: false,
    // Apply the next step of the current operation.
    takeawayAnswers: null,
    // Apply the next step of the current operation.
    interactionIndices: new Map(),
    // Apply the next step of the current operation.
    finalScoreSaved: false
// Finish the current block or data structure.
};

// ============================================================================
// 5. DOM INITIALIZATION & EVENT LISTENERS
// ============================================================================

// Connect the event to its application handler.
document.addEventListener("error", function (event) {
    // Define image for the current operation.
    const image = event.target;
    // Choose the next step from the current state.
    if (!(image instanceof HTMLImageElement) || !image.hasAttribute("data-box-photo")) return;
    // Apply the next step of the current operation.
    image.removeAttribute("data-box-photo");
    // Apply the next step of the current operation.
    image.src = "assets/images/icons/kubiya-cube.png";
// Finish the current block or data structure.
}, true);

// Connect the event to its application handler.
document.addEventListener("DOMContentLoaded", function () {
    // Apply the next step of the current operation.
    initUnitAccessibility();
    // Apply the next step of the current operation.
    initNavigationPawn();
    // Apply the next step of the current operation.
    initCategoryTabs();
    // Define activeCategoryTab for the current operation.
    const activeCategoryTab = document.querySelector('.category-tab-btn[aria-selected="true"]');
    // Apply the next step of the current operation.
    learningUnitState.visitedCategories.add(activeCategoryTab.dataset.category);
    // Apply the next step of the current operation.
    renderCategorySection(activeCategoryTab.dataset.category);

    // Apply the next step of the current operation.
    initHotspots();

    // Apply the next step of the current operation.
    initSimulationSection();
    // Apply the next step of the current operation.
    renderSimulationScenario(currentScenarioIndex);

    // Apply the next step of the current operation.
    initTakeawayForm();
    // Connect the event to its application handler.
    document.getElementById("retryAssessmentReport").addEventListener("click", attemptScormInteractionReport);
// Finish the current block or data structure.
});

// Define initNavigationPawn for the current operation.
function initNavigationPawn() {
    // Define menu for the current operation.
    const menu = document.getElementById("navbarContent");
    // Define pawn for the current operation.
    const pawn = menu.querySelector(".nav-pawn");
    // Define links for the current operation.
    const links = Array.from(menu.querySelectorAll(".nav-link"));
    // Define sections for the current operation.
    const sections = links.map(link => document.querySelector(link.hash));
    // Define desktop for the current operation.
    const desktop = window.matchMedia("(min-width: 992px)");
    // Define reducedMotion for the current operation.
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    // Define hop for the current operation.
    let hop = null;
    // Define positioned for the current operation.
    let positioned = false;
    // Define updatePending for the current operation.
    let updatePending = false;
    // Define currentLink for the current operation.
    let currentLink = menu.querySelector(".nav-link.active") || links[0];

    // Define placePawn for the current operation.
    function placePawn(animate = false) {
        // Define link for the current operation.
        const link = currentLink.getBoundingClientRect();
        // Choose the next step from the current state.
        if (!link.width) return;

        // Define from for the current operation.
        const from = positioned ? new DOMMatrixReadOnly(getComputedStyle(pawn).transform) : null;
        // Apply the next step of the current operation.
        hop?.cancel();
        // Apply the next step of the current operation.
        hop = null;
        // Define origin for the current operation.
        const origin = menu.getBoundingClientRect();
        // Define x for the current operation.
        const x = desktop.matches ? link.left + link.width / 2 : link.left;
        // Define y for the current operation.
        const y = desktop.matches ? link.top : link.top + link.height / 2;
        // Apply the next step of the current operation.
        pawn.style.setProperty("--nav-pawn-x", `${x - origin.left}px`);
        // Apply the next step of the current operation.
        pawn.style.setProperty("--nav-pawn-y", `${y - origin.top}px`);
        // Apply the next step of the current operation.
        pawn.hidden = false;
        // Define to for the current operation.
        const to = new DOMMatrixReadOnly(getComputedStyle(pawn).transform);
        // Choose the next step from the current state.
        if (animate === true && from && !reducedMotion.matches &&
            // Apply the next step of the current operation.
            Math.hypot(to.m41 - from.m41, to.m42 - from.m42) > 1) {
            // Define dx for the current operation.
            const dx = to.m41 - from.m41;
            // Define dy for the current operation.
            const dy = to.m42 - from.m42;
            // Define lift for the current operation.
            const lift = Math.min(16, Math.max(10, Math.abs(dx) * 0.05));
            // Define tilt for the current operation.
            const tilt = dx < 0 ? -3 : 3;
            // Define frame for the current operation.
            const frame = (t, rise, scaleX = 1, scaleY = 1, rotate = 0) =>
                // Apply the next step of the current operation.
                `translate(${from.m41 + dx * t}px, ${from.m42 + dy * t - rise}px) rotate(${rotate}deg) scale(${scaleX}, ${scaleY})`;
            // Apply the next step of the current operation.
            hop = pawn.animate([
                // Apply the next step of the current operation.
                { transform: frame(0, 0), offset: 0 },
                // Apply the next step of the current operation.
                { transform: frame(0.03, 0, 1.04, 0.96), offset: 0.12 },
                // Apply the next step of the current operation.
                { transform: frame(0.5, lift, 0.99, 1.02, tilt), offset: 0.48 },
                // Apply the next step of the current operation.
                { transform: frame(1, 0, 1.05, 0.95), offset: 0.82 },
                // Apply the next step of the current operation.
                { transform: frame(1, 1, 0.99, 1.01), offset: 0.92 },
                // Apply the next step of the current operation.
                { transform: frame(1, 0), offset: 1 }
            // Finish the current block or data structure.
            ], { duration: 540, easing: "ease-in-out" });
        // Finish the current block or data structure.
        }
        // Apply the next step of the current operation.
        positioned = true;
    // Finish the current block or data structure.
    }

    // Define setCurrentLink for the current operation.
    function setCurrentLink(link) {
        // Define changed for the current operation.
        const changed = currentLink !== link;
        // Define item for the current operation.
        for (const item of links) {
            // Apply the next step of the current operation.
            item.classList.toggle("active", item === link);
            // Choose the next step from the current state.
            if (item === link) item.setAttribute("aria-current", "location");
            // Choose the next step from the current state.
            else item.removeAttribute("aria-current");
        // Finish the current block or data structure.
        }
        // Apply the next step of the current operation.
        currentLink = link;
        // Apply the next step of the current operation.
        placePawn(changed);
    // Finish the current block or data structure.
    }

    // Define updateActiveSection for the current operation.
    function updateActiveSection() {
        // Apply the next step of the current operation.
        updatePending = false;
        // Define page for the current operation.
        const page = document.scrollingElement;
        // Define atBottom for the current operation.
        const atBottom = page.scrollTop > 0 && page.scrollHeight - page.clientHeight - page.scrollTop <= 2;
        // Define scrollPadding for the current operation.
        const scrollPadding = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop);
        // Define top for the current operation.
        const top = (Number.isFinite(scrollPadding) ? scrollPadding : menu.closest("nav").offsetHeight) + 2;
        // Define index for the current operation.
        const index = atBottom ? sections.length - 1 : sections.findLastIndex(section => section.getBoundingClientRect().top <= top);
        // Define link for the current operation.
        const link = links[Math.max(index, 0)];
        // Choose the next step from the current state.
        if (link !== currentLink) setCurrentLink(link);
    // Finish the current block or data structure.
    }

    // Define scheduleSectionUpdate for the current operation.
    function scheduleSectionUpdate() {
        // Choose the next step from the current state.
        if (updatePending) return;
        // Apply the next step of the current operation.
        updatePending = true;
        // Apply the next step of the current operation.
        requestAnimationFrame(updateActiveSection);
    // Finish the current block or data structure.
    }

    // Connect the event to its application handler.
    window.addEventListener("scroll", scheduleSectionUpdate, { passive: true });
    // Connect the event to its application handler.
    window.addEventListener("resize", scheduleSectionUpdate);
    // Connect the event to its application handler.
    window.addEventListener("pageshow", scheduleSectionUpdate);
    // Define pageObserver for the current operation.
    const pageObserver = new ResizeObserver(scheduleSectionUpdate);
    // Apply the next step of the current operation.
    pageObserver.observe(document.body);
    // Define observer for the current operation.
    const observer = new ResizeObserver(placePawn);
    // Apply the next step of the current operation.
    observer.observe(menu);
    // Connect the event to its application handler.
    menu.addEventListener("shown.bs.collapse", placePawn);
    // Connect the event to its application handler.
    desktop.addEventListener("change", placePawn);
    // Connect the event to its application handler.
    reducedMotion.addEventListener("change", () => { hop?.cancel(); hop = null; });
    // Apply the next step of the current operation.
    document.fonts?.ready.then(placePawn);
    // Apply the next step of the current operation.
    setCurrentLink(currentLink);
    // Apply the next step of the current operation.
    scheduleSectionUpdate();
// Finish the current block or data structure.
}

// Define initUnitAccessibility for the current operation.
function initUnitAccessibility() {
    // Define glossaryTerms for the current operation.
    const glossaryTerms = document.getElementById("glossaryTerms");
    // Define terms for the current operation.
    const terms = [
        // Apply the next step of the current operation.
        { title: hotspotData.age.title, definition: "טווח הגילים או הגיל המינימלי המומלץ למשחק, בהתאם ליכולות המשתתפים." },
        // Apply the next step of the current operation.
        { title: hotspotData.players.title, definition: "טווח המשתתפים המוגדר בהוראות המשחק. בהתאמה ללקוח מבררים כמה אנשים ישחקו." },
        // Apply the next step of the current operation.
        { title: hotspotData.duration.title, definition: "הזמן המשוער להשלמת משחק אחד. בוחרים משחק בהתאם לזמן שהלקוח רוצה להקדיש." },
        // Apply the next step of the current operation.
        { title: categoriesMeta.cooperative.title, definition: "משחקים שבהם פועלים יחד להשגת מטרה משותפת ומנצחים או מפסידים כקבוצה." },
        // Apply the next step of the current operation.
        { title: categoriesMeta.strategy.title, definition: "משחקים שבהם מתכננים מהלכים מראש, מנהלים משאבים ומקבלים החלטות בהתאם להתפתחות המשחק." },
        // Apply the next step of the current operation.
        { title: categoriesMeta.speed.title, definition: "משחקים המבוססים על זיהוי מהיר, תשומת לב ותגובה בזמן, לחוויית משחק קצבית ודינמית." },
        // Apply the next step of the current operation.
        { title: categoriesMeta.thinking.title, definition: "משחקים המשלבים היגיון, זיכרון וזיהוי דפוסים לפתרון אתגרים, חידות ובעיות." }
    // Finish the current block or data structure.
    ];
    // Use the original packaging examples and descriptions from the game shelf.
    const shopExamples = [
        hotspotData.age.example,
        hotspotData.players.example,
        hotspotData.duration.example,
        ...["cooperative", "strategy", "speed", "thinking"].map(category => {
            const game = gamesCatalog.find(game => game.category === category && game.showOnShelf !== false);
            return `${game.name}: ${game.description}`;
        })
    ];
    // Apply the next step of the current operation.
    glossaryTerms.replaceChildren(...terms.map((term, index) => {
        // Define details for the current operation.
        const details = document.createElement("details");
        // Update the element attribute and accessible state.
        details.setAttribute("name", "glossary-terms");
        // Define summary for the current operation.
        const summary = document.createElement("summary");
        // Update readable text without interpreting HTML.
        summary.textContent = term.title;
        // Define paragraph for the current operation.
        const paragraph = document.createElement("p");
        // Update readable text without interpreting HTML.
        paragraph.textContent = term.definition;
        // Display each example separately from its definition for readability.
        const example = document.createElement("p");
        example.className = "glossary-example";
        example.textContent = "לדוגמה: " + shopExamples[index];
        details.append(summary, paragraph, example);
        // Connect the event to its application handler.
        details.addEventListener("toggle", () => {
            // Choose the next step from the current state.
            if (!details.open) return;
            // Apply the next step of the current operation.
            glossaryTerms.querySelectorAll("details").forEach(other => {
                // Choose the next step from the current state.
                if (other !== details) other.open = false;
            // Finish the current block or data structure.
            });
        // Finish the current block or data structure.
        });
        // Return the result to the caller.
        return details;
    // Finish the current block or data structure.
    }));

    // Arrow keys and Home/End move between glossary terms; Enter/Space use native summary behavior.
    // Connect the event to its application handler.
    glossaryTerms.addEventListener("keydown", event => {
        // Define summaries for the current operation.
        const summaries = Array.from(glossaryTerms.querySelectorAll("summary"));
        // Define currentIndex for the current operation.
        const currentIndex = summaries.indexOf(document.activeElement);
        // Choose the next step from the current state.
        if (currentIndex < 0) return;
        // Define nextIndex for the current operation.
        let nextIndex;
        // Choose the next step from the current state.
        if (event.key === "ArrowDown") nextIndex = (currentIndex + 1) % summaries.length;
        // Choose the next step from the current state.
        else if (event.key === "ArrowUp") nextIndex = (currentIndex - 1 + summaries.length) % summaries.length;
        // Choose the next step from the current state.
        else if (event.key === "Home") nextIndex = 0;
        // Choose the next step from the current state.
        else if (event.key === "End") nextIndex = summaries.length - 1;
        // Choose the next step from the current state.
        else return;
        // Apply the next step of the current operation.
        event.preventDefault();
        // Apply the next step of the current operation.
        summaries[nextIndex].focus();
    // Finish the current block or data structure.
    });

    // Define root for the current operation.
    const root = document.documentElement;
    // Define textSizeButton for the current operation.
    const textSizeButton = document.getElementById("unitTextSize");
    // Define preferenceKey for the current operation.
    const preferenceKey = "kubiya.text-size";

    // Define setLargeText for the current operation.
    function setLargeText(enabled) {
        // Apply the next step of the current operation.
        root.toggleAttribute("data-large-text", enabled);
        // Update the element attribute and accessible state.
        textSizeButton.setAttribute("aria-pressed", String(enabled));
        // Update readable text without interpreting HTML.
        textSizeButton.textContent = enabled ? "הקטן כתב" : "הגדל כתב";
    // Finish the current block or data structure.
    }

    // Apply the next step of the current operation.
    try {
        // Apply the next step of the current operation.
        setLargeText(window.localStorage.getItem(preferenceKey) === "large");
    // Finish the current block or data structure.
    } catch {
        // The setting is still available for this page if storage is blocked.
    // Finish the current block or data structure.
    }

    // Connect the event to its application handler.
    textSizeButton.addEventListener("click", function () {
        // Define enabled for the current operation.
        const enabled = !root.hasAttribute("data-large-text");
        // Apply the next step of the current operation.
        setLargeText(enabled);
        // Apply the next step of the current operation.
        try {
            // Apply the next step of the current operation.
            window.localStorage.setItem(preferenceKey, enabled ? "large" : "normal");
        // Finish the current block or data structure.
        } catch {
            // Keep the current setting without writing to storage.
        // Finish the current block or data structure.
        }
    // Finish the current block or data structure.
    });

    // Define buttonId for the current operation.
    for (const buttonId of ["openAccessibility", "openGlossary"]) {
        // Define button for the current operation.
        const button = document.getElementById(buttonId);
        // Define dialog for the current operation.
        const dialog = document.getElementById(button.getAttribute("aria-controls"));
        // Define opener for the current operation.
        let opener = button;
        // Connect the event to its application handler.
        button.addEventListener("click", () => {
            // Apply the next step of the current operation.
            opener = button;
            // Apply the next step of the current operation.
            dialog.querySelectorAll("details").forEach(detail => { detail.hidden = false; detail.open = false; });
            // Apply the next step of the current operation.
            dialog.showModal();
            // Apply the next step of the current operation.
            dialog.querySelector("button, summary")?.focus();
        // Finish the current block or data structure.
        });
        // Connect the event to its application handler.
        dialog.addEventListener("close", () => opener.focus({ preventScroll: true }));

    // Finish the current block or data structure.
    }

    // Define navbar for the current operation.
    const navbar = document.getElementById("mainNavbar");
    // Define menu for the current operation.
    const menu = document.getElementById("navbarContent");
    // Define observer for the current operation.
    const observer = new ResizeObserver(function () {
        // Choose the next step from the current state.
        if (menu.matches(".show, .collapsing")) return;
        // Apply the next step of the current operation.
        root.style.setProperty("--unit-nav-height", navbar.offsetHeight + "px");
    // Finish the current block or data structure.
    });
    // Apply the next step of the current operation.
    observer.observe(navbar);

    // Connect the event to its application handler.
    menu.addEventListener("click", function (event) {
        // Choose the next step from the current state.
        if (menu.classList.contains("show") && event.target.closest("a[href^='#']")) {
            // Apply the next step of the current operation.
            window.bootstrap.Collapse.getInstance(menu)?.hide();
        // Finish the current block or data structure.
        }
    // Finish the current block or data structure.
    });
// Finish the current block or data structure.
}

// Define moveWithinControl for the current operation.
function moveWithinControl(event, controls, currentIndex, vertical = false) {
    // Define offsets for the current operation.
    const offsets = { ArrowLeft: 1, ArrowRight: -1 };
    // Choose the next step from the current state.
    if (vertical) {
        // Apply the next step of the current operation.
        offsets.ArrowDown = 1;
        // Apply the next step of the current operation.
        offsets.ArrowUp = -1;
    // Finish the current block or data structure.
    }

    // Define nextIndex for the current operation.
    let nextIndex;
    // Choose the next step from the current state.
    if (event.key === "Home") nextIndex = 0;
    // Choose the next step from the current state.
    else if (event.key === "End") nextIndex = controls.length - 1;
    // Choose the next step from the current state.
    else if (Object.hasOwn(offsets, event.key)) {
        // Apply the next step of the current operation.
        nextIndex = (currentIndex + offsets[event.key] + controls.length) % controls.length;
    // Finish the current block or data structure.
    } else return;

    // Apply the next step of the current operation.
    event.preventDefault();
    // Define next for the current operation.
    const next = controls[nextIndex];
    // Apply the next step of the current operation.
    next.focus();
    // Apply the next step of the current operation.
    next.click();
// Finish the current block or data structure.
}

// ============================================================================
// 6. SECTION 2 LOGIC: CATEGORY TABS & 20 GAME CARDS
// ============================================================================

/**
 * Sets up click and keyboard listeners on the 4 category tab buttons.
 */
// Define initCategoryTabs for the current operation.
function initCategoryTabs() {
    // Define tabButtons for the current operation.
    const tabButtons = document.querySelectorAll(".category-tab-btn");

    // Define i for the current operation.
    for (let i = 0; i < tabButtons.length; i++) {
        // Connect the event to its application handler.
        tabButtons[i].addEventListener("keydown", event => moveWithinControl(event, tabButtons, i));
        // Connect the event to its application handler.
        tabButtons[i].addEventListener("click", function (event) {
            // Define selectedBtn for the current operation.
            const selectedBtn = event.currentTarget;
            // Define categoryKey for the current operation.
            const categoryKey = selectedBtn.getAttribute("data-category");

            // Update ARIA attributes and active class on all tabs
            // Define j for the current operation.
            for (let j = 0; j < tabButtons.length; j++) {
                // Apply the next step of the current operation.
                tabButtons[j].classList.remove("active");
                // Update the element attribute and accessible state.
                tabButtons[j].setAttribute("aria-selected", "false");
                // Apply the next step of the current operation.
                tabButtons[j].tabIndex = -1;
            // Finish the current block or data structure.
            }

            // Apply the next step of the current operation.
            selectedBtn.classList.add("active");
            // Update the element attribute and accessible state.
            selectedBtn.setAttribute("aria-selected", "true");
            // Apply the next step of the current operation.
            selectedBtn.tabIndex = 0;

            // Update aria-labelledby on tabpanel
            // Define panel for the current operation.
            const panel = document.getElementById("categoryPanel");
            // Choose the next step from the current state.
            if (panel) {
                // Update the element attribute and accessible state.
                panel.setAttribute("aria-labelledby", selectedBtn.id);
            // Finish the current block or data structure.
            }

            // Apply the next step of the current operation.
            learningUnitState.visitedCategories.add(categoryKey);
            // Apply the next step of the current operation.
            renderCategorySection(categoryKey);
        // Finish the current block or data structure.
        });
    // Finish the current block or data structure.
    }
// Finish the current block or data structure.
}

/**
 * Renders the explanation banner and the game cards for the chosen category.
 * @param {string} categoryKey - Key in categoriesMeta.
 */
// Define renderCategorySection for the current operation.
function renderCategorySection(categoryKey) {
    // Define meta for the current operation.
    const meta = categoriesMeta[categoryKey];
    // Choose the next step from the current state.
    if (!meta) return;

    // Update the inline category title and its short explanation line
    // Update readable text without interpreting HTML.
    document.getElementById("currentCategoryTitle").textContent = meta.title;
    // Update readable text without interpreting HTML.
    document.getElementById("currentCategoryDescription").textContent = meta.explanation;

    // Filter the games belonging to this category
    // Define filteredGames for the current operation.
    const filteredGames = gamesCatalog.filter(function (game) {
        // Return the result to the caller.
        return game.category === categoryKey && game.showOnShelf !== false;
    // Finish the current block or data structure.
    });

    // Define container for the current operation.
    const container = document.getElementById("gamesCardsContainer");
    // Apply the next step of the current operation.
    container.innerHTML = "";

    // Define i for the current operation.
    for (let i = 0; i < filteredGames.length; i++) {
        // Define game for the current operation.
        const game = filteredGames[i];
        // Define title for the current operation.
        const title = game.shelfName || game.name;
        // Define col for the current operation.
        const col = document.createElement("div");
        // Apply the next step of the current operation.
        col.className = "col";

        // Flip card: front = photo + name, back = description + matching criteria
        // Apply the next step of the current operation.
        col.innerHTML = `
            <div class="flip-card-scene">
                <button type="button" class="flip-card-trigger" aria-pressed="false"
                    aria-label="${game.name} - הצגת פרטי המשחק">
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
        // Define trigger for the current operation.
        const trigger = col.querySelector(".flip-card-trigger");
        // Connect the event to its application handler.
        trigger.addEventListener("click", function () {
            // Define flipped for the current operation.
            const flipped = trigger.classList.toggle("is-flipped");
            // Update the element attribute and accessible state.
            trigger.setAttribute("aria-pressed", String(flipped));
            // Update the element attribute and accessible state.
            trigger.querySelector(".flip-card-front").setAttribute("aria-hidden", String(flipped));
            // Update the element attribute and accessible state.
            trigger.querySelector(".flip-card-back").setAttribute("aria-hidden", String(!flipped));
            // Choose the next step from the current state.
            if (flipped) trigger.setAttribute("aria-describedby", "details-" + game.id);
            // Choose the next step from the current state.
            else trigger.removeAttribute("aria-describedby");
        // Finish the current block or data structure.
        });

        // Apply the next step of the current operation.
        container.appendChild(col);
    // Finish the current block or data structure.
    }
// Finish the current block or data structure.
}

// ============================================================================
// 7. SECTION 3 LOGIC: INTERACTIVE BOX HOTSPOTS
// ============================================================================

/**
 * Initializes event listeners for the interactive game box hotspot buttons.
 */
// Define initHotspots for the current operation.
function initHotspots() {
    // Define layout for the current operation.
    const layout = document.querySelector(".box-learning-layout");
    // Define buttons for the current operation.
    const buttons = Array.from(layout.querySelectorAll(".hotspot-lens [data-spot]"));
    // Apply the next step of the current operation.
    buttons.forEach(button => {
        // Define panel for the current operation.
        const panel = document.getElementById(button.getAttribute("aria-controls"));
        // Define explanation for the current operation.
        const explanation = hotspotData[button.dataset.spot];
        // Apply the next step of the current operation.
        panel.querySelectorAll("[data-hotspot-field]").forEach(field => {
            // Update readable text without interpreting HTML.
            field.textContent = explanation[field.dataset.hotspotField];
        // Finish the current block or data structure.
        });
        // Connect the event to its application handler.
        button.addEventListener("click", function () {
            // Define expanded for the current operation.
            const expanded = button.getAttribute("aria-expanded") === "true";
            // Update the element attribute and accessible state.
            button.setAttribute("aria-expanded", String(!expanded));
            // Apply the next step of the current operation.
            panel.hidden = expanded;
            // Apply the next step of the current operation.
            layout.classList.toggle("has-open-explanation", buttons.some(control => control.getAttribute("aria-expanded") === "true"));
        // Finish the current block or data structure.
        });
    // Finish the current block or data structure.
    });
// Finish the current block or data structure.
}

// ============================================================================
// ============================================================================

// Define currentScenarioIndex for the current operation.
let currentScenarioIndex = 0;

// Define initSimulationSection for the current operation.
function initSimulationSection() {
    // Define nextButton for the current operation.
    const nextButton = document.getElementById("simulationNext");
    // Define revealButton for the current operation.
    const revealButton = document.getElementById("simulationReveal");
    // Connect the event to its application handler.
    revealButton.addEventListener("click", function () {
        // Apply the next step of the current operation.
        setSimulationRevealed(true);
        // Apply the next step of the current operation.
        document.getElementById("simulationInstructions").hidden = true;
        // Apply the next step of the current operation.
        document.getElementById("simCustomerQuote").focus();
    // Finish the current block or data structure.
    });
    // Connect the event to its application handler.
    nextButton.addEventListener("click", function () {
        // Choose the next step from the current state.
        if (nextButton.disabled || currentScenarioIndex >= simulationScenarios.length - 1) return;
        // Define current for the current operation.
        const current = simulationScenarios[currentScenarioIndex];
        // Choose the next step from the current state.
        if (!learningUnitState.simulationAnswers[current.id]) return;
        // Apply the next step of the current operation.
        currentScenarioIndex++;
        // Apply the next step of the current operation.
        renderSimulationScenario(currentScenarioIndex);
        // Apply the next step of the current operation.
        document.getElementById("simCustomerQuote").focus();
    // Finish the current block or data structure.
    });
    // Connect the event to its application handler.
    document.getElementById("simulationFinish").addEventListener("click", function (event) {
        // Choose the next step from the current state.
        if (event.currentTarget.getAttribute("aria-disabled") === "true") {
            // Apply the next step of the current operation.
            event.preventDefault();
            // Return the result to the caller.
            return;
        // Finish the current block or data structure.
        }
        // Apply the next step of the current operation.
        document.getElementById("simulationScenario").hidden = true;
        // Apply the next step of the current operation.
        document.getElementById("simulationFinalQuestions").hidden = false;
        // Apply the next step of the current operation.
        document.getElementById("simulationFinalHeading").focus();
        // Apply the next step of the current operation.
        renderSimulationProgress();
    // Finish the current block or data structure.
    });
    // Define finalQuestions for the current operation.
    const finalQuestions = document.getElementById("simulationFinalQuestions");
    // Connect the event to its application handler.
    finalQuestions.addEventListener("input", function (event) {
        // Define question for the current operation.
        const question = event.target.closest("[data-question]");
        // Choose the next step from the current state.
        if (question) validateTakeawayQuestion(question);
        // Apply the next step of the current operation.
        learningUnitState.simulationFinished = false;
        // Apply the next step of the current operation.
        document.getElementById("simulationReplay").hidden = true;
    // Finish the current block or data structure.
    });
    // Connect the event to its application handler.
    document.getElementById("simulationCheckAnswers").addEventListener("click", function (event) {
        // Define firstInvalid for the current operation.
        let firstInvalid = null;
        // Define question for the current operation.
        for (const question of finalQuestions.querySelectorAll("[data-question]")) {
            // Define invalid for the current operation.
            const invalid = validateTakeawayQuestion(question);
            // Choose the next step from the current state.
            if (!firstInvalid && invalid) firstInvalid = invalid;
        // Finish the current block or data structure.
        }
        // Choose the next step from the current state.
        if (firstInvalid) { firstInvalid.focus(); return; }
        // Define selected for the current operation.
        const selected = document.querySelector('input[name="participantFit"]:checked').value;
        // Define correct for the current operation.
        const correct = selected === "search";
        // Apply the next step of the current operation.
        learningUnitState.simulationSummary = { participantFit: selected };
        // Apply the next step of the current operation.
        learningUnitState.simulationFinished = true;
        // Define score for the current operation.
        const score = calculateSimulationScore(learningUnitState.simulationAnswers, learningUnitState.simulationSummary);
        // Define passed for the current operation.
        const passed = score >= PASSING_SCORE && correct;
        // Apply the next step of the current operation.
        finalQuestions.hidden = true;
        // Apply the next step of the current operation.
        document.getElementById("simulationResultPanel").hidden = false;
        // Apply the next step of the current operation.
        document.getElementById("simulationResultCard").hidden = false;
        // Update the element attribute and accessible state.
        document.getElementById("simulationResultCard").setAttribute("aria-expanded", "false");
        // Apply the next step of the current operation.
        document.getElementById("simulationResultScore").hidden = true;
        // Apply the next step of the current operation.
        document.getElementById("simulationResultDetails").hidden = true;
        // Apply the next step of the current operation.
        document.getElementById("simulationResultMark").hidden = false;
        // Apply the next step of the current operation.
        document.getElementById("simulationResultPrompt").hidden = false;
        // Update readable text without interpreting HTML.
        document.getElementById("simulationResultScore").textContent = `${score} מתוך 100`;
        // Define resultFeedback for the current operation.
        const resultFeedback = document.getElementById("simulationResultFeedback");
        // Apply the next step of the current operation.
        resultFeedback.className = passed ? "feedback-correct" : "feedback-wrong";
        // Update readable text without interpreting HTML.
        document.getElementById("simulationResultTitle").textContent =
            // Apply the next step of the current operation.
            passed ? "עברת בהצלחה!" : "לא הצלחת, נסה שוב";
        // Define explanation for the current operation.
        const explanation = [];
        // Choose the next step from the current state.
        if (passed) {
            // Apply the next step of the current operation.
            explanation.push("הגעת לציון הסף בהצלחה וענית נכון על שאלת החובה.");
        // Finish the current block or data structure.
        } else {
            // Choose the next step from the current state.
            if (score < PASSING_SCORE) {
                // Apply the next step of the current operation.
                explanation.push(correct
                    // Apply the next step of the current operation.
                    ? `לצערנו, למרות שהצלחת בשאלת המעבר הציון שלך נמוך מציון הסף (${PASSING_SCORE}).`
                    // Apply the next step of the current operation.
                    : `לצערנו הציון שלך נמוך מציון המעבר (${PASSING_SCORE}).`);
            // Finish the current block or data structure.
            }
            // Choose the next step from the current state.
            if (!correct) {
                // Apply the next step of the current operation.
                explanation.push(score < PASSING_SCORE
                    // Apply the next step of the current operation.
                    ? "ובנוסף טעית בשאלת החובה."
                    // Apply the next step of the current operation.
                    : `לצערנו, טעית בשאלת החובה למרות שהציון שלך גדול מ-${PASSING_SCORE}.`);
            // Finish the current block or data structure.
            }
        // Finish the current block or data structure.
        }
        // Update readable text without interpreting HTML.
        document.getElementById("simulationResultExplanation").textContent = explanation.join(" ");
        // Choose the next step from the current state.
        if (learningUnitState.takeawayAnswers && !learningUnitState.finalScoreSaved) {
            // Apply the next step of the current operation.
            learningUnitState.takeawayAnswers.participantFit = selected;
        // Finish the current block or data structure.
        }
        // Apply the next step of the current operation.
        attemptScormInteractionReport();
        // Apply the next step of the current operation.
        document.getElementById("simulationReplay").hidden = passed;
        // Apply the next step of the current operation.
        renderSimulationProgress();
        // Move focus only after a learner action, not when restoring SCORM results.
        if (event.isTrusted) document.getElementById("simulationResultCard").focus();
    // Finish the current block or data structure.
    });
    // Connect the event to its application handler.
    document.getElementById("simulationResultCard").addEventListener("click", function () {
        // Choose the next step from the current state.
        if (this.getAttribute("aria-expanded") === "true") return;
        // Update the element attribute and accessible state.
        this.setAttribute("aria-expanded", "true");
        // Apply the next step of the current operation.
        document.getElementById("simulationResultScore").hidden = false;
        // Apply the next step of the current operation.
        document.getElementById("simulationResultDetails").hidden = false;
        // Apply the next step of the current operation.
        document.getElementById("simulationResultMark").hidden = true;
        // Apply the next step of the current operation.
        document.getElementById("simulationResultPrompt").hidden = true;
        // Apply the next step of the current operation.
        renderSimulationProgress();
    // Finish the current block or data structure.
    });
    // Connect the event to its application handler.
    document.getElementById("simulationReplay").addEventListener("click", function () {
        // Apply the next step of the current operation.
        learningUnitState.finalScoreSaved = false;
        // Apply the next step of the current operation.
        learningUnitState.simulationAnswers = {};
        // Apply the next step of the current operation.
        learningUnitState.simulationAttempts = {};
        // Apply the next step of the current operation.
        learningUnitState.simulationSummary = null;
        // Apply the next step of the current operation.
        document.getElementById("simulationResultPanel").hidden = true;
        // Apply the next step of the current operation.
        document.getElementById("simulationResultCard").hidden = true;
        // Update readable text without interpreting HTML.
        document.getElementById("assessmentReport").textContent = "";
        // Apply the next step of the current operation.
        document.getElementById("retryAssessmentReport").hidden = true;
        // Update readable text without interpreting HTML.
        document.getElementById("simulationResultTitle").textContent = "";
        // Update readable text without interpreting HTML.
        document.getElementById("simulationResultExplanation").textContent = "";
        // Apply the next step of the current operation.
        learningUnitState.completedScenarios.clear();
        // Apply the next step of the current operation.
        learningUnitState.simulationFinished = false;
        // Apply the next step of the current operation.
        currentScenarioIndex = 0;
        // Apply the next step of the current operation.
        renderSimulationScenario(currentScenarioIndex);
        // Apply the next step of the current operation.
        revealButton.focus();
        // Apply the next step of the current operation.
        finalQuestions.hidden = true;
        // Define input for the current operation.
        for (const input of finalQuestions.querySelectorAll("input")) input.checked = false;
        // Define question for the current operation.
        for (const question of finalQuestions.querySelectorAll("[data-question]")) setTakeawayQuestionError(question, "");
        // Apply the next step of the current operation.
        document.getElementById("simulationReplay").hidden = true;
    // Finish the current block or data structure.
    });
// Finish the current block or data structure.
}

// Define setSimulationRevealed for the current operation.
function setSimulationRevealed(revealed) {
    // Apply the next step of the current operation.
    document.getElementById("simulationRevealPanel").hidden = revealed;
    // Apply the next step of the current operation.
    document.getElementById("simulationScenario").hidden = !revealed;
    // Update the element attribute and accessible state.
    document.getElementById("simulationReveal").setAttribute("aria-expanded", String(revealed));
// Finish the current block or data structure.
}

// Define calculateSimulationScore for the current operation.
function calculateSimulationScore(answers, summary) {
    // Define customers for the current operation.
    const customers = simulationScenarios.reduce((points, scenario) => {
        // Define correct for the current operation.
        const correct = scenario.options.find(option => option.isCorrect).gameId;
        // Return the result to the caller.
        return points + (answers[scenario.id] === correct ? CUSTOMER_QUESTION_POINTS : 0);
    // Finish the current block or data structure.
    }, 0);
    // Define required for the current operation.
    const required = summary?.participantFit === "search" ? REQUIRED_QUESTION_POINTS : 0;
    // Return the result to the caller.
    return customers + required;
// Finish the current block or data structure.
}

// Define renderSimulationProgress for the current operation.
function renderSimulationProgress() {
    // Define progress for the current operation.
    const progress = document.getElementById("simulationProgress");
    // Define total for the current operation.
    const total = simulationScenarios.length;
    // Define answered for the current operation.
    const answered = simulationScenarios.filter(scenario => learningUnitState.simulationAnswers[scenario.id]).length;
    // Define stages for the current operation.
    const stages = total + 2;
    // Define submitted for the current operation.
    const submitted = learningUnitState.simulationFinished;
    // Define revealed for the current operation.
    const revealed = submitted && document.getElementById("simulationResultCard").getAttribute("aria-expanded") === "true";
    // Define completed for the current operation.
    const completed = answered + Number(submitted) + Number(revealed);
    // Define current for the current operation.
    const current = submitted ? stages - 1 :
        // Apply the next step of the current operation.
        !document.getElementById("simulationFinalQuestions").hidden ? total : currentScenarioIndex;
    // Update the element attribute and accessible state.
    progress.setAttribute("aria-valuemax", stages);
    // Update the element attribute and accessible state.
    progress.setAttribute("aria-valuenow", completed);
    // Update the element attribute and accessible state.
    progress.setAttribute("aria-valuetext", submitted
        // Apply the next step of the current operation.
        ? `שלב ${stages}: סיכום וציון`
        // Apply the next step of the current operation.
        : `שאלה ${current + 1} מתוך ${stages - 1}`);
    // Choose the next step from the current state.
    if (progress.querySelectorAll(".simulation-progress-dot").length !== stages) {
        // Define fill for the current operation.
        const fill = document.createElement("span");
        // Apply the next step of the current operation.
        fill.className = "simulation-progress-fill";
        // Update the element attribute and accessible state.
        fill.setAttribute("aria-hidden", "true");
        // Apply the next step of the current operation.
        progress.replaceChildren(fill, ...Array.from({ length: stages }, (_, index) => {
            // Define dot for the current operation.
            const dot = document.createElement("span");
            // Apply the next step of the current operation.
            dot.className = "simulation-progress-dot";
            // Update readable text without interpreting HTML.
            dot.textContent = String(index + 1);
            // Update the element attribute and accessible state.
            dot.setAttribute("aria-hidden", "true");
            // Return the result to the caller.
            return dot;
        // Finish the current block or data structure.
        }));
    // Finish the current block or data structure.
    }
    // Apply the next step of the current operation.
    progress.querySelector(".simulation-progress-fill").style.transform = `scaleX(${(current + 1) / stages})`;
    // Define dots for the current operation.
    const dots = progress.querySelectorAll(".simulation-progress-dot");
    // Apply the next step of the current operation.
    simulationScenarios.forEach((scenario, index) => {
        // Apply the next step of the current operation.
        dots[index].classList.toggle("is-complete", Boolean(learningUnitState.simulationAnswers[scenario.id]));
    // Finish the current block or data structure.
    });
    // Apply the next step of the current operation.
    dots[total].classList.toggle("is-complete", submitted);
    // Apply the next step of the current operation.
    dots[total + 1].classList.toggle("is-complete", revealed);
    // Apply the next step of the current operation.
    dots.forEach((dot, index) => {
        // Choose the next step from the current state.
        if (index === current) dot.setAttribute("aria-current", "step");
        // Choose the next step from the current state.
        else dot.removeAttribute("aria-current");
    // Finish the current block or data structure.
    });
// Finish the current block or data structure.
}

/**
 * Renders the customer quote and the 3 game option cards for the selected simulation scenario.
 * @param {number} scenarioIdx - Index in simulationScenarios array.
 */
// Define renderSimulationScenario for the current operation.
function renderSimulationScenario(scenarioIdx) {
    // Define scenario for the current operation.
    const scenario = simulationScenarios[scenarioIdx];
    // Choose the next step from the current state.
    if (!scenario) return;

    // Apply the next step of the current operation.
    setSimulationRevealed(scenarioIdx > 0);
    // Update readable text without interpreting HTML.
    document.getElementById("simulationQuestionNumber").textContent =
        // Apply the next step of the current operation.
        `שאלה ${scenarioIdx + 1} מתוך ${simulationScenarios.length + 1} · ${CUSTOMER_QUESTION_POINTS} נקודות`;
    // Apply the next step of the current operation.
    renderSimulationProgress();
    // Define isLastScenario for the current operation.
    const isLastScenario = scenarioIdx === simulationScenarios.length - 1;
    // Define nextButton for the current operation.
    const nextButton = document.getElementById("simulationNext");
    // Define finishLink for the current operation.
    const finishLink = document.getElementById("simulationFinish");
    // Apply the next step of the current operation.
    nextButton.disabled = true;
    // Apply the next step of the current operation.
    nextButton.classList.toggle("d-none", isLastScenario);
    // Update the element attribute and accessible state.
    finishLink.setAttribute("aria-disabled", "true");
    // Apply the next step of the current operation.
    finishLink.tabIndex = -1;
    // Apply the next step of the current operation.
    finishLink.classList.add("disabled");
    // Apply the next step of the current operation.
    finishLink.classList.toggle("d-none", !isLastScenario);
    // Define quote for the current operation.
    const quote = document.getElementById("simCustomerQuote");
    // Apply the next step of the current operation.
    quote.innerHTML = `<span class="sim-copy-desktop"></span><span class="sim-copy-mobile"></span>`;
    // Update readable text without interpreting HTML.
    quote.firstElementChild.textContent = scenario.customerQuote;
    // Update readable text without interpreting HTML.
    quote.lastElementChild.textContent = scenario.mobileQuote;

    // Define optionsRow for the current operation.
    const optionsRow = document.getElementById("simulationOptionsRow");
    // Define feedbackBox for the current operation.
    const feedbackBox = document.getElementById("simulationFeedbackBox");
    // Apply the next step of the current operation.
    optionsRow.innerHTML = "";
    // Apply the next step of the current operation.
    feedbackBox.replaceChildren();

    // Define i for the current operation.
    for (let i = 0; i < scenario.options.length; i++) {
        // Define opt for the current operation.
        const opt = scenario.options[i];
        // Find full game data from the main catalog to ensure 100% consistency
        // Define catalogGame for the current operation.
        const catalogGame = gamesCatalog.find(function (g) {
            // Return the result to the caller.
            return g.id === opt.gameId && g.showOnShelf !== false;
        // Finish the current block or data structure.
        });
        // Define catMeta for the current operation.
        const catMeta = catalogGame ? categoriesMeta[catalogGame.category] : null;

        // Define col for the current operation.
        const col = document.createElement("div");
        // Apply the next step of the current operation.
        col.className = "col";

        // Define cardButton for the current operation.
        const cardButton = document.createElement("button");
        // Apply the next step of the current operation.
        cardButton.type = "button";
        // Apply the next step of the current operation.
        cardButton.className = "sim-option-card h-100";
        // Update the element attribute and accessible state.
        cardButton.setAttribute("role", "radio");
        // Update the element attribute and accessible state.
        cardButton.setAttribute("aria-checked", "false");
        // Apply the next step of the current operation.
        cardButton.tabIndex = i === 0 ? 0 : -1;
        // Update the element attribute and accessible state.
        cardButton.setAttribute("data-option-index", i);

        // Apply the next step of the current operation.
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

        // Connect the event to its application handler.
        cardButton.addEventListener("keydown", function (event) {
            // Apply the next step of the current operation.
            moveWithinControl(event, optionsRow.querySelectorAll(".sim-option-card"), i, true);
        // Finish the current block or data structure.
        });
        // Record the scroll position when selecting an answer with a pointer.
        let pointerViewport = null;
        cardButton.addEventListener("pointerdown", function () {
            pointerViewport = {top: window.scrollY, left: window.scrollX};
        });
        cardButton.addEventListener("click", function (event) {
            const viewport = event.detail > 0 ? pointerViewport : null;
            pointerViewport = null;
            chooseSimulationAnswer(event, scenarioIdx, i, viewport);
        });

        // Apply the next step of the current operation.
        col.appendChild(cardButton);
        // Apply the next step of the current operation.
        optionsRow.appendChild(col);
    // Finish the current block or data structure.
    }
// Finish the current block or data structure.
}

/**
 * Evaluates the user's choice in the simulation and shows detailed criterion-by-criterion feedback.
 * @param {number} scenarioIdx - Current scenario index.
 * @param {number} optionIdx - Chosen option index (0, 1, or 2).
 */
// Preserve the mobile viewport when displaying feedback without changing keyboard navigation.
function chooseSimulationAnswer(event, scenarioIdx, optionIdx, pointerViewport) {
    const preserveViewport = event.detail > 0 && window.matchMedia("(max-width:767.98px)").matches;
    const viewport = preserveViewport ? (pointerViewport || {top: window.scrollY, left: window.scrollX}) : null;
    handleSimulationChoice(scenarioIdx, optionIdx);
    if (!viewport) return;
    const restoreViewport = () => {
        if (Math.abs(window.scrollY - viewport.top) > 1 || Math.abs(window.scrollX - viewport.left) > 1) {
            window.scrollTo({top: viewport.top, left: viewport.left, behavior: "instant"});
        }
    };
    restoreViewport();
    requestAnimationFrame(restoreViewport);
}

// Define handleSimulationChoice for the current operation.
function handleSimulationChoice(scenarioIdx, optionIdx) {
    // Define scenario for the current operation.
    const scenario = simulationScenarios[scenarioIdx];
    // Choose the next step from the current state.
    if (scenarioIdx !== currentScenarioIndex || learningUnitState.simulationAnswers[scenario.id]) return;
    // Define chosenOption for the current operation.
    const chosenOption = scenario.options[optionIdx];
    // Define attempts for the current operation.
    const attempts = (learningUnitState.simulationAttempts[scenario.id] || 0) + 1;
    // Apply the next step of the current operation.
    learningUnitState.simulationAttempts[scenario.id] = attempts;
    // Define roundFinished for the current operation.
    const roundFinished = chosenOption.isCorrect || attempts >= 2;
    // Choose the next step from the current state.
    if (roundFinished) {
        // Apply the next step of the current operation.
        learningUnitState.simulationAnswers[scenario.id] = chosenOption.gameId;
        // Apply the next step of the current operation.
        renderSimulationProgress();
    // Finish the current block or data structure.
    }

    // Define allCards for the current operation.
    const allCards = document.querySelectorAll("#simulationOptionsRow .sim-option-card");
    // Define i for the current operation.
    for (let i = 0; i < allCards.length; i++) {
        // Apply the next step of the current operation.
        allCards[i].classList.remove("selected-correct", "selected-wrong");
        // Update the element attribute and accessible state.
        allCards[i].setAttribute("aria-checked", String(i === optionIdx));
        // Apply the next step of the current operation.
        allCards[i].tabIndex = i === optionIdx ? 0 : -1;
        // Update the element attribute and accessible state.
        allCards[i].setAttribute("aria-disabled", String(roundFinished));
        // Disable answer buttons after the round is complete.
        allCards[i].disabled = roundFinished;
    // Finish the current block or data structure.
    }

    // Define activeCard for the current operation.
    const activeCard = allCards[optionIdx];
    // Choose the next step from the current state.
    if (chosenOption.isCorrect) {
        // Apply the next step of the current operation.
        activeCard.classList.add("selected-correct");
        // Apply the next step of the current operation.
        learningUnitState.completedScenarios.add(scenario.id);
    // Finish the current block or data structure.
    } else {
        // Apply the next step of the current operation.
        activeCard.classList.add("selected-wrong");
    // Finish the current block or data structure.
    }

    // Define feedbackBox for the current operation.
    const feedbackBox = document.getElementById("simulationFeedbackBox");
    // Define alertStateClass for the current operation.
    const alertStateClass = chosenOption.isCorrect ? "feedback-correct" : "feedback-wrong";

    // Apply the next step of the current operation.
    feedbackBox.innerHTML = `
        <div class="sim-feedback-alert ${alertStateClass}">
            <p class="sim-copy-mobile mb-0">${chosenOption.feedbackBody}</p>
            <p class="content-heading sim-copy-desktop h5 fw-bold mb-1">${chosenOption.isCorrect ? "תשובה נכונה" : "תשובה שגויה"}</p>
            <p class="sim-copy-desktop mb-0">${chosenOption.feedbackBody}</p>
            ${chosenOption.isCorrect ? "" : `<p class="sim-copy-desktop mt-2 mb-0">${!roundFinished ? "נשאר לכם ניסיון נוסף. בחרו משחק אחר." : scenarioIdx === simulationScenarios.length - 1 ? "שני הניסיונות הסתיימו. המשיכו לשאלות הסיכום." : "שני הניסיונות הסתיימו. המשיכו ללקוח הבא."}</p>`}
        </div>
    `;

    // Apply the next step of the current operation.
    document.getElementById("simulationNext").disabled = !roundFinished;
    // Choose the next step from the current state.
    if (!roundFinished) return;
    // Define finishLink for the current operation.
    const finishLink = document.getElementById("simulationFinish");
    // Apply the next step of the current operation.
    finishLink.removeAttribute("aria-disabled");
    // Apply the next step of the current operation.
    finishLink.removeAttribute("tabindex");
    // Apply the next step of the current operation.
    finishLink.classList.remove("disabled");

// Finish the current block or data structure.
}

// ============================================================================
// ============================================================================

/**
 * Initializes the Takeaway assessment & game finder form, including reset and demo fill helpers.
 */
// Define finderRevealSequence for the current operation.
let finderRevealSequence = 0;
// Define finderLoadingTimer for the current operation.
let finderLoadingTimer = null;

// Define resetLuckyChest for the current operation.
function resetLuckyChest() {
    // Apply the next step of the current operation.
    clearInterval(finderLoadingTimer);
    // Apply the next step of the current operation.
    finderLoadingTimer = null;
    // Apply the next step of the current operation.
    document.getElementById("finderLoadingGame").innerHTML = "";
    // Apply the next step of the current operation.
    document.getElementById("finderDecisionPanel").hidden = true;
    // Apply the next step of the current operation.
    finderRevealSequence++;
    // Define chest for the current operation.
    const chest = document.getElementById("finderLuckyChest");
    // Apply the next step of the current operation.
    showFinderStockQuestion();
    // Apply the next step of the current operation.
    chest.classList.remove("is-searching", "is-open");
    // Update the element attribute and accessible state.
    chest.setAttribute("aria-busy", "false");
    // Update readable text without interpreting HTML.
    document.getElementById("luckyChestStatus").textContent = "";
    // Apply the next step of the current operation.
    document.getElementById("findGameBtn").disabled = false;
    // Update readable text without interpreting HTML.
    document.getElementById("findGameBtnLabel").textContent = "מציאת המשחק";
// Finish the current block or data structure.
}

// Define initTakeawayForm for the current operation.
function initTakeawayForm() {
    // Apply the next step of the current operation.
    showFinderStockQuestion();
    // Define form for the current operation.
    const form = document.getElementById("takeawayForm");
    // Define demoBtn for the current operation.
    const demoBtn = document.getElementById("fillDemoMissionBtn");
    // Process each relevant item.
    form.addEventListener("submit", function (event) {
        // Apply the next step of the current operation.
        event.preventDefault();
        // Apply the next step of the current operation.
        processTakeawaySubmission();
    // Finish the current block or data structure.
    });

    // Define resultPanel for the current operation.
    const resultPanel = document.getElementById("takeawayResultPanel");
    // Define output for the current operation.
    const output = document.getElementById("finderDynamicOutput");
    // Define editButton for the current operation.
    const editButton = document.getElementById("editFinderBtn");
    // Process each relevant item.
    form.addEventListener("input", function (event) {
        // Choose the next step from the current state.
        if (event.target.closest("#finderStockQuestion")) return;
        // Apply the next step of the current operation.
        resetLuckyChest();
        // Apply the next step of the current operation.
        resultPanel.classList.add("d-none");
        // Define question for the current operation.
        const question = event.target.closest("[data-question]");
        // Choose the next step from the current state.
        if (question && !question.querySelector(".question-error").hidden) {
            // Apply the next step of the current operation.
            validateTakeawayQuestion(question);
        // Finish the current block or data structure.
        }
    // Finish the current block or data structure.
    });

    // Process each relevant item.
    form.addEventListener("focusout", function (event) {
        // Define input for the current operation.
        const input = event.target;
        // Choose the next step from the current state.
        if (input.type === "number" && (input.value || input.validity.badInput)) {
            // Apply the next step of the current operation.
            validateTakeawayQuestion(input.closest("[data-question]"));
        // Finish the current block or data structure.
        }
    // Finish the current block or data structure.
    });

    // Process each relevant item.
    form.addEventListener("reset", function () {
        // Apply the next step of the current operation.
        resetLuckyChest();
        // Define question for the current operation.
        for (const question of document.querySelectorAll("#takeawayForm [data-question]")) {
            // Apply the next step of the current operation.
            setTakeawayQuestionError(question, "");
        // Finish the current block or data structure.
        }
        // Choose the next step from the current state.
        if (!learningUnitState.finalScoreSaved) {
            // Apply the next step of the current operation.
            learningUnitState.takeawayAnswers = null;
            // Define report for the current operation.
            const report = document.getElementById("assessmentReport");
            // Choose the next step from the current state.
            if (report) report.textContent = "";
            // Define retryButton for the current operation.
            const retryButton = document.getElementById("retryAssessmentReport");
            // Choose the next step from the current state.
            if (retryButton) retryButton.hidden = true;
        // Finish the current block or data structure.
        }
        // Apply the next step of the current operation.
        resultPanel.classList.add("d-none");
        // Apply the next step of the current operation.
        output.innerHTML = "";
    // Finish the current block or data structure.
    });

    // Connect the event to its application handler.
    editButton.addEventListener("click", function () {
        // Apply the next step of the current operation.
        resetLuckyChest();
        // Apply the next step of the current operation.
        resultPanel.classList.add("d-none");
        // Apply the next step of the current operation.
        document.getElementById("inputAge").focus();
    // Finish the current block or data structure.
    });

    // Connect the event to its application handler.
    demoBtn?.addEventListener("click", function () {
        // Pre-fills an out-of-stock scenario (Catan: Age 12, 3 players, 60 min, Strategy)
        // so the user can immediately see full validation + out-of-stock alternative suggestion!
        // Apply the next step of the current operation.
        document.getElementById("chkAge").checked = true;
        // Apply the next step of the current operation.
        document.getElementById("chkPlayers").checked = true;
        // Apply the next step of the current operation.
        document.getElementById("chkDuration").checked = true;
        // Apply the next step of the current operation.
        document.getElementById("chkCategory").checked = true;
        // Apply the next step of the current operation.
        document.getElementById("chkBoxColor").checked = false;
        // Apply the next step of the current operation.
        document.getElementById("chkWeather").checked = false;

        // Apply the next step of the current operation.
        document.getElementById("inputAge").value = "12";
        // Apply the next step of the current operation.
        document.getElementById("inputPlayers").value = "3";
        // Apply the next step of the current operation.
        document.getElementById("dur60").checked = true;
        // Apply the next step of the current operation.
        document.getElementById("catStrategy").checked = true;

        // Apply the next step of the current operation.
        processTakeawaySubmission({ demo: true });
    // Finish the current block or data structure.
    });
// Finish the current block or data structure.
}

// Define validateTakeawayQuestion for the current operation.
function validateTakeawayQuestion(question) {
    // Define firstInput for the current operation.
    const firstInput = question.querySelector("input, textarea");
    // Define message for the current operation.
    let message = "";

    // Choose the next step from the current state.
    if (firstInput.tagName === "TEXTAREA") {
        // Choose the next step from the current state.
        if (!firstInput.value.trim()) message = question.dataset.requiredMessage;
    // Finish the current block or data structure.
    } else if (firstInput.type === "number") {
        // Choose the next step from the current state.
        if (firstInput.validity.badInput || firstInput.validity.rangeUnderflow ||
            // Apply the next step of the current operation.
            firstInput.validity.rangeOverflow || firstInput.validity.stepMismatch) {
            // Apply the next step of the current operation.
            message = `יש להזין מספר שלם בין ${firstInput.min} ל-${firstInput.max}.`;
        // Finish the current block or data structure.
        } else if (firstInput.validity.valueMissing) {
            // Apply the next step of the current operation.
            message = question.dataset.requiredMessage;
        // Finish the current block or data structure.
        }
    // Finish the current block or data structure.
    } else if (!question.querySelector("input:checked")) {
        // Apply the next step of the current operation.
        message = question.dataset.requiredMessage;
    // Finish the current block or data structure.
    }

    // Apply the next step of the current operation.
    setTakeawayQuestionError(question, message);
    // Return the result to the caller.
    return message ? firstInput : null;
// Finish the current block or data structure.
}

// Define setTakeawayQuestionError for the current operation.
function setTakeawayQuestionError(question, message) {
    // Define error for the current operation.
    const error = question.querySelector(".question-error");
    // Update readable text without interpreting HTML.
    error.textContent = message;
    // Apply the next step of the current operation.
    error.hidden = !message;

    // Define input for the current operation.
    for (const input of question.querySelectorAll("input, textarea")) {
        // Define descriptions for the current operation.
        const descriptions = (input.getAttribute("aria-describedby") || "").split(/\s+/)
            // Apply the next step of the current operation.
            .filter(id => id && id !== error.id);
        // Choose the next step from the current state.
        if (message) {
            // Update the element attribute and accessible state.
            input.setAttribute("aria-invalid", "true");
            // Apply the next step of the current operation.
            descriptions.push(error.id);
        // Finish the current block or data structure.
        } else {
            // Apply the next step of the current operation.
            input.removeAttribute("aria-invalid");
        // Finish the current block or data structure.
        }
        // Choose the next step from the current state.
        if (descriptions.length) input.setAttribute("aria-describedby", descriptions.join(" "));
        // Choose the next step from the current state.
        else input.removeAttribute("aria-describedby");
    // Finish the current block or data structure.
    }
// Finish the current block or data structure.
}

// Define readTakeawayMatch for the current operation.
function readTakeawayMatch() {
    // Define age for the current operation.
    const age = document.getElementById("inputAge");
    // Define players for the current operation.
    const players = document.getElementById("inputPlayers");
    // Define desiredDuration for the current operation.
    const desiredDuration = document.querySelector('input[name="desiredDuration"]:checked')?.value;
    // Define desiredCategory for the current operation.
    const desiredCategory = document.querySelector('input[name="desiredCategory"]:checked')?.value;
    // Choose the next step from the current state.
    if (!age.validity.valid || !players.validity.valid || !desiredDuration || !desiredCategory) return null;

    // Define ageNum for the current operation.
    const ageNum = age.valueAsNumber;
    // Define playersNum for the current operation.
    const playersNum = players.valueAsNumber;
    // Return the result to the caller.
    return {
        // Apply the next step of the current operation.
        criteria: { ageNum, playersNum, desiredDuration, desiredCategory },
        // Apply the next step of the current operation.
        matchResult: findBestMatchingGame(ageNum, playersNum, desiredDuration, desiredCategory)
    // Finish the current block or data structure.
    };
// Finish the current block or data structure.
}

// Define processTakeawaySubmission for the current operation.
function processTakeawaySubmission({ demo = false } = {}) {
    // Define match for the current operation.
    const match = readTakeawayMatch();
    // Define questions for the current operation.
    const questions = document.querySelectorAll("#takeawayForm [data-question]");
    // Define firstInvalid for the current operation.
    let firstInvalid = null;
    // Define question for the current operation.
    for (const question of questions) {
        // Choose the next step from the current state.
        if (question.disabled || question.closest("[hidden]")) continue;
        // Choose the next step from the current state.
        if (demo && question.dataset.question === "participant-fit") {
            // Apply the next step of the current operation.
            setTakeawayQuestionError(question, "");
        // Finish the current block or data structure.
        } else {
            // Define invalidInput for the current operation.
            const invalidInput = validateTakeawayQuestion(question);
            // Choose the next step from the current state.
            if (!firstInvalid && invalidInput) firstInvalid = invalidInput;
        // Finish the current block or data structure.
        }
    // Finish the current block or data structure.
    }
    // Choose the next step from the current state.
    if (firstInvalid) {
        // Apply the next step of the current operation.
        firstInvalid.closest("[data-question]").scrollIntoView({ block: "start" });
        // Apply the next step of the current operation.
        firstInvalid.focus({ preventScroll: true });
        // Return the result to the caller.
        return;
    // Finish the current block or data structure.
    }

    // Define checkedClarifications for the current operation.
    const checkedClarifications = Array.from(
        // Apply the next step of the current operation.
        document.querySelectorAll('input[name="clarifyQuestions"]:checked'),
        // Apply the next step of the current operation.
        input => input.value
    // Finish the current block or data structure.
    );
    // Apply the next step of the current operation.
    const { criteria, matchResult } = match;
    // Choose the next step from the current state.
    if (!criteria) {
        // Apply the next step of the current operation.
        renderFinderResult(null, matchResult);
        // Return the result to the caller.
        return;
    // Finish the current block or data structure.
    }
    // Apply the next step of the current operation.
    const { ageNum, playersNum, desiredDuration, desiredCategory } = criteria;

    // 3. Evaluate Question 1 (Multi-select clarification questions) for Correct / Partial / Wrong feedback
    // Define requiredCorrectKeys for the current operation.
    const requiredCorrectKeys = ["age", "players", "duration", "category"];
    // Define distractorKeys for the current operation.
    const distractorKeys = ["boxColor", "weather"];

    // Define chosenCorrectCount for the current operation.
    let chosenCorrectCount = 0;
    // Define chosenDistractorCount for the current operation.
    let chosenDistractorCount = 0;

    // Define i for the current operation.
    for (let i = 0; i < checkedClarifications.length; i++) {
        // Define val for the current operation.
        const val = checkedClarifications[i];
        // Choose the next step from the current state.
        if (requiredCorrectKeys.indexOf(val) !== -1) {
            // Apply the next step of the current operation.
            chosenCorrectCount++;
        // Finish the current block or data structure.
        } else if (distractorKeys.indexOf(val) !== -1) {
            // Apply the next step of the current operation.
            chosenDistractorCount++;
        // Finish the current block or data structure.
        }
    // Finish the current block or data structure.
    }

    // Define clarificationStatus for the current operation.
    let clarificationStatus = "correct"; // "correct" | "partial" | "wrong"
    // Define calculatedScore for the current operation.
    let calculatedScore = 100;

    // Choose the next step from the current state.
    if (chosenCorrectCount === 4 && chosenDistractorCount === 0) {
        // Apply the next step of the current operation.
        clarificationStatus = "correct";
        // Apply the next step of the current operation.
        calculatedScore = 100;
    // Finish the current block or data structure.
    } else if (chosenCorrectCount === 0 && chosenDistractorCount > 0) {
        // Apply the next step of the current operation.
        clarificationStatus = "wrong";
        // Apply the next step of the current operation.
        calculatedScore = 30;
    // Finish the current block or data structure.
    } else {
        // Apply the next step of the current operation.
        clarificationStatus = "partial";
        // Apply the next step of the current operation.
        calculatedScore = 70;
    // Finish the current block or data structure.
    }

    // Choose the next step from the current state.
    if (!demo && !learningUnitState.finalScoreSaved) {
        // Apply the next step of the current operation.
        learningUnitState.takeawayAnswers = {
            // Apply the next step of the current operation.
            clarifications: checkedClarifications,
            // Apply the next step of the current operation.
            age: ageNum,
            // Apply the next step of the current operation.
            players: playersNum,
            // Apply the next step of the current operation.
            duration: desiredDuration,
            // Apply the next step of the current operation.
            category: desiredCategory,
            // Apply the next step of the current operation.
            clarificationStatus,
            // Apply the next step of the current operation.
            score: calculatedScore,
            // Apply the next step of the current operation.
            participantFit: document.querySelector('input[name="participantFit"]:checked')?.value || null
        // Finish the current block or data structure.
        };
        // Apply the next step of the current operation.
        attemptScormInteractionReport();
    // Finish the current block or data structure.
    }

    // Apply the next step of the current operation.
    renderFinderResult(criteria, matchResult);
// Finish the current block or data structure.
}

/**
 * Searches the shelf catalog for the best match in the chosen category.
 * Later rounds exclude games already shown and search available stock only.
 */
// Define findBestMatchingGame for the current operation.
function findBestMatchingGame(ageNum, playersNum, desiredDuration, desiredCategory, excludedIds = new Set()) {
    // Define durationFits for the current operation.
    const durationFits = game => desiredDuration === "unlimited" || game.durationBucket === desiredDuration;
    // Define categoryGames for the current operation.
    const categoryGames = gamesCatalog.filter(function (g) {
        // Return the result to the caller.
        return g.category === desiredCategory && g.showOnShelf !== false &&
            // Apply the next step of the current operation.
            !excludedIds.has(g.id) && (excludedIds.size === 0 || g.inStock);
    // Finish the current block or data structure.
    });
    // Choose the next step from the current state.
    if (!categoryGames.length) return null;

    // Score each game in the requested category by how closely it matches players, age, and duration
    // Define bestGame for the current operation.
    let bestGame = categoryGames[0];
    // Define bestScore for the current operation.
    let bestScore = -1;

    // Define i for the current operation.
    for (let i = 0; i < categoryGames.length; i++) {
        // Define game for the current operation.
        const game = categoryGames[i];
        // Define score for the current operation.
        let score = 0;

        // Define playersFit for the current operation.
        const playersFit = playersNum >= game.minPlayers && playersNum <= game.maxPlayers;
        // Define ageFit for the current operation.
        const ageFit = ageNum >= game.minAge;

        // Choose the next step from the current state.
        if (playersFit) score += 4;
        // Choose the next step from the current state.
        if (ageFit) score += 3;
        // Choose the next step from the current state.
        if (durationFits(game)) score += 3;

        // Choose the next step from the current state.
        if (score > bestScore) {
            // Apply the next step of the current operation.
            bestScore = score;
            // Apply the next step of the current operation.
            bestGame = game;
        // Finish the current block or data structure.
        }
    // Finish the current block or data structure.
    }

    // Define isExactFit for the current operation.
    const isExactFit =
        // Apply the next step of the current operation.
        playersNum >= bestGame.minPlayers &&
        // Apply the next step of the current operation.
        playersNum <= bestGame.maxPlayers &&
        // Apply the next step of the current operation.
        ageNum >= bestGame.minAge &&
        // Apply the next step of the current operation.
        durationFits(bestGame);

    // Return the result to the caller.
    return buildFinderMatch(bestGame, isExactFit);
// Finish the current block or data structure.
}

// Define buildFinderMatch for the current operation.
function buildFinderMatch(bestGame, isExactFit = false) {
    // Return the result to the caller.
    return {
        // Apply the next step of the current operation.
        primaryGame: bestGame,
        // Apply the next step of the current operation.
        isExactFit: isExactFit
    // Finish the current block or data structure.
    };
// Finish the current block or data structure.
}

// Define renderFinderGameCard for the current operation.
function renderFinderGameCard(primary, fitExplanation = "", heading = "המשחק שנמצא במאגר קובייה") {
    // Define catMeta for the current operation.
    const catMeta = categoriesMeta[primary.category];
    // Define stockBadgeHtml for the current operation.
    const stockBadgeHtml = primary.inStock
        // Apply the next step of the current operation.
        ? '<span class="badge bg-success text-white px-3 py-2 rounded-pill">במלאי</span>'
        // Apply the next step of the current operation.
        : '<span class="badge bg-danger text-white px-3 py-2 rounded-pill">אזל מהמלאי</span>';
    // Return the result to the caller.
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
                <strong>נימוק ההתאמה ללקוח:</strong> ${fitExplanation}
            </p>` : ""}
        </div>
    `;
// Finish the current block or data structure.
}

// Define finderStockOptions for the current operation.
const finderStockOptions = [
    // Apply the next step of the current operation.
    { text: "וידאנו שהמשחק זמין במלאי.", correct: true },
    // Apply the next step of the current operation.
    { text: "בדקנו את ההתאמה לגיל, למספר המשתתפים, למשך המשחק ולסגנון המועדף.", correct: true },
    // Apply the next step of the current operation.
    { text: "המשחק נמצא במלאי, ולכן בחרנו בו בלי לבדוק את צורכי הלקוח.", correct: false },
    // Apply the next step of the current operation.
    { text: "יכולנו להסביר ללקוח כיצד המשחק עונה על הצרכים שלו.", correct: true },
    // Apply the next step of the current operation.
    { text: "בחרנו לפי מראה הקופסה, בלי לבדוק את פרטי המשחק.", correct: false }
// Finish the current block or data structure.
];

// Define showFinderStockQuestion for the current operation.
function showFinderStockQuestion(game) {
    // Define panel for the current operation.
    const panel = document.getElementById("finderStockQuestion");
    // Define chosenGame for the current operation.
    const chosenGame = document.getElementById("finderChosenGame");
    // Apply the next step of the current operation.
    chosenGame.innerHTML = game ? renderFinderGameCard(game, "", "המשחק שבחרתם") : "";
    // Apply the next step of the current operation.
    chosenGame.hidden = !game;
    // Apply the next step of the current operation.
    panel.hidden = !game;
    // Choose the next step from the current state.
    if (!game) {
        // Apply the next step of the current operation.
        panel.innerHTML = "";
        // Return the result to the caller.
        return;
    // Finish the current block or data structure.
    }
    // Apply the next step of the current operation.
    panel.innerHTML = `
        <div class="mt-4">
            <fieldset class="form-section-box p-3 rounded-3 mb-3" aria-labelledby="finderReasonHeading">
                <p id="finderReasonHeading" class="content-heading h5 fw-bold">5. מה גרם לכם להבין שזה המשחק המתאים ללקוח?</p>
                <p id="finderStockFitHelp" class="form-text">סמנו את כל התשובות הנכונות. אפשר לבחור יותר מתשובה אחת.</p>
                ${finderStockOptions.map((option, index) => `
                    <div class="form-check">
                        <input class="form-check-input" type="checkbox" name="finderStockFit" id="finderStockFit${index}" aria-describedby="finderStockFitHelp">
                        <label class="form-check-label" for="finderStockFit${index}">${option.text}</label>
                    </div>`).join("")}
            </fieldset>
            <button type="button" id="submitFinderStockAnswer" class="btn btn-primary custom-btn-primary">הגשת תשובה</button>
            <button type="button" id="restartFinderSearch" class="btn btn-outline-primary ms-2">חזור לחיפוש משחק</button>
            <p id="finderAlternativeFeedback" class="mt-2 mb-0" role="status"></p>
        </div>`;
    // Apply the next step of the current operation.
    panel.hidden = false;
    // Connect the event to its application handler.
    panel.querySelector("#restartFinderSearch").addEventListener("click", function () {
        // Apply the next step of the current operation.
        resetLuckyChest();
        // Apply the next step of the current operation.
        document.getElementById("takeawayResultPanel").classList.add("d-none");
        // Define input for the current operation.
        const input = document.getElementById("inputAge");
        // Apply the next step of the current operation.
        input.scrollIntoView({ block: "center", behavior: "smooth" });
        // Apply the next step of the current operation.
        input.focus({ preventScroll: true });
    // Finish the current block or data structure.
    });
    // Connect the event to its application handler.
    panel.querySelector("#submitFinderStockAnswer").addEventListener("click", function () {
        // Define choices for the current operation.
        const choices = Array.from(panel.querySelectorAll('input[name="finderStockFit"]'));
        // Define feedback for the current operation.
        const feedback = panel.querySelector("#finderAlternativeFeedback");
        // Choose the next step from the current state.
        if (!choices.some(choice => choice.checked)) {
            // Update readable text without interpreting HTML.
            feedback.textContent = "תשובה חסרה. סמנו לפחות אפשרות אחת.";
            // Apply the next step of the current operation.
            choices[0].focus();
        // Finish the current block or data structure.
        } else if (finderStockOptions.some((option, index) => choices[index].checked && !option.correct)) {
            // Update readable text without interpreting HTML.
            feedback.textContent = "לא נכון, נסו שוב";
        // Finish the current block or data structure.
        } else if (finderStockOptions.some((option, index) => option.correct && !choices[index].checked)) {
            // Update readable text without interpreting HTML.
            feedback.textContent = "תשובה חלקית. סמנו גם את האפשרויות הנכונות שחסרות.";
        // Finish the current block or data structure.
        } else {
            // Update readable text without interpreting HTML.
            feedback.textContent = "נכון מאוד! בדיקת הזמינות במלאי וההתאמה לצורכי הלקוח מאפשרת להסביר מדוע המשחק מתאים לו.";
        // Finish the current block or data structure.
        }
        // Report the multiple-response practice separately from the scored customer quiz.
        // Define selectedChoices for the current operation.
        const selectedChoices = choices.map((choice, index) => choice.checked ? "option-" + index : null).filter(Boolean);
        // Choose the next step from the current state.
        if (!selectedChoices.length) return;
        // Define session for the current operation.
        const session = window.kubiyaScorm;
        // Define api for the current operation.
        const api = window.pipwerks?.SCORM;
        // Choose the next step from the current state.
        if (!session?.connected || session.closed || session.mode !== "normal" || !api) return;
        // Apply the next step of the current operation.
        try {
            // Define correctChoices for the current operation.
            const correctChoices = finderStockOptions.map((option, index) => option.correct ? "option-" + index : null).filter(Boolean);
            // Apply the next step of the current operation.
            writeScormInteractions(api, [{id: "kubiya.finder.reason", type: "choice", response: selectedChoices.join(","),
                // Apply the next step of the current operation.
                correct: correctChoices.join(","), result: selectedChoices.join(",") === correctChoices.join(",") ? "correct" : "wrong"}], learningUnitState.interactionIndices);
            // Choose the next step from the current state.
            if (api.save() !== true) throw new Error("Practice report commit failed");
            // Apply the next step of the current operation.
            window.kubiyaProgress?.save();
        // Finish the current block or data structure.
        } catch (error) {
            // Apply the next step of the current operation.
            console.warn("Multiple-response practice report failed:", error);
            // Update readable text without interpreting HTML.
            feedback.textContent += " התשובה נבדקה, אך הדיווח למערכת לא נשמר. אפשר להגיש שוב.";
        // Finish the current block or data structure.
        }
    // Finish the current block or data structure.
    });
// Finish the current block or data structure.
}

// Define renderFinderResult for the current operation.
async function renderFinderResult(criteria, matchResult, shownIds = new Set()) {
    // Apply the next step of the current operation.
    resetLuckyChest();
    // Define revealSequence for the current operation.
    const revealSequence = finderRevealSequence;
    // Define chest for the current operation.
    const chest = document.getElementById("finderLuckyChest");
    // Define status for the current operation.
    const status = document.getElementById("luckyChestStatus");
    // Define submitButton for the current operation.
    const submitButton = document.getElementById("findGameBtn");
    // Apply the next step of the current operation.
    document.getElementById("takeawayResultPanel").classList.add("d-none");
    // Apply the next step of the current operation.
    submitButton.disabled = true;
    // Apply the next step of the current operation.
    chest.classList.add("is-searching");
    // Update the element attribute and accessible state.
    chest.setAttribute("aria-busy", "true");
    // Update readable text without interpreting HTML.
    status.textContent = "מחפשים משחק מתאים במאגר…";
    // Define loadingGames for the current operation.
    const loadingGames = gamesCatalog.filter(game => game.showOnShelf !== false &&
        // Apply the next step of the current operation.
        (!criteria || game.category === criteria.desiredCategory));
    // Define loadingIndex for the current operation.
    let loadingIndex = 0;
    // Define showLoadingGame for the current operation.
    const showLoadingGame = () => {
        // Choose the next step from the current state.
        if (!loadingGames.length) return;
        // Define game for the current operation.
        const game = loadingGames[loadingIndex++ % loadingGames.length];
        // Apply the next step of the current operation.
        document.getElementById("finderLoadingGame").innerHTML = renderGameImage(game, "finder-loading-cover", "");
    // Finish the current block or data structure.
    };
    // Apply the next step of the current operation.
    showLoadingGame();
    // Apply the next step of the current operation.
    finderLoadingTimer = setInterval(showLoadingGame, 400);
    // Choose the next step from the current state.
    if (!window.matchMedia("(max-width:767.98px)").matches) {
        // Apply the next step of the current operation.
        chest.scrollIntoView({ block: "nearest", behavior: "smooth" });
    // Finish the current block or data structure.
    }

    // The local catalog match is already resolved; allow a short anticipation
    // before revealing it. A newer search, edit or reset cancels this reveal.
    // Apply the next step of the current operation.
    await new Promise(resolve => setTimeout(resolve, 1400));
    // Choose the next step from the current state.
    if (revealSequence !== finderRevealSequence) return;
    // Apply the next step of the current operation.
    clearInterval(finderLoadingTimer);
    // Apply the next step of the current operation.
    finderLoadingTimer = null;
    // Apply the next step of the current operation.
    document.getElementById("finderLoadingGame").innerHTML = "";
    // Apply the next step of the current operation.
    chest.classList.remove("is-searching");
    // Choose the next step from the current state.
    if (!matchResult?.primaryGame) {
        // Update the element attribute and accessible state.
        chest.setAttribute("aria-busy", "false");
        // Update readable text without interpreting HTML.
        status.textContent = "לא נמצא משחק מתאים. נסו לשנות את פרטי החיפוש.";
        // Apply the next step of the current operation.
        submitButton.disabled = false;
        // Update readable text without interpreting HTML.
        document.getElementById("findGameBtnLabel").textContent = "מציאת המשחק";
        // Return the result to the caller.
        return;
    // Finish the current block or data structure.
    }
    // Apply the next step of the current operation.
    chest.classList.add("is-open");
    // Update the element attribute and accessible state.
    chest.setAttribute("aria-busy", "false");
    // Apply the next step of the current operation.
    submitButton.disabled = false;
    // Update readable text without interpreting HTML.
    document.getElementById("findGameBtnLabel").textContent = "מציאת המשחק";
    // Update readable text without interpreting HTML.
    status.textContent = "";
    // Define output for the current operation.
    const output = document.getElementById("finderDynamicOutput");

    // Define primary for the current operation.
    const primary = matchResult.primaryGame;
    // Define catMeta for the current operation.
    const catMeta = categoriesMeta[primary.category];

    // Define timeExplanation for the current operation.
    const timeExplanation = criteria?.desiredDuration === "unlimited"
        // Apply the next step of the current operation.
        ? " לא הוגדרה מגבלת זמן."
        // Apply the next step of the current operation.
        : " המשחק מתאים גם למסגרת הזמן המבוקשת.";
    // Define fitExplanation for the current operation.
    const fitExplanation = !criteria ? "" : matchResult.isExactFit
        // Apply the next step of the current operation.
        ? `התאמה מלאה! המשחק מתאים לגיל ${criteria.ageNum} (דירוג +${primary.minAge}) ול-${criteria.playersNum} משתתפים (טווח ${formatPlayerRange(primary)}).${timeExplanation}`
        // Apply the next step of the current operation.
        : `זהו המשחק הקרוב ביותר בקטגוריית ${catMeta.shortName} לנתונים שהזנתם. שימו לב על הקופסה שנתוני המשחק: משתתפים ${formatPlayerRange(primary)}, גיל +${primary.minAge} ומשך ${primary.durationMinutes} דקות.`;

    // Define seen for the current operation.
    const seen = new Set(shownIds);
    // Apply the next step of the current operation.
    seen.add(primary.id);
    // Define nextResult for the current operation.
    const nextResult = findBestMatchingGame(
        // Apply the next step of the current operation.
        criteria?.ageNum ?? primary.minAge,
        // Apply the next step of the current operation.
        criteria?.playersNum ?? primary.minPlayers,
        // Apply the next step of the current operation.
        criteria?.desiredDuration ?? primary.durationBucket,
        // Apply the next step of the current operation.
        criteria?.desiredCategory ?? primary.category,
        // Apply the next step of the current operation.
        seen
    // Finish the current block or data structure.
    );
    // Apply the next step of the current operation.
    output.innerHTML = renderFinderGameCard(primary, fitExplanation);
    // Define decision for the current operation.
    const decision = document.getElementById("finderDecisionOutput");
    // Apply the next step of the current operation.
    decision.innerHTML = `
        <div class="finder-round-actions">
            <p class="fw-bold">${primary.inStock ? "המשחק הזה מתאים לכם?" : "המשחק לא במלאי - חפש משחק אחר"}</p>
            <div class="d-flex flex-wrap gap-2">
                ${primary.inStock ? '<button type="button" id="acceptFinderGame" class="btn btn-primary custom-btn-primary">כן, זה המשחק שלנו!</button>' : ""}
                <button type="button" id="rerollFinderGame" data-out-of-stock="${!primary.inStock}" class="btn btn-outline-primary" ${nextResult ? "" : "disabled"}>${primary.inStock ? "לא מתאים, סיבוב נוסף" : "חפש משחק אחר"}</button>
            </div>
            <p id="finderRoundFeedback" class="mt-2 mb-0" role="status">${nextResult ? "" : "ראיתם את כל המשחקים הזמינים בקטגוריה. חזרו לטופס ושנו את ההעדפות לסיבוב חדש."}</p>
        </div>
    `;
    // Connect the event to its application handler.
    decision.querySelector("#acceptFinderGame")?.addEventListener("click", function () {
        // Apply the next step of the current operation.
        document.getElementById("finderDecisionPanel").hidden = true;
        // Apply the next step of the current operation.
        showFinderStockQuestion(primary);
        // Apply the next step of the current operation.
        document.getElementById("takeawayResultPanel").classList.add("d-none");
        // Define question for the current operation.
        const question = document.getElementById("finderStockQuestion");
        // Apply the next step of the current operation.
        question.scrollIntoView({ block: "nearest", behavior: "smooth" });
        // Apply the next step of the current operation.
        question.focus({ preventScroll: true });
    // Finish the current block or data structure.
    });
    // Connect the event to its application handler.
    decision.querySelector("#rerollFinderGame").addEventListener("click", function () {
        // Choose the next step from the current state.
        if (!nextResult) return;
        // Apply the next step of the current operation.
        this.disabled = true;
        // Apply the next step of the current operation.
        renderFinderResult(criteria, nextResult, seen);
    // Finish the current block or data structure.
    });
    // Apply the next step of the current operation.
    document.getElementById("finderDecisionPanel").hidden = false;
    // Apply the next step of the current operation.
    document.getElementById("takeawayResultPanel").classList.remove("d-none");
    // Define editButton for the current operation.
    const editButton = document.getElementById("editFinderBtn");
    // Apply the next step of the current operation.
    editButton.classList.remove("d-none");
    // Choose the next step from the current state.
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        // Apply the next step of the current operation.
        output.animate([
            // Apply the next step of the current operation.
            { opacity: 0, transform: "translateY(1rem)" },
            // Apply the next step of the current operation.
            { opacity: 1, transform: "translateY(0)" }
        // Finish the current block or data structure.
        ], { duration: 350, easing: "ease-out" });
    // Finish the current block or data structure.
    }
    // Apply the next step of the current operation.
    output.focus({ preventScroll: true });
// Finish the current block or data structure.
}

// ============================================================================
// SCORM 1.2 - Milestone 3: detailed interactions and final score/status
// ============================================================================
// Define attemptScormInteractionReport for the current operation.
function attemptScormInteractionReport() {
    // Define state for the current operation.
    const state = learningUnitState;
    // Define answer for the current operation.
    const answer = state.simulationSummary;
    // Choose the next step from the current state.
    if (state.finalScoreSaved || !state.simulationFinished || !answer) return;
    // Choose the next step from the current state.
    if (simulationScenarios.some(scenario => !state.simulationAnswers[scenario.id])) return;

    // Define rows for the current operation.
    const rows = simulationScenarios.map(function (scenario, i) {
        // Define chosen for the current operation.
        const chosen = state.simulationAnswers[scenario.id];
        // Define correct for the current operation.
        const correct = scenario.options.find(option => option.isCorrect).gameId;
        // Return the result to the caller.
        return {
            // Apply the next step of the current operation.
            id: "kubiya.sim." + (i + 1), type: "choice", response: chosen,
            // Apply the next step of the current operation.
            correct, result: chosen === correct ? "correct" : "wrong"
        // Finish the current block or data structure.
        };
    // Finish the current block or data structure.
    });
    // Define finalScore for the current operation.
    const finalScore = calculateSimulationScore(state.simulationAnswers, answer);
    // Define requiredAnswerProvided for the current operation.
    const requiredAnswerProvided = answer.participantFit === "search";
    // Define lessonStatus for the current operation.
    const lessonStatus = finalScore >= PASSING_SCORE && requiredAnswerProvided ? "passed" : "failed";
    // Define failureReason for the current operation.
    const failureReason = requiredAnswerProvided ? "" : "טעות בשאלת התאמת מספר המשתתפים";

    // Define report for the current operation.
    const report = document.getElementById("assessmentReport");
    // Define retryButton for the current operation.
    const retryButton = document.getElementById("retryAssessmentReport");
    // Apply the next step of the current operation.
    retryButton.hidden = true;

    // Define session for the current operation.
    const session = window.kubiyaScorm;
    // Define api for the current operation.
    const api = window.pipwerks && window.pipwerks.SCORM;
    // Choose the next step from the current state.
    if (!session || !session.connected || session.closed || session.mode !== "normal" || !api) {
        // Update readable text without interpreting HTML.
        report.textContent = "התוצאה מוצגת לתרגול בלבד.";
        // Return the result to the caller.
        return;
    // Finish the current block or data structure.
    }

    // Apply the next step of the current operation.
    rows.push({id: "kubiya.takeaway.participant-fit", type: "choice", response: answer.participantFit,
        // Apply the next step of the current operation.
        correct: "search", result: requiredAnswerProvided ? "correct" : "wrong"});


    // Apply the next step of the current operation.
    try {
        // Apply the next step of the current operation.
        writeScormInteractions(api, rows, state.interactionIndices);

        // The SCO decides pass/fail. A manifest mastery score could override the required question.
        // Define finalFields for the current operation.
        const finalFields = [
            // Apply the next step of the current operation.
            ["cmi.core.score.min", "0"],
            // Apply the next step of the current operation.
            ["cmi.core.score.max", "100"],
            // Apply the next step of the current operation.
            ["cmi.core.score.raw", String(finalScore)],
            // Apply the next step of the current operation.
            ["cmi.core.lesson_status", lessonStatus],
            // Apply the next step of the current operation.
            ["cmi.core.exit", "logout"]
        // Finish the current block or data structure.
        ];
        // Apply the next step of the current operation.
        finalFields.unshift(["cmi.comments", failureReason]);
        // Process each relevant item.
        for (const [name, value] of finalFields) {
            // Choose the next step from the current state.
            if (api.set(name, value) !== true) throw new Error("SCORM write failed: " + name);
        // Finish the current block or data structure.
        }
        // Choose the next step from the current state.
        if (api.save() !== true) throw new Error("SCORM commit failed");

        // Apply the next step of the current operation.
        state.finalScoreSaved = true;
        // Update readable text without interpreting HTML.
        report.textContent = "התוצאה נשמרה במודל.";
    // Finish the current block or data structure.
    } catch (error) {
        // Apply the next step of the current operation.
        console.warn(error);
        // Update readable text without interpreting HTML.
        report.textContent = "השמירה במודל נכשלה. אפשר לנסות לשלוח שוב.";
        // Apply the next step of the current operation.
        retryButton.hidden = false;
    // Finish the current block or data structure.
    }
// Finish the current block or data structure.
}

// Define writeScormInteractions for the current operation.
function writeScormInteractions(api, rows, indices) {
    // Define rawCount for the current operation.
    const rawCount = api.get("cmi.interactions._count");
    // Define count for the current operation.
    const count = Number(rawCount);
    // Choose the next step from the current state.
    if (rawCount === "" || !Number.isInteger(count) || count < 0) {
        // Apply the next step of the current operation.
        throw new Error("SCORM interaction count unavailable");
    // Finish the current block or data structure.
    }

    // Reuse indices restored from suspend_data; SCORM 1.2 IDs are write-only.
    // Define nextIndex for the current operation.
    let nextIndex = count;
    // Define row for the current operation.
    for (const row of rows) {
        // Define index for the current operation.
        const index = indices.has(row.id) ? indices.get(row.id) : nextIndex++;
        // Apply the next step of the current operation.
        nextIndex = Math.max(nextIndex, index + 1);
        // Define base for the current operation.
        const base = "cmi.interactions." + index + ".";
        // Define fields for the current operation.
        const fields = [["id", row.id], ["type", row.type],
            // Apply the next step of the current operation.
            ["student_response", row.response.slice(0, 255)], ["result", row.result]];
        // Choose the next step from the current state.
        if (row.correct) fields.splice(2, 0, ["correct_responses.0.pattern", row.correct]);
        // Process each relevant item.
        for (const [name, value] of fields) {
            // Choose the next step from the current state.
            if (api.set(base + name, value) !== true) throw new Error("SCORM write failed: " + base + name);
            // Choose the next step from the current state.
            if (name === "id") indices.set(row.id, index);
        // Finish the current block or data structure.
        }
    // Finish the current block or data structure.
    }
// Finish the current block or data structure.
}
