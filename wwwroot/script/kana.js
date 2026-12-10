// Kana flashcards: show a kana, the user gives its romaji.
'use strict';

/* ------------------------------------------------------------------
   Data
   Each entry: [hiragana, katakana, primaryRomaji, ...otherAcceptedSpellings]
   A null hiragana means the sound is katakana-only.
   ------------------------------------------------------------------ */
const KANA_GROUPS = [
    // ----- Basic (gojūon) -----
    { id: 'a', section: 'basic', label: 'あ', items: [
        ['あ', 'ア', 'a'], ['い', 'イ', 'i'], ['う', 'ウ', 'u'], ['え', 'エ', 'e'], ['お', 'オ', 'o'] ] },
    { id: 'k', section: 'basic', label: 'か', items: [
        ['か', 'カ', 'ka'], ['き', 'キ', 'ki'], ['く', 'ク', 'ku'], ['け', 'ケ', 'ke'], ['こ', 'コ', 'ko'] ] },
    { id: 's', section: 'basic', label: 'さ', items: [
        ['さ', 'サ', 'sa'], ['し', 'シ', 'shi', 'si'], ['す', 'ス', 'su'], ['せ', 'セ', 'se'], ['そ', 'ソ', 'so'] ] },
    { id: 't', section: 'basic', label: 'た', items: [
        ['た', 'タ', 'ta'], ['ち', 'チ', 'chi', 'ti'], ['つ', 'ツ', 'tsu', 'tu'], ['て', 'テ', 'te'], ['と', 'ト', 'to'] ] },
    { id: 'n', section: 'basic', label: 'な', items: [
        ['な', 'ナ', 'na'], ['に', 'ニ', 'ni'], ['ぬ', 'ヌ', 'nu'], ['ね', 'ネ', 'ne'], ['の', 'ノ', 'no'] ] },
    { id: 'h', section: 'basic', label: 'は', items: [
        ['は', 'ハ', 'ha'], ['ひ', 'ヒ', 'hi'], ['ふ', 'フ', 'fu', 'hu'], ['へ', 'ヘ', 'he'], ['ほ', 'ホ', 'ho'] ] },
    { id: 'm', section: 'basic', label: 'ま', items: [
        ['ま', 'マ', 'ma'], ['み', 'ミ', 'mi'], ['む', 'ム', 'mu'], ['め', 'メ', 'me'], ['も', 'モ', 'mo'] ] },
    { id: 'y', section: 'basic', label: 'や', items: [
        ['や', 'ヤ', 'ya'], ['ゆ', 'ユ', 'yu'], ['よ', 'ヨ', 'yo'] ] },
    { id: 'r', section: 'basic', label: 'ら', items: [
        ['ら', 'ラ', 'ra'], ['り', 'リ', 'ri'], ['る', 'ル', 'ru'], ['れ', 'レ', 're'], ['ろ', 'ロ', 'ro'] ] },
    { id: 'w', section: 'basic', label: 'わ', items: [
        ['わ', 'ワ', 'wa'], ['を', 'ヲ', 'o', 'wo'] ] },
    { id: 'nn', section: 'basic', label: 'ん', items: [
        ['ん', 'ン', 'n', 'nn'] ] },

    // ----- Dakuten / handakuten -----
    { id: 'g', section: 'dakuten', label: 'が', items: [
        ['が', 'ガ', 'ga'], ['ぎ', 'ギ', 'gi'], ['ぐ', 'グ', 'gu'], ['げ', 'ゲ', 'ge'], ['ご', 'ゴ', 'go'] ] },
    { id: 'z', section: 'dakuten', label: 'ざ', items: [
        ['ざ', 'ザ', 'za'], ['じ', 'ジ', 'ji', 'zi'], ['ず', 'ズ', 'zu'], ['ぜ', 'ゼ', 'ze'], ['ぞ', 'ゾ', 'zo'] ] },
    { id: 'd', section: 'dakuten', label: 'だ', items: [
        ['だ', 'ダ', 'da'], ['ぢ', 'ヂ', 'ji', 'di', 'zi'], ['づ', 'ヅ', 'zu', 'du'], ['で', 'デ', 'de'], ['ど', 'ド', 'do'] ] },
    { id: 'b', section: 'dakuten', label: 'ば', items: [
        ['ば', 'バ', 'ba'], ['び', 'ビ', 'bi'], ['ぶ', 'ブ', 'bu'], ['べ', 'ベ', 'be'], ['ぼ', 'ボ', 'bo'] ] },
    { id: 'p', section: 'dakuten', label: 'ぱ', items: [
        ['ぱ', 'パ', 'pa'], ['ぴ', 'ピ', 'pi'], ['ぷ', 'プ', 'pu'], ['ぺ', 'ペ', 'pe'], ['ぽ', 'ポ', 'po'] ] },

    // ----- Combinations (yōon) -----
    { id: 'ky', section: 'combo', label: 'きゃ', items: [
        ['きゃ', 'キャ', 'kya'], ['きゅ', 'キュ', 'kyu'], ['きょ', 'キョ', 'kyo'] ] },
    { id: 'sh', section: 'combo', label: 'しゃ', items: [
        ['しゃ', 'シャ', 'sha', 'sya'], ['しゅ', 'シュ', 'shu', 'syu'], ['しょ', 'ショ', 'sho', 'syo'] ] },
    { id: 'ch', section: 'combo', label: 'ちゃ', items: [
        ['ちゃ', 'チャ', 'cha', 'tya', 'cya'], ['ちゅ', 'チュ', 'chu', 'tyu', 'cyu'], ['ちょ', 'チョ', 'cho', 'tyo', 'cyo'] ] },
    { id: 'ny', section: 'combo', label: 'にゃ', items: [
        ['にゃ', 'ニャ', 'nya'], ['にゅ', 'ニュ', 'nyu'], ['にょ', 'ニョ', 'nyo'] ] },
    { id: 'hy', section: 'combo', label: 'ひゃ', items: [
        ['ひゃ', 'ヒャ', 'hya'], ['ひゅ', 'ヒュ', 'hyu'], ['ひょ', 'ヒョ', 'hyo'] ] },
    { id: 'my', section: 'combo', label: 'みゃ', items: [
        ['みゃ', 'ミャ', 'mya'], ['みゅ', 'ミュ', 'myu'], ['みょ', 'ミョ', 'myo'] ] },
    { id: 'ry', section: 'combo', label: 'りゃ', items: [
        ['りゃ', 'リャ', 'rya'], ['りゅ', 'リュ', 'ryu'], ['りょ', 'リョ', 'ryo'] ] },
    { id: 'gy', section: 'combo', label: 'ぎゃ', items: [
        ['ぎゃ', 'ギャ', 'gya'], ['ぎゅ', 'ギュ', 'gyu'], ['ぎょ', 'ギョ', 'gyo'] ] },
    { id: 'j', section: 'combo', label: 'じゃ', items: [
        ['じゃ', 'ジャ', 'ja', 'jya', 'zya'], ['じゅ', 'ジュ', 'ju', 'jyu', 'zyu'], ['じょ', 'ジョ', 'jo', 'jyo', 'zyo'] ] },
    { id: 'by', section: 'combo', label: 'びゃ', items: [
        ['びゃ', 'ビャ', 'bya'], ['びゅ', 'ビュ', 'byu'], ['びょ', 'ビョ', 'byo'] ] },
    { id: 'py', section: 'combo', label: 'ぴゃ', items: [
        ['ぴゃ', 'ピャ', 'pya'], ['ぴゅ', 'ピュ', 'pyu'], ['ぴょ', 'ピョ', 'pyo'] ] },

    // ----- Katakana-only sounds for loanwords -----
    { id: 'ext', section: 'extended', label: 'ファ ティ ウィ …', items: [
        [null, 'ファ', 'fa'], [null, 'フィ', 'fi'], [null, 'フェ', 'fe'], [null, 'フォ', 'fo'],
        [null, 'ティ', 'ti'], [null, 'ディ', 'di'], [null, 'デュ', 'dyu', 'du'],
        [null, 'ウィ', 'wi'], [null, 'ウェ', 'we'], [null, 'ウォ', 'wo'],
        [null, 'シェ', 'she'], [null, 'ジェ', 'je'], [null, 'チェ', 'che'], [null, 'ヴ', 'vu'] ] },
];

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

