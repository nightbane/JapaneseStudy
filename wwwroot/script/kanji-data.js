// Kanji and radical data for the kanji pages (kanji.html, kanjidetail.html).
//
// One object per kanji or radical:
//   name           English keyword. Must be unique: radicals[] refers to other entries by name.
//   entity         HTML entity of the character, e.g. "&#x65E5;" for 日.
//   kunyomi        Japanese readings in hiragana. A "." marks where okurigana starts (た.べる = 食べる).
//   onyomi         Chinese-derived readings in katakana.
//   words          Genki vocabulary using it: { word, reading, meaning }.
//   genkiChapter   Chapter Genki teaches it in, or null if Genki doesn't teach it.
//   radical        true = radical only (a building block, not a real kanji).
//                  false with no genkiChapter = a real kanji you just haven't learned yet.
//   displayChapter First chapter it appears on this site (earlier if it's needed as a part).
//   strokes        Stroke count.
//   radicals       Names of the parts it's built from (empty for basic building blocks).
//   story          A memory hook tying the parts together.
'use strict';

const KANJI = [
    {
        "name": "one",
        "entity": "&#x4E00;",
        "kunyomi": ["ひと.つ"],
        "onyomi": ["イチ", "イツ"],
        "words": [
            {"word": "一時", "reading": "いちじ", "meaning": "one o'clock"},
            {"word": "一つ", "reading": "ひとつ", "meaning": "one (thing)"},
            {"word": "一年生", "reading": "いちねんせい", "meaning": "first-year student"}
        ],
        "genkiChapter": 3,
        "radical": false,
        "displayChapter": 3,
        "strokes": 1,
        "radicals": [],
        "story": "A single line: one."
    },
    {
        "name": "two",
        "entity": "&#x4E8C;",
        "kunyomi": ["ふた.つ"],
        "onyomi": ["ニ"],
        "words": [
            {"word": "二時", "reading": "にじ", "meaning": "two o'clock"},
            {"word": "二つ", "reading": "ふたつ", "meaning": "two (things)"},
            {"word": "二年生", "reading": "にねんせい", "meaning": "second-year student"}
        ],
        "genkiChapter": 3,
        "radical": false,
        "displayChapter": 3,
        "strokes": 2,
        "radicals": [],
        "story": "Two lines: two."
    },
    {
        "name": "three",
        "entity": "&#x4E09;",
        "kunyomi": ["み", "みっ.つ"],
        "onyomi": ["サン"],
        "words": [
            {"word": "三時", "reading": "さんじ", "meaning": "three o'clock"},
            {"word": "三つ", "reading": "みっつ", "meaning": "three (things)"},
            {"word": "三月", "reading": "さんがつ", "meaning": "March"}
        ],
        "genkiChapter": 3,
        "radical": false,
        "displayChapter": 3,
        "strokes": 3,
        "radicals": [],
        "story": "Three lines: three."
    },
    {
        "name": "four",
        "entity": "&#x56DB;",
        "kunyomi": ["よ", "よっ.つ", "よん"],
        "onyomi": ["シ"],
        "words": [
            {"word": "四時", "reading": "よじ", "meaning": "four o'clock"},
            {"word": "四つ", "reading": "よっつ", "meaning": "four (things)"},
            {"word": "四月", "reading": "しがつ", "meaning": "April"}
        ],
        "genkiChapter": 3,
        "radical": false,
        "displayChapter": 3,
        "strokes": 5,
        "radicals": ["box", "legs"],
        "story": "A box (囗) with legs (儿) inside: a table with four legs, packed in a box."
    },
    {
        "name": "five",
        "entity": "&#x4E94;",
        "kunyomi": ["いつ.つ"],
        "onyomi": ["ゴ"],
        "words": [
            {"word": "五時", "reading": "ごじ", "meaning": "five o'clock"},
            {"word": "五つ", "reading": "いつつ", "meaning": "five (things)"},
            {"word": "五分", "reading": "ごふん", "meaning": "five minutes"}
        ],
        "genkiChapter": 3,
        "radical": false,
        "displayChapter": 3,
        "strokes": 4,
        "radicals": [],
        "story": "Looks a bit like a 5 squeezed between two lines."
    },
    {
        "name": "six",
        "entity": "&#x516D;",
        "kunyomi": ["むっ.つ"],
        "onyomi": ["ロク"],
        "words": [
            {"word": "六時", "reading": "ろくじ", "meaning": "six o'clock"},
            {"word": "六つ", "reading": "むっつ", "meaning": "six (things)"},
            {"word": "六百", "reading": "ろっぴゃく", "meaning": "six hundred"}
        ],
        "genkiChapter": 3,
        "radical": false,
        "displayChapter": 3,
        "strokes": 4,
        "radicals": ["top hat", "eight"],
        "story": "A top hat (亠) perched on eight (八): the magician's sixth trick."
    },
    {
        "name": "seven",
        "entity": "&#x4E03;",
        "kunyomi": ["なな", "なな.つ"],
        "onyomi": ["シチ"],
        "words": [
            {"word": "七時", "reading": "しちじ", "meaning": "seven o'clock"},
            {"word": "七つ", "reading": "ななつ", "meaning": "seven (things)"},
            {"word": "七月", "reading": "しちがつ", "meaning": "July"}
        ],
        "genkiChapter": 3,
        "radical": false,
        "displayChapter": 3,
        "strokes": 2,
        "radicals": [],
        "story": "An upside-down 7 with a line through it."
    },
    {
        "name": "eight",
        "entity": "&#x516B;",
        "kunyomi": ["やっ.つ"],
        "onyomi": ["ハチ"],
        "words": [
            {"word": "八時", "reading": "はちじ", "meaning": "eight o'clock"},
            {"word": "八つ", "reading": "やっつ", "meaning": "eight (things)"},
            {"word": "八百", "reading": "はっぴゃく", "meaning": "eight hundred"}
        ],
        "genkiChapter": 3,
        "radical": false,
        "displayChapter": 3,
        "strokes": 2,
        "radicals": [],
        "story": "Two lines spreading apart, like the bottom of an 8."
    },
    {
        "name": "nine",
        "entity": "&#x4E5D;",
        "kunyomi": ["ここの.つ"],
        "onyomi": ["キュウ", "ク"],
        "words": [
            {"word": "九時", "reading": "くじ", "meaning": "nine o'clock"},
            {"word": "九つ", "reading": "ここのつ", "meaning": "nine (things)"},
            {"word": "九月", "reading": "くがつ", "meaning": "September"}
        ],
        "genkiChapter": 3,
        "radical": false,
        "displayChapter": 3,
        "strokes": 2,
        "radicals": [],
        "story": "Looks like a 9 that's been kicked over."
    },
    {
        "name": "ten",
        "entity": "&#x5341;",
        "kunyomi": ["とお"],
        "onyomi": ["ジュウ"],
        "words": [
            {"word": "十時", "reading": "じゅうじ", "meaning": "ten o'clock"},
            {"word": "十", "reading": "とお", "meaning": "ten (things)"},
            {"word": "十分", "reading": "じゅっぷん", "meaning": "ten minutes"}
        ],
        "genkiChapter": 3,
        "radical": false,
        "displayChapter": 3,
        "strokes": 2,
        "radicals": [],
        "story": "A plus sign: ten."
    },
    {
        "name": "hundred",
        "entity": "&#x767E;",
        "kunyomi": [],
        "onyomi": ["ヒャク"],
        "words": [
            {"word": "百", "reading": "ひゃく", "meaning": "hundred"},
            {"word": "三百", "reading": "さんびゃく", "meaning": "three hundred"},
            {"word": "百円", "reading": "ひゃくえん", "meaning": "100 yen"}
        ],
        "genkiChapter": 3,
        "radical": false,
        "displayChapter": 3,
        "strokes": 6,
        "radicals": ["one", "white"],
        "story": "One (一) over white (白): a hundred white sheep with one leading the way."
    },
    {
        "name": "thousand",
        "entity": "&#x5343;",
        "kunyomi": ["ち"],
        "onyomi": ["セン"],
        "words": [
            {"word": "千", "reading": "せん", "meaning": "thousand"},
            {"word": "三千", "reading": "さんぜん", "meaning": "three thousand"},
            {"word": "千円", "reading": "せんえん", "meaning": "1,000 yen"}
        ],
        "genkiChapter": 3,
        "radical": false,
        "displayChapter": 3,
        "strokes": 3,
        "radicals": ["slash", "ten"],
        "story": "A slash (丿) across ten (十): ten, stretched way out to a thousand."
    },
    {
        "name": "ten thousand",
        "entity": "&#x4E07;",
        "kunyomi": [],
        "onyomi": ["マン", "バン"],
        "words": [
            {"word": "一万", "reading": "いちまん", "meaning": "ten thousand"},
            {"word": "一万円", "reading": "いちまんえん", "meaning": "10,000 yen"}
        ],
        "genkiChapter": 3,
        "radical": false,
        "displayChapter": 3,
        "strokes": 3,
        "radicals": [],
        "story": "Ten thousand: the big number Japanese counts in."
    },
    {
        "name": "yen",
        "entity": "&#x5186;",
        "kunyomi": ["まる.い"],
        "onyomi": ["エン"],
        "words": [
            {"word": "円", "reading": "えん", "meaning": "yen"},
            {"word": "百円", "reading": "ひゃくえん", "meaning": "100 yen"}
        ],
        "genkiChapter": 3,
        "radical": false,
        "displayChapter": 3,
        "strokes": 4,
        "radicals": ["open mouth"],
        "story": "A window with a coin slot: money, yen. Also means circle."
    },
    {
        "name": "time",
        "entity": "&#x6642;",
        "kunyomi": ["とき"],
        "onyomi": ["ジ"],
        "words": [
            {"word": "時", "reading": "じ", "meaning": "... o'clock"},
            {"word": "時間", "reading": "じかん", "meaning": "... hours; time"},
            {"word": "時々", "reading": "ときどき", "meaning": "sometimes"}
        ],
        "genkiChapter": 3,
        "radical": false,
        "displayChapter": 3,
        "strokes": 10,
        "radicals": ["sun", "temple"],
        "story": "The sun (日) moving over the temple (寺): the monks tell time by the sun."
    },
    {
        "name": "sun",
        "entity": "&#x65E5;",
        "kunyomi": ["ひ", "か"],
        "onyomi": ["ニチ", "ジツ"],
        "words": [
            {"word": "日本", "reading": "にほん", "meaning": "Japan"},
            {"word": "日曜日", "reading": "にちようび", "meaning": "Sunday"},
            {"word": "毎日", "reading": "まいにち", "meaning": "every day"},
            {"word": "今日", "reading": "きょう", "meaning": "today"}
        ],
        "genkiChapter": 4,
        "radical": false,
        "displayChapter": 3,
        "strokes": 4,
        "radicals": [],
        "story": "A picture of the sun. Also means day."
    },
    {
        "name": "book",
        "entity": "&#x672C;",
        "kunyomi": ["もと"],
        "onyomi": ["ホン"],
        "words": [
            {"word": "本", "reading": "ほん", "meaning": "book"},
            {"word": "日本", "reading": "にほん", "meaning": "Japan"},
            {"word": "日本人", "reading": "にほんじん", "meaning": "Japanese person"}
        ],
        "genkiChapter": 4,
        "radical": false,
        "displayChapter": 4,
        "strokes": 5,
        "radicals": ["tree", "one"],
        "story": "A tree (木) with a line (一) at its root: books come from trees, and a book is the root of knowledge."
    },
    {
        "name": "person",
        "entity": "&#x4EBA;",
        "kunyomi": ["ひと"],
        "onyomi": ["ジン", "ニン"],
        "words": [
            {"word": "日本人", "reading": "にほんじん", "meaning": "Japanese person"},
            {"word": "一人", "reading": "ひとり", "meaning": "one person; alone"},
            {"word": "女の人", "reading": "おんなのひと", "meaning": "woman"}
        ],
        "genkiChapter": 4,
        "radical": false,
        "displayChapter": 4,
        "strokes": 2,
        "radicals": [],
        "story": "A person walking, legs apart."
    },
    {
        "name": "moon",
        "entity": "&#x6708;",
        "kunyomi": ["つき"],
        "onyomi": ["ゲツ", "ガツ"],
        "words": [
            {"word": "月曜日", "reading": "げつようび", "meaning": "Monday"},
            {"word": "一月", "reading": "いちがつ", "meaning": "January"},
            {"word": "今月", "reading": "こんげつ", "meaning": "this month"}
        ],
        "genkiChapter": 4,
        "radical": false,
        "displayChapter": 4,
        "strokes": 4,
        "radicals": [],
        "story": "A crescent moon with clouds across it. Also means month."
    },
    {
        "name": "fire",
        "entity": "&#x706B;",
        "kunyomi": ["ひ"],
        "onyomi": ["カ"],
        "words": [
            {"word": "火曜日", "reading": "かようび", "meaning": "Tuesday"}
        ],
        "genkiChapter": 4,
        "radical": false,
        "displayChapter": 4,
        "strokes": 4,
        "radicals": ["person", "drop"],
        "story": "It's a person on fire."
    },
    {
        "name": "water",
        "entity": "&#x6C34;",
        "kunyomi": ["みず"],
        "onyomi": ["スイ"],
        "words": [
            {"word": "水曜日", "reading": "すいようび", "meaning": "Wednesday"},
            {"word": "水", "reading": "みず", "meaning": "water"}
        ],
        "genkiChapter": 4,
        "radical": false,
        "displayChapter": 4,
        "strokes": 4,
        "radicals": [],
        "story": "A stream with water splashing off both sides."
    },
    {
        "name": "tree",
        "entity": "&#x6728;",
        "kunyomi": ["き"],
        "onyomi": ["モク"],
        "words": [
            {"word": "木曜日", "reading": "もくようび", "meaning": "Thursday"},
            {"word": "木", "reading": "き", "meaning": "tree"}
        ],
        "genkiChapter": 4,
        "radical": false,
        "displayChapter": 4,
        "strokes": 4,
        "radicals": [],
        "story": "A tree: trunk, branches and roots."
    },
    {
        "name": "gold",
        "entity": "&#x91D1;",
        "kunyomi": ["かね"],
        "onyomi": ["キン"],
        "words": [
            {"word": "金曜日", "reading": "きんようび", "meaning": "Friday"},
            {"word": "お金", "reading": "おかね", "meaning": "money"}
        ],
        "genkiChapter": 4,
        "radical": false,
        "displayChapter": 4,
        "strokes": 8,
        "radicals": ["person", "king"],
        "story": "A person (人) roof over a king (王): the king's treasure room, with two gold nuggets glinting on the floor. Also means money."
    },
    {
        "name": "soil",
        "entity": "&#x571F;",
        "kunyomi": ["つち"],
        "onyomi": ["ド"],
        "words": [
            {"word": "土曜日", "reading": "どようび", "meaning": "Saturday"}
        ],
        "genkiChapter": 4,
        "radical": false,
        "displayChapter": 3,
        "strokes": 3,
        "radicals": ["ten", "one"],
        "story": "A sprout (十) poking up out of the ground (一)."
    },
    {
        "name": "weekday",
        "entity": "&#x66DC;",
        "kunyomi": [],
        "onyomi": ["ヨウ"],
        "words": [
            {"word": "日曜日", "reading": "にちようび", "meaning": "Sunday"},
            {"word": "何曜日", "reading": "なんようび", "meaning": "what day of the week"}
        ],
        "genkiChapter": 4,
        "radical": false,
        "displayChapter": 4,
        "strokes": 18,
        "radicals": ["sun", "feathers", "old bird"],
        "story": "Sun (日), feathers (羽) and an old bird (隹): every day of the week the old bird flaps its feathers to greet the sun."
    },
    {
        "name": "up",
        "entity": "&#x4E0A;",
        "kunyomi": ["うえ", "あ.がる"],
        "onyomi": ["ジョウ"],
        "words": [
            {"word": "上", "reading": "うえ", "meaning": "on; above"}
        ],
        "genkiChapter": 4,
        "radical": false,
        "displayChapter": 4,
        "strokes": 3,
        "radicals": [],
        "story": "A line pointing up from the ground."
    },
    {
        "name": "down",
        "entity": "&#x4E0B;",
        "kunyomi": ["した", "くだ.さい", "さ.がる"],
        "onyomi": ["カ", "ゲ"],
        "words": [
            {"word": "下", "reading": "した", "meaning": "under; below"},
            {"word": "下さい", "reading": "ください", "meaning": "please give me"}
        ],
        "genkiChapter": 4,
        "radical": false,
        "displayChapter": 4,
        "strokes": 3,
        "radicals": [],
        "story": "A line hanging down below the ceiling."
    },
    {
        "name": "middle",
        "entity": "&#x4E2D;",
        "kunyomi": ["なか"],
        "onyomi": ["チュウ"],
        "words": [
            {"word": "中", "reading": "なか", "meaning": "inside"},
            {"word": "中国", "reading": "ちゅうごく", "meaning": "China"}
        ],
        "genkiChapter": 4,
        "radical": false,
        "displayChapter": 4,
        "strokes": 4,
        "radicals": ["mouth"],
        "story": "A line straight through the middle of a box."
    },
    {
        "name": "half",
        "entity": "&#x534A;",
        "kunyomi": ["なか.ば"],
        "onyomi": ["ハン"],
        "words": [
            {"word": "半", "reading": "はん", "meaning": "half"},
            {"word": "三時半", "reading": "さんじはん", "meaning": "half past three"}
        ],
        "genkiChapter": 4,
        "radical": false,
        "displayChapter": 4,
        "strokes": 5,
        "radicals": ["drop", "ten", "one"],
        "story": "A line cutting something straight down the middle: half."
    },
    {
        "name": "pi",
        "entity": "&#x3C0;",
        "kunyomi": [],
        "onyomi": [],
        "words": [],
        "genkiChapter": null,
        "radical": true,
        "displayChapter": 5,
        "strokes": 3,
        "radicals": ["one", "legs"],
        "story": "A line cutting something straight down the middle: half."
    },
    {
        "name": "mountain",
        "entity": "&#x5C71;",
        "kunyomi": ["やま"],
        "onyomi": ["サン"],
        "words": [
            {"word": "山", "reading": "やま", "meaning": "mountain"},
            {"word": "富士山", "reading": "ふじさん", "meaning": "Mt. Fuji"},
            {"word": "山田さん", "reading": "やまださん", "meaning": "Mr./Ms. Yamada"}
        ],
        "genkiChapter": 5,
        "radical": false,
        "displayChapter": 5,
        "strokes": 3,
        "radicals": [],
        "story": "Three mountain peaks."
    },
    {
        "name": "river",
        "entity": "&#x5DDD;",
        "kunyomi": ["かわ"],
        "onyomi": ["セン"],
        "words": [
            {"word": "川", "reading": "かわ", "meaning": "river"}
        ],
        "genkiChapter": 5,
        "radical": false,
        "displayChapter": 5,
        "strokes": 3,
        "radicals": [],
        "story": "Water flowing in three streams."
    },
    {
        "name": "origin",
        "entity": "&#x5143;",
        "kunyomi": ["もと"],
        "onyomi": ["ゲン", "ガン"],
        "words": [
            {"word": "元気", "reading": "げんき", "meaning": "healthy; energetic"}
        ],
        "genkiChapter": 5,
        "radical": false,
        "displayChapter": 5,
        "strokes": 4,
        "radicals": ["one", "pi"],
        "story": "Two (二) on legs (儿): back up on your own two legs, feeling like your original self again (元気)."
    },
    {
        "name": "spirit",
        "entity": "&#x6C17;",
        "kunyomi": [],
        "onyomi": ["キ"],
        "words": [
            {"word": "元気", "reading": "げんき", "meaning": "healthy; energetic"},
            {"word": "天気", "reading": "てんき", "meaning": "weather"}
        ],
        "genkiChapter": 5,
        "radical": false,
        "displayChapter": 5,
        "strokes": 6,
        "radicals": ["steam", "x"],
        "story": "Steam (气) with an X (乂) inside: the energy bubbling in a kettle, like your spirit, or the weather."
    },
    {
        "name": "heaven",
        "entity": "&#x5929;",
        "kunyomi": [],
        "onyomi": ["テン"],
        "words": [
            {"word": "天気", "reading": "てんき", "meaning": "weather"}
        ],
        "genkiChapter": 5,
        "radical": false,
        "displayChapter": 5,
        "strokes": 4,
        "radicals": ["one", "big"],
        "story": "One (一) line above big (大): the only thing above the biggest person is the sky."
    },
    {
        "name": "I",
        "entity": "&#x79C1;",
        "kunyomi": ["わたし"],
        "onyomi": ["シ"],
        "words": [
            {"word": "私", "reading": "わたし", "meaning": "I"}
        ],
        "genkiChapter": 5,
        "radical": false,
        "displayChapter": 5,
        "strokes": 7,
        "radicals": ["grain", "mu"],
        "story": "Grain (禾) and an elbow (厶): I'm guarding my grain with my elbow. It's mine, it's private!"
    },
    {
        "name": "now",
        "entity": "&#x4ECA;",
        "kunyomi": ["いま"],
        "onyomi": ["コン"],
        "words": [
            {"word": "今", "reading": "いま", "meaning": "now"},
            {"word": "今日", "reading": "きょう", "meaning": "today"},
            {"word": "今晩", "reading": "こんばん", "meaning": "tonight"}
        ],
        "genkiChapter": 5,
        "radical": false,
        "displayChapter": 5,
        "strokes": 4,
        "radicals": ["person", "ra"],
        "story": "A person (人) roof over one (一) and a zigzag: get under the roof right now, there's lightning!"
    },
    {
        "name": "rice field",
        "entity": "&#x7530;",
        "kunyomi": ["た"],
        "onyomi": ["デン"],
        "words": [
            {"word": "田中さん", "reading": "たなかさん", "meaning": "Mr./Ms. Tanaka"},
            {"word": "山田さん", "reading": "やまださん", "meaning": "Mr./Ms. Yamada"}
        ],
        "genkiChapter": 5,
        "radical": false,
        "displayChapter": 5,
        "strokes": 5,
        "radicals": ["mouth", "ten"],
        "story": "A rice field divided into four paddies."
    },
    {
        "name": "woman",
        "entity": "&#x5973;",
        "kunyomi": ["おんな"],
        "onyomi": ["ジョ"],
        "words": [
            {"word": "女の人", "reading": "おんなのひと", "meaning": "woman"},
            {"word": "女の子", "reading": "おんなのこ", "meaning": "girl"}
        ],
        "genkiChapter": 5,
        "radical": false,
        "displayChapter": 5,
        "strokes": 3,
        "radicals": [],
        "story": "A woman kneeling gracefully."
    },
    {
        "name": "man",
        "entity": "&#x7537;",
        "kunyomi": ["おとこ"],
        "onyomi": ["ダン", "ナン"],
        "words": [
            {"word": "男の人", "reading": "おとこのひと", "meaning": "man"},
            {"word": "男の子", "reading": "おとこのこ", "meaning": "boy"}
        ],
        "genkiChapter": 5,
        "radical": false,
        "displayChapter": 5,
        "strokes": 7,
        "radicals": ["rice field", "power"],
        "story": "Rice field (田) over power (力): someone putting all their power into working the field."
    },
    {
        "name": "see",
        "entity": "&#x898B;",
        "kunyomi": ["み.る"],
        "onyomi": ["ケン"],
        "words": [
            {"word": "見る", "reading": "みる", "meaning": "to see; to watch"}
        ],
        "genkiChapter": 5,
        "radical": false,
        "displayChapter": 5,
        "strokes": 7,
        "radicals": ["eye", "legs"],
        "story": "An eye (目) on legs (儿): an eye that walks around to see everything."
    },
    {
        "name": "go",
        "entity": "&#x884C;",
        "kunyomi": ["い.く", "おこな.う"],
        "onyomi": ["コウ", "ギョウ"],
        "words": [
            {"word": "行く", "reading": "いく", "meaning": "to go"},
            {"word": "銀行", "reading": "ぎんこう", "meaning": "bank"}
        ],
        "genkiChapter": 5,
        "radical": false,
        "displayChapter": 5,
        "strokes": 6,
        "radicals": [],
        "story": "A crossroads: which way will you go?"
    },
    {
        "name": "eat",
        "entity": "&#x98DF;",
        "kunyomi": ["た.べる"],
        "onyomi": ["ショク"],
        "words": [
            {"word": "食べる", "reading": "たべる", "meaning": "to eat"},
            {"word": "食べ物", "reading": "たべもの", "meaning": "food"}
        ],
        "genkiChapter": 5,
        "radical": false,
        "displayChapter": 5,
        "strokes": 9,
        "radicals": ["person", "good"],
        "story": "A person (人) roof over something good (良): gather under the roof to eat something good."
    },
    {
        "name": "drink",
        "entity": "&#x98F2;",
        "kunyomi": ["の.む"],
        "onyomi": ["イン"],
        "words": [
            {"word": "飲む", "reading": "のむ", "meaning": "to drink"},
            {"word": "飲み物", "reading": "のみもの", "meaning": "drink; beverage"}
        ],
        "genkiChapter": 5,
        "radical": false,
        "displayChapter": 5,
        "strokes": 12,
        "radicals": ["eat", "yawn"],
        "story": "Eat (食) + yawn (欠): after eating, open your mouth wide like a yawn and drink."
    },
    {
        "name": "east",
        "entity": "&#x6771;",
        "kunyomi": ["ひがし"],
        "onyomi": ["トウ"],
        "words": [
            {"word": "東", "reading": "ひがし", "meaning": "east"},
            {"word": "東京", "reading": "とうきょう", "meaning": "Tokyo"}
        ],
        "genkiChapter": 6,
        "radical": false,
        "displayChapter": 6,
        "strokes": 8,
        "radicals": ["tree", "sun"],
        "story": "The sun (日) rising behind a tree (木): that's the east."
    },
    {
        "name": "west",
        "entity": "&#x897F;",
        "kunyomi": ["にし"],
        "onyomi": ["セイ", "サイ"],
        "words": [
            {"word": "西", "reading": "にし", "meaning": "west"}
        ],
        "genkiChapter": 6,
        "radical": false,
        "displayChapter": 6,
        "strokes": 6,
        "radicals": ["pi", "mouth"],
        "story": "A bird settling into its nest as the sun sets in the west."
    },
    {
        "name": "south",
        "entity": "&#x5357;",
        "kunyomi": ["みなみ"],
        "onyomi": ["ナン"],
        "words": [
            {"word": "南", "reading": "みなみ", "meaning": "south"}
        ],
        "genkiChapter": 6,
        "radical": false,
        "displayChapter": 6,
        "strokes": 9,
        "radicals": ["ten", "open mouth", "yen sign"],
        "story": "A warm hut with a cross (十) on its roof, down south."
    },
    {
        "name": "north",
        "entity": "&#x5317;",
        "kunyomi": ["きた"],
        "onyomi": ["ホク"],
        "words": [
            {"word": "北", "reading": "きた", "meaning": "north"}
        ],
        "genkiChapter": 6,
        "radical": false,
        "displayChapter": 6,
        "strokes": 5,
        "radicals": [],
        "story": "Two people sitting back to back, turning away from the cold north wind."
    },
    {
        "name": "mouth",
        "entity": "&#x53E3;",
        "kunyomi": ["くち"],
        "onyomi": ["コウ"],
        "words": [
            {"word": "口", "reading": "くち", "meaning": "mouth"},
            {"word": "出口", "reading": "でぐち", "meaning": "exit"}
        ],
        "genkiChapter": 6,
        "radical": false,
        "displayChapter": 4,
        "strokes": 3,
        "radicals": [],
        "story": "An open mouth."
    },
    {
        "name": "exit",
        "entity": "&#x51FA;",
        "kunyomi": ["で.る", "だ.す"],
        "onyomi": ["シュツ"],
        "words": [
            {"word": "出る", "reading": "でる", "meaning": "to exit; to attend"},
            {"word": "出口", "reading": "でぐち", "meaning": "exit"}
        ],
        "genkiChapter": 6,
        "radical": false,
        "displayChapter": 6,
        "strokes": 5,
        "radicals": ["mountain", "mountain"],
        "story": "A mountain (山) on top of a mountain (山): climb over both to get out."
    },
    {
        "name": "right",
        "entity": "&#x53F3;",
        "kunyomi": ["みぎ"],
        "onyomi": ["ウ", "ユウ"],
        "words": [
            {"word": "右", "reading": "みぎ", "meaning": "right"}
        ],
        "genkiChapter": 6,
        "radical": false,
        "displayChapter": 6,
        "strokes": 5,
        "radicals": ["hand", "mouth"],
        "story": "A hand (ナ) bringing food to the mouth (口): most people eat with their right hand."
    },
    {
        "name": "left",
        "entity": "&#x5DE6;",
        "kunyomi": ["ひだり"],
        "onyomi": ["サ"],
        "words": [
            {"word": "左", "reading": "ひだり", "meaning": "left"}
        ],
        "genkiChapter": 6,
        "radical": false,
        "displayChapter": 6,
        "strokes": 5,
        "radicals": ["hand", "craft"],
        "story": "A hand (ナ) holding a craft tool (工): you steady the work with your left hand."
    },
    {
        "name": "minute",
        "entity": "&#x5206;",
        "kunyomi": ["わ.かる"],
        "onyomi": ["ブン", "フン", "プン"],
        "words": [
            {"word": "分かる", "reading": "わかる", "meaning": "to understand"},
            {"word": "五分", "reading": "ごふん", "meaning": "five minutes"},
            {"word": "十分", "reading": "じゅっぷん", "meaning": "ten minutes"}
        ],
        "genkiChapter": 6,
        "radical": false,
        "displayChapter": 6,
        "strokes": 4,
        "radicals": ["eight", "sword"],
        "story": "Eight (八) cut with a sword (刀): divide it into small pieces, a minute at a time, and you'll understand it."
    },
    {
        "name": "ahead",
        "entity": "&#x5148;",
        "kunyomi": ["さき"],
        "onyomi": ["セン"],
        "words": [
            {"word": "先生", "reading": "せんせい", "meaning": "teacher"},
            {"word": "先週", "reading": "せんしゅう", "meaning": "last week"}
        ],
        "genkiChapter": 6,
        "radical": false,
        "displayChapter": 6,
        "strokes": 6,
        "radicals": ["pi", "ten", "drop"],
        "story": "A cow (牛) on legs (儿), running out ahead of the herd."
    },
    {
        "name": "life",
        "entity": "&#x751F;",
        "kunyomi": ["う.まれる", "い.きる"],
        "onyomi": ["セイ", "ショウ"],
        "words": [
            {"word": "先生", "reading": "せんせい", "meaning": "teacher"},
            {"word": "学生", "reading": "がくせい", "meaning": "student"},
            {"word": "一年生", "reading": "いちねんせい", "meaning": "first-year student"}
        ],
        "genkiChapter": 6,
        "radical": false,
        "displayChapter": 6,
        "strokes": 5,
        "radicals": ["cow", "one"],
        "story": "A cow (牛) standing on the ground (一): alive and well."
    },
    {
        "name": "big",
        "entity": "&#x5927;",
        "kunyomi": ["おお.きい"],
        "onyomi": ["ダイ", "タイ"],
        "words": [
            {"word": "大きい", "reading": "おおきい", "meaning": "big"},
            {"word": "大学", "reading": "だいがく", "meaning": "college; university"}
        ],
        "genkiChapter": 6,
        "radical": false,
        "displayChapter": 5,
        "strokes": 3,
        "radicals": ["one", "person"],
        "story": "One (一) person (人) stretching their arms out wide: \"It was THIS big!\""
    },
    {
        "name": "study",
        "entity": "&#x5B66;",
        "kunyomi": ["まな.ぶ"],
        "onyomi": ["ガク"],
        "words": [
            {"word": "学生", "reading": "がくせい", "meaning": "student"},
            {"word": "大学", "reading": "だいがく", "meaning": "college; university"},
            {"word": "留学生", "reading": "りゅうがくせい", "meaning": "international student"}
        ],
        "genkiChapter": 6,
        "radical": false,
        "displayChapter": 6,
        "strokes": 8,
        "radicals": ["sparkle", "crown", "child"],
        "story": "Sparkles (⺍) above a crown (冖) over a child (子): a child in the schoolhouse, sparkling with new ideas."
    },
    {
        "name": "outside",
        "entity": "&#x5916;",
        "kunyomi": ["そと"],
        "onyomi": ["ガイ"],
        "words": [
            {"word": "外", "reading": "そと", "meaning": "outside"},
            {"word": "外国", "reading": "がいこく", "meaning": "foreign country"},
            {"word": "外国人", "reading": "がいこくじん", "meaning": "foreigner"}
        ],
        "genkiChapter": 6,
        "radical": false,
        "displayChapter": 6,
        "strokes": 5,
        "radicals": ["evening", "to"],
        "story": "Evening (夕) and a magic wand (卜): the fortune teller sets up outside in the evening."
    },
    {
        "name": "country",
        "entity": "&#x56FD;",
        "kunyomi": ["くに"],
        "onyomi": ["コク"],
        "words": [
            {"word": "国", "reading": "くに", "meaning": "country"},
            {"word": "中国", "reading": "ちゅうごく", "meaning": "China"},
            {"word": "外国", "reading": "がいこく", "meaning": "foreign country"}
        ],
        "genkiChapter": 6,
        "radical": false,
        "displayChapter": 6,
        "strokes": 8,
        "radicals": ["box", "jewel"],
        "story": "A jewel (玉) inside a box (囗): a country guards its treasure inside its borders."
    },
    {
        "name": "white",
        "entity": "&#x767D;",
        "kunyomi": ["しろ.い"],
        "onyomi": ["ハク"],
        "words": [
            {"word": "白い", "reading": "しろい", "meaning": "white"}
        ],
        "genkiChapter": 9,
        "radical": false,
        "displayChapter": 3,
        "strokes": 5,
        "radicals": ["drop", "sun"],
        "story": "A single ray (丿) of sunlight on the sun (日): so bright it looks white."
    },
    {
        "name": "temple",
        "entity": "&#x5BFA;",
        "kunyomi": ["てら"],
        "onyomi": ["ジ"],
        "words": [
            {"word": "お寺", "reading": "おてら", "meaning": "temple"}
        ],
        "genkiChapter": 15,
        "radical": false,
        "displayChapter": 3,
        "strokes": 6,
        "radicals": ["soil", "inch"],
        "story": "Built on soil (土), measured to the inch (寸): a temple is built with great care."
    },
    {
        "name": "inch",
        "entity": "&#x5BF8;",
        "kunyomi": [],
        "onyomi": ["スン"],
        "words": [],
        "genkiChapter": null,
        "radical": false,
        "displayChapter": 3,
        "strokes": 3,
        "radicals": ["drop"],
        "story": "A hand with a dot where the pulse is, about an inch from the wrist."
    },
    {
        "name": "box",
        "entity": "&#x56D7;",
        "kunyomi": [],
        "onyomi": [],
        "words": [],
        "genkiChapter": null,
        "radical": true,
        "displayChapter": 3,
        "strokes": 3,
        "radicals": [],
        "story": "An empty box. Bigger than 口 (mouth) and always wraps around something."
    },
    {
        "name": "legs",
        "entity": "&#x513F;",
        "kunyomi": [],
        "onyomi": [],
        "words": [],
        "genkiChapter": null,
        "radical": true,
        "displayChapter": 3,
        "strokes": 2,
        "radicals": [],
        "story": "A pair of legs."
    },
    {
        "name": "top hat",
        "entity": "&#x4EA0;",
        "kunyomi": [],
        "onyomi": [],
        "words": [],
        "genkiChapter": null,
        "radical": true,
        "displayChapter": 3,
        "strokes": 2,
        "radicals": [],
        "story": "A top hat sitting on top of things."
    },
    {
        "name": "slash",
        "entity": "&#x4E3F;",
        "kunyomi": [],
        "onyomi": [],
        "words": [],
        "genkiChapter": null,
        "radical": true,
        "displayChapter": 3,
        "strokes": 1,
        "radicals": [],
        "story": "A single sweeping slash."
    },
    {
        "name": "king",
        "entity": "&#x738B;",
        "kunyomi": [],
        "onyomi": ["オウ"],
        "words": [],
        "genkiChapter": null,
        "radical": false,
        "displayChapter": 4,
        "strokes": 4,
        "radicals": ["drop"],
        "story": "Heaven, earth and people (three lines) joined by the king (the line through the middle)."
    },
    {
        "name": "feathers",
        "entity": "&#x7FBD;",
        "kunyomi": ["はね"],
        "onyomi": ["ウ"],
        "words": [],
        "genkiChapter": null,
        "radical": false,
        "displayChapter": 4,
        "strokes": 6,
        "radicals": [],
        "story": "Two wings side by side."
    },
    {
        "name": "old bird",
        "entity": "&#x96B9;",
        "kunyomi": [],
        "onyomi": [],
        "words": [],
        "genkiChapter": null,
        "radical": true,
        "displayChapter": 4,
        "strokes": 8,
        "radicals": [],
        "story": "An old bird, perched with its feathers ruffled."
    },
    {
        "name": "steam",
        "entity": "&#x6C14;",
        "kunyomi": [],
        "onyomi": [],
        "words": [],
        "genkiChapter": null,
        "radical": true,
        "displayChapter": 5,
        "strokes": 4,
        "radicals": [],
        "story": "Steam rising in wavy lines."
    },
    {
        "name": "x",
        "entity": "&#x4E42;",
        "kunyomi": [],
        "onyomi": [],
        "words": [],
        "genkiChapter": null,
        "radical": true,
        "displayChapter": 5,
        "strokes": 2,
        "radicals": [],
        "story": "An X mark."
    },
    {
        "name": "grain",
        "entity": "&#x79BE;",
        "kunyomi": ["いね"],
        "onyomi": ["カ"],
        "words": [],
        "genkiChapter": null,
        "radical": false,
        "displayChapter": 5,
        "strokes": 5,
        "radicals": ["tree", "one"],
        "story": "A rice plant (木) with its head drooping (丿) under the weight of grain."
    },
    {
        "name": "mu",
        "entity": "&#12512;",
        "kunyomi": [],
        "onyomi": [],
        "words": [],
        "genkiChapter": null,
        "radical": true,
        "displayChapter": 5,
        "strokes": 2,
        "radicals": [],
        "story": "Katakan character mu."
    },
    {
        "name": "power",
        "entity": "&#x529B;",
        "kunyomi": ["ちから"],
        "onyomi": ["リョク", "リキ"],
        "words": [],
        "genkiChapter": null,
        "radical": false,
        "displayChapter": 5,
        "strokes": 2,
        "radicals": [],
        "story": "A flexed arm showing off its power."
    },
    {
        "name": "eye",
        "entity": "&#x76EE;",
        "kunyomi": ["め"],
        "onyomi": ["モク"],
        "words": [
            {"word": "目", "reading": "め", "meaning": "eye"}
        ],
        "genkiChapter": null,
        "radical": false,
        "displayChapter": 5,
        "strokes": 5,
        "radicals": [],
        "story": "An eye turned on its side."
    },
    {
        "name": "good",
        "entity": "&#x826F;",
        "kunyomi": ["よ.い"],
        "onyomi": ["リョウ"],
        "words": [],
        "genkiChapter": null,
        "radical": false,
        "displayChapter": 5,
        "strokes": 7,
        "radicals": ["drop", "sun"],
        "story": "A good bowl of food, with a dot on top for a garnish."
    },
    {
        "name": "yawn",
        "entity": "&#x6B20;",
        "kunyomi": [],
        "onyomi": ["ケツ"],
        "words": [],
        "genkiChapter": null,
        "radical": false,
        "displayChapter": 5,
        "strokes": 4,
        "radicals": ["person"],
        "story": "A person (人) bending over with their mouth open in a big yawn."
    },
    {
        "name": "hand",
        "entity": "&#x30CA;",
        "kunyomi": [],
        "onyomi": [],
        "words": [],
        "genkiChapter": null,
        "radical": true,
        "displayChapter": 6,
        "strokes": 2,
        "radicals": [],
        "story": "A hand reaching in from the left. (Written like katakana ナ.)"
    },
    {
        "name": "craft",
        "entity": "&#x5DE5;",
        "kunyomi": [],
        "onyomi": ["コウ", "ク"],
        "words": [],
        "genkiChapter": null,
        "radical": false,
        "displayChapter": 6,
        "strokes": 3,
        "radicals": [],
        "story": "A carpenter's I-beam: making things, craft."
    },
    {
        "name": "sword",
        "entity": "&#x5200;",
        "kunyomi": ["かたな"],
        "onyomi": ["トウ"],
        "words": [],
        "genkiChapter": null,
        "radical": false,
        "displayChapter": 6,
        "strokes": 2,
        "radicals": [],
        "story": "A sword with a curved blade."
    },
    {
        "name": "cow",
        "entity": "&#x725B;",
        "kunyomi": ["うし"],
        "onyomi": ["ギュウ"],
        "words": [],
        "genkiChapter": null,
        "radical": false,
        "displayChapter": 6,
        "strokes": 4,
        "radicals": [],
        "story": "A cow's face seen from the front, with horns."
    },
    {
        "name": "child",
        "entity": "&#x5B50;",
        "kunyomi": ["こ"],
        "onyomi": ["シ", "ス"],
        "words": [
            {"word": "女の子", "reading": "おんなのこ", "meaning": "girl"},
            {"word": "男の子", "reading": "おとこのこ", "meaning": "boy"}
        ],
        "genkiChapter": null,
        "radical": false,
        "displayChapter": 6,
        "strokes": 3,
        "radicals": [],
        "story": "A baby wrapped up with its arms out."
    },
    {
        "name": "sparkle",
        "entity": "&#x2E8D;",
        "kunyomi": [],
        "onyomi": [],
        "words": [],
        "genkiChapter": null,
        "radical": true,
        "displayChapter": 6,
        "strokes": 3,
        "radicals": [],
        "story": "Three little sparkles."
    },
    {
        "name": "crown",
        "entity": "&#x5196;",
        "kunyomi": [],
        "onyomi": [],
        "words": [],
        "genkiChapter": null,
        "radical": true,
        "displayChapter": 6,
        "strokes": 2,
        "radicals": [],
        "story": "A crown, or a cover over things."
    },
    {
        "name": "evening",
        "entity": "&#x5915;",
        "kunyomi": ["ゆう"],
        "onyomi": ["セキ"],
        "words": [],
        "genkiChapter": null,
        "radical": false,
        "displayChapter": 6,
        "strokes": 3,
        "radicals": [],
        "story": "A moon (月) only half up: evening."
    },
    {
        "name": "to",
        "entity": "&#x30C8;",
        "kunyomi": ["うらな.う"],
        "onyomi": ["ボク"],
        "words": [],
        "genkiChapter": null,
        "radical": true,
        "displayChapter": 6,
        "strokes": 2,
        "radicals": [],
        "story": "Katakan ト."
    },
    {
        "name": "jewel",
        "entity": "&#x7389;",
        "kunyomi": ["たま"],
        "onyomi": ["ギョク"],
        "words": [],
        "genkiChapter": null,
        "radical": false,
        "displayChapter": 6,
        "strokes": 5,
        "radicals": ["king", "drop"],
        "story": "A king (王) with a drop (丶) beside him: the king's jewel."
    },
    {
        "name": "drop",
        "entity": "&#x4E36;",
        "kunyomi": [],
        "onyomi": [],
        "words": [],
        "genkiChapter": null,
        "radical": true,
        "displayChapter": 3,
        "strokes": 1,
        "radicals": [],
        "story": "A single drop."
    },
    {
        "name": "open mouth",
        "entity": "&#x5182;",
        "kunyomi": [],
        "onyomi": [],
        "words": [],
        "genkiChapter": null,
        "radical": true,
        "displayChapter": 3,
        "strokes": 2,
        "radicals": [],
        "story": "A mouth opened so wide the bottom is gone."
    },
    {
        "name": "ra",
        "entity": "&#x30E9;",
        "kunyomi": [],
        "onyomi": [],
        "words": [],
        "genkiChapter": null,
        "radical": true,
        "displayChapter": 5,
        "strokes": 2,
        "radicals": [],
        "story": "Looks just like katakana ラ (ra)."
    },
    {
        "name": "yen sign",
        "entity": "&#xA5;",
        "kunyomi": [],
        "onyomi": [],
        "words": [],
        "genkiChapter": null,
        "radical": true,
        "displayChapter": 6,
        "strokes": 5,
        "radicals": [],
        "story": "The ¥ symbol for yen."
    }
];

