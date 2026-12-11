// Kanji detail page: kanjidetail.html?k=<kanji>
'use strict';

const $ = (id) => document.getElementById(id);

function tile(entry) {
    const a = document.createElement('a');
    a.className = 'tile' + (entry.radical ? ' part' : '');   // dashed = radical only, not a kanji
    a.href = KanjiData.detailUrl(entry);
    a.innerHTML = '<span class="glyph" lang="ja"></span><span class="label"></span>';
    a.querySelector('.glyph').textContent = KanjiData.char(entry);
    a.querySelector('.label').textContent = entry.name;
    return a;
}

/** Render readings; for kun'yomi, "た.べる" shows the okurigana (べる) greyed out. */
function readings(list) {
    const frag = document.createDocumentFragment();
    if (!list.length) {
        const none = document.createElement('span');
        none.className = 'muted';
        none.textContent = '—';
        frag.appendChild(none);
        return frag;
    }
    for (const r of list) {
        const span = document.createElement('span');
        span.className = 'r';
        const [stem, okuri] = r.split('.');
        span.textContent = stem;
        if (okuri) {
            const o = document.createElement('span');
            o.className = 'okuri';
            o.textContent = okuri;
            span.appendChild(o);
        }
        frag.appendChild(span);
    }
    return frag;
}

function chapterNote(entry) {
    const notes = [];
    if (entry.radical) notes.push('Radical only (not a kanji)');
    else if (entry.genkiChapter) notes.push(`Genki ch. ${entry.genkiChapter}`);
    else notes.push('Kanji, not learned yet');
    if (entry.displayChapter !== entry.genkiChapter) notes.push(`Used as a part from ch. ${entry.displayChapter}`);
    notes.push(`${entry.strokes} stroke${entry.strokes === 1 ? '' : 's'}`);
    return notes;
}

function setNavLink(link, entry) {
    if (!entry) {
        link.classList.add('disabled');
        return;
    }
    link.href = KanjiData.detailUrl(entry);
    link.querySelector('.glyph-sm').textContent = KanjiData.char(entry);
    link.title = entry.name;
}

function render() {
    const key = new URLSearchParams(location.search).get('k');
    const entry = key && KanjiData.byChar(key);
    if (!entry) {
        $('not-found').classList.remove('hidden');
        $('prev-link').classList.add('disabled');
        $('next-link').classList.add('disabled');
        return;
    }

    const ch = KanjiData.char(entry);
    document.title = `${ch} ${entry.name} · Genki Study Tools`;
    $('list-link').href = `kanji.html#ch${entry.displayChapter}`;

    $('big').textContent = ch;
    $('name').textContent = entry.name;
    const strokeUrl = KanjiData.strokeOrderUrl(entry);
    if (strokeUrl) {
        $('stroke-link').href = strokeUrl;
        $('stroke-link').classList.remove('hidden');
    }
    for (const note of chapterNote(entry)) {
        const span = document.createElement('span');
        span.textContent = note;
        $('meta').appendChild(span);
    }

    $('onyomi').appendChild(readings(entry.onyomi));
    $('kunyomi').appendChild(readings(entry.kunyomi));
    $('readings-card').classList.toggle('hidden', !entry.onyomi.length && !entry.kunyomi.length);

    for (const name of entry.radicals) {
        const part = KanjiData.byName(name);
        if (part) $('radicals').appendChild(tile(part));
    }
    $('no-radicals').classList.toggle('hidden', entry.radicals.length > 0);

    $('story').textContent = entry.story || '';
    $('story-card').classList.toggle('hidden', !entry.story);

    for (const w of entry.words) {
        const li = document.createElement('li');
        li.innerHTML = '<span class="w" lang="ja"></span><span class="rd" lang="ja"></span><span class="m"></span>';
        li.children[0].textContent = w.word;
        li.children[1].textContent = w.reading;
        li.children[2].textContent = w.meaning;
        $('words').appendChild(li);
    }
    $('words-card').classList.toggle('hidden', entry.words.length === 0);

    const users = KanjiData.usedIn(entry);
    for (const u of users) $('used-in').appendChild(tile(u));
    $('used-card').classList.toggle('hidden', users.length === 0);

    const order = KanjiData.ordered();
    const i = order.indexOf(entry);
    setNavLink($('prev-link'), order[i - 1]);
    setNavLink($('next-link'), order[i + 1]);

    $('detail').classList.remove('hidden');
}

render();