function buildGroupChips() {
    for (const group of KANA_GROUPS) {
        const label = document.createElement('label');
        label.className = 'chip';
        label.innerHTML = `<input type="checkbox" name="group" value="${group.id}"><span class="jp"></span>`;
        label.querySelector('span').textContent = group.label;
        $('chips-' + group.section).appendChild(label);
    }
}

function applySettingsToForm() {
    document.querySelectorAll('input[name="script"]').forEach(r => r.checked = r.value === settings.script);
    document.querySelectorAll('input[name="mode"]').forEach(r => r.checked = r.value === settings.mode);
    document.querySelectorAll('input[name="group"]').forEach(c => c.checked = settings.groups.includes(c.value));
}

function readSettingsFromForm() {
    settings = {
        script: document.querySelector('input[name="script"]:checked')?.value ?? 'hiragana',
        mode: document.querySelector('input[name="mode"]:checked')?.value ?? 'type',
        groups: [...document.querySelectorAll('input[name="group"]:checked')].map(c => c.value),
    };
    Site.save(SETTINGS_KEY, settings);
}

/** Build the list of cards for the current settings. */
function buildDeck() {
    const cards = [];
    const scripts = settings.script === 'both' ? ['hiragana', 'katakana'] : [settings.script];
    for (const group of KANA_GROUPS) {
        if (!settings.groups.includes(group.id)) continue;
        for (const [hira, kata, ...romaji] of group.items) {
            for (const script of scripts) {
                const kana = script === 'hiragana' ? hira : kata;
                if (kana) cards.push({ kana, script, romaji });
            }
        }
    }
    return cards;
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
    $('flashcard').classList.remove('correct', 'wrong');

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
    $('feedback').textContent = isRight ? 'Correct!' : `You typed “${input.value.trim()}”. It'll come back soon.`;
    input.readOnly = true;
    $('check-btn').textContent = 'Next →';
    $('dunno-btn').disabled = true;
    input.focus({ preventScroll: true });      // keep the phone keyboard up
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
    window.scrollTo(0, 0);
}

function init() {
    buildGroupChips();
    applySettingsToForm();
    refreshSetup();

    $('setup').addEventListener('change', refreshSetup);
    document.querySelectorAll('[data-select]').forEach(btn => {
        btn.addEventListener('click', () => {
            const on = btn.dataset.on === '1';
            $('chips-' + btn.dataset.select).querySelectorAll('input').forEach(c => c.checked = on);
            refreshSetup();
        });
    });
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
