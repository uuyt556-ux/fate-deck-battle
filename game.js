/* ===================== 운명의 서 : 게임 로직 ===================== */
const $ = s => document.querySelector(s);
const rnd = n => Math.floor(Math.random() * n);
const pickOne = a => a[rnd(a.length)];
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
function shuffle(a){ for(let i=a.length-1;i>0;i--){ const j=rnd(i+1); const t=a[i]; a[i]=a[j]; a[j]=t; } return a; }

const el = {
  app: $('#app'),
  hand: $('#hand'),
  enemyArt: $('#enemyArt'),
  enemyName: $('#enemyName'),
  eHpFill: $('#eHpFill'),
  eHpText: $('#eHpText'),
  eStatus: $('#eStatus'),
  eBlock: $('#eBlock'),
  pStatus: $('#pStatus'),
  pBlock: $('#pBlock'),
  pHpFill: $('#pHpFill'),
  pHpText: $('#pHpText'),
  hudFloor: $('#hudFloor'),
  hudGold: $('#hudGold'),
  relicRow: $('#relicRow'),
  intentBox: $('#intentBox'),
  fxLayer: $('#fxLayer'),
  energyOrb: $('#energyOrb'),
  energyText: $('#energyText'),
  btnEndTurn: $('#btnEndTurn'),
  usePill: $('#usePill'),
  usePillName: $('#usePillName'),
  toast: $('#toast'),
  modal: $('#modal'),
  modalTitle: $('#modalTitle'),
  modalBody: $('#modalBody'),
};

let S = null;
let selUid = null;
let uidSeq = 0;
let modalAfterClose = null;
let lastArtKey = null;
let toastTimer = null;

/* ===================== 유틸 ===================== */
function showScreen(name){
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  const t = document.getElementById('screen' + '-' + name);
  if(t) t.classList.add('active');
}
function toast(msg){
  el.toast.textContent = msg;
  el.toast.classList.add('on');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.toast.classList.remove('on'), 1400);
}
function hasRelic(id){ return !!(S && S.relics.includes(id)); }
function newUid(){ return 'c' + (++uidSeq) + '_' + Math.floor(Math.random()*9999); }
function addCardToDeck(id, up){
  S.deck.push({ uid: newUid(), id, up: !!up });
}
function removeCardFromDeck(card){
  const i = S.deck.indexOf(card);
  if(i >= 0) S.deck.splice(i, 1);
}
function addGold(n){
  S.player.gold = Math.max(0, S.player.gold + n);
}
function heal(n){
  const p = S.player;
  const before = p.hp;
  p.hp = Math.min(p.maxHp, p.hp + n);
  if(p.hp > before) floatNum('+' + (p.hp - before), 'heal', 'player');
}
function loseHpFlat(n){
  S.player.hp -= n;
  floatNum('-' + n, '', 'player');
  if(S.player.hp <= 0) loseBattle();
}

const CARD_RARITY_W = { common: 62, uncommon: 30, rare: 8 };
function randomRewardCard(exclude){
  exclude = exclude || [];
  const roll = Math.random() * 100;
  let rar = roll < 62 ? 'common' : roll < 92 ? 'uncommon' : 'rare';
  let pool = Object.keys(CARDS).filter(id => CARDS[id].rarity === rar && !exclude.includes(id));
  if(!pool.length) pool = Object.keys(CARDS).filter(id => CARDS[id].rarity !== 'basic' && !exclude.includes(id));
  return pickOne(pool);
}
function randomRelicId(){
  const owned = S.relics;
  const avail = RELIC_IDS.filter(id => !owned.includes(id));
  return avail.length ? pickOne(avail) : null;
}
function grantRelic(id){
  if(!id || S.relics.includes(id)) return null;
  S.relics.push(id);
  return RELICS[id];
}
function gainRandomRelic(){
  const id = randomRelicId();
  if(!id){ toast('더 얻을 유물이 없습니다'); return null; }
  grantRelic(id);
  SFX.play('relic');
  toast('유물 획득: ' + RELICS[id].name);
  return id;
}

/* ===================== 상태 표시 ===================== */
const STATUS_META = {
  strength:   { label: '힘',   cls: 'buff' },
  vulnerable: { label: '취약', cls: 'debuff' },
  weak:       { label: '약화', cls: 'debuff' },
  poison:     { label: '독',   cls: 'special' },
  thorns:     { label: '가시', cls: 'buff' },
};
function statusHTML(st, withGuardian){
  let html = '';
  for(const k in st){
    const v = st[k];
    if(!v) continue;
    const m = STATUS_META[k];
    if(!m) continue;
    html += `<span class="stat ${m.cls}">${m.label} ${v > 0 ? v : v}</span>`;
  }
  if(withGuardian && S.player.powers.guardian){
    html += `<span class="stat buff">수호 ${S.player.powers.guardian}</span>`;
  }
  return html;
}

/* ===================== 카드 렌더 ===================== */
function miniCard(c){
  const d = CARDS[c.id];
  return `<div class="mini-card ${d.type}">
    <div class="mc-ic"><svg class="icon"><use href="#i-${d.icon}"/></svg></div>
    <div class="mc-tx"><b>${d.name}${c.up ? '<span style="color:#9fe0b4"> +</span>' : ''}</b><span>${d.desc(c.up)}</span></div>
    <div class="mc-cost">${d.cost}</div>
  </div>`;
}
function cardInner(inst){
  const d = CARDS[inst.id];
  return `<div class="cost">${d.cost}</div>
    <div class="card-art"><svg class="icon"><use href="#i-${d.icon}"/></svg></div>
    <div class="card-name">${d.name}${inst.up ? '<span class="plus">+</span>' : ''}</div>
    <div class="card-desc">${d.desc(inst.up)}</div>
    <div class="ctype">${TYPE_LABEL[d.type]}</div>`;
}

