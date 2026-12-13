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
const categoriesMeta = {
    cooperative: {
        id: "cooperative",
        title: "משחקים קואופרטיביים",
        shortName: "קואופרטיביים",
        explanation: "משחקים שיתופיים שבהם המשתתפים פועלים יחד להשגת מטרה משותפת, ומנצחים או מפסידים כקבוצה.\nמתאימים ללקוחות שנהנים מעבודת צוות, מהתייעצות ומשיתוף פעולה.",
        themeClass: "theme-cooperative",
        bannerColorClass: "banner-green"
    },
    strategy: {
        id: "strategy",
        title: "משחקי אסטרטגיה",
        shortName: "אסטרטגיה",
        explanation: "משחקים שבהם מתכננים מהלכים מראש, מנהלים משאבים ומקבלים החלטות בהתאם להתפתחות המשחק.\nמתאימים ללקוחות שנהנים מתכנון, משקילת אפשרויות ומחשיבה כמה צעדים קדימה.",
        themeClass: "theme-strategy",
        bannerColorClass: "banner-purple"
    },
    speed: {
        id: "speed",
        title: "משחקי זריזות",
        shortName: "זריזות",
        explanation: "משחקים המבוססים על זיהוי מהיר, תשומת לב ותגובה בזמן.\nמתאימים ללקוחות שמחפשים חוויית משחק קצבית, דינמית ומלאת אקשן.",
        themeClass: "theme-speed",
        bannerColorClass: "banner-orange"
    },
    thinking: {
        id: "thinking",
        title: "משחקי חשיבה",
        shortName: "חשיבה",
        explanation: "משחקים המשלבים היגיון, זיכרון וזיהוי דפוסים לצורך פתרון אתגרים.\nמתאימים ללקוחות שנהנים מחידות, מהסקת מסקנות ומפתרון בעיות.",
        themeClass: "theme-thinking",
        bannerColorClass: "banner-blue"
    }
};

/**
 * Returns the box-art URL of a game.
 * @param {Object} game - Game object from gamesCatalog.
 * @returns {string} Image URL.
 */
function getGameImage(game) {
    if (game.imageUrl) return game.imageUrl;
    const fileName = game.imageFile || game.id + ".png";
    return `assets/images/games/${fileName}?v=20261114-4`;
}

function renderGameImage(game, className, alt = "", lazy = false) {
    const fallback = game.imageUrl ? " data-box-photo" : "";
    const loading = lazy ? ' loading="lazy"' : "";
    return `<img src="${getGameImage(game)}" alt="${alt}" class="${className}"${fallback}${loading}>`;
}

function renderShelfGameImage(game, lazy = false, square = false) {
    const { shelfFront } = game;
    if (!shelfFront) {
        return `<div class="flip-card-img-wrapper">${renderGameImage(game, "flip-card-img", game.name, lazy)}</div>`;
    }

    const loading = lazy ? ' loading="lazy"' : "";
    return `
        <div class="flip-card-img-wrapper">
            <svg class="flip-card-img" viewBox="0 0 230 230" role="img" aria-label="${game.name}">
                <foreignObject width="230" height="230">
                    <img src="${getGameImage(game)}" class="shelf-front-source shelf-front-${game.id}${square ? "-square" : ""}" alt=""${loading}>
                </foreignObject>
            </svg>
        </div>
    `;
}

function formatPlayerRange(game) {
    return game.maxPlayers === Infinity ? `${game.minPlayers} ומעלה` :
        game.minPlayers === game.maxPlayers ? String(game.minPlayers) : `${game.minPlayers}-${game.maxPlayers}`;
}

/**
 * Store catalog and games used by the simulation.
 * Used across Section 2 (On the Shelves), Section 4 (Simulation), and Section 5 (Takeaway Finder).
 */
