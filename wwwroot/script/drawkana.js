// Draw kana: show a sound + script, the user draws the character, then compares.
'use strict';

const SETTINGS_KEY = 'drawkana.settings';
const DEFAULT_SETTINGS = { script: 'hiragana', groups: ['a', 'k'] };

/*
   Some sounds can be written with more than one kana. We always ask for the
   common one, and leave the rare / particle-only one out of the deck.
   The note is shown with the prompt so the user knows which one we mean.
*/
const SKIP_IN_DRAW = new Set(['ぢ', 'づ', 'を', 'ヂ', 'ヅ', 'ヲ']);

const NOTES = {
    // Hiragana
    'じ': 'ぢ is an alternate, rarely used character.',
    'ず': 'づ is an alternate, rarely used character.',
    'わ': 'は is used for the grammatical particle wa.',
    'え': 'へ is used for the grammatical particle e.',
    'お': 'を is used for the grammatical particle o.',
    // Katakana
    'ジ': 'ヂ is an alternate, rarely used character.',
    'ズ': 'ヅ is an alternate, rarely used character.',
    'ワ': 'ハ is used for the grammatical particle wa.',
    'エ': 'ヘ is used for the grammatical particle e.',
    'オ': 'ヲ is used for the grammatical particle o.',
    'ウォ': 'ヲ is traditionally used for the grammatical particle wo, which is usually written in hiragana as を.',
};

const $ = (id) => document.getElementById(id);
const screens = { setup: $('setup'), drill: $('drill'), results: $('results') };

/* ------------------------------------------------------------------
   Setup
   ------------------------------------------------------------------ */
let settings = { ...DEFAULT_SETTINGS, ...Site.load(SETTINGS_KEY, {}) };

function buildDeck() {
    return KanaSetup.buildDeck(settings, card => !SKIP_IN_DRAW.has(card.kana));
}

function refreshSetup() {
    settings = KanaSetup.read();
    Site.save(SETTINGS_KEY, settings);
    const count = buildDeck().length;
    $('start-btn').textContent = count ? `Start (${count} cards)` : 'Pick at least one row';
    $('start-btn').disabled = count === 0;
    $('extended-section').classList.toggle('hidden', settings.script === 'hiragana');
}

/* ------------------------------------------------------------------
   Drawing pad
   Strokes are stored as lists of points in 0..1 coordinates so the
   drawing survives the pad being resized (e.g. rotating a phone).
   ------------------------------------------------------------------ */
const pad = {
    canvas: $('canvas'),
    ctx: $('canvas').getContext('2d'),
    strokes: [],
    current: null,
    size: 0,
    dpr: 1,

    resize() {
        this.dpr = window.devicePixelRatio || 1;
        this.size = this.canvas.clientWidth;
        this.canvas.width = Math.round(this.size * this.dpr);
        this.canvas.height = Math.round(this.size * this.dpr);
        this.redraw();
    },

    clear() {
        this.strokes = [];
        this.current = null;
        this.redraw();
    },

    undo() {
        this.strokes.pop();
        this.redraw();
    },

    redraw() {
        const { ctx, canvas } = this;
        const px = canvas.width;
        ctx.clearRect(0, 0, px, px);
        ctx.strokeStyle = ctx.fillStyle = '#1a1a1a';
        ctx.lineWidth = px * 0.045;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';

        for (const stroke of this.strokes) {
            const pts = stroke.map(([x, y]) => [x * px, y * px]);
            if (pts.length === 1) {               // a tap = a dot
                ctx.beginPath();
                ctx.arc(pts[0][0], pts[0][1], ctx.lineWidth / 2, 0, Math.PI * 2);
                ctx.fill();
                continue;
            }
            // Smooth the line by curving through the midpoints.
            ctx.beginPath();
            ctx.moveTo(pts[0][0], pts[0][1]);
            for (let i = 1; i < pts.length - 1; i++) {
                const mx = (pts[i][0] + pts[i + 1][0]) / 2;
                const my = (pts[i][1] + pts[i + 1][1]) / 2;
                ctx.quadraticCurveTo(pts[i][0], pts[i][1], mx, my);
            }
            const last = pts[pts.length - 1];
            ctx.lineTo(last[0], last[1]);
            ctx.stroke();
        }
    },

    point(e) {
        const r = this.canvas.getBoundingClientRect();
        return [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height];
    },

    init() {
        const c = this.canvas;
        c.addEventListener('pointerdown', (e) => {
            if (e.button !== 0) return;
            e.preventDefault();
            c.setPointerCapture(e.pointerId);
            this.current = [this.point(e)];
            this.strokes.push(this.current);
            this.redraw();
        });
        c.addEventListener('pointermove', (e) => {
            if (!this.current) return;
            e.preventDefault();
            const events = e.getCoalescedEvents ? e.getCoalescedEvents() : [e];
            for (const ev of (events.length ? events : [e])) this.current.push(this.point(ev));
            this.redraw();
        });
        const end = () => { this.current = null; };
        c.addEventListener('pointerup', end);
        c.addEventListener('pointercancel', end);

        window.addEventListener('resize', () => this.resize());
    },
};

/* ------------------------------------------------------------------
   Drill
   ------------------------------------------------------------------ */