/* ===================== 게임 시작 ===================== */
function newGame(){
  uidSeq = 0;
  S = {
    floor: 1,
    player: { maxHp: 78, hp: 78, gold: 45, energy: 3, maxEnergy: 3, block: 0, st: {}, powers: {} },
    deck: [],
    relics: [],
    battle: null,
    mapOptions: null,
    used: { rest: 0, shop: 0, event: 0 },
    shop: null,
    rewardGold: 0,
    stats: { kills: 0, elites: 0, cardsPlayed: 0, dmg: 0 },
  };
  for(let i=0;i<4;i++) addCardToDeck('strike', false);
  for(let i=0;i<4;i++) addCardToDeck('defend', false);
  addCardToDeck('bash', false);
  addCardToDeck('focus', false);
  shuffle(S.deck);
  selUid = null;
  S.mapOptions = null;
  showMap();
}

/* ===================== 맵 ===================== */
function showMap(){
  showScreen('map');
  renderMap();
}

function makeMapOptions(){
  if(S.floor >= 6) return [{ type: 'boss' }];
  const f = S.floor, u = S.used;
  const cand = [{ type: 'battle' }, { type: 'battle' }];
  if(f >= 2 && Math.random() < 0.55) cand.push({ type: 'elite' });
  if(u.rest < 1) cand.push({ type: 'rest' });
  if(u.shop < 1) cand.push({ type: 'shop' });
  if(u.event < 2) cand.push({ type: 'event' });
  shuffle(cand);
  const opts = cand.slice(0, 3);
  if(!opts.some(o => o.type === 'battle' || o.type === 'elite')) opts[2] = { type: 'battle' };
  opts.forEach(o => {
    if(o.type === 'battle'){
      const pool = (FLOOR_POOL[f] || FLOOR_POOL[5]).filter(id => !opts.some(x => x.enemy === id));
      o.enemy = pickOne(pool.length ? pool : (FLOOR_POOL[f] || FLOOR_POOL[5]));
    }
    if(o.type === 'elite'){
      const elites = ['gumiho', 'hunter'];
      o.enemy = pickOne(elites);
    }
  });
  return opts;
}

function renderMap(){
  const f = S.floor;
  const p = S.player;
  $('#mapFloor').textContent = (f >= 6 ? '최종층' : f + '층');
  $('#mapSub').textContent = f >= 6 ? '모든 시련의 끝, 흑룡이 기다립니다' : '다음 길을 선택하세요';
  $('#mapRunInfo').innerHTML = `
    <span class="chip">체력 ${Math.max(0,p.hp)}/${p.maxHp}</span>
    <span class="chip"><svg class="icon"><use href="#i-coin"/></svg>${p.gold}</span>
    <span class="chip">덱 ${S.deck.length}장</span>
    <span class="chip">유물 ${S.relics.length}</span>`;

  if(!S.mapOptions) S.mapOptions = makeMapOptions();
  const wrap = $('#mapNodes');
  wrap.innerHTML = '';
  const sorted = S.mapOptions;
  sorted.forEach((o, i) => {
    const btn = document.createElement('button');
    let cls = 'node ' + (o.type === 'boss' ? 'boss' : o.type);
    let ic = 'i-sword', title = '', desc = '';
    if(o.type === 'battle'){
      const e = ENEMIES[o.enemy];
      ic = 'i-sword'; title = e.name + '의 소굴';
      desc = `일반 전투 · 골드와 카드 보상`;
      if(e.tier === 'elite'){ cls = 'node elite'; desc = '강적 · 유물 보상'; }
    } else if(o.type === 'elite'){
      const e = ENEMIES[o.enemy];
      ic = 'i-skull'; title = '정예 · ' + e.name;
      desc = '위험한 적 · 유물과 카드 보상';
    } else if(o.type === 'boss'){
      ic = 'i-flame'; title = '흑룡 아케르';
      desc = '최종 보스 · 운명의 끝';
    } else if(o.type === 'rest'){
      ic = 'i-fire'; title = '모닥불'; desc = '휴식(체력 회복) 또는 단련(카드 강화)';
    } else if(o.type === 'shop'){
      ic = 'i-coin'; title = '떠돌이 상인'; desc = '카드 · 유물 구매, 카드 제거';
    } else {
      ic = 'i-rune'; title = '수상한 기운'; desc = '알 수 없는 사건 · 선택에 따라 보상';
    }
    btn.className = cls;
    btn.innerHTML = `<div class="node-ic"><svg class="icon"><use href="#${ic}"/></svg></div>
      <div class="node-tx"><b>${title}</b><span>${desc}</span></div>`;
    btn.addEventListener('click', () => handleNode(o));
    wrap.appendChild(btn);
  });
}

function handleNode(o){
  if(o.type === 'battle') startBattle(o.enemy);
  else if(o.type === 'elite') startBattle(o.enemy, true);
  else if(o.type === 'boss') startBattle('dragon', true);
  else if(o.type === 'rest') showRest();
  else if(o.type === 'shop') showShop();
  else if(o.type === 'event') showEvent();
}

/* ===================== 전투 시작 ===================== */
function startBattle(enemyId, elite){
  const def = ENEMIES[enemyId];
  const hp = def.hp[0] + rnd(def.hp[1] - def.hp[0] + 1);
  const enemy = {
    id: enemyId, def, name: def.name, maxHp: hp, hp, block: 0,
    st: {}, phase: 1, turn: 0, intent: null,
  };
  S.battle = {
    enemy,
    draw: shuffle(S.deck.slice()),
    hand: [], discard: [], exhaust: [],
    phase: 'player', over: false, turn: 0, attackCardsThisTurn: 0,
  };
  const p = S.player;
  p.block = 0;
  p.st = {};
  p.energy = p.maxEnergy;
  selUid = null;
  renderUsePill();
  lastArtKey = null;
  showScreen('battle');
  if(hasRelic('thornArmor')) addStatus(p, 'thorns', 3);
  if(hasRelic('ironTalisman')) p.block += 4;
  rollIntentFor(enemy);
  startTurn();
  SFX.play('turn');
}