const gamesCatalog = [
    // Cooperative games
    {
        id: "coop-minecraft",
        name: "מיינקראפט",
        category: "cooperative",
        imageFile: "coop-minecraft-cover.jpg",
        shelfFront: { aspect: 1.001, corners: [[0, 10], [227, 10], [227, 228], [0, 228]] },
        minPlayers: 2,
        maxPlayers: 4,
        minAge: 7,
        durationMinutes: 25,
        durationBucket: "30",
        description: "אוספים משאבים ובונים מבנים יחד כדי להגן על הכפר מפני הפושטים.",
        inStock: true,
        alternativeId: "coop-mysterium"
    },
    {
        id: "coop-dinosaur-escape",
        name: "בריחת הדינוזאורים",
        category: "cooperative",
        imageFile: "dinosaourescape_update.png",
        minPlayers: 2,
        maxPlayers: 4,
        minAge: 4,
        durationMinutes: 10,
        durationBucket: "15",
        description: "זוכרים איפה מסתתרים הדינוזאורים ומחלצים את כולם לפני שהר הגעש מתפרץ.",
        inStock: true,
        alternativeId: "coop-hoot-owl-hoot"
    },
    {
        id: "coop-mysterium",
        name: "מיסטריום",
        category: "cooperative",
        imageFile: "coop-mysterium-cover.jpg",
        shelfFront: { aspect: 1.0, corners: [[5, 5], [225, 5], [225, 225], [5, 225]] },
        minPlayers: 2,
        maxPlayers: 7,
        minAge: 10,
        durationMinutes: 42,
        durationBucket: "60",
        description: "אחד המשתתפים מגלם רוח ושולח חזיונות. האחרים מפענחים יחד את הרמזים כדי לפתור תעלומה.",
        inStock: true,
        alternativeId: "coop-sherlock"
    },
    {
        id: "coop-hoot-owl-hoot",
        name: "ינשופים, הביתה!",
        category: "cooperative",
        imageFile: "hothowl_update.png",
        minPlayers: 2,
        maxPlayers: 4,
        minAge: 4,
        durationMinutes: 15,
        durationBucket: "15",
        description: "משתמשים בקלפי צבע כדי לעזור לכל הינשופים לחזור לקן לפני הזריחה.",
        inStock: true,
        alternativeId: "coop-dinosaur-escape"
    },
    {
        id: "coop-sherlock",
        name: "שרלוק הולמס",
        category: "cooperative",
        imageFile: "sherlock-front.png",
        minPlayers: 1,
        maxPlayers: 8,
        minAge: 14,
        durationMinutes: 90,
        durationBucket: "60+",
        description: "עוברים יחד על עיתונים, מפות ועדויות מלונדון ומנסים לפתור את התעלומה לפני שמשווים את המסקנות לאלה של הולמס.",
        inStock: true,
        alternativeId: "coop-mysterium"
    },
    {
        id: "coop-magic-maze",
        showOnShelf: false,
        name: "מבוך הקסם",
        category: "cooperative",
        minPlayers: 2,
        maxPlayers: 8,
        minAge: 8,
        durationMinutes: 15,
        durationBucket: "15",
        description: "קואופרטיבי בדממה מוחלטת ומול שעון חול! כל שחקן מזיז את הגיבורים רק לכיוון אחד.",
        accent: "#1E7E48",
        inStock: true,
        alternativeId: "coop-minecraft"
    },

    // Strategy games
    {
        id: "strat-catan",
        name: "קטאן",
        category: "strategy",
        imageFile: "strat-catan-toysrus.jpg",
        shelfFront: { aspect: 0.796, corners: [[1, 1], [197, 6], [195, 228], [13, 191]] },
        minPlayers: 3,
        maxPlayers: 4,
        minAge: 10,
        durationMinutes: 60,
        durationBucket: "60",
        description: "משחק האסטרטגיה האייקוני של סחר במשאבים, סלילת דרכים ובניית מושבות וערים על האי קטאן.",
        accent: "#6D28D9",
        inStock: false, // Out of stock to demonstrate an alternative
        alternativeId: "strat-taki"
    },
    {
        id: "strat-falafel",
        name: "מלך הפלאפל",
        category: "strategy",
        imageFile: "strat-falafel-front.png",
        minPlayers: 2,
        maxPlayers: 6,
        minAge: 5,
        durationMinutes: 15,
        durationBucket: "15",
        description: "אוספים מרכיבים למנת פלאפל ומחליטים בכל תור אם להמשיך למשוך קלפים או לעצור. משך סיבוב משוער.",
        inStock: true,
        alternativeId: "strat-checkers"
    },
    {
        id: "strat-taki",
        name: "טאקי",
        category: "strategy",
        imageFile: "taki-upload.png",
        shelfFront: { aspect: 0.778, corners: [[10, 7], [220, 7], [220, 225], [10, 225]] },
        minPlayers: 2,
        maxPlayers: 10,
        minAge: 6,
        durationMinutes: 20,
        durationBucket: "30",
        description: "מתאימים קלף לפי צבע או מספר ומשתמשים בקלפי פעולה כדי להיפטר ראשונים מכל הקלפים.",
        inStock: true,
        alternativeId: "strat-checkers"
    },
    {
        id: "strat-checkers",
        name: "דמקה",
        category: "strategy",
        imageFile: "checkers-upload.png",
        shelfFront: { aspect: 0.992, corners: [[0, 0], [230, 0], [230, 230], [0, 230]] },
        minPlayers: 2,
        maxPlayers: 2,
        minAge: 6,
        durationMinutes: 15,
        durationBucket: "15",
        description: "מזיזים כלים באלכסון, לוכדים את כלי היריב והופכים כלי למלך כשהוא מגיע לקצה הלוח. זמן משחק משוער.",
        inStock: true,
        alternativeId: "strat-taki"
    },
    {
        id: "strat-monopoly",
        name: "מונופול",
        category: "strategy",
        imageFile: "strat-monopoly-toysrus.jpg",
        shelfFront: { aspect: 1.344, corners: [[14, 50], [202, 45], [202, 189], [15, 185]] },
        minPlayers: 2,
        maxPlayers: 6,
        minAge: 8,
        durationMinutes: 120,
        durationBucket: "60+",
        description: "קונים נכסים, סוחרים עם שחקנים אחרים ובונים בתים ומלונות כדי לגבות דמי שכירות.",
        accent: "#6D28D9",
        inStock: true,
        alternativeId: "strat-taki"
    },
    {
        id: "strat-ticket",
        showOnShelf: false,
        name: "טיקט טו רייד אירופה",
        category: "strategy",
        minPlayers: 2,
        maxPlayers: 5,
        minAge: 8,
        durationMinutes: 60,
        durationBucket: "60",
        description: "תכנון נתיבי רכבות אסטרטגיים בין ערי אירופה, השלמת כרטיסי יעד וחסימת מסילות של היריבים.",
        accent: "#6D28D9",
        inStock: true,
        alternativeId: "strat-falafel"
    },
    {
        id: "strat-uno",
        showOnShelf: false,
        name: "אונו",
        category: "strategy",
        imageUrl: "https://images.mattel.net/image/upload/w_480,f_auto,c_scale/shop-us-prod/files/k33zfqfgrq9bwdfuxu7k.png",
        minPlayers: 2,
        maxPlayers: 10,
        minAge: 7,
        durationMinutes: 30,
        durationBucket: "30",
        description: "מתאימים קלפים לפי צבע או מספר ומשתמשים בקלפי פעולה כדי להיפטר ראשונים מכל הקלפים שביד.",
        accent: "#6D28D9",
        inStock: true,
        alternativeId: "strat-taki"
    },
    {
        id: "strat-monopoly-deal",
        showOnShelf: false,
        name: "מונופול דיל",
        category: "strategy",
        imageFile: "monopoly-deal-box.jpg",
        minPlayers: 2,
        maxPlayers: 4,
        minAge: 8,
        durationMinutes: 15,
        durationBucket: "15",
        description: "משחק קלפים שבו אוספים סדרות של נכסים ומשתמשים בקלפי פעולה. הראשון שמשלים שלוש סדרות שונות מנצח.",
        accent: "#6D28D9",
        inStock: true,
        alternativeId: "strat-falafel"
    },

    // Speed and agility games
    {
        id: "speed-eretz-ir",
        name: "ארץ עיר",
        category: "speed",
        imageFile: "speed-eretz-ir-toysrus.jpg",
        shelfFront: { aspect: 0.718, corners: [[27, 4], [177, 17], [177, 229], [28, 211]] },
        minPlayers: 2,
        maxPlayers: 6,
        minAge: 9,
        durationMinutes: 15,
        durationBucket: "15",
        description: "חושפים אות וממהרים למצוא מילה שמתחילה בה ומתאימה לאחת הקטגוריות שעל השולחן.",
        inStock: true,
        alternativeId: "speed-piccolo"
    },
    {
        id: "speed-jungle",
        name: "ג׳ונגל ספיד",
        category: "speed",
        imageFile: "jungle-upload.png",
        shelfFront: { aspect: 1.0, corners: [[0, 0], [230, 0], [230, 230], [0, 230]] },
        minPlayers: 2,
        maxPlayers: 8,
        minAge: 7,
        durationMinutes: 15,
        durationBucket: "15",
        description: "כששני קלפים עם צורה זהה נפתחים - הראשון שחוטף את הטוטם ממרכז השולחן מנצח בסיבוב!",
        accent: "#A85520",
        inStock: false, // Out of stock to demonstrate an alternative
        alternativeId: "speed-piccolo"
    },
    {
        id: "speed-alias",
        name: "אליאס",
        category: "speed",
        imageFile: "speed-alias-front.png",
        shelfFront: { aspect: 1.009, corners: [[33, 37], [201, 37], [198, 201], [35, 201]] },
        minPlayers: 4,
        maxPlayers: Infinity,
        minAge: 10,
        durationMinutes: 30,
        durationBucket: "30",
        description: "מסבירים לחברי הקבוצה כמה שיותר מילים לפני שהזמן נגמר, בלי לומר את המילים עצמן.",
        inStock: true,
        alternativeId: "speed-piccolo"
    },
    {
        id: "speed-twister",
        name: "פלונטר",
        category: "speed",
        imageFile: "speed-twister-toysrus.jpg",
        shelfFront: { aspect: 0.929, corners: [[26, 30], [194, 24], [194, 210], [26, 206]] },
        minPlayers: 2,
        maxPlayers: 4,
        minAge: 6,
        durationMinutes: 15,
        durationBucket: "15",
        description: "מניחים ידיים ורגליים על העיגולים לפי המחוג ומנסים להישאר יציבים. זמן משחק משוער.",
        inStock: true,
        alternativeId: "speed-piccolo"
    },
    {
        id: "speed-piccolo",
        name: "פיקולו",
        category: "speed",
        imageFile: "piccolo-upload.png",
        shelfFront: { aspect: 0.745, corners: [[20, 16], [208, 16], [208, 225], [20, 225]] },
        minPlayers: 2,
        maxPlayers: 5,
        minAge: 6,
        durationMinutes: 15,
        durationBucket: "15",
        description: "פותחים קלפים בתור וממהרים לצלצל בפעמון כשסך הפירות מאותו סוג הוא בדיוק חמישה.",
        inStock: true,
        alternativeId: "speed-twister"
    },
    {
        id: "speed-dobble",
        name: "דאבל",
        showOnShelf: false,
        category: "speed",
        imageFile: "speed-dobble-toysrus.jpg",
        minPlayers: 2,
        maxPlayers: 8,
        minAge: 6,
        durationMinutes: 15,
        durationBucket: "15",
        description: "מחפשים את הסמל היחיד שמופיע על שני הקלפים. מי שמזהה אותו ראשון ומכריז עליו זוכה בסיבוב.",
        inStock: true,
        alternativeId: "speed-alias"
    },

    // Thinking games
    {
        id: "think-hat-hatul",
        name: "חתחתול",
        category: "thinking",
        imageFile: "think-hat-hatul-toysrus.jpg",
        shelfFront: { aspect: 0.759, corners: [[23, 14], [177, 5], [177, 224], [22, 204]] },
        minPlayers: 2,
        maxPlayers: 6,
        minAge: 6,
        durationMinutes: 15,
        durationBucket: "15",
        description: "משחק קלפים שמשלב זיכרון ובחירה. מנסים לזכור אילו קלפים מסתתרים לפנינו ולהחליף אותם כדי לסיים עם כמה שפחות נקודות.",
        accent: "#3B4CCA",
        inStock: true,
        alternativeId: "think-rummikub"
    },
    {
        id: "think-codenames",
        name: "שם קוד",
        category: "thinking",
        imageFile: "codenames-front.png",
        minPlayers: 2,
        maxPlayers: 8,
        minAge: 10,
        durationMinutes: 30,
        durationBucket: "30",
        description: "משחק אסוציאציות והיקשים לוגיים בין שתי קבוצות מרגלים שמנסות לפצח אילו מילים שייכות לסוכנים שלהן.",
        accent: "#3B4CCA",
        inStock: true,
        alternativeId: "think-domino"
    },
    {
        id: "think-clue",
        name: "הרמז",
        category: "thinking",
        imageFile: "think-clue-toysrus.jpg",
        shelfFront: { aspect: 1.473, corners: [[27, 33], [205, 34], [205, 200], [27, 199]] },
        minPlayers: 2,
        maxPlayers: 6,
        minAge: 8,
        durationMinutes: 20,
        durationBucket: "30",
        description: "אוספים רמזים ופוסלים אפשרויות כדי לגלות מי ביצע את הפשע, באיזה חדר ובאיזה כלי.",
        accent: "#3B4CCA",
        inStock: true,
        alternativeId: "think-codenames"
    },
    {
        id: "think-domino",
        name: "דומינו",
        category: "thinking",
        imageFile: "domino-front.png",
        minPlayers: 2,
        maxPlayers: 4,
        minAge: 6,
        durationMinutes: 15,
        durationBucket: "15",
        description: "מחברים אבנים לפי מספר הנקודות בקצוות ומנסים להיפטר מכל האבנים לפני שאר המשתתפים.",
        inStock: true,
        alternativeId: "think-codenames"
    },
    {
        id: "think-rummikub",
        name: "רמיקוב",
        category: "thinking",
        imageFile: "rummikub-update.png",
        minPlayers: 2,
        maxPlayers: 4,
        minAge: 7,
        durationMinutes: 60,
        durationBucket: "60",
        description: "משחק המספרים והסדרות הישראלי המצליח בעולם - תמרון לוגי של אריחים על השולחן עד שהלוח מתרוקן.",
        accent: "#3B4CCA",
        inStock: true,
        alternativeId: "think-hat-hatul"
    }
];

// ============================================================================
// 2. HOTSPOT DATA (Section 3: The Secret on the Box)
// ============================================================================

const hotspotData = {
    "players": {
        "title": "כמות משתתפים",
        "definition": "בהוראות המשחק מופיע טווח משתתפים מוגדר, החל ממשחקים המיועדים לשחקן יחיד או לזוג ועד למשחקים המתאימים לקבוצות גדולות. חשוב לברר עם הלקוח כמה אנשים צפויים להשתתף במשחק, מכיוון שמספר המשתתפים משפיע על הדינמיקה וחוויית המשחק.",
        "example": "מונופול דיל מיועד ל-2-4 משתתפים. במשחק הכולל ארבעה חיילים, לכל שחקן נדרש חייל משלו כדי להתקדם על הלוח."
    },
    "duration": {
        "title": "זמן המשחק",
        "definition": "זמן המשחק מציין את משך הזמן המשוער הנדרש להשלמת משחק אחד. חשוב לברר עם הלקוח כמה זמן הוא רוצה לשחק מכיוון שישנם משחקים קצרים המתאימים לרוב לילדים הידועים בקושי להתרכז לאורך הזמן, לעומת משחקים ארוכים יותר הדורשים יותר ריכוז.",
        "example": "מונופול דיל נמשך כ-15 דקות. כשיש ללקוחות חצי שעה, נשאר זמן גם להסבר הכללים או לסבב נוסף."
    },
    "age": {
        "title": "גיל מומלץ",
        "definition": "גיל המשתתפים מציין את טווח הגילים או את הגיל המינימלי המומלץ למשחק. חשוב לברר עם הלקוח מה גיל המשתתפים, מכיוון שמשחקים שונים דורשים יכולות חשיבה, הבנה ומיומנויות. גיל המשתתפים הוא אחד הקריטריונים המרכזיים בהתאמת המשחק ללקוח הרלוונטי ברמת קושי המתאימה ליכולות המשתתפים.",
        "example": "מונופול דיל מומלץ מגיל 8. למשפחה שבה ילד בן 6 נחפש משחק שמומלץ לגילו, גם אם שאר המשתתפים מבוגרים יותר."
    }
};

