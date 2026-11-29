/* ===================== 적 일러스트 (SVG) ===================== */
const ART_DEFS = `
<radialGradient id="gGlow" cx="50%" cy="50%" r="50%">
  <stop offset="0" stop-color="#8a6ad0" stop-opacity=".55"/>
  <stop offset="60%" stop-color="#5a3f9a" stop-opacity=".18"/>
  <stop offset="100%" stop-color="#0a0910" stop-opacity="0"/>
</radialGradient>
<linearGradient id="gBody" x1="0" y1="0" x2="0" y2="1">
  <stop offset="0" stop-color="#4f8f6a"/><stop offset="1" stop-color="#1e3f31"/>
</linearGradient>
<linearGradient id="gHead" x1="0" y1="0" x2="0" y2="1">
  <stop offset="0" stop-color="#63a67c"/><stop offset="1" stop-color="#2c5742"/>
</linearGradient>
<linearGradient id="wBody" x1="0" y1="0" x2="0" y2="1">
  <stop offset="0" stop-color="#3a3350"/><stop offset="1" stop-color="#12101d"/>
</linearGradient>
<linearGradient id="stBody" x1="0" y1="0" x2="0" y2="1">
  <stop offset="0" stop-color="#6c6f8a"/><stop offset="1" stop-color="#2c2f42"/>
</linearGradient>
<linearGradient id="rdBody" x1="0" y1="0" x2="0" y2="1">
  <stop offset="0" stop-color="#b4453f"/><stop offset="1" stop-color="#4a1414"/>
</linearGradient>
<linearGradient id="glBody" x1="0" y1="0" x2="0" y2="1">
  <stop offset="0" stop-color="#8d93ad"/><stop offset="1" stop-color="#3a3e52"/>
</linearGradient>
<linearGradient id="drBody" x1="0" y1="0" x2="0" y2="1">
  <stop offset="0" stop-color="#3b2a55"/><stop offset="1" stop-color="#0d0817"/>
</linearGradient>
<linearGradient id="drHead" x1="0" y1="0" x2="0" y2="1">
  <stop offset="0" stop-color="#6b4a9c"/><stop offset="55%" stop-color="#42305f"/><stop offset="1" stop-color="#221635"/>
</linearGradient>
`;

function enemySVG(kind){
  const inner = ART[kind] ? ART[kind]() : ART.dokkaebi();
  const k = (kind === 'dragon') ? 1 : 1.16;
  return `<svg viewBox="0 0 220 220" xmlns="http://www.w3.org/2000/svg"><defs>${ART_DEFS}</defs>` +
    `<g transform="translate(110 108) scale(${k}) translate(-110 -108)">${inner}</g></svg>`;
}