function rollIntentFor(e){
  e.turn++;
  const set = (e.phase === 2 && e.def.phase2) ? e.def.phase2 : e.def;
  const pat = set.pattern;
  const key = pat[(e.turn - 1) % pat.length];
  const moves = (e.phase === 2 && e.def.phase2) ? Object.assign({}, e.def.moves, e.def.phase2.moves) : e.def.moves;
  e.intent = Object.assign({ key }, moves[key]);
}

function startTurn(){
  const b = S.battle;
  if(!b || b.over) return;
  const p = S.player;
  b.phase = 'player';
  b.turn++;
  p.block = 0;
  p.energy = p.maxEnergy + (hasRelic('manaCrystal') ? 1 : 0);
  b.attackCardsThisTurn = 0;
  if(p.powers.guardian) gainBlock(p.powers.guardian, true);
  drawCards(5 + (hasRelic('wisdomBook') ? 1 : 0), true);
  renderBattle();
  SFX.play('turn');
}

function drawCards(n, silent){
  const b = S.battle;
  if(!b) return;
  let drawn = 0;
  for(let i=0;i<n;i++){
    if(b.hand.length >= 10) break;
    if(!b.draw.length){
      if(!b.discard.length) break;
      b.draw = shuffle(b.discard.slice());
      b.discard = [];
    }
    b.hand.push(b.draw.pop());
    drawn++;
  }
  if(drawn && !silent) SFX.play('draw');
}

/* ===================== 전투: 수치 ===================== */
function addStatus(entity, k, v){
  entity.st[k] = (entity.st[k] || 0) + v;
  if(entity.st[k] === 0) delete entity.st[k];
  else if(k !== 'strength' && entity.st[k] < 0) delete entity.st[k];
}

function gainBlock(v, silent){
  if(v <= 0) return;
  S.player.block += v;
  if(!silent){ SFX.play('block'); floatNum('+' + v, 'block', 'player'); }
}

function previewEnemyDamage(m){
  const e = S.battle.enemy;
  let d = (m.dmg || 0) + (e.st.strength || 0);
  if(e.st.weak) d = Math.floor(d * 0.75);
  if(S.player.st.vulnerable) d = Math.floor(d * 1.5);
  return Math.max(0, d);
}

function playerDealDamage(base, meta){
  const b = S.battle;
  if(!b || b.over) return;
  const e = b.enemy;
  let d = base + (S.player.st.strength || 0);
  if(S.player.st.weak) d = Math.floor(d * 0.75);
  if(e.st.vulnerable) d = Math.floor(d * 1.5);
  d = Math.max(0, d);
  const toHp = Math.max(0, d - e.block);
  e.block = Math.max(0, e.block - d);
  e.hp -= toHp;
  S.stats.dmg += toHp;
  floatNum(String(toHp), meta && meta.crit ? 'crit' : '', 'enemy');
  const art = el.enemyArt;
  art.classList.remove('hitflash'); void art.offsetWidth; art.classList.add('hitflash');
  SFX.play(d >= 18 ? 'heavy' : 'hit');
  if(e.hp <= 0) onEnemyDeath();
  renderBattle();
}

function enemyGainBlock(v){
  const e = S.battle.enemy;
  e.block += v;
  floatNum('+' + v, 'block', 'enemy');
  SFX.play('block');
}

function enemyHitOne(base){
  const b = S.battle;
  if(!b || b.over) return;
  const p = S.player, e = b.enemy;
  let d = base + (e.st.strength || 0);
  if(e.st.weak) d = Math.floor(d * 0.75);
  if(p.st.vulnerable) d = Math.floor(d * 1.5);
  d = Math.max(0, d);
  const absorbed = Math.min(p.block, d);
  p.block -= absorbed;
  const toHp = d - absorbed;
  if(toHp > 0){
    p.hp -= toHp;
    floatNum('-' + toHp, '', 'player');
    el.app.classList.add('player-hit');
    setTimeout(() => el.app.classList.remove('player-hit'), 300);
  } else {
    floatNum('막음', 'block', 'player');
  }
  SFX.play('hit');
  if(p.st.thorns && p.st.thorns > 0){
    e.hp -= p.st.thorns;
    floatNum('+' + p.st.thorns, 'block', 'enemy');
    if(e.hp <= 0){ onEnemyDeath(); return; }
  }
  renderBattle();
  if(p.hp <= 0) loseBattle();
}

/* ===================== 전투: 카드 사용 ===================== */
function resolveOp(op, inst){
  if(!S.battle || S.battle.over) return;
  const b = S.battle, e = b.enemy, p = S.player;
  switch(op.t){
    case 'dmg': {
      const hits = op.hits || 1;
      for(let i=0;i<hits;i++){
        if(b.over) break;
        let v = op.v;
        if(op.vulnBonus && e.st.vulnerable) v += op.vulnBonus;
        playerDealDamage(v, { crit: v >= 20 });
      }
      break;
    }
    case 'dmgFromBlock': playerDealDamage(Math.min(p.block, op.cap || 99)); break;
    case 'block': gainBlock(op.v); break;
    case 'draw': drawCards(op.v); break;
    case 'energy': p.energy += op.v; break;
    case 'heal': heal(op.v); SFX.play('heal'); break;
    case 'losehp': loseHpFlat(op.v); break;
    case 'gold': addGold(op.v); break;
    case 'self': addStatus(p, op.k, op.v); if(op.k === 'thorns') SFX.play('buff'); else SFX.play('buff'); break;
    case 'enemy': addStatus(e, op.k, op.v); SFX.play('debuff'); break;
    case 'power': p.powers[op.k] = (p.powers[op.k] || 0) + op.v; SFX.play('buff'); break;
    default: break;
  }
}

function onCardTap(uid){
  const b = S.battle;
  if(!b || b.over || b.phase !== 'player') return;
  const c = b.hand.find(x => x.uid === uid);
  if(!c) return;
  const d = CARDS[c.id];
  if(S.player.energy < d.cost){ toast('에너지가 부족합니다'); SFX.play('no'); return; }
  if(selUid === uid){ playCard(uid); return; }
  selUid = uid;
  SFX.play('select');
  renderHand();
  renderUsePill();
}

