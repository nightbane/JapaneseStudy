// Kanji list: every chapter's Genki kanji, plus the extra parts needed for them.
'use strict';

/** Build a link tile for one kanji / radical. */
function makeTile(entry, isPart) {
    const a = document.createElement('a');
    a.className = 'tile' + (entry.radical ? ' part' : '');   // dashed = radical only
    a.href = KanjiData.detailUrl(entry);
    a.innerHTML = '<span class="glyph" lang="ja"></span><span class="label"></span>';
    a.querySelector('.glyph').textContent = KanjiData.char(entry);
    a.querySelector('.label').textContent = entry.name;
    if (isPart && entry.genkiChapter) {
        const badge = document.createElement('span');
        badge.className = 'badge';
        badge.textContent = entry.genkiChapter;
        badge.title = `Genki teaches this in chapter ${entry.genkiChapter}`;
        a.appendChild(badge);
    }
    return a;
}

function grid(entries, isPart) {
    const div = document.createElement('div');
    div.className = 'tile-grid';
    for (const e of entries) div.appendChild(makeTile(e, isPart));
    return div;
}

function render() {
    const jump = document.getElementById('jump');
    const container = document.getElementById('chapters');

    for (const { chapter, kanji, parts } of KanjiData.chapters()) {
        const id = 'ch' + chapter;

        const link = document.createElement('a');
        link.href = '#' + id;
        link.textContent = 'Ch ' + chapter;
        jump.appendChild(link);

        const section = document.createElement('section');
        section.className = 'card chapter';
        section.id = id;
        section.innerHTML = `<h2>Chapter ${chapter} <span class="count">${kanji.length} kanji</span></h2>
            <div class="chapter-body"><div class="main"></div><div class="parts"></div></div>`;
        section.querySelector('.main').appendChild(grid(kanji, false));

        if (parts.length) {
            const partsBox = section.querySelector('.parts');
            const h3 = document.createElement('h3');
            h3.textContent = 'Extra parts';
            partsBox.append(h3, grid(parts, true));
        }
        container.appendChild(section);
    }
}

render();