const drill = {
    queue: [],
    pos: 0,
    seen: new Set(),
    correct: 0,
    missed: new Map(),
    checked: false,
};

const keyOf = (card) => card.kana + card.script;

function startRound(cards) {
    drill.queue = Site.shuffle(cards);
    drill.pos = 0;
    drill.seen = new Set();
    drill.correct = 0;
    drill.missed = new Map();
    show('drill');
    pad.resize();               // the pad has a size only once it is visible
    showCard();
}

function currentCard() {
    return drill.queue[drill.pos];
}

function showCard() {
    const card = currentCard();
    drill.checked = false;
    drill.seen.add(keyOf(card));

    const badge = $('script-badge');
    badge.textContent = card.script;
    badge.className = 'script-badge ' + card.script;
    $('romaji').textContent = card.romaji[0];
    $('reveal').textContent = '';

    const note = NOTES[card.kana];
    $('note').textContent = note ?? '';
    $('note').classList.toggle('hidden', !note);

    const ref = $('reference');
    ref.textContent = card.kana;
    ref.classList.toggle('two', card.kana.length > 1);
    ref.classList.add('hidden');

    $('draw-controls').classList.remove('hidden');
    $('grade-controls').classList.add('hidden');
    $('overlay-btn').textContent = 'Hide overlay';

    $('count-label').textContent = `${drill.pos + 1} / ${drill.queue.length}`;
    $('score-label').textContent = `✓ ${drill.correct}`;
    $('progress-fill').style.width = `${(drill.pos / drill.queue.length) * 100}%`;

    pad.clear();
}

function check() {
    if (drill.checked) return;
    drill.checked = true;
    $('reveal').textContent = ' → ' + currentCard().kana;
    $('reference').classList.remove('hidden');
    $('draw-controls').classList.add('hidden');
    $('grade-controls').classList.remove('hidden');
}

function toggleOverlay() {
    const hidden = $('reference').classList.toggle('hidden');
    $('overlay-btn').textContent = hidden ? 'Show overlay' : 'Hide overlay';
}

function clearAndTrace() {
    pad.clear();
    $('reference').classList.remove('hidden');
    $('overlay-btn').textContent = 'Hide overlay';
}

function grade(isRight) {
    if (!drill.checked) return;
    const card = currentCard();
    if (isRight) {
        if (!drill.missed.has(keyOf(card))) drill.correct++;
    } else {
        drill.missed.set(keyOf(card), card);
        const gap = 3 + Math.floor(Math.random() * 3);
        drill.queue.splice(Math.min(drill.pos + 1 + gap, drill.queue.length), 0, card);
    }
    drill.pos++;
    if (drill.pos >= drill.queue.length) finishRound();
    else showCard();
}

/* ------------------------------------------------------------------
   Results
   ------------------------------------------------------------------ */
function finishRound() {
    const total = drill.seen.size;
    const pct = total ? Math.round((drill.correct / total) * 100) : 0;
    $('final-score').textContent = `${pct}%`;
    $('final-detail').textContent = `${drill.correct} of ${total} right on the first try`;

    const missed = [...drill.missed.values()];
    $('missed-card').classList.toggle('hidden', missed.length === 0);
    $('retry-missed-btn').classList.toggle('hidden', missed.length === 0);
    const list = $('missed-list');
    list.innerHTML = '';
    for (const card of missed) {
        const item = document.createElement('span');
        item.innerHTML = '<span class="jp" lang="ja"></span><span></span>';
        item.children[0].textContent = card.kana;
        item.children[1].textContent = card.romaji[0];
        list.appendChild(item);
    }
    show('results');
}

function show(name) {
    for (const [key, el] of Object.entries(screens)) el.classList.toggle('hidden', key !== name);
    window.scrollTo(0, 0);
}

/* ------------------------------------------------------------------
   Wiring
   ------------------------------------------------------------------ */
function init() {
    KanaSetup.buildGroupChips();
    KanaSetup.apply(settings);
    refreshSetup();
    pad.init();

    $('setup').addEventListener('change', refreshSetup);
    KanaSetup.wireSelectButtons(refreshSetup);
    $('start-btn').addEventListener('click', () => startRound(buildDeck()));

    $('undo-btn').addEventListener('click', () => pad.undo());
    $('clear-btn').addEventListener('click', () => pad.clear());
    $('check-btn').addEventListener('click', check);
    $('overlay-btn').addEventListener('click', toggleOverlay);
    $('retry-btn').addEventListener('click', clearAndTrace);
    $('gotit-btn').addEventListener('click', () => grade(true));
    $('missed-btn').addEventListener('click', () => grade(false));

    $('quit-btn').addEventListener('click', finishRound);
    $('again-btn').addEventListener('click', () => startRound(buildDeck()));
    $('retry-missed-btn').addEventListener('click', () => startRound([...drill.missed.values()]));
    $('settings-btn').addEventListener('click', () => show('setup'));

    document.addEventListener('keydown', (e) => {
        if (screens.drill.classList.contains('hidden')) return;
        if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') {
            e.preventDefault();
            pad.undo();
        } else if (e.key === 'Enter' && e.target.tagName !== 'BUTTON') {
            e.preventDefault();
            if (drill.checked) grade(true); else check();
        }
    });
}

init();