function playCard(uid){
  const b = S.battle;
  if(!b || b.over || b.phase !== 'player') return;
  const idx = b.hand.findIndex(c => c.uid === uid);
  if(idx < 0) return;
  const inst = b.hand[idx];
  const d = CARDS[inst.id];
  if(S.player.energy < d.cost) return;
  const p = S.player;
  selUid = null;
  renderUsePill();
  p.energy -= d.cost;
  b.hand.splice(idx, 1);
  S.stats.cardsPlayed++;
  SFX.play('card');
  if(d.type === 'attack'){
    b.attackCardsThisTurn++;
    if(hasRelic('warriorMark') && b.attackCardsThisTurn % 3 === 0){
      addStatus(p, 'strength', 1);
      toast('전사의 증표: 힘 +1');
      SFX.play('buff');
    }
  }
  const ops = d.ops(inst.up);
  for(const op of ops){
    resolveOp(op, inst);
    if(!S.battle || S.battle.over) break;
  }
  if(!S.battle || S.battle.over){ renderBattle(); return; }
  if(d.exhaust || ops.some(o => o.t === 'exhaust')) b.exhaust.push(inst);
  else b.discard.push(inst);
  renderBattle();
}

/* ===================== 전투 진행 ===================== */
function endTurn(){
  const b = S.battle;
  if(!b || b.over || b.phase !== 'player') return;
  selUid = null;
  renderUsePill();
  b.phase = 'enemy';
  b.discard.push(...b.hand);
  b.hand = [];
  tickStatuses(S.player.st, ['vulnerable', 'weak']);
  renderBattle();
  setTimeout(enemyTurn, 380);
}

function tickStatuses(st, keys){
  keys.forEach(k => {
    if(st[k] !== undefined){
      st[k]--;
      if(st[k] <= 0) delete st[k];
    }
  });
}

function enemyTurn(){
  const b = S.battle;
  if(!b || b.over) return;
  const e = b.enemy, p = S.player;
  b.phase = 'enemy';
  const steps = [];
  if(e.st.poison){
    steps.push(() => {
      const dmg = e.st.poison;
      e.hp -= dmg;
      e.st.poison--;
      if(e.st.poison <= 0) delete e.st.poison;
      floatNum(String(dmg), 'poison', 'enemy');
      SFX.play('debuff');
      if(e.hp <= 0) onEnemyDeath();
      renderBattle();
    });
  }
  const m = e.intent;
  if(m){
    if(m.kind === 'attack'){
      const hits = m.hits || 1;
      for(let i=0;i<hits;i++) steps.push(() => enemyHitOne(m.dmg));
    }
    if(m.block) steps.push(() => enemyGainBlock(m.block));
    if(m.self) steps.push(() => {
      for(const k in m.self) addStatus(e, k, m.self[k]);
      floatNum('강화', 'buff', 'enemy');
      SFX.play('buff');
      renderBattle();
    });
    if(m.player) steps.push(() => {
      for(const k in m.player) addStatus(p, k, m.player[k]);
      floatNum('약화', 'debuff', 'player');
      SFX.play('debuff');
      renderBattle();
    });
    if(m.heal) steps.push(() => {
      e.hp = Math.min(e.maxHp, e.hp + m.heal);
      floatNum('+' + m.heal, 'heal', 'enemy');
      renderBattle();
    });
  }
  let i = 0;
  const run = () => {
    if(!b || b.over) return;
    if(i >= steps.length){ finishEnemyTurn(); return; }
    const fn = steps[i++];
    fn();
    if(!b || b.over) return;
    renderBattle();
    setTimeout(run, 280);
  };
  setTimeout(run, 220);
}

function finishEnemyTurn(){
  const b = S.battle;
  if(!b || b.over) return;
  const e = b.enemy;
  tickStatuses(e.st, ['vulnerable', 'weak']);
  rollIntentFor(e);
  renderBattle();
  setTimeout(() => { if(b && !b.over) startTurn(); }, 200);
}

function onEnemyDeath(){
  const b = S.battle;
  if(!b || b.over) return;
  const e = b.enemy;
  if(e.def.boss && e.phase === 1){
    e.phase = 2;
    e.hp = Math.floor(e.maxHp * 0.45);
    e.block = 0;
    e.st = {};
    e.turn = 0;
    rollIntentFor(e);
    toast('흑룡이 본모습을 드러냈다!');
    SFX.play('roar');
    el.enemyArt.classList.add('shake');
    setTimeout(() => el.enemyArt.classList.remove('shake'), 400);
    renderBattle();
    return;
  }
  winBattle();
}

function winBattle(){
  const b = S.battle;
  const e = b.enemy;
  b.over = true;
  b.phase = 'over';
  b.hand = [];
  S.stats.kills++;
  if(e.def.tier === 'elite' || e.def.tier === 'boss') S.stats.elites++;
  SFX.play('win');
  renderBattle();
  if(e.def.boss){
    setTimeout(() => showResult(true), 900);
    return;
  }
  let gold = e.def.tier === 'elite' ? 32 + rnd(16) : 13 + rnd(12);
  if(hasRelic('goldRing')) gold += 15;
  if(hasRelic('lifeSpring')) heal(4);
  S.rewardGold = gold;
  addGold(gold);
  const eliteRelic = e.def.tier === 'elite' ? (randomRelicId()) : null;
  if(eliteRelic) grantRelic(eliteRelic);
  setTimeout(() => showReward(eliteRelic), 780);
}

function loseBattle(){
  const b = S.battle;
  if(!b || b.over) return;
  b.over = true;
  b.phase = 'over';
  toast('쓰러졌습니다…');
  SFX.play('lose');
  setTimeout(() => showResult(false), 900);
}

