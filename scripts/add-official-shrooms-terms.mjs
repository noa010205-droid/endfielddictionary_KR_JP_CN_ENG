import fs from 'node:fs';

const read = path => JSON.parse(fs.readFileSync(new URL('../' + path, import.meta.url), 'utf8'));
const write = (path, value) => fs.writeFileSync(new URL('../' + path, import.meta.url), JSON.stringify(value, null, 2) + '\n');
const paths = { rows: 'web/data/dictionary.json', sources: 'web/data/sources.json', categories: 'web/data/categories.json', version: 'web/data/version.json' };
const rows = read(paths.rows), sources = read(paths.sources), version = read(paths.version);
const notices = {
  ko: 'https://endfield.gryphline.com/ko-kr/news/0740',
  ja: 'https://endfield.gryphline.com/ja-jp/news/0740',
  zh: 'https://endfield.hypergryph.com/news/5979',
  en: 'https://endfield.gryphline.com/en-us/news/0740'
};
const langs = Object.keys(notices);
const sourceIds = langs.map(lang => 'official-world-of-shrooms-' + lang);
for (const [lang, url] of Object.entries(notices)) {
  sources['official-world-of-shrooms-' + lang] = {
    name: 'Arknights: Endfield — Meeting You in the World o\'Shrooms update notes (' + lang.toUpperCase() + ')',
    url,
    license: 'Official localized announcement; confirms names, category and rarity, not client data or artwork.'
  };
}

const mimino = rows.find(row => row.id === 'legacy-operator-mimino-002');
if (mimino?.category !== 'operator') throw new Error('Stable Mimino operator entry not found');
const weaponId = 'official-weapon-star-of-tomorrow';
const weaponNames = {ko:'떠오르는 별', ja:'ライジングスター', zh:'明日之星', en:'Star of Tomorrow'};
const weapons = rows.filter(row => row.category === 'weapon' &&
  (row.id === weaponId || langs.some(lang => row.names[lang] === weaponNames[lang])));
if (weapons.length > 1) throw new Error('Multiple matches for Star of Tomorrow');
const weapon = weapons[0] || {
  id: weaponId, category: 'weapon', subcategory: '권총', names: {},
  aliases: Object.fromEntries(langs.map(lang => [lang, []])), sources: []
};
if (!weapons.length) rows.push(weapon);
function verify(row, names, notes) {
  for (const lang of langs) {
    const previous = row.names[lang];
    if (previous && previous !== names[lang] && !row.aliases[lang].includes(previous)) row.aliases[lang].push(previous);
  }
  Object.assign(row, {
    names, sources: [...new Set([...row.sources, ...sourceIds])], official: true,
    verified: Object.fromEntries(langs.map(lang => [lang, 'official'])),
    glossary: true, notes, gameVersion: '1.7', updated: '2026-12-10', reviewStatus: 'official-announcement'
  });
}
verify(mimino, {ko:'미미노', ja:'ミミノ', zh:'米米诺', en:'Mimino'}, '5성 오퍼레이터. 공식 버전 공지의 한국어·일본어·중국어 간체·영어 표기를 확인했습니다.');
weapon.subcategory = '권총';
verify(weapon, weaponNames, '5성 권총. 공식 버전 공지의 한국어·일본어·중국어 간체·영어 표기를 확인했습니다.');

