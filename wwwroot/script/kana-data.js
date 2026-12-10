// Kana data and setup helpers shared by kana.html and drawkana.html.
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

/* ------------------------------------------------------------------
   Shared helpers for the kana pages' setup screens.
   Markup expected: radio inputs name="script", and containers
   #chips-basic, #chips-dakuten, #chips-combo, #chips-extended.
   ------------------------------------------------------------------ */
const KanaSetup = {
    /** Add a checkbox chip for every group into its section's container. */
    buildGroupChips() {
        for (const group of KANA_GROUPS) {
            const label = document.createElement('label');
            label.className = 'chip';
            label.innerHTML = `<input type="checkbox" name="group" value="${group.id}"><span class="jp"></span>`;
            label.querySelector('span').textContent = group.label;
            document.getElementById('chips-' + group.section).appendChild(label);
        }
    },

    /** Check the script radio and group checkboxes that match settings. */
    apply(settings) {
        document.querySelectorAll('input[name="script"]').forEach(r => r.checked = r.value === settings.script);
        document.querySelectorAll('input[name="group"]').forEach(c => c.checked = settings.groups.includes(c.value));
    },

    /** Read { script, groups } from the form. */
    read() {
        return {
            script: document.querySelector('input[name="script"]:checked')?.value ?? 'hiragana',
            groups: [...document.querySelectorAll('input[name="group"]:checked')].map(c => c.value),
        };
    },

    /** Wire the All / None buttons (data-select="<section>" data-on="1|0"). */
    wireSelectButtons(onChange) {
        document.querySelectorAll('[data-select]').forEach(btn => {
            btn.addEventListener('click', () => {
                const on = btn.dataset.on === '1';
                document.getElementById('chips-' + btn.dataset.select)
                    .querySelectorAll('input').forEach(c => c.checked = on);
                onChange();
            });
        });
    },

    /**
     * Build cards { kana, script, romaji[] } for the chosen script and groups.
     * `keep(card)` can filter cards out.
     */
    buildDeck(settings, keep = () => true) {
        const cards = [];
        const scripts = settings.script === 'both' ? ['hiragana', 'katakana'] : [settings.script];
        for (const group of KANA_GROUPS) {
            if (!settings.groups.includes(group.id)) continue;
            for (const [hira, kata, ...romaji] of group.items) {
                for (const script of scripts) {
                    const kana = script === 'hiragana' ? hira : kata;
                    if (kana) {
                        const card = { kana, script, romaji };
                        if (keep(card)) cards.push(card);
                    }
                }
            }
        }
        return cards;
    },
};