const ART = {
  dokkaebi(){
    return `
    <circle cx="110" cy="102" r="92" fill="url(#gGlow)"/>
    <ellipse cx="110" cy="199" rx="56" ry="8" fill="#000" opacity=".45"/>
    <g transform="rotate(-16 176 132)">
      <rect x="169" y="78" width="14" height="92" rx="7" fill="#5a4531"/>
      <circle cx="176" cy="76" r="17" fill="#6d553d"/>
      <path d="M166 66l-6-9M186 62l6-7M192 78l10-1M160 78l-9-2M178 58l1-9" stroke="#93795a" stroke-width="4.5" stroke-linecap="round"/>
    </g>
    <path d="M86 174c-6 11-9 18-9 23h21c0-7 2-13 5-18z" fill="#23463a"/>
    <path d="M134 174c6 11 9 18 9 23h-21c0-7-2-13-5-18z" fill="#23463a"/>
    <path d="M75 178c-9-32-3-64 35-64s44 32 35 64c-12 9-58 9-70 0z" fill="url(#gBody)"/>
    <path d="M77 130c-12 7-18 20-15 32 1 6 9 7 12 2 3-5 5-14 9-21z" fill="#356a52"/>
    <path d="M143 130c12 7 18 20 15 32-1 6-9 7-12 2-3-5-5-14-9-21z" fill="#356a52"/>
    <circle cx="110" cy="95" r="38" fill="url(#gHead)"/>
    <path d="M86 68c-9-16-7-25 2-27 2 10 8 17 15 21z" fill="#5f8f6a"/>
    <path d="M134 68c9-16 7-25-2-27-2 10-8 17-15 21z" fill="#5f8f6a"/>
    <path d="M91 93c4-6 13-6 17 0-4 7-13 7-17 0z" fill="#ffe37a"/>
    <path d="M112 93c4-6 13-6 17 0-4 7-13 7-17 0z" fill="#ffe37a"/>
    <circle cx="99" cy="93" r="2.6" fill="#221a08"/><circle cx="120" cy="93" r="2.6" fill="#221a08"/>
    <path d="M96 112c7 7 21 7 28 0" stroke="#1b3a2c" stroke-width="4.5" fill="none" stroke-linecap="round"/>
    <path d="M99 113l2.5 7M121 113l-2.5 7" stroke="#f2ead0" stroke-width="4" stroke-linecap="round"/>
    <path d="M110 108c-2 3-2 6 0 8 2-2 2-5 0-8z" fill="#2b5a45"/>`;
  },

  wolf(){
    return `
    <circle cx="110" cy="100" r="92" fill="url(#gGlow)"/>
    <ellipse cx="110" cy="202" rx="58" ry="8" fill="#000" opacity=".45"/>
    <path d="M52 198c-10-44 10-82 58-82s68 38 58 82z" fill="url(#wBody)" stroke="#4a4266" stroke-width="1.6"/>
    <path d="M56 200c18-10 34-14 54-14s36 4 54 14" stroke="#1a1526" stroke-width="3" fill="none" opacity=".7"/>
    <path d="M60 68 72 20l32 38z" fill="#2c2742" stroke="#5a4c7a" stroke-width="1.6"/>
    <path d="M160 68 148 20l-32 38z" fill="#2c2742" stroke="#5a4c7a" stroke-width="1.6"/>
    <path d="M70 64 77 38l18 26z" fill="#6b4a6a" opacity=".8"/>
    <path d="M150 64 143 38l-18 26z" fill="#6b4a6a" opacity=".8"/>
    <path d="M110 52c32 0 50 24 50 48 0 16-8 26-18 30l-32 26-32-26c-10-4-18-14-18-30 0-24 18-48 50-48z" fill="url(#wBody)" stroke="#5a4c7a" stroke-width="1.8"/>
    <path d="M62 96c-12 10-16 24-10 34 9-4 16-14 18-24z" fill="#2c2742" stroke="#4a3a66" stroke-width="1.2"/>
    <path d="M158 96c12 10 16 24 10 34-9-4-16-14-18-24z" fill="#2c2742" stroke="#4a3a66" stroke-width="1.2"/>
    <path d="M82 92c8-9 19-9 27 2-9 7-20 7-27-2z" fill="#ff5a4a"/>
    <path d="M138 92c-8-9-19-9-27 2 9 7 20 7 27-2z" fill="#ff5a4a"/>
    <circle cx="94" cy="94" r="2.2" fill="#310b0b"/><circle cx="126" cy="94" r="2.2" fill="#310b0b"/>
    <path d="M110 100c11 0 18 7 18 16 0 11-9 18-18 18s-18-7-18-18c0-9 7-16 18-16z" fill="#1a1526"/>
    <path d="M110 106l-6 6h12z" fill="#0a0810"/>
    <path d="M110 118v9M103 128c4 5 10 5 14 0" stroke="#4a3a66" stroke-width="2.2" fill="none" stroke-linecap="round"/>
    <path d="M101 121l-3 8M119 121l3 8" stroke="#efe6d4" stroke-width="3" stroke-linecap="round"/>
    <path d="M74 140c8 6 14 14 16 24M146 140c-8 6-14 14-16 24" stroke="#2c2742" stroke-width="3" fill="none" opacity=".75"/>`;
  },

  golem(){
    return `
    <circle cx="110" cy="104" r="92" fill="url(#gGlow)"/>
    <ellipse cx="110" cy="200" rx="62" ry="8" fill="#000" opacity=".5"/>
    <rect x="26" y="96" width="34" height="76" rx="12" fill="url(#stBody)"/>
    <rect x="160" y="96" width="34" height="76" rx="12" fill="url(#stBody)"/>
    <rect x="52" y="86" width="116" height="92" rx="22" fill="url(#stBody)"/>
    <rect x="72" y="168" width="30" height="30" rx="8" fill="#3a3d52"/>
    <rect x="118" y="168" width="30" height="30" rx="8" fill="#3a3d52"/>
    <rect x="76" y="40" width="68" height="56" rx="16" fill="url(#stBody)"/>
    <circle cx="110" cy="132" r="15" fill="#7fd7ff" opacity=".9"/>
    <circle cx="110" cy="132" r="26" fill="#7fd7ff" opacity=".18"/>
    <path d="M60 106l-14 8M160 106l14 8M78 94l10 10M142 94l-10 10M64 148l12 4M156 148l-12 4" stroke="#1e2130" stroke-width="3.5" stroke-linecap="round"/>
    <rect x="90" y="58" width="40" height="10" rx="5" fill="#22252f"/>
    <circle cx="98" cy="63" r="3.4" fill="#8fe3ff"/><circle cx="122" cy="63" r="3.4" fill="#8fe3ff"/>
    <path d="M92 80h36" stroke="#22252f" stroke-width="5" stroke-linecap="round"/>
    <path d="M52 120h-8M176 120h8" stroke="#6d7390" stroke-width="3"/>`;
  },

  miko(){
    return `
    <circle cx="110" cy="104" r="90" fill="url(#gGlow)"/>
    <ellipse cx="110" cy="200" rx="46" ry="7" fill="#000" opacity=".45"/>
    <path d="M96 30c-6-12 4-20 14-20s20 8 14 20" fill="none" stroke="#6b5b8f" stroke-width="4"/>
    <path d="M48 168c-6-6 0-14 8-14h22" stroke="#c9bfe6" stroke-width="6" fill="none" stroke-linecap="round"/>
    <path d="M172 168c6-6 0-14-8-14h-22" stroke="#c9bfe6" stroke-width="6" fill="none" stroke-linecap="round"/>
    <g opacity=".9">
      <path d="M44 108v34l7-6 7 6v-34z" fill="#efe6d4"/><path d="M162 100v34l7-6 7 6v-34z" fill="#efe6d4"/>
    </g>
    <path d="M110 92c-30 0-46 24-46 66 0 22 8 38 20 42h52c12-4 20-20 20-42 0-42-16-66-46-66z" fill="#e6e0f0"/>
    <path d="M110 118c-16 0-26 16-26 40h52c0-24-10-40-26-40z" fill="#f4efff"/>
    <path d="M84 152h52l-4 12H88z" fill="#b0304a"/>
    <path d="M64 158c-8 10-10 24-6 38h14c-4-12-2-26 6-34z" fill="#e6e0f0"/>
    <path d="M156 158c8 10 10 24 6 38h-14c4-12 2-26-6-34z" fill="#e6e0f0"/>
    <path d="M110 66c-22 0-34 16-34 36 0 18 12 30 34 30s34-12 34-30c0-20-12-36-34-36z" fill="#f7f2ff"/>
    <path d="M76 100c0-26 12-42 34-42s34 16 34 42c2-16 6-34-8-44-8-6-16-8-26-8s-18 2-26 8c-14 10-10 28-8 44z" fill="#211a33"/>
    <path d="M92 92c5-4 11-4 15 2-5 4-11 4-15-2z" fill="#c0304a"/>
    <path d="M128 92c-5-4-11-4-15 2 5 4 11 4 15-2z" fill="#c0304a"/>
    <path d="M103 108c4 3 10 3 14 0" stroke="#b0304a" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M100 114c4 3 6 5 10 5s6-2 10-5" stroke="#8f2440" stroke-width="2.4" fill="none" stroke-linecap="round"/>`;
  },

  knight(){
    return `
    <circle cx="110" cy="100" r="92" fill="url(#gGlow)"/>
    <ellipse cx="110" cy="200" rx="44" ry="7" fill="#000" opacity=".4"/>
    <g opacity=".85">
      <path d="M86 172c-10 10-14 18-12 26h16c-1-8 3-14 8-18z" fill="#8ea8c9" opacity=".55"/>
      <path d="M134 172c10 10 14 18 12 26h-16c1-8-3-14-8-18z" fill="#8ea8c9" opacity=".55"/>
      <path d="M110 174c-14 0-24 10-24 24h48c0-14-10-24-24-24z" fill="#8ea8c9" opacity=".4"/>
    </g>
    <path d="M172 78l18 8-6 10-16-6z" fill="#7c8ba8"/>
    <path d="M176 80l26 74" stroke="#a9b7d2" stroke-width="6" stroke-linecap="round"/>
    <path d="M64 92c-14 4-22 16-20 30 2 12 12 18 20 14l6-16z" fill="#5b6b86"/>
    <path d="M156 92c14 4 22 16 20 30-2 12-12 18-20 14l-6-16z" fill="#5b6b86"/>
    <path d="M78 98c-8 26-6 54 4 74h56c10-20 12-48 4-74z" fill="url(#glBody)"/>
    <path d="M92 104h36l-4 44H96z" fill="#4c5470"/>
    <path d="M110 108v34" stroke="#8f9ab8" stroke-width="3"/>
    <path d="M110 56c-22 0-34 14-34 32 0 16 14 26 34 26s34-10 34-26c0-18-12-32-34-32z" fill="url(#glBody)"/>
    <path d="M78 82h64v12H78z" fill="#22252f"/>
    <path d="M88 88h44" stroke="#ff9d6a" stroke-width="5" stroke-linecap="round" opacity=".95"/>
    <path d="M110 44c8 0 14 6 14 14" stroke="#9aa6c2" stroke-width="5" fill="none"/>
    <path d="M74 62c-8 8-10 16-6 22 8-4 14-2 18 4" fill="#7c8ba8"/>
    <path d="M146 62c8 8 10 16 6 22-8-4-14-2-18 4" fill="#7c8ba8"/>`;
  },

  monk(){
    return `
    <circle cx="110" cy="102" r="92" fill="url(#gGlow)"/>
    <ellipse cx="110" cy="200" rx="50" ry="8" fill="#000" opacity=".45"/>
    <path d="M110 40c-34 0-52 30-52 72 0 42 20 70 52 78 32-8 52-36 52-78 0-42-18-72-52-72z" fill="#2b2140"/>
    <path d="M110 52c-22 0-36 22-36 54 0 34 14 58 36 66 22-8 36-32 36-66 0-32-14-54-36-54z" fill="#3b2d58"/>
    <path d="M80 128c-6 22-4 44 6 58M140 128c6 22 4 44-6 58" stroke="#584483" stroke-width="3" fill="none"/>
    <circle cx="110" cy="82" r="30" fill="#0d0918"/>
    <circle cx="110" cy="82" r="30" fill="none" stroke="#6b4ea0" stroke-width="2"/>
    <path d="M92 82c4-6 12-6 16 0-4 7-12 7-16 0z" fill="#ff7040"/>
    <path d="M112 82c4-6 12-6 16 0-4 7-12 7-16 0z" fill="#ff7040"/>
    <circle cx="110" cy="60" r="9" fill="#7a2a4a"/>
    <circle cx="110" cy="60" r="4.5" fill="#ffcf6a"/>
    <path d="M104 96c4 4 8 4 12 0" stroke="#c06a3a" stroke-width="2.6" fill="none" stroke-linecap="round"/>
    <g fill="#d8b46a">
      <circle cx="88" cy="128" r="4"/><circle cx="98" cy="132" r="4"/><circle cx="110" cy="134" r="4"/><circle cx="122" cy="132" r="4"/><circle cx="132" cy="128" r="4"/>
      <circle cx="82" cy="140" r="3.4"/><circle cx="138" cy="140" r="3.4"/>
    </g>
    <path d="M84 118c8-8 20-8 28 0" stroke="#6b4ea0" stroke-width="2" fill="none" opacity=".8"/>`;
  },

  gumiho(){
    return `
    <circle cx="110" cy="104" r="94" fill="url(#gGlow)"/>
    <ellipse cx="110" cy="200" rx="52" ry="8" fill="#000" opacity=".45"/>
    <g opacity=".92">
      <path d="M110 168c-30 6-58-14-62-46 22 8 40 26 46 46z" fill="#8e2f3c"/>
      <path d="M110 168c30 6 58-14 62-46-22 8-40 26-46 46z" fill="#8e2f3c"/>
      <path d="M110 172c-24 4-46-10-54-34 20 8 38 18 46 34z" fill="#b8454c"/>
      <path d="M110 172c24 4 46-10 54-34-20 8-38 18-46 34z" fill="#b8454c"/>
      <path d="M110 176c-14 0-26-8-32-22 12 4 24 10 32 22z" fill="#d86a6a"/>
      <path d="M110 176c14 0 26-8 32-22-12 4-24 10-32 22z" fill="#d86a6a"/>
    </g>
    <path d="M74 92c-6-24-2-40 12-46 2 14 8 22 16 26z" fill="#8e2f3c"/>
    <path d="M146 92c6-24 2-40-12-46-2 14-8 22-16 26z" fill="#8e2f3c"/>
    <path d="M110 56c26 0 44 20 44 44 0 30-20 50-44 50s-44-20-44-50c0-24 18-44 44-44z" fill="url(#rdBody)"/>
    <path d="M110 118c16 0 28 8 28 20 0 14-12 24-28 24s-28-10-28-24c0-12 12-20 28-20z" fill="#f0dfd4"/>
    <path d="M88 92c6-6 14-6 19 0-6 7-13 7-19 0z" fill="#ffd24a"/>
    <path d="M113 92c6-6 14-6 19 0-6 7-13 7-19 0z" fill="#ffd24a"/>
    <ellipse cx="97" cy="92" rx="2" ry="4" fill="#2a0d0d"/><ellipse cx="123" cy="92" rx="2" ry="4" fill="#2a0d0d"/>
    <path d="M110 106l-6 6h12z" fill="#5a1a1a"/>
    <path d="M102 118c-3 4-3 8 0 10M118 118c3 4 3 8 0 10" stroke="#8e2f3c" stroke-width="2.4" fill="none" stroke-linecap="round"/>
    <path d="M96 130h28l-5 8-9-6-9 6z" fill="#fff"/>
    <path d="M84 100c-10 2-16 8-18 16M136 100c10 2 16 8 18 16" stroke="#f0cfc4" stroke-width="2" fill="none" opacity=".7"/>`;
  },

  hunter(){
    return `
    <circle cx="110" cy="102" r="92" fill="url(#gGlow)"/>
    <ellipse cx="110" cy="200" rx="50" ry="8" fill="#000" opacity=".5"/>
    <path d="M64 190c-6-40 4-78 46-92 42 14 52 52 46 92z" fill="#1d2233"/>
    <path d="M110 62c-24 0-38 18-38 42 0 20 14 34 38 34s38-14 38-34c0-24-14-42-38-42z" fill="#2a3048"/>
    <path d="M72 96c0-26 16-44 38-44s38 18 38 44c4-20 2-38-12-48-8-6-16-8-26-8s-18 2-26 8c-14 10-16 28-12 48z" fill="#151a28"/>
    <path d="M92 96c5-4 11-4 15 1-5 4-11 4-15-1z" fill="#9ff0d0"/>
    <path d="M124 96c-5-4-11-4-15 1 5 4 11 4 15-1z" fill="#9ff0d0"/>
    <path d="M100 112c4 3 8 3 12 0" stroke="#43506e" stroke-width="2.4" fill="none" stroke-linecap="round"/>
    <path d="M148 96c22 6 28 40 8 62" stroke="#8b6a3c" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M148 96c18 16 22 44 8 62" stroke="#c8a86a" stroke-width="1.6" fill="none"/>
    <path d="M110 108l40 4" stroke="#c9bfe6" stroke-width="3"/>
    <path d="M150 112l10 0-6 6-6-6z" fill="#9ff0d0"/>
    <path d="M62 150c-8 6-12 16-10 26" stroke="#2a3048" stroke-width="14" fill="none" stroke-linecap="round"/>
    <path d="M162 154l14 12 8 24" stroke="#2a3048" stroke-width="12" fill="none" stroke-linecap="round"/>
    <path d="M78 140l10 10M142 140l-10 10M92 160l8 8M128 160l-8 8" stroke="#39405c" stroke-width="2"/>`;
  },

  dragon(){
    return `
    <circle cx="110" cy="96" r="100" fill="url(#gGlow)"/>
    <ellipse cx="110" cy="206" rx="70" ry="8" fill="#000" opacity=".5"/>
    <path d="M94 116C66 86 32 66 8 68c8 28 26 56 56 70 10 5 22 7 30 4z" fill="#35245a" stroke="#8b63c8" stroke-width="1.6"/>
    <path d="M126 116c28-30 62-50 86-48-8 28-26 56-56 70-10 5-22 7-30 4z" fill="#35245a" stroke="#8b63c8" stroke-width="1.6"/>
    <path d="M92 116C68 94 42 78 18 76M92 118c-10 20-12 42-10 62M128 116c24-22 50-38 74-40M128 118c10 20 12 42 10 62" stroke="#a07cd6" stroke-width="2" fill="none" opacity=".55"/>
    <path d="M110 122c-26 8-40 32-40 56 0 18 18 30 40 30s40-12 40-30c0-24-14-48-40-56z" fill="#241736" stroke="#6a4a92" stroke-width="1.6"/>
    <path d="M96 150c9 7 19 7 28 0M100 168c7 5 13 5 20 0" stroke="#5a3f8f" stroke-width="2.2" fill="none"/>
    <path d="M84 56c-22-4-38-18-42-36 14 12 30 17 46 18z" fill="#6a4a92" stroke="#b18ce8" stroke-width="1.3"/>
    <path d="M136 56c22-4 38-18 42-36-14 12-30 17-46 18z" fill="#6a4a92" stroke="#b18ce8" stroke-width="1.3"/>
    <path d="M110 34c-6-8-6-16 0-22 6 6 6 14 0 22z" fill="#8b63c8" stroke="#b18ce8" stroke-width="1"/>
    <path d="M110 38c-25 0-40 20-40 42 0 13 6 24 15 30l25 17 25-17c9-6 15-17 15-30 0-22-15-42-40-42z" fill="url(#drHead)" stroke="#b18ce8" stroke-width="1.8"/>
    <path d="M78 66c-8 2-14 8-16 16 6-2 12-2 17 1M142 66c8 2 14 8 16 16-6-2-12-2-17 1" fill="#4a3468" stroke="#8b63c8" stroke-width="1.1"/>
    <path d="M110 84c16 0 27 11 27 24 0 15-12 24-27 24s-27-9-27-24c0-13 11-24 27-24z" fill="#3b2758" stroke="#8b63c8" stroke-width="1.4"/>
    <circle cx="101" cy="100" r="2.4" fill="#120b1d"/><circle cx="119" cy="100" r="2.4" fill="#120b1d"/>
    <path d="M85 76c7-7 19-7 25 0-6 8-18 8-25 0z" fill="#e6c2ff"/>
    <path d="M110 76c7-7 19-7 25 0-6 8-18 8-25 0z" fill="#e6c2ff"/>
    <ellipse cx="96" cy="77" rx="2.4" ry="6" fill="#180c26"/>
    <ellipse cx="124" cy="77" rx="2.4" ry="6" fill="#180c26"/>
    <path d="M99 112c8 5 14 5 22 0-3 10-7 15-11 15s-8-5-11-15z" fill="#100a19"/>
    <path d="M103 114l2 7 2-5 3 5 3-5 2 6 2-6" stroke="#f4ecff" stroke-width="2.2" fill="none" stroke-linejoin="round"/>
    <path d="M56 158c-8 16-6 28 4 36M164 158c8 16 6 28-4 36" stroke="#2a1d44" stroke-width="7" fill="none" stroke-linecap="round"/>`;
  },
};


