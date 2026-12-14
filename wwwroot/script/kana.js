// Kana flashcards: show a kana, the user gives its romaji.
'use strict';

const SETTINGS_KEY = 'kana.settings';
const DEFAULT_SETTINGS = { script: 'hiragana', groups: ['a', 'k'], mode: 'type' };

/* ------------------------------------------------------------------
   Element lookups
   ------------------------------------------------------------------ */
const $ = (id) => document.getElementById(id);
const screens = { setup: $('setup'), drill: $('drill'), results: $('results') };

/* ------------------------------------------------------------------
   Setup screen
   ------------------------------------------------------------------ */
let settings = { ...DEFAULT_SETTINGS, ...Site.load(SETTINGS_KEY, {}) };

function readSettingsFromForm() {
    settings = {
        ...KanaSetup.read(),
        mode: document.querySelector('input[name="mode"]:checked')?.value ?? 'type',
    };
    Site.save(SETTINGS_KEY, settings);
}

function buildDeck() {
    return KanaSetup.buildDeck(settings);
}

function refreshSetup() {
    readSettingsFromForm();
    const count = buildDeck().length;
    $('start-btn').textContent = count ? `Start (${count} cards)` : 'Pick at least one row';
    $('start-btn').disabled = count === 0;
    $('extended-section').classList.toggle('hidden', settings.script === 'hiragana');
    $('mode-hint').textContent = settings.mode === 'type'
        ? 'Type the romaji and press Check.'
        : 'Say it in your head (or out loud), then flip the card and be honest!';
}

/* ------------------------------------------------------------------
   Drill
   ------------------------------------------------------------------ */
const drill = {
    queue: [],        // cards still to show (current card is queue[pos])
    pos: 0,
    seen: new Set(),  // unique cards shown so far this round
    correct: 0,       // right on the first try
    missed: new Map(),// kana -> card, for cards missed at least once
    answered: false,  // has the current card been graded yet?
};

function startRound(cards) {
    drill.queue = Site.shuffle(cards);
    drill.pos = 0;
    drill.seen = new Set();
    drill.correct = 0;
    drill.missed = new Map();

    const typing = settings.mode === 'type';
    $('answer-form').classList.toggle('hidden', !typing);
    $('flip-controls').classList.toggle('hidden', typing);
    $('flashcard').classList.toggle('tappable', !typing);

    show('drill');
    showCard();
}

function currentCard() {
    return drill.queue[drill.pos];
}

function showCard() {
    const card = currentCard();
    drill.answered = false;
    drill.seen.add(card.kana + card.script);

    $('kana').textContent = card.kana;
    $('script-label').textContent = settings.script === 'both' ? card.script : '';
    $('answer').textContent = '';
    $('feedback').textContent = '';
    $('flashcard').classList.remove('correct', 'wrong', 'compare', 'long');
    $('typed-col').classList.add('hidden');

    $('count-label').textContent = `${drill.pos + 1} / ${drill.queue.length}`;
    $('score-label').textContent = `✓ ${drill.correct}`;
    $('progress-fill').style.width = `${(drill.pos / drill.queue.length) * 100}%`;

    if (settings.mode === 'type') {
        const input = $('answer-input');
        input.value = '';
        input.readOnly = false;
        $('check-btn').textContent = 'Check';
        $('dunno-btn').disabled = false;
        input.focus();
    } else {
        $('reveal-btn').classList.remove('hidden');
        $('grade-row').classList.add('hidden');
    }
}

function answerText(card) {
    const [main, ...alts] = card.romaji;
    return alts.length ? `${main}  (${alts.join(' / ')})` : main;
}

function normalize(text) {
    return text.toLowerCase().replace(/[^a-z]/g, '');
}

/** Record the result for the current card. */
function grade(isRight) {
    const card = currentCard();
    drill.answered = true;
    $('answer').textContent = answerText(card);
    $('flashcard').classList.add(isRight ? 'correct' : 'wrong');

    if (isRight) {
        if (!drill.missed.has(card.kana + card.script)) drill.correct++;
    } else {
        drill.missed.set(card.kana + card.script, card);
        // Bring the card back a few cards from now so it gets another look.
        const gap = 3 + Math.floor(Math.random() * 3);
        const at = Math.min(drill.pos + 1 + gap, drill.queue.length);
        drill.queue.splice(at, 0, card);
    }
    $('score-label').textContent = `✓ ${drill.correct}`;
    $('count-label').textContent = `${drill.pos + 1} / ${drill.queue.length}`;
}

function next() {
    drill.pos++;
    if (drill.pos >= drill.queue.length) finishRound();
    else showCard();
}

// --- Type mode ---
function onSubmitAnswer(event) {
    event.preventDefault();
    if (drill.answered) return next();

    const input = $('answer-input');
    const guess = normalize(input.value);
    if (!guess) return;                       // ignore empty submits

    const card = currentCard();
    const isRight = card.romaji.includes(guess);
    grade(isRight);
    if (isRight) {
        $('feedback').textContent = 'Correct!';
    } else {
        const typed = kanaForRomaji(guess, card.script);
        if (typed && typed.kana !== card.kana) {
            showTypedKana(typed, card);
            $('feedback').textContent = `That's ${typed.kana} (${typed.romaji}), not ${card.kana}. It'll come back soon.`;
        } else {
            $('feedback').textContent = `You typed “${input.value.trim()}”. It'll come back soon.`;
        }
    }
    input.readOnly = true;
    $('check-btn').textContent = 'Next →';
    $('dunno-btn').disabled = true;
    input.focus({ preventScroll: true });      // keep the phone keyboard up
}