/* ===================== 보상 ===================== */
function showReward(eliteRelic){
  const n = hasRelic('luckyDice') ? 4 : 3;
  const ids = [];
  for(let i=0;i<n;i++) ids.push(randomRewardCard(ids));
  const wrap = $('#rewardCards');
  wrap.innerHTML = '';
  const pool = ids.map(id => ({ uid: newUid(), id, up: false }));
  pool.forEach((inst, i) => {
    const d = CARDS[inst.id];
    const div = document.createElement('div');
    div.className = 'card type-' + d.type;
    div.innerHTML = cardInner(inst);
    div.style.animationDelay = (i * 0.06) + 's';
    div.addEventListener('click', () => {
      if(S.pendingDone) return;
      S.pendingDone = true;
      S.deck.push(inst);
      SFX.play('coin');
      toast(d.name + ' 획득!');
      const kept = div;
      $('#rewardCards').querySelectorAll('.card').forEach(c => { if(c !== kept) c.style.opacity = '0'; });
      kept.style.transform = 'translateY(-10px) scale(1.05)';
      kept.style.borderColor = '#9fe0b4';
      setTimeout(() => finishReward(), 450);
    });
    wrap.appendChild(div);
  });
  S.pendingDone = false;
  $('#rewardGold').textContent = S.rewardGold;
  $('#rewardSub').innerHTML = eliteRelic
    ? `정예 격파! 유물 <b style="color:#e9c979">${RELICS[eliteRelic].name}</b> 획득<br>카드 1장을 선택해 덱에 추가하세요`
    : '카드 1장을 선택해 덱에 추가하세요';
  showScreen('reward');
}

function finishReward(){
  S.pendingDone = false;
  advanceFloor();
}

function advanceFloor(){
  S.floor++;
  S.used = { rest: 0, shop: 0, event: 0 };
  S.mapOptions = null;
  S.battle = null;
  showMap();
}

/* ===================== 휴식 ===================== */
function showRest(){
  const p = S.player;
  const amount = Math.max(1, Math.floor(p.maxHp * 0.3));
  $('#restHealTxt').textContent = `최대 체력의 30% 회복 (${amount} HP) · 현재 ${Math.max(0,p.hp)}/${p.maxHp}`;
  showScreen('rest');
}

function restComplete(){
  S.used.rest = 1;
  S.mapOptions = null;
  showMap();
}

/* ===================== 상점 ===================== */
function showShop(){
  const items = [];
  const usedIds = [];
  for(let i=0;i<3;i++){
    const id = randomRewardCard(usedIds);
    usedIds.push(id);
    const rar = CARDS[id].rarity;
    const base = rar === 'rare' ? 88 : rar === 'uncommon' ? 62 : 42;
    items.push({ kind: 'card', id, price: base + rnd(11) - 4, bought: false });
  }
  const rid = randomRelicId();
  if(rid) items.push({ kind: 'relic', id: rid, price: 135 + rnd(35), bought: false });
  S.shop = { items, removed: false };
  renderShop();
  showScreen('shop');
}

function renderShop(){
  const p = S.player;
  $('#shopGold').textContent = p.gold;
  const list = $('#shopList');
  list.innerHTML = '';
  S.shop.items.forEach((it, i) => {
    const row = document.createElement('div');
    row.className = 'shop-item';
    let ic = 'i-sword', name = '', desc = '';
    if(it.kind === 'card'){
      const d = CARDS[it.id];
      ic = d.icon; name = d.name + ' (카드)'; desc = d.desc(false) + ` · 코스트 ${d.cost}`;
    } else {
      ic = RELICS[it.id].icon; name = RELICS[it.id].name + ' (유물)'; desc = RELICS[it.id].desc;
    }
    row.innerHTML = `<div class="si-ic"><svg class="icon"><use href="#i-${ic}"/></svg></div>
      <div class="si-tx"><b>${name}</b><span>${desc}</span></div>`;
    const buy = document.createElement('button');
    buy.className = 'buy';
    buy.textContent = it.bought ? '구매함' : it.price + ' G';
    if(it.bought) buy.classList.add('done');
    buy.disabled = it.bought || p.gold < it.price;
    buy.addEventListener('click', () => {
      if(it.bought || p.gold < it.price) return;
      addGold(-it.price);
      it.bought = true;
      if(it.kind === 'card') addCardToDeck(it.id, false);
      else { grantRelic(it.id); toast('유물 획득: ' + RELICS[it.id].name); }
      SFX.play('coin');
      renderShop();
    });
    row.appendChild(buy);
    list.appendChild(row);
  });

  const rm = document.createElement('div');
  rm.className = 'shop-item';
  rm.innerHTML = `<div class="si-ic"><svg class="icon"><use href="#i-skull"/></svg></div>
    <div class="si-tx"><b>카드 제거</b><span>덱에서 카드 1장을 영구히 제거합니다.</span></div>`;
  const rb = document.createElement('button');
  rb.className = 'buy';
  rb.textContent = S.shop.removed ? '완료' : '75 G';
  if(S.shop.removed) rb.classList.add('done');
  rb.disabled = S.shop.removed || p.gold < 75;
  rb.addEventListener('click', () => {
    if(S.shop.removed || S.player.gold < 75) return;
    onPickDone = () => { S.shop.removed = true; renderShop(); };
    const ok = pickCardFromDeck('제거할 카드를 선택하세요', () => true, c => {
      if(!c) return;
      addGold(-75);
      removeCardFromDeck(c);
      toast('카드를 제거했습니다');
      SFX.play('coin');
    });
  });
  rm.appendChild(rb);
  list.appendChild(rm);
}