const additions = [
  ['official-item-carrot-payper', 'item', '이벤트 교환 재화',
    {ko:'당근 돈다발', ja:'キャロット幣', zh:'萝卜大钞', en:'Carrot Payper'},
    '행운의 당근 이벤트 도전 보상 및 기념품 교환소 재화.'],
  ['official-item-crown-snatcher-bright-star-frame', 'item', '프로필 프레임',
    {ko:'왕관을 빼앗은 자의 샛별', ja:'栄冠の星', zh:'摘冠者的耀星', en:"Crown-Snatcher's Bright Star"},
    '방흥! 경기 대회! 도전 이벤트 보상 프로필 프레임.',
    {ko:['프로필 프레임 · 왕관을 빼앗은 자의 샛별'], ja:['フレーム・栄冠の星'], zh:['头像框·摘冠者的耀星'], en:["Portrait Frame: Crown-Snatcher's Bright Star"]}],
  ['official-item-advanced-progression-selection-crate-2', 'item', '보상 및 선택 상자',
    {ko:'고급 육성 선택 상자 II', ja:'上級育成強化ボックスⅡ', zh:'高阶培养自选箱Ⅱ', en:'Advanced Progression Selection Crate Ⅱ'},
    '이벤트 보상용 II형 상자. 기존 I형 상자와 별개의 항목.'],
  ['official-content-season-of-wariness', 'content', null,
    {ko:'경계의 회상', ja:'警戒シーズン', zh:'警觉赛季', en:'Season of Wariness'},
    '전쟁의 메아리 2026년 12월 16일 개방 시즌. 개별 스테이지 명칭은 이 공지에서 확인되지 않음.'],
  ['official-content-rise-mega-arena', 'content', null,
    {ko:'방흥! 경기 대회!', ja:'方興！アリーナ！', zh:'方兴！竞技大会！', en:'RISE! MEGA ARENA!'},
    '한정 도전 이벤트. 2026년 12월 16일 개방, 12월 18일 도전 콘텐츠 갱신. 개별 스테이지 명칭은 이 공지에서 확인되지 않음.'],
  ["official-content-sort-the-prezzies", 'content', null,
    {"ko":"정리자! 선물을 관리할 시간이야!","ja":"仕分けの達人","zh":"分拣吧！管礼员","en":"Endmin! Let's Sort the Prezzies!"},
    "12월 22일 공식 안내로 확인한 웹 이벤트. 2026년 12월 23일 12:00(서버 시간) 개방 예정. 개별 스테이지 명칭은 미확인."],
  ["official-content-lucky-carrot-games", 'content', null,
    {"ko":"'행운의 당근'의 별난 놀이","ja":"『ラッキーキャロット』のわくわくゲーム","zh":"“幸运萝卜”的妙趣游乐","en":"Lucky Carrot's Games of Wonder"},
    "2026년 12월 16일 개방, 12월 23일 04:00(서버 시간) 콘텐츠 갱신 예정. 이벤트 명칭만 공식 확인."],
  ['official-content-esoteric-mycology', 'content', null,
    {ko:'버섯의 비밀', ja:'キノコ秘話', zh:'菌类秘事', en:'Esoteric Mycology'},
    '숨겨진 구역의 여행자 특별편의 공간 그룹. 2026년 12월 27일 12:00(서버 시간) 프로토콜 공간 3개가 개방. 네 언어 공간 그룹 공식 명칭 확인. 개별 스테이지 명칭 및 게임 내부 ID, 이미지는 미확인.']
];
const sanity = rows.find(row => row.id === 'legacy-content-sanity-supply-144');
if (sanity?.category !== 'content') throw new Error('Stable Sanity Supply content entry not found');
const sanityNames = {ko:'이성 보급', ja:'理性補給', zh:'理智补给', en:'Sanity Supply'};
verify(sanity, sanityNames, '버전 1.7 공식 안내의 네 언어 명칭을 확인했습니다. 두 번째 이벤트 기간: 2026-12-31 04:00 ~ 2027-01-07 04:00 (서버 시간). 2026-06-22 원본 문자열 ID에서 네 언어 명칭 일치 확인.');
sanity.updated = '2026-12-30';

const nameKey = value => String(value ?? '').normalize('NFKC').toLowerCase().replace(/[\p{P}\s]/gu, '');
for (const [id, category, subcategory, names, notes, aliases = {}] of additions) {
  const existing = rows.find(row => row.id === id);
  const collision = rows.find(row => row.id !== id &&
    langs.some(lang => [row.names[lang], ...(row.aliases?.[lang] ?? [])]
      .some(value => nameKey(value) === nameKey(names[lang]))));
  if (collision) throw new Error(`Official term would duplicate existing ID ${collision.id}: ${id}`);
  if (!existing) rows.push({
    id, category, subcategory, names,
    aliases: Object.fromEntries(langs.map(lang => [lang, aliases[lang] ?? []])),
    sources: sourceIds, official: true,
    verified: Object.fromEntries(langs.map(lang => [lang, 'official'])),
    glossary: true, notes, gameVersion: '1.7', updated: id === 'official-content-esoteric-mycology' ? '2026-12-28' : ['official-content-sort-the-prezzies','official-content-lucky-carrot-games'].includes(id) ? '2026-12-22' : id === 'official-content-rise-mega-arena' ? '2026-12-19' : '2026-12-16',
    reviewStatus: 'official-announcement'
  });
}

const counts = new Map();
for (const row of rows) counts.set(row.category, (counts.get(row.category) || 0) + 1);
const missingImages = rows.filter(row => !row.thumbnail?.urls?.length);
write(paths.rows, rows);
write(paths.sources, sources);
write(paths.categories, [...counts.keys()].sort().map(id => ({id, count: counts.get(id)})));
write(paths.version, {...version, version: '2026.12.30.27', updated: '2026-12-30', count: rows.length, thumbnailCandidates: rows.length - missingImages.length});
const imageReport = new URL('./unresolved-images.tsv', import.meta.url);
fs.writeFileSync(imageReport, 'id\tcategory\tko\ten\n' + missingImages.map(row => [row.id,row.category,row.names.ko,row.names.en].join('\t')).join('\n') + '\n');
const unverified = new URL('./latest-review-unverified.tsv', import.meta.url);
fs.writeFileSync(unverified, fs.readFileSync(unverified, 'utf8').split(/\r?\n/).filter(line => !line.startsWith(mimino.id + '\t')).join('\n'));
console.log(JSON.stringify({entries: rows.length, operator: mimino.id, weapon: weapon.id}));
