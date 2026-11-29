/* ===================== 운명의 서 : 데이터 ===================== */
/* 한국어 조사: 숫자의 끝자리 받침 여부에 따라 을/를, 이/가, 은/는 선택 */
const J = (n, withB, withoutB) => ([0,1,3,6,7,8].includes(Math.abs(Number(n)) % 10) ? withB : withoutB);

/* 카드: id, 이름, 타입(attack/skill/power), 코스트, 아이콘, 희귀도, 소모여부, 설명, 효과 */
const CARDS = {
  /* ---- 기본 ---- */
  strike:{name:'타격',type:'attack',cost:1,rarity:'basic',icon:'sword',
    desc:u=>`피해를 <b>${u?9:6}</b> 줍니다.`, ops:u=>[{t:'dmg',v:u?9:6}]},
  defend:{name:'수비',type:'skill',cost:1,rarity:'basic',icon:'shield',
    desc:u=>`방어도를 <b>${u?8:5}</b> 얻습니다.`, ops:u=>[{t:'block',v:u?8:5}]},
  bash:{name:'강타',type:'attack',cost:2,rarity:'basic',icon:'hammer',
    desc:u=>`피해 <b>${u?10:8}</b>${J(u?10:8,'을','를')} 주고 적에게 <b>취약</b> <b>${u?3:2}</b>${J(u?3:2,'을','를')} 부여합니다.`,
    ops:u=>[{t:'dmg',v:u?10:8},{t:'enemy',k:'vulnerable',v:u?3:2}]},
  focus:{name:'집중',type:'skill',cost:0,rarity:'basic',icon:'rune',exhaust:true,
    desc:u=>`에너지 <b>1</b>을 얻고 카드를 <b>${u?2:1}</b>장 뽑습니다. 소모.`,
    ops:u=>[{t:'energy',v:1},{t:'draw',v:u?2:1},{t:'exhaust'}]},

  /* ---- 일반 ---- */
  dualslash:{name:'연속 베기',type:'attack',cost:1,rarity:'common',icon:'claws',
    desc:u=>`피해 <b>${u?5:4}</b>를 <b>2</b>번 줍니다.`, ops:u=>[{t:'dmg',v:u?5:4,hits:2}]},
  ironwall:{name:'철벽 방어',type:'skill',cost:2,rarity:'common',icon:'wall',
    desc:u=>`방어도를 <b>${u?16:12}</b> 얻습니다.`, ops:u=>[{t:'block',v:u?16:12}]},
  poison:{name:'독 바르기',type:'skill',cost:1,rarity:'common',icon:'drop',
    desc:u=>`적에게 <b>독</b> <b>${u?6:4}</b>${J(u?6:4,'을','를')} 부여합니다.`, ops:u=>[{t:'enemy',k:'poison',v:u?6:4}]},
  cycle:{name:'패 순환',type:'skill',cost:1,rarity:'common',icon:'cycle',exhaust:true,
    desc:u=>`카드를 <b>${u?4:3}</b>장 뽑습니다. 소모.`, ops:u=>[{t:'draw',v:u?4:3},{t:'exhaust'}]},
  evasion:{name:'회피',type:'skill',cost:0,rarity:'common',icon:'wind',
    desc:u=>`방어도를 <b>${u?5:3}</b> 얻고 카드를 <b>1</b>장 뽑습니다.`,
    ops:u=>[{t:'block',v:u?5:3},{t:'draw',v:1}]},
  expose:{name:'약점 간파',type:'skill',cost:0,rarity:'common',icon:'eye',
    desc:u=>`적에게 <b>취약</b> <b>${u?3:2}</b>${J(u?3:2,'을','를')} 부여합니다.`, ops:u=>[{t:'enemy',k:'vulnerable',v:u?3:2}]},
  barrage:{name:'연격',type:'attack',cost:1,rarity:'common',icon:'dual',
    desc:u=>`피해 <b>${u?6:4}</b>${J(u?6:4,'을','를')} 주고 적에게 <b>약화</b> 2를 부여합니다.`,
    ops:u=>[{t:'dmg',v:u?6:4},{t:'enemy',k:'weak',v:2}]},
  thorns:{name:'가시 방패',type:'skill',cost:1,rarity:'common',icon:'thorn',
    desc:u=>`<b>가시</b>를 <b>${u?8:5}</b> 얻습니다.`, ops:u=>[{t:'self',k:'thorns',v:u?8:5}]},

  /* ---- 고급 ---- */
  drain:{name:'흡혈 일격',type:'attack',cost:2,rarity:'uncommon',icon:'fang',
    desc:u=>`피해 <b>${u?9:7}</b>${J(u?9:7,'을','를')} 주고 체력을 <b>${u?6:4}</b> 회복합니다.`,
    ops:u=>[{t:'dmg',v:u?9:7},{t:'heal',v:u?6:4}]},
  lightning:{name:'번개 소환',type:'attack',cost:1,rarity:'uncommon',icon:'bolt',exhaust:true,
    desc:u=>`피해를 <b>${u?14:10}</b> 줍니다. 소모.`, ops:u=>[{t:'dmg',v:u?14:10},{t:'exhaust'}]},
  rage:{name:'분노의 일격',type:'attack',cost:2,rarity:'uncommon',icon:'flame',exhaust:true,
    desc:u=>`피해 <b>${u?9:6}</b>${J(u?9:6,'을','를')} 주고 <b>힘</b> <b>${u?3:2}</b>${J(u?3:2,'을','를')} 얻습니다. 소모.`,
    ops:u=>[{t:'dmg',v:u?9:6},{t:'self',k:'strength',v:u?3:2},{t:'exhaust'}]},
  riposte:{name:'반격 태세',type:'skill',cost:1,rarity:'uncommon',icon:'thorn',
    desc:u=>`방어도 <b>${u?9:6}</b>${J(u?9:6,'을','를')} 얻고 <b>가시</b> <b>${u?5:3}</b>${J(u?5:3,'을','를')} 얻습니다.`,
    ops:u=>[{t:'block',v:u?9:6},{t:'self',k:'thorns',v:u?5:3}]},
  mend:{name:'치유의 손길',type:'skill',cost:1,rarity:'uncommon',icon:'heart',exhaust:true,
    desc:u=>`체력을 <b>${u?11:7}</b> 회복합니다. 소모.`, ops:u=>[{t:'heal',v:u?11:7},{t:'exhaust'}]},
  warcry:{name:'전투 함성',type:'power',cost:1,rarity:'uncommon',icon:'cry',
    desc:u=>`<b>힘</b>을 <b>${u?3:2}</b> 얻습니다.`, ops:u=>[{t:'self',k:'strength',v:u?3:2}]},
  soulrend:{name:'영혼 흡수',type:'attack',cost:2,rarity:'uncommon',icon:'soul',
    desc:u=>`피해 <b>${u?9:6}</b>${J(u?9:6,'을','를')} 주고 체력 <b>${u?5:3}</b> 회복, 적에게 <b>약화</b> 1을 부여합니다.`,
    ops:u=>[{t:'dmg',v:u?9:6},{t:'heal',v:u?5:3},{t:'enemy',k:'weak',v:1}]},
  guardian:{name:'수호의 문양',type:'power',cost:1,rarity:'uncommon',icon:'rune',
    desc:u=>`이후 매 턴 시작 시 방어도 <b>${u?4:3}</b>${J(u?4:3,'을','를')} 얻습니다. (이번 모험 내내 유지)`,
    ops:u=>[{t:'power',k:'guardian',v:u?4:3}]},
  gambit:{name:'도박수',type:'skill',cost:0,rarity:'uncommon',icon:'hourglass',exhaust:true,
    desc:u=>`체력을 <b>5</b> 잃고 에너지 <b>2</b>를 얻습니다.${u?' 카드 1장을 뽑습니다.':''}`,
    ops:u=>[{t:'losehp',v:5},{t:'energy',v:2},...(u?[{t:'draw',v:1}]:[]),{t:'exhaust'}]},
  toxin:{name:'만독',type:'skill',cost:2,rarity:'uncommon',icon:'drop',
    desc:u=>`적에게 <b>독</b> <b>${u?12:8}</b>${J(u?12:8,'을','를')} 부여합니다.`, ops:u=>[{t:'enemy',k:'poison',v:u?12:8}]},

  /* ---- 희귀 ---- */
  storm:{name:'폭풍 참격',type:'attack',cost:2,rarity:'rare',icon:'storm',
    desc:u=>`피해를 <b>${u?19:14}</b> 줍니다.`, ops:u=>[{t:'dmg',v:u?19:14}]},
  judgment:{name:'심판의 빛',type:'attack',cost:3,rarity:'rare',icon:'sun',
    desc:u=>`피해를 <b>${u?27:20}</b> 주고 적의 <b>힘</b>을 2 감소시킵니다.`,
    ops:u=>[{t:'dmg',v:u?27:20},{t:'enemy',k:'strength',v:-2}]},
  execute:{name:'처형',type:'attack',cost:2,rarity:'rare',icon:'skull',
    desc:u=>`피해 <b>${u?13:10}</b>${J(u?13:10,'을','를')} 줍니다. 적이 <b>취약</b>이면 <b>${u?7:5}</b> 추가 피해.`,
    ops:u=>[{t:'dmg',v:u?13:10,vulnBonus:u?7:5}]},
  shieldbash:{name:'방패 강타',type:'attack',cost:1,rarity:'rare',icon:'wall',
    desc:u=>`현재 <b>방어도</b>만큼 피해(최대 ${u?15:12})를 줍니다.`,
    ops:u=>[{t:'dmgFromBlock',cap:u?15:12}]},
};