/* ===================== 이벤트 ===================== */
function showEvent(){
  const ev = pickOne(EVENTS);
  $('#eventTitle').textContent = ev.title;
  $('#eventText').innerHTML = ev.text;
  $('#eventText').parentElement.querySelector('.scene-icon').innerHTML =
    `<svg class="icon"><use href="#i-${ev.icon || 'rune'}"/></svg>`;
  const wrap = $('#eventChoices');
  wrap.innerHTML = '';
  ev.choices.forEach((ch, i) => {
    const btn = document.createElement('button');
    btn.className = 'choice';
    btn.innerHTML = `<div class="choice-ic"><b style="font-family:'Gowun Batang',serif;font-size:17px;color:#e9c979">${i+1}</b></div>
      <div class="choice-tx"><b>${ch.label}</b><span>${ch.desc}</span></div>`;
    btn.addEventListener('click', () => {
      wrap.querySelectorAll('button').forEach(b => b.disabled = true);
      const deferred = ch.run(GAME);
      const proceed = () => {
        S.used.event++;
        S.mapOptions = null;
        showMap();
      };
      if(deferred === true){
        onPickDone = () => { onPickDone = null; proceed(); };
      } else {
        setTimeout(proceed, 700);
      }
    });
    wrap.appendChild(btn);
  });
  showScreen('event');
}

/* ===================== 결과 ===================== */
function loadBest(){
  try{
    const raw = localStorage.getItem('fateDeckBest');
    if(raw) return JSON.parse(raw);
  }catch(e){}
  return { floor: 0, kills: 0, win: false };
}
function saveBest(b){
  try{ localStorage.setItem('fateDeckBest', JSON.stringify(b)); }catch(e){}
}

function showResult(win){
  const p = S.player;
  const floor = win ? 6 : S.floor;
  const best = loadBest();
  const prevFloor = best.floor, prevKills = best.kills;
  const newBest = win || floor > prevFloor || (floor === prevFloor && S.stats.kills > prevKills);
  best.floor = Math.max(prevFloor, floor);
  best.kills = Math.max(prevKills, S.stats.kills);
  best.win = best.win || win;
  saveBest(best);

  const t = $('#resultTitle');
  t.textContent = win ? '승리' : '패배';
  t.classList.toggle('lose', !win);
  $('#resultSub').textContent = win
    ? '흑룡 아케르를 쓰러뜨리고 운명의 서를 완성했습니다.'
    : `당신의 여정은 ${floor}층에서 멈췄습니다.`;
  $('#resultStats').innerHTML = `
    <div><span>도달 층</span><b>${floor}층</b></div>
    <div><span>처치한 적</span><b>${S.stats.kills}</b></div>
    <div><span>정예·보스 처치</span><b>${S.stats.elites}</b></div>
    <div><span>사용한 카드</span><b>${S.stats.cardsPlayed}</b></div>
    <div><span>누적 피해</span><b>${S.stats.dmg}</b></div>
    <div><span>최종 덱</span><b>${S.deck.length}장</b></div>`;
  $('#resultBest').innerHTML = `${newBest ? '<b>신기록!</b> · ' : ''}최고 기록: <b>${best.floor}층</b> · 적 <b>${best.kills}</b> 처치${best.win ? ' · <b>클리어</b>' : ''}`;
  showScreen('result');
  SFX.play(win ? 'win' : 'lose');
}

/* ===================== 렌더 ===================== */
function renderUsePill(){
  if(selUid && S && S.battle){
    const c = S.battle.hand.find(x => x.uid === selUid);
    if(c){
      el.usePillName.textContent = CARDS[c.id].name + (c.up ? '+' : '');
      el.usePill.classList.remove('hide');
      return;
    }
  }
  selUid = null;
  el.usePill.classList.add('hide');
}

function renderHand(){
  const b = S.battle;
  if(!b) return;
  el.hand.innerHTML = '';
  if(!b.hand.length){
    el.hand.innerHTML = '<div class="hand-empty">손패가 비었습니다 · 턴을 종료하세요</div>';
    return;
  }
  const n = b.hand.length;
  const overlap = n <= 4 ? -8 : n === 5 ? -25 : n === 6 ? -30 : -34;
  b.hand.forEach((c, i) => {
    const d = CARDS[c.id];
    const affordable = S.player.energy >= d.cost;
    const div = document.createElement('div');
    div.className = 'card type-' + d.type + (affordable ? ' playable' : ' dead') + (selUid === c.uid ? ' sel' : '');
    div.dataset.uid = c.uid;
    div.innerHTML = cardInner(c);
    if(i > 0) div.style.marginLeft = overlap + 'px';
    const off = i - (n - 1) / 2;
    if(selUid !== c.uid){
      div.style.transform = `rotate(${(off * 3.2).toFixed(2)}deg) translateY(${(Math.abs(off) * 2.2).toFixed(2)}px)`;
    }
    div.style.zIndex = String(10 + i);
    div.addEventListener('click', () => onCardTap(c.uid));
    el.hand.appendChild(div);
  });
}

function renderIntent(){
  const b = S.battle;
  if(!b || !b.enemy.intent){ el.intentBox.innerHTML = ''; el.intentBox.className = 'intent-box'; return; }
  const e = b.enemy, m = e.intent;
  let cls = 'intent-box', ic = 'i-eye', label = m.name || '', val = '';
  if(m.kind === 'attack'){
    cls += ' attack'; ic = 'i-sword';
    const d = previewEnemyDamage(m);
    val = (m.hits && m.hits > 1) ? `${d}<span class="hit">×${m.hits}</span>` : `${d}`;
  } else if(m.kind === 'defend'){
    cls += ' defend'; ic = 'i-shield'; val = String(m.block || 0);
  } else if(m.kind === 'buff'){
    cls += ' buff'; ic = 'i-up';
    val = '+' + (m.self && m.self.strength ? m.self.strength : 0);
  } else if(m.kind === 'debuff'){
    cls += ' debuff'; ic = 'i-down';
    const k = m.player ? Object.keys(m.player)[0] : 'weak';
    val = (STATUS_META[k] ? STATUS_META[k].label : '') + ' ' + (m.player ? m.player[k] : '');
  }
  el.intentBox.className = cls;
  el.intentBox.innerHTML = `<span class="ib-ic"><svg class="icon"><use href="#${ic}"/></svg></span>
    <span class="ib-t">${label}</span><b class="ib-v">${val}</b>`;
}