/**
 * Find the kana (in the card's script) whose reading is `romaji`, searching
 * every row, not just the ones selected. Returns { kana, romaji } or null.
 */
function kanaForRomaji(romaji, script) {
    for (const group of KANA_GROUPS) {
        for (const [hira, kata, ...readings] of group.items) {
            const kana = script === 'hiragana' ? hira : kata;
            if (kana && readings.includes(romaji)) return { kana, romaji: readings[0] };
        }
    }
    return null;
}

/** Show the kana the user typed next to the correct one. */
function showTypedKana(typed, card) {
    $('typed-kana').textContent = typed.kana;
    $('typed-label').textContent = `you typed ${typed.romaji}`;
    $('typed-col').classList.remove('hidden');
    $('flashcard').classList.add('compare');
    $('flashcard').classList.toggle('long', typed.kana.length > 1 || card.kana.length > 1);
}

function onDontKnow() {
    if (drill.answered) return;
    grade(false);
    $('feedback').textContent = "No worries — it'll come back soon.";
    $('answer-input').readOnly = true;
    $('check-btn').textContent = 'Next →';
    $('dunno-btn').disabled = true;
    $('answer-input').focus({ preventScroll: true });
}

// --- Flip mode ---
function reveal() {
    if (settings.mode !== 'flip' || drill.answered || !$('grade-row').classList.contains('hidden')) return;
    $('answer').textContent = answerText(currentCard());
    $('reveal-btn').classList.add('hidden');
    $('grade-row').classList.remove('hidden');
}

function flipGrade(isRight) {
    if (drill.answered) return;
    grade(isRight);
    next();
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

/* ------------------------------------------------------------------
   Screen switching & wiring
   ------------------------------------------------------------------ */
function show(name) {
    for (const [key, el] of Object.entries(screens)) el.classList.toggle('hidden', key !== name);
    if (name !== 'drill') document.body.classList.remove('keyboard-open');
    window.scrollTo(0, 0);
}

/* ------------------------------------------------------------------
   Phone keyboard handling
   When the on-screen keyboard is up, the phone would scroll the page to
   keep the input visible, pushing the kana off the top. Instead, while
   the input has focus on a touch device, we switch to a compact layout
   sized to the visible area (--vvh) so everything fits above the keyboard.
   ------------------------------------------------------------------ */
const touchDevice = window.matchMedia('(pointer: coarse)').matches;

function updateKeyboardLayout() {
    const height = window.visualViewport ? window.visualViewport.height : window.innerHeight;
    document.documentElement.style.setProperty('--vvh', `${height}px`);

    const typing = touchDevice
        && document.activeElement === $('answer-input')
        && !screens.drill.classList.contains('hidden');
    document.body.classList.toggle('keyboard-open', typing);
    if (typing) window.scrollTo(0, 0);
}

function init() {
    const input = $('answer-input');
    input.addEventListener('focus', updateKeyboardLayout);
    input.addEventListener('blur', () => setTimeout(updateKeyboardLayout, 50));
    if (window.visualViewport) {
        window.visualViewport.addEventListener('resize', updateKeyboardLayout);
        window.visualViewport.addEventListener('scroll', () => {
            if (document.body.classList.contains('keyboard-open')) window.scrollTo(0, 0);
        });
    }

    KanaSetup.buildGroupChips();
    KanaSetup.apply(settings);
    document.querySelectorAll('input[name="mode"]').forEach(r => r.checked = r.value === settings.mode);
    refreshSetup();

    $('setup').addEventListener('change', refreshSetup);
    KanaSetup.wireSelectButtons(refreshSetup);
    $('start-btn').addEventListener('click', () => startRound(buildDeck()));

    $('answer-form').addEventListener('submit', onSubmitAnswer);
    $('dunno-btn').addEventListener('click', onDontKnow);

    $('reveal-btn').addEventListener('click', reveal);
    $('flashcard').addEventListener('click', reveal);
    $('gotit-btn').addEventListener('click', () => flipGrade(true));
    $('missed-btn').addEventListener('click', () => flipGrade(false));

    $('quit-btn').addEventListener('click', finishRound);
    $('again-btn').addEventListener('click', () => startRound(buildDeck()));
    $('retry-missed-btn').addEventListener('click', () => startRound([...drill.missed.values()]));
    $('settings-btn').addEventListener('click', () => show('setup'));

    // Keyboard shortcuts for flip mode on a computer.
    document.addEventListener('keydown', (e) => {
        if (screens.drill.classList.contains('hidden') || settings.mode !== 'flip') return;
        if (e.key === ' ' || e.key === 'Enter') {
            e.preventDefault();
            if ($('grade-row').classList.contains('hidden')) reveal(); else flipGrade(true);
        } else if (!$('grade-row').classList.contains('hidden')) {
            if (e.key === 'ArrowRight' || e.key === '2') flipGrade(true);
            if (e.key === 'ArrowLeft' || e.key === '1') flipGrade(false);
        }
    });
}

init();