const RARITY_LABEL = {basic:'기본',common:'일반',uncommon:'고급',rare:'희귀'};
const TYPE_LABEL = {attack:'공격',skill:'스킬',power:'파워'};

/* ===================== 유물 ===================== */
const RELICS = {
  ironTalisman:{name:'철의 부적',icon:'shield',desc:'전투 시작 시 방어도 4를 얻습니다.'},
  wisdomBook:{name:'지혜의 서',icon:'book',desc:'매 턴 시작 시 카드를 1장 더 뽑습니다.'},
  warriorMark:{name:'전사의 증표',icon:'sword',desc:'한 턴에 공격 카드를 3장 사용할 때마다 힘 1을 얻습니다.'},
  lifeSpring:{name:'생명의 샘',icon:'heart',desc:'전투 승리 시 체력을 4 회복합니다.'},
  goldRing:{name:'황금 반지',icon:'coin',desc:'전투 승리 시 골드를 15 더 받습니다.'},
  thornArmor:{name:'가시 갑옷',icon:'thorn',desc:'전투 시작 시 가시 3을 얻습니다.'},
  manaCrystal:{name:'마력의 수정',icon:'gem',desc:'매 턴 시작 시 에너지를 1 더 얻습니다.'},
  luckyDice:{name:'행운의 주사위',icon:'hourglass',desc:'카드 보상이 4장이 되고 1장을 고릅니다.'},
};
const RELIC_IDS = Object.keys(RELICS);