function renderBattle(){
  const b = S.battle;
  if(!b) return;
  const p = S.player, e = b.enemy;

  el.hudFloor.textContent = (S.floor >= 6 ? '보스' : S.floor + '층');
  el.hudGold.textContent = p.gold;
  el.pHpFill.style.width = clamp(p.hp / p.maxHp * 100, 0, 100) + '%';
  el.pHpText.textContent = Math.max(0, p.hp) + ' / ' + p.maxHp;

  el.enemyName.textContent = e.name + (e.phase === 2 ? ' · 각성' : '');
  el.eHpFill.style.width = clamp(e.hp / e.maxHp * 100, 0, 100) + '%';
  el.eHpText.textContent = Math.max(0, e.hp) + ' / ' + e.maxHp;
  el.eBlock.classList.toggle('hide', !e.block);
  el.eBlock.querySelector('span').textContent = e.block;
  el.eStatus.innerHTML = statusHTML(e.st, false);

  const artKey = e.id + '_' + e.phase;
  if(lastArtKey !== artKey){
    el.enemyArt.innerHTML = enemySVG(e.def.art || 'dokkaebi');
    lastArtKey = artKey;
  }

  el.energyText.textContent = p.energy + '/' + p.maxEnergy;
  el.energyOrb.classList.toggle('zero', p.energy <= 0);
  el.pStatus.innerHTML = statusHTML(p.st, true);
  el.pBlock.classList.toggle('hide', !p.block);
  el.pBlock.querySelector('span').textContent = p.block;

  $('#btnPiles').innerHTML = `<b>${b.draw.length}·${b.discard.length}·${b.hand.length}</b><span>뽑·버·손</span>`;

  el.relicRow.innerHTML = S.relics.length
    ? S.relics.map(id => `<span class="relic" title="${RELICS[id].name}"><svg class="icon"><use href="#i-${RELICS[id].icon}"/></svg></span>`).join('')
    : '<span class="relic empty"><svg class="icon"><use href="#i-star"/></svg></span>';

  renderIntent();
  renderHand();

  const noPlay = b.hand.every(c => CARDS[c.id].cost > p.energy);
  el.btnEndTurn.textContent = b.phase === 'player' ? '턴 종료' : (b.over ? '전투 종료' : '적의 턴…');
  el.btnEndTurn.classList.toggle('hot', b.phase === 'player' && (b.hand.length === 0 || noPlay));
  el.btnEndTurn.disabled = b.phase !== 'player' || b.over;
}

/* ===================== 이펙트 ===================== */
function floatNum(text, cls, where){
  if(!el.fxLayer) return;
  const node = document.createElement('div');
  node.className = 'floatnum ' + (cls || '');
  node.textContent = text;
  const arenaRect = el.fxLayer.getBoundingClientRect();
  let x = arenaRect.width / 2, y = arenaRect.height * 0.42;
  if(where === 'player'){ y = arenaRect.height - 10; x = arenaRect.width * 0.5; }
  if(where === 'enemy'){ y = arenaRect.height * 0.38; }
  node.style.left = (x + (rnd(30) - 15)) + 'px';
  node.style.top = y + 'px';
  el.fxLayer.appendChild(node);
  setTimeout(() => node.remove(), 1050);
}

/* ===================== 모달 ===================== */
function openModal(title, html, bind){
  modalAfterClose = null;
  el.modalTitle.textContent = title;
  el.modalBody.innerHTML = html;
  el.modal.classList.remove('hidden');
  if(bind) bind(el.modalBody);
}
function closeModal(){
  el.modal.classList.add('hidden');
  if(modalAfterClose){
    const f = modalAfterClose;
    modalAfterClose = null;
    f();
  }
}

function showPiles(){
  const b = S.battle;
  if(!b) return;
  let tab = 'draw';
  const body = () => {
    const list = tab === 'draw' ? b.draw : tab === 'discard' ? b.discard : b.hand;
    const arr = list.slice().sort((x, y) => CARDS[x.id].name.localeCompare(CARDS[y.id].name, 'ko'));
    const head = `<div class="tabs">
      <button class="tab ${tab==='draw'?'on':''}" data-tab="draw">뽑을 ${b.draw.length}</button>
      <button class="tab ${tab==='discard'?'on':''}" data-tab="discard">버림 ${b.discard.length}</button>
      <button class="tab ${tab==='hand'?'on':''}" data-tab="hand">손패 ${b.hand.length}</button>
    </div>`;
    return head + (arr.length ? arr.map(miniCard).join('') : '<div class="modal-empty">비어 있습니다</div>');
  };
  openModal('카드 더미', body(), mb => {
    mb.addEventListener('click', ev => {
      const t = ev.target.closest('[data-tab]');
      if(!t) return;
      tab = t.dataset.tab;
      mb.innerHTML = body();
    });
  });
}

function showDeckModal(){
  const arr = S.deck.slice().sort((x, y) => {
    const order = { attack: 0, skill: 1, power: 2 };
    const dx = CARDS[x.id], dy = CARDS[y.id];
    return (order[dx.type] - order[dy.type]) || dx.name.localeCompare(dy.name, 'ko');
  });
  const counts = { attack: 0, skill: 0, power: 0 };
  S.deck.forEach(c => counts[CARDS[c.id].type]++);
  const head = `<div style="font-size:11.5px;color:#9b93b8;margin-bottom:8px">
    총 ${S.deck.length}장 · 공격 ${counts.attack} · 스킬 ${counts.skill} · 파워 ${counts.power}</div>`;
  openModal('내 덱', head + (arr.length ? arr.map(miniCard).join('') : '<div class="modal-empty">덱이 비어 있습니다</div>'));
}

function showRelicModal(){
  if(!S.relics.length){
    openModal('유물', '<div class="modal-empty">아직 보유한 유물이 없습니다.<br>정예를 잡거나 상점·이벤트에서 얻을 수 있습니다.</div>');
    return;
  }
  const html = S.relics.map(id => `<div class="mini-card power">
      <div class="mc-ic"><svg class="icon"><use href="#i-${RELICS[id].icon}"/></svg></div>
      <div class="mc-tx"><b>${RELICS[id].name}</b><span>${RELICS[id].desc}</span></div>
    </div>`).join('');
  openModal('유물', html);
}