// ============================================================================
// 3. CLIENT SIMULATION SCENARIOS (Section 4: Matching Screenshot & Catalog)
// ============================================================================

/**
 * 5 Interactive customer scenarios.
 * Every option links to a game on the shelf in Section 2 ("על המדפים").
 */
const simulationScenarios = [
    {
        "id": "scenario-friends-17",
        "customerQuote": "\"אנחנו 5 חברים בני 17, מחפשים משחק לערב שלא ייקח יותר מרבע שעה.\"",
        "mobileQuote": "אנחנו 5 בני 17. מחפשים משחק לערב עד רבע שעה.",
        "options": [
            {
                "gameId": "think-domino",
                "isCorrect": false,
                "feedbackBody": "דומינו מתאים לעד ארבעה משתתפים, והקבוצה מונה חמישה."
            },
            {
                "gameId": "think-hat-hatul",
                "isCorrect": true,
                "feedbackBody": "חתחתול מתאים לחמישה בני 17 ונמשך כרבע שעה."
            },
            {
                "gameId": "think-clue",
                "isCorrect": false,
                "feedbackBody": "הרמז נמשך כ-20 דקות, ולחברים יש רבע שעה."
            }
        ]
    },
    {
        "id": "scenario-family-8",
        "customerQuote": "\"אנחנו זוג הורים עם שני ילדים (הצעיר בן 8), מחפשים משחק קצבי וקצר של כ-15 דקות לשחק יחד (4 שחקנים).\"",
        "mobileQuote": "אנחנו 4, הצעיר בן 8. מחפשים משחק קצבי לכ-15 דקות.",
        "options": [
            {
                "gameId": "speed-piccolo",
                "isCorrect": true,
                "feedbackBody": "פיקולו מתאים לארבעה משתתפים מגיל 6 ונמשך כרבע שעה."
            },
            {
                "gameId": "strat-taki",
                "isCorrect": false,
                "feedbackBody": "טאקי נמשך כ-20 דקות, והמשפחה ביקשה משחק של כרבע שעה."
            },
            {
                "gameId": "think-codenames",
                "isCorrect": false,
                "feedbackBody": "שם קוד מתאים מגיל 10, והילד הצעיר בן 8."
            }
        ]
    },
    {
        "id": "scenario-strategy-evening",
        "customerQuote": "\"אנחנו 4 חברים בני 16, מחפשים משחק אסטרטגיה מושקע של שעה שלמה (60 דקות) לערב שישי.\"",
        "mobileQuote": "אנחנו 4 בני 16. מחפשים משחק אסטרטגיה לשעה.",
        "options": [
            {
                "gameId": "coop-minecraft",
                "isCorrect": false,
                "feedbackBody": "מיינקראפט הוא משחק שיתופי של כ-25 דקות, והלקוחות ביקשו משחק אסטרטגיה של שעה."
            },
            {
                "gameId": "strat-catan",
                "isCorrect": true,
                "feedbackBody": "המתיישבים של קטאן הוא משחק אסטרטגיה של כשעה שמתאים לארבעה בני 16."
            },
            {
                "gameId": "strat-monopoly",
                "isCorrect": false,
                "feedbackBody": "מונופול קלאסי נמשך כשעתיים, ולחברים יש שעה."
            }
        ]
    },
    {
        "id": "scenario-thinking-hour",
        "customerQuote": "\"אנחנו ארבעה בני 12 ומחפשים משחק חשיבה של כשעה.\"",
        "mobileQuote": "אנחנו 4 בני 12. מחפשים משחק חשיבה לכשעה.",
        "options": [
            {
                "gameId": "think-hat-hatul",
                "isCorrect": false,
                "feedbackBody": "חתחתול נמשך כרבע שעה, והלקוחות מחפשים משחק של כשעה."
            },
            {
                "gameId": "think-rummikub",
                "isCorrect": true,
                "feedbackBody": "רמיקוב מתאים לארבעה בני 12, משלב חשיבה ונמשך כשעה."
            },
            {
                "gameId": "think-clue",
                "isCorrect": false,
                "feedbackBody": "הרמז נמשך כ-20 דקות, והלקוחות מחפשים משחק של כשעה."
            }
        ]
    },
    {
        "id": "scenario-coop-young",
        "customerQuote": "\"אנחנו ארבעה משתתפים, הצעיר בן 4. מחפשים משחק שיתופי קצר של כעשר דקות.\"",
        "mobileQuote": "אנחנו 4, הצעיר בן 4. מחפשים משחק שיתופי לכ-10 דקות.",
        "options": [
            {
                "gameId": "coop-minecraft",
                "isCorrect": false,
                "feedbackBody": "מיינקראפט מומלץ מגיל 7 ונמשך כ-25 דקות, ולכן אינו מתאים לבקשה."
            },
            {
                "gameId": "coop-mysterium",
                "isCorrect": false,
                "feedbackBody": "מיסטריום מומלץ מגיל 10 ונמשך כ-42 דקות, ולכן אינו מתאים לבקשה."
            },
            {
                "gameId": "coop-dinosaur-escape",
                "isCorrect": true,
                "feedbackBody": "בריחת הדינוזאורים הוא משחק שיתופי מגיל 4, לארבעה משתתפים ובמשך כעשר דקות."
            }
        ]
    }
];

// ============================================================================
// 4. LEARNING STATE AND ASSESSMENT RULES
// ============================================================================

const PASSING_SCORE = 75;
const REQUIRED_QUESTION_POINTS = 20;
const CUSTOMER_QUESTION_POINTS = (100 - REQUIRED_QUESTION_POINTS) / simulationScenarios.length;

const learningUnitState = {
    visitedCategories: new Set(),
    completedScenarios: new Set(),
    simulationAnswers: {},
    simulationAttempts: {},
    simulationSummary: null,
    simulationFinished: false,
    takeawayAnswers: null,
    interactionIndices: new Map(),
    finalScoreSaved: false
};

// ============================================================================
// 5. DOM INITIALIZATION & EVENT LISTENERS
// ============================================================================

document.addEventListener("error", function (event) {
    const image = event.target;
    if (!(image instanceof HTMLImageElement) || !image.hasAttribute("data-box-photo")) return;
    image.removeAttribute("data-box-photo");
    image.src = "assets/images/icons/kubiya-cube.png";
}, true);

document.addEventListener("DOMContentLoaded", function () {
    initUnitAccessibility();
    initNavigationPawn();
    initCategoryTabs();
    const activeCategoryTab = document.querySelector('.category-tab-btn[aria-selected="true"]');
    learningUnitState.visitedCategories.add(activeCategoryTab.dataset.category);
    renderCategorySection(activeCategoryTab.dataset.category);

    initHotspots();

    initSimulationSection();
    renderSimulationScenario(currentScenarioIndex);

    initTakeawayForm();
    document.getElementById("retryAssessmentReport").addEventListener("click", attemptScormInteractionReport);
});