/* ===================== 적 ===================== */
/* kind: attack(공격) / defend(방어) / buff(강화) / debuff(약화) */
const ENEMIES = {
  dokkaebi:{
    name:'도깨비',art:'dokkaebi',hp:[34,40],tier:'normal',
    pattern:['bash','guard','bash','roar'],
    moves:{
      bash:{name:'몽둥이 강타',kind:'attack',dmg:8},
      guard:{name:'웅크리기',kind:'defend',block:7},
      roar:{name:'고함',kind:'buff',self:{strength:2}},
    }
  },
  shadowwolf:{
    name:'그림자 늑대',art:'wolf',hp:[30,36],tier:'normal',
    pattern:['bite','howl','pounce','bite'],
    moves:{
      bite:{name:'물어뜯기',kind:'attack',dmg:6,hits:2},
      howl:{name:'울부짖기',kind:'buff',self:{strength:2}},
      pounce:{name:'그림자 습격',kind:'attack',dmg:10},
    }
  },
  golem:{
    name:'강철 골렘',art:'golem',hp:[56,64],tier:'normal',
    pattern:['slam','harden','slam2','slam'],
    moves:{
      slam:{name:'주먹 내리치기',kind:'attack',dmg:11},
      harden:{name:'굳히기',kind:'defend',block:12,self:{strength:1}},
      slam2:{name:'분쇄',kind:'attack',dmg:15},
    }
  },
  miko:{
    name:'요괴 무녀',art:'miko',hp:[46,54],tier:'normal',
    pattern:['curse','bolt','charm','bolt'],
    moves:{
      curse:{name:'저주의 부적',kind:'attack',dmg:5,player:{weak:2}},
      bolt:{name:'영혼의 화살',kind:'attack',dmg:11},
      charm:{name:'현혹',kind:'debuff',player:{vulnerable:2}},
    }
  },
  knight:{
    name:'망령 기사',art:'knight',hp:[64,72],tier:'normal',
    pattern:['slash','guard','death','slash'],
    moves:{
      slash:{name:'참격',kind:'attack',dmg:12},
      guard:{name:'방패 막기',kind:'defend',block:14},
      death:{name:'죽음의 일격',kind:'attack',dmg:17},
    }
  },
  monk:{
    name:'저주받은 승려',art:'monk',hp:[58,66],tier:'normal',
    pattern:['pray','hex','bolt','pray'],
    moves:{
      pray:{name:'기도',kind:'buff',self:{strength:3}},
      hex:{name:'파계',kind:'attack',dmg:7,player:{vulnerable:2}},
      bolt:{name:'암흑 광선',kind:'attack',dmg:13},
    }
  },
  hunter:{
    name:'심연의 사냥꾼',art:'hunter',hp:[92,100],tier:'elite',
    pattern:['snipe','trap','volley','snipe'],
    moves:{
      snipe:{name:'저격',kind:'attack',dmg:15},
      trap:{name:'덫 설치',kind:'defend',block:10,player:{vulnerable:2}},
      volley:{name:'연사',kind:'attack',dmg:5,hits:3},
    }
  },
  gumiho:{
    name:'핏빛 구미호',art:'gumiho',hp:[88,96],tier:'elite',
    pattern:['charm','claw','drain','claw'],
    moves:{
      charm:{name:'홀리기',kind:'debuff',player:{weak:2,vulnerable:1}},
      claw:{name:'발톱 할퀴기',kind:'attack',dmg:8,hits:2},
      drain:{name:'혼백 탈취',kind:'attack',dmg:12,heal:10},
    }
  },
  dragon:{
    name:'흑룡 아케르',art:'dragon',hp:[150,150],tier:'boss',boss:true,
    pattern:['claw','breath','roar','tail'],
    moves:{
      claw:{name:'용의 발톱',kind:'attack',dmg:13},
      breath:{name:'흑염 브레스',kind:'attack',dmg:18},
      roar:{name:'용의 포효',kind:'buff',self:{strength:3},player:{weak:1}},
      tail:{name:'꼬리 휘두르기',kind:'attack',dmg:7,hits:2},
    },
    phase2:{
      pattern:['breath','claw','fury','breath'],
      moves:{
        breath:{name:'심연의 브레스',kind:'attack',dmg:17},
        claw:{name:'절단',kind:'attack',dmg:11,hits:2},
        fury:{name:'격노',kind:'buff',block:12,self:{strength:4}},
      }
    }
  },
};

