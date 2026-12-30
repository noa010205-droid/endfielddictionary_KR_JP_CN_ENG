import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import {languages,t,categoryName} from '../web/js/i18n.js';
const rows=JSON.parse(fs.readFileSync(new URL('../web/data/dictionary.json',import.meta.url)));
const app=fs.readFileSync(new URL('../web/js/app.js',import.meta.url),'utf8');
const slice=(a,b)=>app.slice(app.indexOf(a),app.indexOf(b));
const node=()=>({children:[],value:'',append(...n){this.children.push(...n)},replaceChildren(){this.children=[]},setAttribute(){}});
const elCategory=node(),elCategoryTabs=node(),elComplete={checked:false},el={query:{value:''}};
const ctx=vm.createContext({rows,languages,t,categoryName,elCategory,elCategoryTabs,elComplete,el,ui:()=> 'ko',state:{rows,page:1},storage:{get:(k,d)=>d,set(){}},document:{createElement:node},$:node});
vm.runInContext(slice('const mainGroups=','const state=') .split('let mainCategory=')[0]+"\nlet mainCategory='all';"+slice('const clean=','const pronunciationVisible=')+slice('function resetEmptySearchScope','function makeCopyCell')+slice('function renderCatalogGroups','function apply()'),ctx);
const run=s=>vm.runInContext(s,ctx);
for(const [q,term,n] of [['절망','심연을 건너는 자',15],['절망 장갑','심연을 건너는 자 장갑',1],['탈로사이트','유령수정',1],['암관','매립형 파이프 입구',4],['매립형입구','매립형 파이프 입구',1]]){
 el.query.value=q;elCategory.value='all';const results=run('matching()');assert(results.length>=n);assert(results.some(r=>r.names.ko.includes(term)));console.log(q,results.length);
}
el.query.value='';run("mainCategory='other';renderCatalogGroups()");assert.deepEqual(elCategory.children.filter(n=>n.label).map(n=>n.label),['장비·육성','공장·제작','아이템·재화','임무·콘텐츠']);
for(const id of ['equipment','essence','growth','resource','region','group:gear','group:factory','group:goods','group:world']){elCategory.value=id;assert.equal(run('matching().length'),run(`rows.filter(r=>groupOf(r)==='other'&&categoryMatch(r,${JSON.stringify(id)})).length`));assert(run('matching().length')>0);}
assert(rows.filter(r=>r.names.en==='Cuprium Ore').every(r=>r.category==='resource'));assert(rows.filter(r=>r.names.en==='Originium Ore').every(r=>r.category==='resource'));
elCategory.value='equipment';el.query.value='절망';assert.equal(run('matching().length'),15);
for(const [q,en] of [['적동 명양부품','CuPKG Luminarite Component'],['CuPKG Luminarite Component','CuPKG Luminarite Component'],['명형 식양','Luminarite'],['Luminarite','Luminarite'],['Frontiers HVY Steel Plate','Frontiers HVY Steel Plate']]){run("mainCategory='all'");elCategory.value='all';el.query.value=q;assert(run('matching()').some(r=>r.names.en===en));console.log('PASS',q);}
run("mainCategory='operator'");elCategory.value='all';el.query.value='명형 식양';assert.equal(run('matching().length'),0);run('resetEmptySearchScope()');assert(run('matching()').some(r=>r.names.en==='Luminarite'));assert.equal(run('mainCategory'),'all');console.log('PASS: empty filtered search expands to all');
console.log('PASS: actual application search, grouped options and category filtering (DOM stub)');

for (const [id, group, names] of [
  ['legacy-operator-mimino-002','operator',['미미노','ミミノ','米米诺','Mimino']],
  ['official-weapon-star-of-tomorrow','weapon',['떠오르는 별','ライジングスター','明日之星','Star of Tomorrow']]
]) {
  run('mainCategory='+JSON.stringify(group));elCategory.value='all';
  for (const query of names) {
    el.query.value=query;
    const hits=run('matching()');
    assert(hits.some(row=>row.id===id && row.official && Object.values(row.verified).every(v=>v==='official')), query);
    assert(!hits.some(row=>row.id==='client-item-item_pic_5_chr_0019_karin'), query);
  }
}
run("mainCategory='other'");el.query.value='Rising Star of Tomorrow';elCategory.value='all';
assert(run('matching()').some(row=>row.id==='client-item-item_pic_5_chr_0019_karin'&&row.category==='item'));
console.log('PASS: official operator and weapon names in four languages, distinct character picture');