function initNavigationPawn() {
    const menu = document.getElementById("navbarContent");
    const pawn = menu.querySelector(".nav-pawn");
    const links = Array.from(menu.querySelectorAll(".nav-link"));
    const sections = links.map(link => document.querySelector(link.hash));
    const desktop = window.matchMedia("(min-width: 992px)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let hop = null;
    let positioned = false;
    let updatePending = false;
    let currentLink = menu.querySelector(".nav-link.active") || links[0];

    function placePawn(animate = false) {
        const link = currentLink.getBoundingClientRect();
        if (!link.width) return;

        const from = positioned ? new DOMMatrixReadOnly(getComputedStyle(pawn).transform) : null;
        hop?.cancel();
        hop = null;
        const origin = menu.getBoundingClientRect();
        const x = desktop.matches ? link.left + link.width / 2 : link.left;
        const y = desktop.matches ? link.top : link.top + link.height / 2;
        pawn.style.setProperty("--nav-pawn-x", `${x - origin.left}px`);
        pawn.style.setProperty("--nav-pawn-y", `${y - origin.top + menu.scrollTop}px`);
        pawn.hidden = false;
        const to = new DOMMatrixReadOnly(getComputedStyle(pawn).transform);
        if (animate === true && from && !reducedMotion.matches &&
            Math.hypot(to.m41 - from.m41, to.m42 - from.m42) > 1) {
            const dx = to.m41 - from.m41;
            const dy = to.m42 - from.m42;
            const lift = Math.min(16, Math.max(10, Math.abs(dx) * 0.05));
            const tilt = dx < 0 ? -3 : 3;
            const frame = (t, rise, scaleX = 1, scaleY = 1, rotate = 0) =>
                `translate(${from.m41 + dx * t}px, ${from.m42 + dy * t - rise}px) rotate(${rotate}deg) scale(${scaleX}, ${scaleY})`;
            hop = pawn.animate([
                { transform: frame(0, 0), offset: 0 },
                { transform: frame(0.03, 0, 1.04, 0.96), offset: 0.12 },
                { transform: frame(0.5, lift, 0.99, 1.02, tilt), offset: 0.48 },
                { transform: frame(1, 0, 1.05, 0.95), offset: 0.82 },
                { transform: frame(1, 1, 0.99, 1.01), offset: 0.92 },
                { transform: frame(1, 0), offset: 1 }
            ], { duration: 540, easing: "ease-in-out" });
        }
        positioned = true;
    }

    function setCurrentLink(link) {
        const changed = currentLink !== link;
        for (const item of links) {
            item.classList.toggle("active", item === link);
            if (item === link) item.setAttribute("aria-current", "location");
            else item.removeAttribute("aria-current");
        }
        currentLink = link;
        placePawn(changed);
    }

    let pendingMobileLink = null;
    let selectionTimer;
    let closingForSelection = false;
    const phoneMenu = window.matchMedia("(max-width: 767.98px)");

    menu.addEventListener("click", event => {
        const link = event.target.closest(".nav-link");
        if (!phoneMenu.matches || !link || !menu.classList.contains("show") ||
            event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        event.stopImmediatePropagation();
        clearTimeout(selectionTimer);
        pendingMobileLink = link;
        setCurrentLink(link);
        selectionTimer = setTimeout(() => {
            closingForSelection = true;
            bootstrap.Collapse.getOrCreateInstance(menu, { toggle: false }).hide();
        }, reducedMotion.matches ? 120 : 550);
    }, true);

    menu.addEventListener("hide.bs.collapse", () => {
        clearTimeout(selectionTimer);
        if (!closingForSelection) pendingMobileLink = null;
    });
    menu.addEventListener("hidden.bs.collapse", () => {
        const link = pendingMobileLink;
        pendingMobileLink = null;
        closingForSelection = false;
        if (!link || !phoneMenu.matches) { scheduleSectionUpdate(); return; }
        const section = document.querySelector(link.hash);
        section.setAttribute("tabindex", "-1");
        section.focus({ preventScroll: true });
        if (location.hash !== link.hash) location.hash = link.hash;
        else section.scrollIntoView({ block: "start" });
    });

    function updateActiveSection() {
        updatePending = false;
        if (pendingMobileLink) return;
        const page = document.scrollingElement;
        const atBottom = page.scrollTop > 0 && page.scrollHeight - page.clientHeight - page.scrollTop <= 2;
        const scrollPadding = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop);
        const top = (Number.isFinite(scrollPadding) ? scrollPadding : menu.closest("nav").offsetHeight) + 2;
        const index = atBottom ? sections.length - 1 : sections.findLastIndex(section => section.getBoundingClientRect().top <= top);
        const link = links[Math.max(index, 0)];
        if (link !== currentLink) setCurrentLink(link);
    }

    function scheduleSectionUpdate() {
        if (updatePending) return;
        updatePending = true;
        requestAnimationFrame(updateActiveSection);
    }

    window.addEventListener("scroll", scheduleSectionUpdate, { passive: true });
    window.addEventListener("resize", scheduleSectionUpdate);
    window.addEventListener("pageshow", scheduleSectionUpdate);
    const pageObserver = new ResizeObserver(scheduleSectionUpdate);
    pageObserver.observe(document.body);
    const observer = new ResizeObserver(placePawn);
    observer.observe(menu);
    menu.addEventListener("shown.bs.collapse", placePawn);
    desktop.addEventListener("change", placePawn);
    reducedMotion.addEventListener("change", () => { hop?.cancel(); hop = null; });
    document.fonts?.ready.then(placePawn);
    setCurrentLink(currentLink);
    scheduleSectionUpdate();
}

function initUnitAccessibility() {
    const glossaryTerms = document.getElementById("glossaryTerms");
    const terms = [
        { title: hotspotData.age.title, definition: "טווח הגילים או הגיל המינימלי המומלץ למשחק, בהתאם ליכולות המשתתפים." },
        { title: hotspotData.players.title, definition: "טווח המשתתפים המוגדר בהוראות המשחק. בהתאמה ללקוח מבררים כמה אנשים ישחקו." },
        { title: hotspotData.duration.title, definition: "הזמן המשוער להשלמת משחק אחד. בוחרים משחק בהתאם לזמן שהלקוח רוצה להקדיש." },
        { title: categoriesMeta.cooperative.title, definition: "משחקים שבהם פועלים יחד להשגת מטרה משותפת ומנצחים או מפסידים כקבוצה." },
        { title: categoriesMeta.strategy.title, definition: "משחקים שבהם מתכננים מהלכים מראש, מנהלים משאבים ומקבלים החלטות בהתאם להתפתחות המשחק." },
        { title: categoriesMeta.speed.title, definition: "משחקים המבוססים על זיהוי מהיר, תשומת לב ותגובה בזמן, לחוויית משחק קצבית ודינמית." },
        { title: categoriesMeta.thinking.title, definition: "משחקים המשלבים היגיון, זיכרון וזיהוי דפוסים לפתרון אתגרים, חידות ובעיות." }
    ];
    const shopExamples = [
        hotspotData.age.example,
        hotspotData.players.example,
        hotspotData.duration.example,
        ...["cooperative", "strategy", "speed", "thinking"].map(category => {
            const game = gamesCatalog.find(game => game.category === category && game.showOnShelf !== false);
            return `${game.name}: ${game.description}`;
        })
    ];
    glossaryTerms.replaceChildren(...terms.map((term, index) => {
        const details = document.createElement("details");
        details.setAttribute("name", "glossary-terms");
        const summary = document.createElement("summary");
        summary.textContent = term.title;
        const paragraph = document.createElement("p");
        paragraph.textContent = term.definition + " לדוגמה: " + shopExamples[index];
        details.append(summary, paragraph);
        details.addEventListener("toggle", () => {
            if (!details.open) return;
            glossaryTerms.querySelectorAll("details").forEach(other => {
                if (other !== details) other.open = false;
            });
        });
        return details;
    }));

    // Arrow keys and Home/End move between glossary terms; Enter/Space use native summary behavior.
    glossaryTerms.addEventListener("keydown", event => {
        const summaries = Array.from(glossaryTerms.querySelectorAll("summary"));
        const currentIndex = summaries.indexOf(document.activeElement);
        if (currentIndex < 0) return;
        let nextIndex;
        if (event.key === "ArrowDown") nextIndex = (currentIndex + 1) % summaries.length;
        else if (event.key === "ArrowUp") nextIndex = (currentIndex - 1 + summaries.length) % summaries.length;
        else if (event.key === "Home") nextIndex = 0;
        else if (event.key === "End") nextIndex = summaries.length - 1;
        else return;
        event.preventDefault();
        summaries[nextIndex].focus();
    });

    const root = document.documentElement;
    const textSizeButton = document.getElementById("unitTextSize");
    const preferenceKey = "kubiya.text-size";

    function setLargeText(enabled) {
        root.toggleAttribute("data-large-text", enabled);
        textSizeButton.setAttribute("aria-pressed", String(enabled));
        textSizeButton.textContent = enabled ? "הקטן כתב" : "הגדל כתב";
    }

    try {
        setLargeText(window.localStorage.getItem(preferenceKey) === "large");
    } catch {
        // The setting is still available for this page if storage is blocked.
    }

    textSizeButton.addEventListener("click", function () {
        const enabled = !root.hasAttribute("data-large-text");
        setLargeText(enabled);
        try {
            window.localStorage.setItem(preferenceKey, enabled ? "large" : "normal");
        } catch {
            // Keep the current setting without writing to storage.
        }
    });

    for (const buttonId of ["openAccessibility", "openGlossary"]) {
        const button = document.getElementById(buttonId);
        const dialog = document.getElementById(button.getAttribute("aria-controls"));
        let opener = button;
        button.addEventListener("click", () => {
            opener = button;
            dialog.querySelectorAll("details").forEach(detail => { detail.hidden = false; detail.open = false; });
            dialog.showModal();
            dialog.querySelector("button, summary")?.focus();
        });
        dialog.addEventListener("close", () => opener.focus({ preventScroll: true }));

    }

    const navbar = document.getElementById("mainNavbar");
    const menu = document.getElementById("navbarContent");
    const observer = new ResizeObserver(function () {
        if (menu.matches(".show, .collapsing")) return;
        root.style.setProperty("--unit-nav-height", navbar.offsetHeight + "px");
    });
    observer.observe(navbar);

    const menuToggle = navbar.querySelector(".navbar-toggler");

    document.addEventListener("click", event => {
        if (menu.classList.contains("show") &&
            !menu.contains(event.target) && !menuToggle.contains(event.target)) {
            window.bootstrap.Collapse.getInstance(menu)?.hide();
        }
    });

    navbar.addEventListener("keydown", event => {
        if (event.key === "Escape" && menu.classList.contains("show")) {
            event.preventDefault();
            window.bootstrap.Collapse.getInstance(menu)?.hide();
            menuToggle.focus({ preventScroll: true });
        }
    });

    menu.addEventListener("click", function (event) {
        if (menu.classList.contains("show") && event.target.closest("a[href^='#']")) {
            window.bootstrap.Collapse.getInstance(menu)?.hide();
        }
    });
}

function moveWithinControl(event, controls, currentIndex, vertical = false) {
    const offsets = { ArrowLeft: 1, ArrowRight: -1 };
    if (vertical) {
        offsets.ArrowDown = 1;
        offsets.ArrowUp = -1;
    }

    let nextIndex;
    if (event.key === "Home") nextIndex = 0;
    else if (event.key === "End") nextIndex = controls.length - 1;
    else if (Object.hasOwn(offsets, event.key)) {
        nextIndex = (currentIndex + offsets[event.key] + controls.length) % controls.length;
    } else return;

    event.preventDefault();
    const next = controls[nextIndex];
    next.focus();
    next.click();
}

// ============================================================================
// 6. SECTION 2 LOGIC: CATEGORY TABS & 20 GAME CARDS
// ============================================================================

/**
 * Sets up click and keyboard listeners on the 4 category tab buttons.
 */
function initCategoryTabs() {
    const tabButtons = document.querySelectorAll(".category-tab-btn");

    for (let i = 0; i < tabButtons.length; i++) {
        tabButtons[i].addEventListener("keydown", event => moveWithinControl(event, tabButtons, i));
        tabButtons[i].addEventListener("click", function (event) {
            const selectedBtn = event.currentTarget;
            const categoryKey = selectedBtn.getAttribute("data-category");

            // Update ARIA attributes and active class on all tabs
            for (let j = 0; j < tabButtons.length; j++) {
                tabButtons[j].classList.remove("active");
                tabButtons[j].setAttribute("aria-selected", "false");
                tabButtons[j].tabIndex = -1;
            }

            selectedBtn.classList.add("active");
            selectedBtn.setAttribute("aria-selected", "true");
            selectedBtn.tabIndex = 0;

            // Update aria-labelledby on tabpanel
            const panel = document.getElementById("categoryPanel");
            if (panel) {
                panel.setAttribute("aria-labelledby", selectedBtn.id);
            }

            learningUnitState.visitedCategories.add(categoryKey);
            renderCategorySection(categoryKey);
        });
    }
}

/**
 * Renders the explanation banner and the game cards for the chosen category.
 * @param {string} categoryKey - Key in categoriesMeta.
 */
function renderCategorySection(categoryKey) {
    const meta = categoriesMeta[categoryKey];
    if (!meta) return;

    // Update the inline category title and its short explanation line
    document.getElementById("currentCategoryTitle").textContent = meta.title;
    document.getElementById("currentCategoryDescription").textContent = meta.explanation;

    // Filter the games belonging to this category
    const filteredGames = gamesCatalog.filter(function (game) {
        return game.category === categoryKey && game.showOnShelf !== false;
    });

    const container = document.getElementById("gamesCardsContainer");
    container.innerHTML = "";

    for (let i = 0; i < filteredGames.length; i++) {
        const game = filteredGames[i];
        const title = game.shelfName || game.name;
        const col = document.createElement("div");
        col.className = "col";

        // Flip card: front = photo + name, back = description + matching criteria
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
                        <div class="flip-back-features">
                            <p class="flip-back-features-title">מאפייני המשחק</p>
                            <dl class="flip-back-metrics">
                                <div><dt>משתתפים</dt><dd>${formatPlayerRange(game)}</dd></div>
                                <div><dt>גיל</dt><dd>+${game.minAge}</dd></div>
                                <div><dt>משך משחק</dt><dd>${game.durationMinutes} דקות</dd></div>
                            </dl>
                        </div>
                    </div>
                </button>
            </div>
        `;

        // Toggle flip on click / Enter / Space (keyboard & touch accessible)
        const trigger = col.querySelector(".flip-card-trigger");
        trigger.addEventListener("click", function () {
            const flipped = trigger.classList.toggle("is-flipped");
            trigger.setAttribute("aria-pressed", String(flipped));
            trigger.querySelector(".flip-card-front").setAttribute("aria-hidden", String(flipped));
            trigger.querySelector(".flip-card-back").setAttribute("aria-hidden", String(!flipped));
            if (flipped) trigger.setAttribute("aria-describedby", "details-" + game.id);
            else trigger.removeAttribute("aria-describedby");
        });

        container.appendChild(col);
    }
}

// ============================================================================
// 7. SECTION 3 LOGIC: INTERACTIVE BOX HOTSPOTS
// ============================================================================

/**
 * Initializes event listeners for the interactive game box hotspot buttons.
 */
function initHotspots() {
    const layout = document.querySelector(".box-learning-layout");
    const buttons = Array.from(layout.querySelectorAll(".hotspot-lens [data-spot]"));
    buttons.forEach(button => {
        const panel = document.getElementById(button.getAttribute("aria-controls"));
        const explanation = hotspotData[button.dataset.spot];
        panel.querySelectorAll("[data-hotspot-field]").forEach(field => {
            field.textContent = explanation[field.dataset.hotspotField];
        });
        button.addEventListener("click", function () {
            const expanded = button.getAttribute("aria-expanded") === "true";
            button.setAttribute("aria-expanded", String(!expanded));
            panel.hidden = expanded;
            layout.classList.toggle("has-open-explanation", buttons.some(control => control.getAttribute("aria-expanded") === "true"));
        });
    });
}

// ============================================================================
// ============================================================================

let currentScenarioIndex = 0;

function initSimulationSection() {
    const nextButton = document.getElementById("simulationNext");
    const revealButton = document.getElementById("simulationReveal");
    revealButton.addEventListener("click", function () {
        setSimulationRevealed(true);
        document.getElementById("simulationInstructions").hidden = true;
        document.getElementById("simCustomerQuote").focus();
    });
    nextButton.addEventListener("click", function () {
        if (nextButton.disabled || currentScenarioIndex >= simulationScenarios.length - 1) return;
        const current = simulationScenarios[currentScenarioIndex];
        if (!learningUnitState.simulationAnswers[current.id]) return;
        currentScenarioIndex++;
        renderSimulationScenario(currentScenarioIndex);
        document.getElementById("simCustomerQuote").focus();
    });
    document.getElementById("simulationFinish").addEventListener("click", function (event) {
        if (event.currentTarget.getAttribute("aria-disabled") === "true") {
            event.preventDefault();
            return;
        }
        document.getElementById("simulationScenario").hidden = true;
        document.getElementById("simulationFinalQuestions").hidden = false;
        document.getElementById("simulationFinalHeading").focus();
        renderSimulationProgress();
    });
    const finalQuestions = document.getElementById("simulationFinalQuestions");
    finalQuestions.addEventListener("input", function (event) {
        const question = event.target.closest("[data-question]");
        if (question) validateTakeawayQuestion(question);
        learningUnitState.simulationFinished = false;
        document.getElementById("simulationReplay").hidden = true;
    });
    document.getElementById("simulationCheckAnswers").addEventListener("click", function (event) {
        let firstInvalid = null;
        for (const question of finalQuestions.querySelectorAll("[data-question]")) {
            const invalid = validateTakeawayQuestion(question);
            if (!firstInvalid && invalid) firstInvalid = invalid;
        }
        if (firstInvalid) { firstInvalid.focus(); return; }
        const selected = document.querySelector('input[name="participantFit"]:checked').value;
        const correct = selected === "search";
        learningUnitState.simulationSummary = { participantFit: selected };
        learningUnitState.simulationFinished = true;
        const score = calculateSimulationScore(learningUnitState.simulationAnswers, learningUnitState.simulationSummary);
        const passed = score >= PASSING_SCORE && correct;
        finalQuestions.hidden = true;
        document.getElementById("simulationResultPanel").hidden = false;
        document.getElementById("simulationResultCard").hidden = false;
        document.getElementById("simulationResultCard").setAttribute("aria-expanded", "false");
        document.getElementById("simulationResultScore").hidden = true;
        document.getElementById("simulationResultDetails").hidden = true;
        document.getElementById("simulationResultMark").hidden = false;
        document.getElementById("simulationResultPrompt").hidden = false;
        document.getElementById("simulationResultScore").textContent = `${score} מתוך 100`;
        const resultFeedback = document.getElementById("simulationResultFeedback");
        resultFeedback.className = passed ? "feedback-correct" : "feedback-wrong";
        document.getElementById("simulationResultTitle").textContent =
            passed ? "עברת בהצלחה!" : "לא הצלחת, נסה שוב";
        const explanation = [];
        if (passed) {
            explanation.push("הגעת לציון הסף בהצלחה וענית נכון על שאלת החובה.");
        } else {
            if (score < PASSING_SCORE) {
                explanation.push(correct
                    ? `לצערנו, למרות שהצלחת בשאלת המעבר הציון שלך נמוך מציון הסף (${PASSING_SCORE}).`
                    : `לצערנו הציון שלך נמוך מציון המעבר (${PASSING_SCORE}).`);
            }
            if (!correct) {
                explanation.push(score < PASSING_SCORE
                    ? "ובנוסף טעית בשאלת החובה."
                    : `לצערנו, טעית בשאלת החובה למרות שהציון שלך גדול מ-${PASSING_SCORE}.`);
            }
        }
        document.getElementById("simulationResultExplanation").textContent = explanation.join(" ");
        if (learningUnitState.takeawayAnswers && !learningUnitState.finalScoreSaved) {
            learningUnitState.takeawayAnswers.participantFit = selected;
        }
        attemptScormInteractionReport();
        document.getElementById("simulationReplay").hidden = passed;
        renderSimulationProgress();
        if (event.isTrusted) document.getElementById("simulationResultCard").focus();
    });
    document.getElementById("simulationResultCard").addEventListener("click", function () {
        if (this.getAttribute("aria-expanded") === "true") return;
        this.setAttribute("aria-expanded", "true");
        document.getElementById("simulationResultScore").hidden = false;
        document.getElementById("simulationResultDetails").hidden = false;
        document.getElementById("simulationResultMark").hidden = true;
        document.getElementById("simulationResultPrompt").hidden = true;
        renderSimulationProgress();
    });
    document.getElementById("simulationReplay").addEventListener("click", function () {
        learningUnitState.finalScoreSaved = false;
        learningUnitState.simulationAnswers = {};
        learningUnitState.simulationAttempts = {};
        learningUnitState.simulationSummary = null;
        document.getElementById("simulationResultPanel").hidden = true;
        document.getElementById("simulationResultCard").hidden = true;
        document.getElementById("assessmentReport").textContent = "";
        document.getElementById("retryAssessmentReport").hidden = true;
        document.getElementById("simulationResultTitle").textContent = "";
        document.getElementById("simulationResultExplanation").textContent = "";
        learningUnitState.completedScenarios.clear();
        learningUnitState.simulationFinished = false;
        currentScenarioIndex = 0;
        renderSimulationScenario(currentScenarioIndex);
        revealButton.focus();
        finalQuestions.hidden = true;
        for (const input of finalQuestions.querySelectorAll("input")) input.checked = false;
        for (const question of finalQuestions.querySelectorAll("[data-question]")) setTakeawayQuestionError(question, "");
        document.getElementById("simulationReplay").hidden = true;
    });
}

function setSimulationRevealed(revealed) {
    document.getElementById("simulationRevealPanel").hidden = revealed;
    document.getElementById("simulationScenario").hidden = !revealed;
    document.getElementById("simulationReveal").setAttribute("aria-expanded", String(revealed));
}

function calculateSimulationScore(answers, summary) {
    const customers = simulationScenarios.reduce((points, scenario) => {
        const correct = scenario.options.find(option => option.isCorrect).gameId;
        return points + (answers[scenario.id] === correct ? CUSTOMER_QUESTION_POINTS : 0);
    }, 0);
    const required = summary?.participantFit === "search" ? REQUIRED_QUESTION_POINTS : 0;
    return customers + required;
}

function renderSimulationProgress() {
    const progress = document.getElementById("simulationProgress");
    const total = simulationScenarios.length;
    const answered = simulationScenarios.filter(scenario => learningUnitState.simulationAnswers[scenario.id]).length;
    const stages = total + 2;
    const submitted = learningUnitState.simulationFinished;
    const revealed = submitted && document.getElementById("simulationResultCard").getAttribute("aria-expanded") === "true";
    const completed = answered + Number(submitted) + Number(revealed);
    const current = submitted ? stages - 1 :
        !document.getElementById("simulationFinalQuestions").hidden ? total : currentScenarioIndex;
    progress.setAttribute("aria-valuemax", stages);
    progress.setAttribute("aria-valuenow", completed);
    progress.setAttribute("aria-valuetext", submitted
        ? `שלב ${stages}: סיכום וציון`
        : `שאלה ${current + 1} מתוך ${stages - 1}`);
    if (progress.querySelectorAll(".simulation-progress-dot").length !== stages) {
        const fill = document.createElement("span");
        fill.className = "simulation-progress-fill";
        fill.setAttribute("aria-hidden", "true");
        progress.replaceChildren(fill, ...Array.from({ length: stages }, (_, index) => {
            const dot = document.createElement("span");
            dot.className = "simulation-progress-dot";
            dot.textContent = String(index + 1);
            dot.setAttribute("aria-hidden", "true");
            return dot;
        }));
    }
    progress.querySelector(".simulation-progress-fill").style.transform = `scaleX(${(current + 1) / stages})`;
    const dots = progress.querySelectorAll(".simulation-progress-dot");
    simulationScenarios.forEach((scenario, index) => {
        dots[index].classList.toggle("is-complete", Boolean(learningUnitState.simulationAnswers[scenario.id]));
    });
    dots[total].classList.toggle("is-complete", submitted);
    dots[total + 1].classList.toggle("is-complete", revealed);
    dots.forEach((dot, index) => {
        if (index === current) dot.setAttribute("aria-current", "step");
        else dot.removeAttribute("aria-current");
    });
}

/**
 * Renders the customer quote and the 3 game option cards for the selected simulation scenario.
 * @param {number} scenarioIdx - Index in simulationScenarios array.
 */
function renderSimulationScenario(scenarioIdx) {
    const scenario = simulationScenarios[scenarioIdx];
    if (!scenario) return;

    setSimulationRevealed(scenarioIdx > 0);
    document.getElementById("simulationQuestionNumber").textContent =
        `שאלה ${scenarioIdx + 1} מתוך ${simulationScenarios.length + 1} · ${CUSTOMER_QUESTION_POINTS} נקודות`;
    renderSimulationProgress();
    const isLastScenario = scenarioIdx === simulationScenarios.length - 1;
    const nextButton = document.getElementById("simulationNext");
    const finishLink = document.getElementById("simulationFinish");
    nextButton.disabled = true;
    nextButton.classList.toggle("d-none", isLastScenario);
    finishLink.setAttribute("aria-disabled", "true");
    finishLink.tabIndex = -1;
    finishLink.classList.add("disabled");
    finishLink.classList.toggle("d-none", !isLastScenario);
    const quote = document.getElementById("simCustomerQuote");
    quote.innerHTML = `<span class="sim-copy-desktop"></span><span class="sim-copy-mobile"></span>`;
    quote.firstElementChild.textContent = scenario.customerQuote;
    quote.lastElementChild.textContent = scenario.mobileQuote;

    const optionsRow = document.getElementById("simulationOptionsRow");
    const feedbackBox = document.getElementById("simulationFeedbackBox");
    optionsRow.innerHTML = "";
    feedbackBox.replaceChildren();

    for (let i = 0; i < scenario.options.length; i++) {
        const opt = scenario.options[i];
        // Find full game data from the main catalog to ensure 100% consistency
        const catalogGame = gamesCatalog.find(function (g) {
            return g.id === opt.gameId && g.showOnShelf !== false;
        });
        const catMeta = catalogGame ? categoriesMeta[catalogGame.category] : null;

        const col = document.createElement("div");
        col.className = "col";

        const cardButton = document.createElement("button");
        cardButton.type = "button";
        cardButton.className = `sim-option-card h-100 ${catMeta.themeClass}`;
        cardButton.setAttribute("role", "radio");
        cardButton.setAttribute("aria-checked", "false");
        cardButton.tabIndex = i === 0 ? 0 : -1;
        cardButton.setAttribute("data-option-index", i);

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

        cardButton.addEventListener("keydown", function (event) {
            moveWithinControl(event, optionsRow.querySelectorAll(".sim-option-card"), i, true);
        });
        // Remember the viewport before native pointer focus can move a tall answer card.
        let pointerViewport = null;
        // Record touch and mouse activation without preventing touch scrolling.
        cardButton.addEventListener("pointerdown", function () {
            // Retain both axes so selecting an answer cannot shift the viewport.
            pointerViewport = {top: window.scrollY, left: window.scrollX};
        });
        // Evaluate the answer while keeping mobile pointer activation in place.
        cardButton.addEventListener("click", function (event) {
            // Let keyboard navigation retain its normal focus and scrolling behavior.
            const viewport = event.detail > 0 ? pointerViewport : null;
            // Do not reuse a previous pointer position for a later keyboard click.
            pointerViewport = null;
            // Reuse the same assessment scoring and feedback logic on every screen.
            chooseSimulationAnswer(event, scenarioIdx, i, viewport);
        });

        col.appendChild(cardButton);
        optionsRow.appendChild(col);
    }
}

/**
 * Evaluates the user's choice in the simulation and shows detailed criterion-by-criterion feedback.
 * @param {number} scenarioIdx - Current scenario index.
 * @param {number} optionIdx - Chosen option index (0, 1, or 2).
 */
// Keep pointer-selected mobile answers stationary while their feedback is rendered.
function chooseSimulationAnswer(event, scenarioIdx, optionIdx, pointerViewport) {
    // Restrict scroll preservation to deliberate pointer activation on a phone.
    const preserveViewport = event.detail > 0 && window.matchMedia("(max-width:767.98px)").matches;
    // Capture the position before rendering if the browser did not emit pointerdown.
    const viewport = preserveViewport ? (pointerViewport || {top: window.scrollY, left: window.scrollX}) : null;
    // Run the original scoring, retry, and feedback behavior exactly once.
    handleSimulationChoice(scenarioIdx, optionIdx);
    // Leave desktop and keyboard scrolling unchanged.
    if (!viewport) return;
    // Restore only when native focus or scroll anchoring actually moved the page.
    const restoreViewport = () => {
        // Avoid unnecessary scroll events on an already stable page.
        if (Math.abs(window.scrollY - viewport.top) > 1 || Math.abs(window.scrollX - viewport.left) > 1) {
            // Use an immediate adjustment so global smooth scrolling does not animate a jump.
            window.scrollTo({top: viewport.top, left: viewport.left, behavior: "instant"});
        }
    };
    // Correct focus movement during the activation itself.
    restoreViewport();
    // Correct the next layout pass when new feedback changes the document height.
    requestAnimationFrame(restoreViewport);
}

function handleSimulationChoice(scenarioIdx, optionIdx) {
    const scenario = simulationScenarios[scenarioIdx];
    if (scenarioIdx !== currentScenarioIndex || learningUnitState.simulationAnswers[scenario.id]) return;
    const chosenOption = scenario.options[optionIdx];
    const attempts = (learningUnitState.simulationAttempts[scenario.id] || 0) + 1;
    learningUnitState.simulationAttempts[scenario.id] = attempts;
    const roundFinished = chosenOption.isCorrect || attempts >= 2;
    if (roundFinished) {
        learningUnitState.simulationAnswers[scenario.id] = chosenOption.gameId;
        renderSimulationProgress();
    }

    const allCards = document.querySelectorAll("#simulationOptionsRow .sim-option-card");
    for (let i = 0; i < allCards.length; i++) {
        allCards[i].classList.remove("selected-correct", "selected-wrong");
        allCards[i].setAttribute("aria-checked", String(i === optionIdx));
        allCards[i].tabIndex = i === optionIdx ? 0 : -1;
        allCards[i].setAttribute("aria-disabled", String(roundFinished));
        // Lock completed rounds with the native button state as well as ARIA.
        allCards[i].disabled = roundFinished;
    }

    const activeCard = allCards[optionIdx];
    if (chosenOption.isCorrect) {
        activeCard.classList.add("selected-correct");
        learningUnitState.completedScenarios.add(scenario.id);
    } else {
        activeCard.classList.add("selected-wrong");
    }

    const feedbackBox = document.getElementById("simulationFeedbackBox");
    const alertStateClass = chosenOption.isCorrect ? "feedback-correct" : "feedback-wrong";

    feedbackBox.innerHTML = `
        <div class="sim-feedback-alert ${alertStateClass}">
            <p class="sim-copy-mobile mb-0">${chosenOption.feedbackBody}</p>
            <p class="content-heading sim-copy-desktop h5 fw-bold mb-1">${chosenOption.isCorrect ? "תשובה נכונה" : "תשובה שגויה"}</p>
            <p class="sim-copy-desktop mb-0">${chosenOption.feedbackBody}</p>
            ${chosenOption.isCorrect ? "" : `<p class="sim-copy-desktop mt-2 mb-0">${!roundFinished ? "נשאר לכם ניסיון נוסף. בחרו משחק אחר." : scenarioIdx === simulationScenarios.length - 1 ? "שני הניסיונות הסתיימו. המשיכו לשאלות הסיכום." : "שני הניסיונות הסתיימו. המשיכו ללקוח הבא."}</p>`}
        </div>
    `;

    document.getElementById("simulationNext").disabled = !roundFinished;
    if (!roundFinished) return;
    const finishLink = document.getElementById("simulationFinish");
    finishLink.removeAttribute("aria-disabled");
    finishLink.removeAttribute("tabindex");
    finishLink.classList.remove("disabled");

}

// ============================================================================
// ============================================================================

/**
 * Initializes the Takeaway assessment & game finder form, including reset and demo fill helpers.
 */
let finderRevealSequence = 0;
let finderLoadingTimer = null;

function resetLuckyChest() {
    clearInterval(finderLoadingTimer);
    finderLoadingTimer = null;
    document.getElementById("finderLoadingGame").innerHTML = "";
    document.getElementById("finderDecisionPanel").hidden = true;
    finderRevealSequence++;
    const chest = document.getElementById("finderLuckyChest");
    showFinderStockQuestion();
    chest.classList.remove("is-searching", "is-open");
    chest.setAttribute("aria-busy", "false");
    document.getElementById("luckyChestStatus").textContent = "";
    document.getElementById("findGameBtn").disabled = false;
    document.getElementById("findGameBtnLabel").textContent = "מציאת המשחק";
}

function initTakeawayForm() {
    showFinderStockQuestion();
    const form = document.getElementById("takeawayForm");
    const demoBtn = document.getElementById("fillDemoMissionBtn");
    form.addEventListener("submit", function (event) {
        event.preventDefault();
        processTakeawaySubmission();
    });

    const resultPanel = document.getElementById("takeawayResultPanel");
    const output = document.getElementById("finderDynamicOutput");
    const editButton = document.getElementById("editFinderBtn");
    form.addEventListener("input", function (event) {
        if (event.target.closest("#finderStockQuestion")) return;
        resetLuckyChest();
        resultPanel.classList.add("d-none");
        const question = event.target.closest("[data-question]");
        if (question && !question.querySelector(".question-error").hidden) {
            validateTakeawayQuestion(question);
        }
    });

    form.addEventListener("focusout", function (event) {
        const input = event.target;
        if (input.type === "number" && (input.value || input.validity.badInput)) {
            validateTakeawayQuestion(input.closest("[data-question]"));
        }
    });

    form.addEventListener("reset", function () {
        resetLuckyChest();
        for (const question of document.querySelectorAll("#takeawayForm [data-question]")) {
            setTakeawayQuestionError(question, "");
        }
        if (!learningUnitState.finalScoreSaved) {
            learningUnitState.takeawayAnswers = null;
            const report = document.getElementById("assessmentReport");
            if (report) report.textContent = "";
            const retryButton = document.getElementById("retryAssessmentReport");
            if (retryButton) retryButton.hidden = true;
        }
        resultPanel.classList.add("d-none");
        output.innerHTML = "";
    });

    editButton.addEventListener("click", function () {
        resetLuckyChest();
        resultPanel.classList.add("d-none");
        document.getElementById("inputAge").focus();
    });

    demoBtn?.addEventListener("click", function () {
        // Pre-fills an out-of-stock scenario (Catan: Age 12, 3 players, 60 min, Strategy)
        // so the user can immediately see full validation + out-of-stock alternative suggestion!
        document.getElementById("chkAge").checked = true;
        document.getElementById("chkPlayers").checked = true;
        document.getElementById("chkDuration").checked = true;
        document.getElementById("chkCategory").checked = true;
        document.getElementById("chkBoxColor").checked = false;
        document.getElementById("chkWeather").checked = false;

        document.getElementById("inputAge").value = "12";
        document.getElementById("inputPlayers").value = "3";
        document.getElementById("dur60").checked = true;
        document.getElementById("catStrategy").checked = true;

        processTakeawaySubmission({ demo: true });
    });
}

function validateTakeawayQuestion(question) {
    const firstInput = question.querySelector("input, textarea");
    let message = "";

    if (firstInput.tagName === "TEXTAREA") {
        if (!firstInput.value.trim()) message = question.dataset.requiredMessage;
    } else if (firstInput.type === "number") {
        if (firstInput.validity.badInput || firstInput.validity.rangeUnderflow ||
            firstInput.validity.rangeOverflow || firstInput.validity.stepMismatch) {
            message = `יש להזין מספר שלם בין ${firstInput.min} ל-${firstInput.max}.`;
        } else if (firstInput.validity.valueMissing) {
            message = question.dataset.requiredMessage;
        }
    } else if (!question.querySelector("input:checked")) {
        message = question.dataset.requiredMessage;
    }

    setTakeawayQuestionError(question, message);
    return message ? firstInput : null;
}

function setTakeawayQuestionError(question, message) {
    const error = question.querySelector(".question-error");
    error.textContent = message;
    error.hidden = !message;

    for (const input of question.querySelectorAll("input, textarea")) {
        const descriptions = (input.getAttribute("aria-describedby") || "").split(/\s+/)
            .filter(id => id && id !== error.id);
        if (message) {
            input.setAttribute("aria-invalid", "true");
            descriptions.push(error.id);
        } else {
            input.removeAttribute("aria-invalid");
        }
        if (descriptions.length) input.setAttribute("aria-describedby", descriptions.join(" "));
        else input.removeAttribute("aria-describedby");
    }
}

function readTakeawayMatch() {
    const age = document.getElementById("inputAge");
    const players = document.getElementById("inputPlayers");
    const desiredDuration = document.querySelector('input[name="desiredDuration"]:checked')?.value;
    const desiredCategory = document.querySelector('input[name="desiredCategory"]:checked')?.value;
    if (!age.validity.valid || !players.validity.valid || !desiredDuration || !desiredCategory) return null;

    const ageNum = age.valueAsNumber;
    const playersNum = players.valueAsNumber;
    return {
        criteria: { ageNum, playersNum, desiredDuration, desiredCategory },
        matchResult: findBestMatchingGame(ageNum, playersNum, desiredDuration, desiredCategory)
    };
}

function processTakeawaySubmission({ demo = false } = {}) {
    const match = readTakeawayMatch();
    const questions = document.querySelectorAll("#takeawayForm [data-question]");
    let firstInvalid = null;
    for (const question of questions) {
        if (question.disabled || question.closest("[hidden]")) continue;
        if (demo && question.dataset.question === "participant-fit") {
            setTakeawayQuestionError(question, "");
        } else {
            const invalidInput = validateTakeawayQuestion(question);
            if (!firstInvalid && invalidInput) firstInvalid = invalidInput;
        }
    }
    if (firstInvalid) {
        firstInvalid.closest("[data-question]").scrollIntoView({ block: "start" });
        firstInvalid.focus({ preventScroll: true });
        return;
    }

    const checkedClarifications = Array.from(
        document.querySelectorAll('input[name="clarifyQuestions"]:checked'),
        input => input.value
    );
    const { criteria, matchResult } = match;
    if (!criteria) {
        renderFinderResult(null, matchResult);
        return;
    }
    const { ageNum, playersNum, desiredDuration, desiredCategory } = criteria;

    // 3. Evaluate Question 1 (Multi-select clarification questions) for Correct / Partial / Wrong feedback
    const requiredCorrectKeys = ["age", "players", "duration", "category"];
    const distractorKeys = ["boxColor", "weather"];

    let chosenCorrectCount = 0;
    let chosenDistractorCount = 0;

    for (let i = 0; i < checkedClarifications.length; i++) {
        const val = checkedClarifications[i];
        if (requiredCorrectKeys.indexOf(val) !== -1) {
            chosenCorrectCount++;
        } else if (distractorKeys.indexOf(val) !== -1) {
            chosenDistractorCount++;
        }
    }

    let clarificationStatus = "correct"; // "correct" | "partial" | "wrong"
    let calculatedScore = 100;

    if (chosenCorrectCount === 4 && chosenDistractorCount === 0) {
        clarificationStatus = "correct";
        calculatedScore = 100;
    } else if (chosenCorrectCount === 0 && chosenDistractorCount > 0) {
        clarificationStatus = "wrong";
        calculatedScore = 30;
    } else {
        clarificationStatus = "partial";
        calculatedScore = 70;
    }

    if (!demo && !learningUnitState.finalScoreSaved) {
        learningUnitState.takeawayAnswers = {
            clarifications: checkedClarifications,
            age: ageNum,
            players: playersNum,
            duration: desiredDuration,
            category: desiredCategory,
            clarificationStatus,
            score: calculatedScore,
            participantFit: document.querySelector('input[name="participantFit"]:checked')?.value || null
        };
        attemptScormInteractionReport();
    }

    renderFinderResult(criteria, matchResult);
}

/**
 * Searches the shelf catalog for the best match in the chosen category.
 * Later rounds exclude games already shown and search available stock only.
 */
function findBestMatchingGame(ageNum, playersNum, desiredDuration, desiredCategory, excludedIds = new Set()) {
    const durationFits = game => desiredDuration === "unlimited" || game.durationBucket === desiredDuration;
    const categoryGames = gamesCatalog.filter(function (g) {
        return g.category === desiredCategory && g.showOnShelf !== false &&
            !excludedIds.has(g.id) && (excludedIds.size === 0 || g.inStock);
    });
    if (!categoryGames.length) return null;

    // Score each game in the requested category by how closely it matches players, age, and duration
    let bestGame = categoryGames[0];
    let bestScore = -1;

    for (let i = 0; i < categoryGames.length; i++) {
        const game = categoryGames[i];
        let score = 0;

        const playersFit = playersNum >= game.minPlayers && playersNum <= game.maxPlayers;
        const ageFit = ageNum >= game.minAge;

        if (playersFit) score += 4;
        if (ageFit) score += 3;
        if (durationFits(game)) score += 3;

        if (score > bestScore) {
            bestScore = score;
            bestGame = game;
        }
    }

    const isExactFit =
        playersNum >= bestGame.minPlayers &&
        playersNum <= bestGame.maxPlayers &&
        ageNum >= bestGame.minAge &&
        durationFits(bestGame);

    return buildFinderMatch(bestGame, isExactFit);
}

function buildFinderMatch(bestGame, isExactFit = false) {
    return {
        primaryGame: bestGame,
        isExactFit: isExactFit
    };
}

function renderFinderGameCard(primary, fitExplanation = "", heading = "המשחק שנמצא במאגר קובייה") {
    const catMeta = categoriesMeta[primary.category];
    const stockBadgeHtml = primary.inStock
        ? '<span class="badge bg-success text-white px-3 py-2 rounded-pill">במלאי</span>'
        : '<span class="badge bg-danger text-white px-3 py-2 rounded-pill">אזל מהמלאי</span>';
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
}

const finderStockOptions = [
    { text: "וידאנו שהמשחק זמין במלאי.", correct: true },
    { text: "בדקנו את ההתאמה לגיל, למספר המשתתפים, למשך המשחק ולסגנון המועדף.", correct: true },
    { text: "המשחק נמצא במלאי, ולכן בחרנו בו בלי לבדוק את צורכי הלקוח.", correct: false },
    { text: "יכולנו להסביר ללקוח כיצד המשחק עונה על הצרכים שלו.", correct: true },
    { text: "בחרנו לפי מראה הקופסה, בלי לבדוק את פרטי המשחק.", correct: false }
];

function showFinderStockQuestion(game) {
    const panel = document.getElementById("finderStockQuestion");
    const chosenGame = document.getElementById("finderChosenGame");
    chosenGame.innerHTML = game ? renderFinderGameCard(game, "", "המשחק שבחרתם") : "";
    chosenGame.hidden = !game;
    panel.hidden = !game;
    if (!game) {
        panel.innerHTML = "";
        return;
    }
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
    panel.hidden = false;
    panel.querySelector("#restartFinderSearch").addEventListener("click", function () {
        resetLuckyChest();
        document.getElementById("takeawayResultPanel").classList.add("d-none");
        const input = document.getElementById("inputAge");
        input.scrollIntoView({ block: "center", behavior: "smooth" });
        input.focus({ preventScroll: true });
    });
    panel.querySelector("#submitFinderStockAnswer").addEventListener("click", function () {
        const choices = Array.from(panel.querySelectorAll('input[name="finderStockFit"]'));
        const feedback = panel.querySelector("#finderAlternativeFeedback");
        if (!choices.some(choice => choice.checked)) {
            feedback.textContent = "תשובה חסרה. סמנו לפחות אפשרות אחת.";
            choices[0].focus();
        } else if (finderStockOptions.some((option, index) => choices[index].checked && !option.correct)) {
            feedback.textContent = "לא נכון, נסו שוב";
        } else if (finderStockOptions.some((option, index) => option.correct && !choices[index].checked)) {
            feedback.textContent = "תשובה חלקית. סמנו גם את האפשרויות הנכונות שחסרות.";
        } else {
            feedback.textContent = "נכון מאוד! בדיקת הזמינות במלאי וההתאמה לצורכי הלקוח מאפשרת להסביר מדוע המשחק מתאים לו.";
        }
        // Report the multiple-response practice separately from the scored customer quiz.
        const selectedChoices = choices.map((choice, index) => choice.checked ? "option-" + index : null).filter(Boolean);
        if (!selectedChoices.length) return;
        const session = window.kubiyaScorm;
        const api = window.pipwerks?.SCORM;
        if (!session?.connected || session.closed || session.mode !== "normal" || !api) return;
        try {
            const correctChoices = finderStockOptions.map((option, index) => option.correct ? "option-" + index : null).filter(Boolean);
            writeScormInteractions(api, [{id: "kubiya.finder.reason", type: "choice", response: selectedChoices.join(","),
                correct: correctChoices.join(","), result: selectedChoices.join(",") === correctChoices.join(",") ? "correct" : "wrong"}], learningUnitState.interactionIndices);
            if (api.save() !== true) throw new Error("Practice report commit failed");
            window.kubiyaProgress?.save();
        } catch (error) {
            console.warn("Multiple-response practice report failed:", error);
            feedback.textContent += " התשובה נבדקה, אך הדיווח למערכת לא נשמר. אפשר להגיש שוב.";
        }
    });
}

async function renderFinderResult(criteria, matchResult, shownIds = new Set()) {
    resetLuckyChest();
    const revealSequence = finderRevealSequence;
    const chest = document.getElementById("finderLuckyChest");
    const status = document.getElementById("luckyChestStatus");
    const submitButton = document.getElementById("findGameBtn");
    document.getElementById("takeawayResultPanel").classList.add("d-none");
    submitButton.disabled = true;
    chest.classList.add("is-searching");
    chest.setAttribute("aria-busy", "true");
    status.textContent = "מחפשים משחק מתאים במאגר…";
    const loadingGames = gamesCatalog.filter(game => game.showOnShelf !== false &&
        (!criteria || game.category === criteria.desiredCategory));
    let loadingIndex = 0;
    const showLoadingGame = () => {
        if (!loadingGames.length) return;
        const game = loadingGames[loadingIndex++ % loadingGames.length];
        document.getElementById("finderLoadingGame").innerHTML = renderGameImage(game, "finder-loading-cover", "");
    };
    showLoadingGame();
    finderLoadingTimer = setInterval(showLoadingGame, 400);
    if (!window.matchMedia("(max-width:767.98px)").matches) {
        chest.scrollIntoView({ block: "nearest", behavior: "smooth" });
    }

    // The local catalog match is already resolved; allow a short anticipation
    // before revealing it. A newer search, edit or reset cancels this reveal.
    await new Promise(resolve => setTimeout(resolve, 1400));
    if (revealSequence !== finderRevealSequence) return;
    clearInterval(finderLoadingTimer);
    finderLoadingTimer = null;
    document.getElementById("finderLoadingGame").innerHTML = "";
    chest.classList.remove("is-searching");
    if (!matchResult?.primaryGame) {
        chest.setAttribute("aria-busy", "false");
        status.textContent = "לא נמצא משחק מתאים. נסו לשנות את פרטי החיפוש.";
        submitButton.disabled = false;
        document.getElementById("findGameBtnLabel").textContent = "מציאת המשחק";
        return;
    }
    chest.classList.add("is-open");
    chest.setAttribute("aria-busy", "false");
    submitButton.disabled = false;
    document.getElementById("findGameBtnLabel").textContent = "מציאת המשחק";
    status.textContent = "";
    const output = document.getElementById("finderDynamicOutput");

    const primary = matchResult.primaryGame;
    const catMeta = categoriesMeta[primary.category];

    const timeExplanation = criteria?.desiredDuration === "unlimited"
        ? " לא הוגדרה מגבלת זמן."
        : " המשחק מתאים גם למסגרת הזמן המבוקשת.";
    const fitExplanation = !criteria ? "" : matchResult.isExactFit
        ? `התאמה מלאה! המשחק מתאים לגיל ${criteria.ageNum} (דירוג +${primary.minAge}) ול-${criteria.playersNum} משתתפים (טווח ${formatPlayerRange(primary)}).${timeExplanation}`
        : `זהו המשחק הקרוב ביותר בקטגוריית ${catMeta.shortName} לנתונים שהזנתם. שימו לב על הקופסה שנתוני המשחק: משתתפים ${formatPlayerRange(primary)}, גיל +${primary.minAge} ומשך ${primary.durationMinutes} דקות.`;

    const seen = new Set(shownIds);
    seen.add(primary.id);
    const nextResult = findBestMatchingGame(
        criteria?.ageNum ?? primary.minAge,
        criteria?.playersNum ?? primary.minPlayers,
        criteria?.desiredDuration ?? primary.durationBucket,
        criteria?.desiredCategory ?? primary.category,
        seen
    );
    output.innerHTML = renderFinderGameCard(primary, fitExplanation);
    const decision = document.getElementById("finderDecisionOutput");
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
    decision.querySelector("#acceptFinderGame")?.addEventListener("click", function () {
        document.getElementById("finderDecisionPanel").hidden = true;
        showFinderStockQuestion(primary);
        document.getElementById("takeawayResultPanel").classList.add("d-none");
        const question = document.getElementById("finderStockQuestion");
        question.scrollIntoView({ block: "nearest", behavior: "smooth" });
        question.focus({ preventScroll: true });
    });
    decision.querySelector("#rerollFinderGame").addEventListener("click", function () {
        if (!nextResult) return;
        this.disabled = true;
        renderFinderResult(criteria, nextResult, seen);
    });
    document.getElementById("finderDecisionPanel").hidden = false;
    document.getElementById("takeawayResultPanel").classList.remove("d-none");
    const editButton = document.getElementById("editFinderBtn");
    editButton.classList.remove("d-none");
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        output.animate([
            { opacity: 0, transform: "translateY(1rem)" },
            { opacity: 1, transform: "translateY(0)" }
        ], { duration: 350, easing: "ease-out" });
    }
    output.focus({ preventScroll: true });
}

// ============================================================================
// SCORM 1.2 - Milestone 3: detailed interactions and final score/status
// ============================================================================
function attemptScormInteractionReport() {
    const state = learningUnitState;
    const answer = state.simulationSummary;
    if (state.finalScoreSaved || !state.simulationFinished || !answer) return;
    if (simulationScenarios.some(scenario => !state.simulationAnswers[scenario.id])) return;

    const rows = simulationScenarios.map(function (scenario, i) {
        const chosen = state.simulationAnswers[scenario.id];
        const correct = scenario.options.find(option => option.isCorrect).gameId;
        return {
            id: "kubiya.sim." + (i + 1), type: "choice", response: chosen,
            correct, result: chosen === correct ? "correct" : "wrong"
        };
    });
    const finalScore = calculateSimulationScore(state.simulationAnswers, answer);
    const requiredAnswerProvided = answer.participantFit === "search";
    const lessonStatus = finalScore >= PASSING_SCORE && requiredAnswerProvided ? "passed" : "failed";
    const failureReason = requiredAnswerProvided ? "" : "טעות בשאלת התאמת מספר המשתתפים";

    const report = document.getElementById("assessmentReport");
    const retryButton = document.getElementById("retryAssessmentReport");
    retryButton.hidden = true;

    const session = window.kubiyaScorm;
    const api = window.pipwerks && window.pipwerks.SCORM;
    if (!session || !session.connected || session.closed || session.mode !== "normal" || !api) {
        report.textContent = "התוצאה מוצגת לתרגול בלבד.";
        return;
    }

    rows.push({id: "kubiya.takeaway.participant-fit", type: "choice", response: answer.participantFit,
        correct: "search", result: requiredAnswerProvided ? "correct" : "wrong"});


    try {
        writeScormInteractions(api, rows, state.interactionIndices);

        // The SCO decides pass/fail. A manifest mastery score could override the required question.
        const finalFields = [
            ["cmi.core.score.min", "0"],
            ["cmi.core.score.max", "100"],
            ["cmi.core.score.raw", String(finalScore)],
            ["cmi.core.lesson_status", lessonStatus],
            ["cmi.core.exit", "logout"]
        ];
        finalFields.unshift(["cmi.comments", failureReason]);
        for (const [name, value] of finalFields) {
            if (api.set(name, value) !== true) throw new Error("SCORM write failed: " + name);
        }
        if (api.save() !== true) throw new Error("SCORM commit failed");

        state.finalScoreSaved = true;
        report.textContent = "התוצאה נשמרה במודל.";
    } catch (error) {
        console.warn(error);
        report.textContent = "השמירה במודל נכשלה. אפשר לנסות לשלוח שוב.";
        retryButton.hidden = false;
    }
}

function writeScormInteractions(api, rows, indices) {
    const rawCount = api.get("cmi.interactions._count");
    const count = Number(rawCount);
    if (rawCount === "" || !Number.isInteger(count) || count < 0) {
        throw new Error("SCORM interaction count unavailable");
    }

    // Reuse indices restored from suspend_data; SCORM 1.2 IDs are write-only.
    let nextIndex = count;
    for (const row of rows) {
        const index = indices.has(row.id) ? indices.get(row.id) : nextIndex++;
        nextIndex = Math.max(nextIndex, index + 1);
        const base = "cmi.interactions." + index + ".";
        const fields = [["id", row.id], ["type", row.type],
            ["student_response", row.response.slice(0, 255)], ["result", row.result]];
        if (row.correct) fields.splice(2, 0, ["correct_responses.0.pattern", row.correct]);
        for (const [name, value] of fields) {
            if (api.set(base + name, value) !== true) throw new Error("SCORM write failed: " + base + name);
            if (name === "id") indices.set(row.id, index);
        }
    }
}