/* 층별 등장 */
const FLOOR_POOL = {
  1:['dokkaebi','shadowwolf'],
  2:['golem','miko'],
  3:['knight','monk'],
  4:['hunter','gumiho'],
  5:['monk','knight','hunter'],
};

/* ===================== 이벤트 ===================== */
const EVENTS = [
  {
    id:'altar', title:'버려진 제단', icon:'rune',
    text:'이끼 낀 제단 위에 검은 촛불이 흔들립니다.<br>바치면 무언가를 얻을 수 있을 것 같습니다.',
    choices:[
      {label:'피를 바친다', desc:'체력 10을 잃고 유물을 얻습니다.', run:g=>{ g.loseHpFlat(10); g.gainRandomRelic(); }},
      {label:'제단을 뒤진다', desc:'골드 45를 얻습니다.', run:g=>{ g.addGold(45); }},
      {label:'지나간다', desc:'아무 일도 일어나지 않습니다.', run:g=>{}},
    ]
  },
  {
    id:'spring', title:'고대의 샘', icon:'heart',
    text:'맑은 물이 솟아오릅니다.<br>한 모금 마시면 몸이 가벼워질 것 같습니다.',
    choices:[
      {label:'깊이 마신다', desc:'최대 체력 8 증가, 체력 8 회복.', run:g=>{ g.player.maxHp+=8; g.heal(8); }},
      {label:'몸을 씻는다', desc:'최대 체력의 30% 회복.', run:g=>{ g.heal(Math.floor(g.player.maxHp*0.3)); }},
      {label:'지나간다', desc:'아무 일도 일어나지 않습니다.', run:g=>{}},
    ]
  },
  {
    id:'gambler', title:'떠돌이 도박꾼', icon:'hourglass',
    text:'"운을 시험해 보겠나? 반만 걸면 두 배로 돌려주지."',
    choices:[
      {label:'40골드를 건다', desc:'성공하면 90골드, 실패하면 잃습니다.', run:g=>{
        if(g.player.gold<40){ g.toast('골드가 부족합니다'); return; }
        g.addGold(-40);
        if(Math.random()<0.55){ g.addGold(90); g.toast('승리! 90골드를 얻었습니다'); }
        else g.toast('패배… 40골드를 잃었습니다');
      }},
      {label:'돌아선다', desc:'안전하게 지나갑니다.', run:g=>{}},
    ]
  },
  {
    id:'smith', title:'저주받은 대장간', icon:'hammer',
    text:'불꽃이 꺼지지 않는 모루가 있습니다.<br>무언가를 벼리면 대가를 치러야 할지도 모릅니다.',
    choices:[
      {label:'카드를 벼린다', desc:'덱의 카드 1장을 강화(+), 체력 6을 잃습니다.', run:g=>{
        return g.pickCardFromDeck('강화할 카드를 선택하세요', c=>!c.up, c=>{
          if(c){ c.up=true; g.loseHpFlat(6); g.toast('카드가 강화되었습니다'); }
        });
      }},
      {label:'모루를 부순다', desc:'골드 30을 얻고 체력 5를 잃습니다.', run:g=>{ g.addGold(30); g.loseHpFlat(5); }},
      {label:'지나간다', desc:'아무 일도 일어나지 않습니다.', run:g=>{}},
    ]
  },
  {
    id:'merchant', title:'수상한 행상인', icon:'coin',
    text:'"이 주머니 속에 뭐가 들었게? 싸게 넘겨주지."',
    choices:[
      {label:'주머니를 산다 (35골드)', desc:'무작위 카드 2장 중 1장을 덱에 추가합니다.', run:g=>{
        if(g.player.gold<35){ g.toast('골드가 부족합니다'); return; }
        g.addGold(-35); return g.grantRandomCards(2);
      }},
      {label:'유물을 산다 (110골드)', desc:'무작위 유물을 얻습니다.', run:g=>{
        if(g.player.gold<110){ g.toast('골드가 부족합니다'); return; }
        g.addGold(-110); g.gainRandomRelic();
      }},
      {label:'떠난다', desc:'아무 일도 일어나지 않습니다.', run:g=>{}},
    ]
  },
  {
    id:'curse', title:'봉인된 검', icon:'skull',
    text:'검은 검신에 붉은 문양이 흐릅니다.<br>손을 대면 무언가를 빼앗기겠지만, 힘은 커질 것입니다.',
    choices:[
      {label:'검을 뽑는다', desc:'최대 체력 10 감소, 강력한 카드 "심판의 빛" 획득.', run:g=>{
        g.player.maxHp=Math.max(20,g.player.maxHp-10);
        g.player.hp=Math.min(g.player.hp,g.player.maxHp);
        g.addCardToDeck('judgment',false); g.toast('심판의 빛을 얻었습니다');
      }},
      {label:'봉인을 확인한다', desc:'카드 1장을 제거합니다.', run:g=>{
        return g.pickCardFromDeck('제거할 카드를 선택하세요', ()=>true, c=>{
          if(c){ g.removeCardFromDeck(c); g.toast('카드를 제거했습니다'); }
        });
      }},
      {label:'지나간다', desc:'아무 일도 일어나지 않습니다.', run:g=>{}},
    ]
  },
];