const KanjiData = {
    /** The character for an entry, decoded from its HTML entity. */
    char(entry) {
        const m = /^&#x([0-9a-f]+);$/i.exec(entry.entity) || /^&#(\d+);$/.exec(entry.entity);
        if (!m) return entry.entity;
        return String.fromCodePoint(parseInt(m[1], m[0].includes('x') ? 16 : 10));
    },

    byName(name) {
        return KANJI.find(k => k.name === name);
    },

    byChar(ch) {
        return KANJI.find(k => this.char(k) === ch);
    },

    /** Entries whose radicals include this one. */
    usedIn(entry) {
        return KANJI.filter(k => k.radicals.includes(entry.name));
    },

    /**
     * Chapters in order, each with the Genki kanji taught in it and the
     * extra parts first needed in it: [{ chapter, kanji: [], parts: [] }].
     */
    chapters() {
        const nums = [...new Set(KANJI.map(k => k.displayChapter))].sort((a, b) => a - b);
        return nums.map(chapter => ({
            chapter,
            kanji: KANJI.filter(k => k.genkiChapter === chapter),
            parts: KANJI.filter(k => k.displayChapter === chapter && k.genkiChapter !== chapter),
        }));
    },

    /** Every entry once, in list-page order (for previous / next links). */
    ordered() {
        const seen = new Set();
        const list = [];
        for (const ch of this.chapters()) {
            for (const k of [...ch.kanji, ...ch.parts]) {
                if (!seen.has(k)) { seen.add(k); list.push(k); }
            }
        }
        return list;
    },

    /**
     * Stroke-order page on kakijun.jp for a real kanji (null for radical-only parts).
     * kakijun's search redirects straight to the character's page.
     */
    strokeOrderUrl(entry) {
        if (entry.radical) return null;
        return 'https://kakijun.jp/main/u_kensaku.php?kjonesearchtext=' + encodeURIComponent(this.char(entry));
    },

    /** Link to the detail page for an entry. */
    detailUrl(entry) {
        return 'kanjidetail.html?k=' + encodeURIComponent(this.char(entry));
    },
};