/* ===================== 타이틀 엠블럼 ===================== */
function titleEmblem(){
  let runes = '';
  for(let i=0;i<24;i++){
    const a = (i/24)*Math.PI*2;
    const r1 = i%3===0 ? 78 : 83, r2 = 92;
    const x1 = 110+Math.cos(a)*r1, y1 = 110+Math.sin(a)*r1;
    const x2 = 110+Math.cos(a)*r2, y2 = 110+Math.sin(a)*r2;
    runes += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="#c9a45e" stroke-width="${i%3===0?2.4:1.1}" opacity="${i%3===0?0.85:0.4}"/>`;
  }
  return `<svg viewBox="0 0 220 220" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient id="emGlow" cx="50%" cy="50%" r="50%">
        <stop offset="0" stop-color="#f0c875" stop-opacity=".35"/>
        <stop offset="55%" stop-color="#8b5fd0" stop-opacity=".16"/>
        <stop offset="100%" stop-color="#0a0910" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="emBlade" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#f7efd2"/><stop offset="45%" stop-color="#fffdf5"/><stop offset="100%" stop-color="#b99a55"/>
      </linearGradient>
      <linearGradient id="emGold" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#f5dc9c"/><stop offset="60%" stop-color="#d3ac55"/><stop offset="1" stop-color="#8d6a22"/>
      </linearGradient>
    </defs>
    <circle cx="110" cy="110" r="104" fill="url(#emGlow)"/>
    <circle cx="110" cy="110" r="96" fill="none" stroke="#8b6a2a" stroke-width="1.2" opacity=".55"/>
    <circle cx="110" cy="110" r="72" fill="none" stroke="#c9a45e" stroke-width="1.4" opacity=".5"/>
    ${runes}
    <g transform="rotate(45 110 110)">
      <rect x="103" y="44" width="14" height="104" rx="3" fill="url(#emBlade)" opacity=".95"/>
      <rect x="103" y="44" width="14" height="104" rx="3" fill="none" stroke="#fff8e0" stroke-width="1" opacity=".8"/>
      <path d="M103 44 L110 26 L117 44 z" fill="url(#emBlade)"/>
      <rect x="88" y="146" width="44" height="10" rx="4" fill="url(#emGold)"/>
      <rect x="105" y="156" width="10" height="30" rx="4" fill="#4a2c1c"/>
      <circle cx="110" cy="192" r="8" fill="url(#emGold)"/>
      <path d="M110 200c-3 8-9 12-16 14" stroke="#c9a45e" stroke-width="3" fill="none" stroke-linecap="round"/>
    </g>
    <circle cx="110" cy="110" r="34" fill="none" stroke="#c9a45e" stroke-width="1.2" opacity=".65"/>
    <path d="M110 88l4.5 9.5 10.5 1.4-7.6 7.3 1.8 10.4-9.2-5-9.2 5 1.8-10.4-7.6-7.3 10.5-1.4z" fill="#f0cf82" opacity=".9"/>
  </svg>`;
}