const HELP_HTML = `
<div class="help">
<p>다섯 층을 내려가며 <b>흑룡 아케르</b>를 쓰러뜨리는 1인용 로그라이크 덱빌딩 카드 배틀입니다.</p>
<h4>전투</h4>
<ul>
<li>매 턴 <b>에너지 3</b>과 <b>카드 5장</b>으로 시작합니다.</li>
<li>카드를 <b>한 번 탭</b>하면 선택되고, <b>다시 탭</b>하거나 <span class="k">사용</span> 버튼을 누르면 발동됩니다.</li>
<li>적의 머리 위 <b>행동 의도</b>를 보고 이번 턴을 계획하세요. (공격 수치·방어·강화)</li>
<li><b>방어도</b>는 적의 공격을 흡수하며, 내 턴이 시작될 때 사라집니다.</li>
<li><b>취약</b>은 받는 피해 +50%, <b>약화</b>는 주는 피해 -25%, <b>힘</b>은 공격마다 피해 +N, <b>독</b>은 매 턴 고정 피해, <b>가시</b>는 공격받을 때 반사 피해입니다.</li>
</ul>
<h4>모험</h4>
<ul>
<li>전투에서 이기면 <b>골드</b>와 <b>카드 3장 중 1장</b>을 얻습니다.</li>
<li>모닥불에서는 <b>휴식</b>(체력 회복) 또는 <b>단련</b>(카드 강화)을 고릅니다.</li>
<li>상인에게서 카드·유물을 사거나 골드로 카드를 제거할 수 있습니다.</li>
<li>유물은 획득하면 모험이 끝날 때까지 계속 효과를 줍니다.</li>
<li>4층과 5층에는 <b>정예</b>가 숨어 있습니다. 강하지만 유물을 줍니다.</li>
</ul>
<h4>기록</h4>
<p>도달한 최고 층과 처치한 적 수가 이 기기에 저장됩니다.</p>
</div>`;