for (const [id, category, names] of [
  ['official-item-carrot-payper','item',['당근 돈다발','キャロット幣','萝卜大钞','Carrot Payper']],
  ['official-item-crown-snatcher-bright-star-frame','item',['왕관을 빼앗은 자의 샛별','栄冠の星','摘冠者的耀星',"Crown-Snatcher's Bright Star"]],
  ['official-item-advanced-progression-selection-crate-2','item',['고급 육성 선택 상자 II','上級育成強化ボックスⅡ','高阶培养自选箱Ⅱ','Advanced Progression Selection Crate Ⅱ']],
  ['official-content-season-of-wariness','content',['경계의 회상','警戒シーズン','警觉赛季','Season of Wariness']]
]) {
  run("mainCategory='other'"); elCategory.value='all';
  for (const query of names) {
    el.query.value=query;
    const hits=run('matching()');
    assert(hits.some(row=>row.id===id && row.category===category && row.official &&
      Object.values(row.verified).every(v=>v==='official')), query);
  }
}
assert(run('state.rows').some(row=>row.id==='client-item-item_case_bp_selfselect_skillsp_1'));
console.log('PASS: four Dec. 16 entries searchable in all locales; Tier I retained');

run("mainCategory='other'"); elCategory.value='group:world';
for (const query of ['방흥! 경기 대회!','方興！アリーナ！','方兴！竞技大会！','RISE! MEGA ARENA!']) {
  el.query.value=query;
  const hits=run('matching()');
  assert.equal(hits.filter(r=>r.id==='official-content-rise-mega-arena' && r.category==='content' &&
    r.official && Object.values(r.verified).every(v=>v==='official')).length,1,query);
}
console.log('PASS: RISE! MEGA ARENA! in all four locales under content');

for (const [id,names] of [["official-content-sort-the-prezzies",["정리자! 선물을 관리할 시간이야!","仕分けの達人","分拣吧！管礼员","Endmin! Let's Sort the Prezzies!"]],["official-content-lucky-carrot-games",["'행운의 당근'의 별난 놀이","『ラッキーキャロット』のわくわくゲーム","“幸运萝卜”的妙趣游乐","Lucky Carrot's Games of Wonder"]]]) {
  run("mainCategory='other'"); elCategory.value='group:world';
  for (const query of names) {
    el.query.value=query;
    assert.equal(run('matching()').filter(r=>r.id===id && r.category==='content' && r.official && Object.values(r.verified).every(v=>v==='official')).length,1,query);
  }
}
console.log('PASS: both Dec. 23 event terms in all four locales under content');

run("mainCategory='other'"); elCategory.value='group:world';
for (const query of ['버섯의 비밀','キノコ秘話','菌类秘事','Esoteric Mycology']) {
  el.query.value=query;
  assert.equal(run('matching()').filter(r=>r.id==='official-content-esoteric-mycology' && r.category==='content' && r.official && Object.values(r.verified).every(v=>v==='official')).length,1,query);
}
assert(rows.some(r=>r.id==='legacy-content-delver-of-the-cryptic-142'));
console.log('PASS: Dec. 27 Esoteric Mycology in all four locales; base mode ID preserved');

run("mainCategory='other'"); elCategory.value='group:world';
const sanityId = 'legacy-content-sanity-supply-144';
const sanityRows = rows.filter(r=>r.id===sanityId);
assert.equal(sanityRows.length,1);
assert.equal(sanityRows[0].category,'content');
assert(sanityRows[0].official && Object.values(sanityRows[0].verified).every(v=>v==='official'));
assert.equal(sanityRows[0].reviewLocalizationTextIds.length,3);
for (const lang of ['ko','ja','zh','en']) assert(sanityRows[0].sources.includes('official-world-of-shrooms-'+lang),lang);
for (const query of ['이성 보급','理性補給','理智补给','Sanity Supply']) {
  el.query.value=query;
  assert.equal(run('matching()').filter(r=>r.id===sanityId).length,1,query);
  assert.equal(rows.filter(r=>Object.values(r.names).includes(query)).length,1,query);
}
console.log('PASS: Sanity Supply verified in all four locales; stable ID, source links and client text IDs retained');