function pickCardFromDeck(title, filter, cb){
  const cards = S.deck.filter(filter);
  if(!cards.length){
    toast('해당하는 카드가 없습니다');
    if(onPickDone){ const f = onPickDone; onPickDone = null; f(); }
    return true;
  }
  openModal(title, cards.map(miniCard).join('') + '<div style="margin-top:10px"><button class="ghost small" data-cancel>취소</button></div>', mb => {
    mb.querySelectorAll('.mini-card').forEach((node, i) => {
      node.style.cursor = 'pointer';
      node.addEventListener('click', () => {
        const card = cards[i];
        cb(card);
        closeModal();
      });
    });
    const cancel = mb.querySelector('[data-cancel]');
    if(cancel) cancel.addEventListener('click', () => closeModal());
  });
  modalAfterClose = () => {
    if(onPickDone){ const f = onPickDone; onPickDone = null; f(); }
  };
  return true;
}
let onPickDone = null;

function openCardOffer(ids, title, cb){
  const html = ids.map(id => {
    const d = CARDS[id];
    return `<button class="mini-card ${d.type}" data-offer="${id}" style="width:100%;text-align:left;cursor:pointer">
      <div class="mc-ic"><svg class="icon"><use href="#i-${d.icon}"/></svg></div>
      <div class="mc-tx"><b>${d.name}</b><span>${d.desc(false)}</span></div>
      <div class="mc-cost">${d.cost}</div></button>`;
  }).join('');
  openModal(title, html, mb => {
    mb.querySelectorAll('[data-offer]').forEach(b => b.addEventListener('click', () => {
      const card = { uid: newUid(), id: b.dataset.offer, up: false };
      cb(card);
      closeModal();
    }));
  });
  modalAfterClose = () => {
    if(onPickDone){ const f = onPickDone; onPickDone = null; f(); }
  };
}

/* ===================== 이벤트 API ===================== */
const GAME = {
  get player(){ return S ? S.player : { maxHp: 0, hp: 0, gold: 0 }; },
  get toast(){ return toast; },
  addGold, heal, loseHpFlat, addCardToDeck, removeCardFromDeck, pickCardFromDeck,
  gainRandomRelic, grantRelic,
  grantRandomCards(n){
    const ids = [];
    for(let i=0;i<n;i++) ids.push(randomRewardCard(ids));
    openCardOffer(ids, '덱에 추가할 카드를 선택하세요', card => {
      S.deck.push(card);
      toast(CARDS[card.id].name + ' 획득!');
    });
    return true;
  },
};

/* ===================== 타이틀 ===================== */
function showTitle(){
  const best = loadBest();
  $('#titleBest').innerHTML = best.floor
    ? `최고 기록 <b>${best.floor}층</b> · 적 <b>${best.kills}</b> 처치${best.win ? ' · <b>클리어</b>' : ''}`
    : '아직 기록이 없습니다';
  updateMuteBtns();
  showScreen('title');
}
function updateMuteBtns(){
  const m = SFX.isMuted();
  const bt = $('#btnMuteTitle');
  if(bt) bt.textContent = m ? '소리 켜기' : '소리 끄기';
  const bb = $('#btnBattleMute');
  if(bb) bb.textContent = m ? '🔇' : '🔊';
}

/* ===================== 초기화 ===================== */
function init(){
  $('#titleArt').innerHTML = titleEmblem();
  showTitle();

  $('#btnStart').addEventListener('click', () => { SFX.play('select'); newGame(); });
  $('#btnHelpTitle').addEventListener('click', () => openModal('게임 방법', HELP_HTML));
  $('#btnMuteTitle').addEventListener('click', () => { SFX.toggle(); updateMuteBtns(); });
  $('#btnBattleMute').addEventListener('click', () => { SFX.toggle(); updateMuteBtns(); });
  $('#btnBattleHelp').addEventListener('click', () => { if(S) openModal('게임 방법', HELP_HTML); });
  $('#btnPiles').addEventListener('click', showPiles);
  el.relicRow.addEventListener('click', () => { if(S) showRelicModal(); });

  $('#btnMapDeck').addEventListener('click', showDeckModal);
  $('#btnMapRelic').addEventListener('click', showRelicModal);
  $('#btnMapHelp').addEventListener('click', () => openModal('게임 방법', HELP_HTML));

  el.btnEndTurn.addEventListener('click', endTurn);
  $('#btnUseCard').addEventListener('click', () => { if(selUid) playCard(selUid); });
  $('#btnCancelCard').addEventListener('click', () => { selUid = null; renderUsePill(); renderHand(); });
  $('#btnSkipReward').addEventListener('click', () => { if(!S || !S.battle) return; finishReward(); });

  $('#btnRestHeal').addEventListener('click', () => {
    const p = S.player;
    const amount = Math.max(1, Math.floor(p.maxHp * 0.3));
    const before = p.hp;
    heal(amount);
    SFX.play('heal');
    toast(p.hp > before ? (p.hp - before) + '의 체력을 회복했습니다' : '이미 체력이 가득합니다');
    setTimeout(restComplete, 650);
  });
  $('#btnRestSmith').addEventListener('click', () => {
    onPickDone = () => { restComplete(); };
    const ok = pickCardFromDeck('강화할 카드를 선택하세요', c => !c.up, c => {
      if(!c){ return; }
      c.up = true;
      toast('카드가 강화되었습니다');
      SFX.play('buff');
    });
  });
  $('#btnLeaveShop').addEventListener('click', () => { S.used.shop = 1; S.mapOptions = null; showMap(); });

  $('#btnRetry').addEventListener('click', () => newGame());
  $('#btnToTitle').addEventListener('click', () => showTitle());

  $('#modalClose').addEventListener('click', closeModal);
  $('#modalBackdrop').addEventListener('click', closeModal);

  document.addEventListener('contextmenu', e => { if(e.target.closest('#app')) e.preventDefault(); });
}

init();
