/* =====================================================================
   TOOLKIT ILLUSTRATIONS — original doodles, one per lesson card.
   Each key matches a card id in content.js. Drawn for this game; not
   taken from the book.
   ===================================================================== */
(function(){
const C = {green:"#1f4d3a",leaf:"#5f9a45",light:"#9cc98a",gold:"#e9b949",red:"#c8312b",ink:"#1c2520",paper:"#fffdf7",sky:"#d7e9f2",sand:"#f3e6c4",soil:"#6b4a32",dirt:"#a37a4e",gray:"#9aa09b",steel:"#dcded9",blue:"#2f62b8",water:"#7fb2d9",purple:"#7a4fa3",teal:"#127f86",orange:"#c4561d",pink:"#e98a9a"};
const svg = (bg, inner) => `<svg viewBox="0 0 240 160" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect width="240" height="160" fill="${bg}"/>${inner}</svg>`;
const hills = (y, c1, c2) => `<path d="M0 ${y} C60 ${y-22} 120 ${y+6} 240 ${y-14} V160 H0Z" fill="${c1}"/><path d="M0 ${y+18} C80 ${y} 160 ${y+24} 240 ${y+8} V160 H0Z" fill="${c2}"/>`;
const pin = (x,y,c) => `<g transform="translate(${x} ${y})"><path d="M0 0 C-9 -11 -9 -24 0 -24 C9 -24 9 -11 0 0Z" fill="${c}"/><circle cy="-16" r="3.5" fill="#fff"/></g>`;
const star = (x,y,r,c) => { let p=[]; for(let i=0;i<10;i++){const a=Math.PI/5*i-Math.PI/2, rr=i%2?r*.45:r; p.push((x+rr*Math.cos(a)).toFixed(1)+","+(y+rr*Math.sin(a)).toFixed(1));} return `<polygon points="${p.join(" ")}" fill="${c}"/>`; };
const tree = (x,y,s=1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-3" y="-4" width="6" height="22" fill="${C.soil}"/><circle cy="-14" r="16" fill="${C.leaf}"/><circle cx="-6" cy="-20" r="6" fill="${C.light}" opacity=".6"/></g>`;
const house = (x,y,body,roof) => `<g transform="translate(${x} ${y})"><rect x="0" y="12" width="34" height="26" fill="${body}"/><path d="M-4 14 L17 -4 L38 14Z" fill="${roof}"/><rect x="13" y="24" width="8" height="14" fill="${C.soil}"/></g>`;
const head = (x,y,skin,hair,shirt) => `<g transform="translate(${x} ${y})"><path d="M-14 26 C-14 14 -7 10 0 10 C7 10 14 14 14 26Z" fill="${shirt}"/><circle r="10" fill="${skin}"/><path d="M-10 -1 C-10 -12 10 -12 10 -1 C7 -6 -3 -7 -10 -1Z" fill="${hair}"/><circle cx="-3.5" cy="0" r="1.3" fill="${C.ink}"/><circle cx="3.5" cy="0" r="1.3" fill="${C.ink}"/><path d="M-3 4 Q0 6.5 3 4" stroke="${C.ink}" stroke-width="1.3" fill="none" stroke-linecap="round"/></g>`;
const envelope = (x,y,r,c="#fff") => `<g transform="translate(${x} ${y}) rotate(${r})"><rect x="-22" y="-14" width="44" height="28" rx="3" fill="${c}" stroke="${C.gray}" stroke-width="1.5"/><path d="M-22 -14 L0 3 L22 -14" fill="none" stroke="${C.gray}" stroke-width="1.5"/></g>`;
const clipboard = (x,y,w,h,inner) => `<g transform="translate(${x} ${y})"><rect width="${w}" height="${h}" rx="8" fill="#b07a45"/><rect x="8" y="12" width="${w-16}" height="${h-20}" fill="${C.paper}"/><rect x="${w/2-18}" y="-6" width="36" height="14" rx="4" fill="${C.gray}"/>${inner}</g>`;
const checkRow = (x,y,done,w=56) => `<rect x="${x}" y="${y}" width="10" height="10" rx="2" fill="none" stroke="${C.green}" stroke-width="2"/>${done?`<path d="M${x+2} ${y+5} l3 3 l6 -7" stroke="${C.red}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`:""}<rect x="${x+16}" y="${y+3}" width="${w}" height="4" rx="2" fill="#d6d0bf"/>`;
const sun = (x,y,r=16) => `<g transform="translate(${x} ${y})"><circle r="${r}" fill="${C.gold}"/>${[0,45,90,135,180,225,270,315].map(a=>`<rect x="${r+4}" y="-2" width="8" height="4" rx="2" fill="${C.gold}" transform="rotate(${a})"/>`).join("")}</g>`;
const waves = (x,y,c=C.orange) => `<g fill="none" stroke="${c}" stroke-width="3" stroke-linecap="round" opacity=".8">${[0,14,28].map(d=>`<path d="M${x+d} ${y} q-5 -8 0 -16 q5 -8 0 -16"/>`).join("")}</g>`;
const mag = (x,y,r=18) => `<g transform="translate(${x} ${y})"><circle r="${r}" fill="#fff" fill-opacity=".35" stroke="${C.ink}" stroke-width="4"/><rect x="${r*.6}" y="${r*.6}" width="8" height="${r*1.1}" rx="3" fill="${C.ink}" transform="rotate(-45 ${r*.6} ${r*.6})"/></g>`;
const stripesRow = (y,h,n=24) => { let o=""; const w=240/n; for(let i=0;i<n;i++){ const t=i/(n-1), wob=Math.sin(i*2.3)*.12, v=Math.min(1,Math.max(0,t*t*1.05+wob)); const a=[8,48,107],m=[247,247,247],b=[183,24,32]; const c=v<.5?a.map((x,k)=>Math.round(x+(m[k]-x)*v*2)):m.map((x,k)=>Math.round(x+(b[k]-x)*(v-.5)*2)); o+=`<rect x="${(i*w).toFixed(1)}" y="${y}" width="${(w+.5).toFixed(1)}" height="${h}" fill="rgb(${c})"/>`; } return o; };

window.ART = {
  strengths: svg(C.sand,
    clipboard(70,22,100,124, [0,1,2,3].map(i=>checkRow(18,26+i*22,i<3)).join("")) +
    star(190,42,16,C.gold) + star(44,112,10,C.red) +
    `<g transform="translate(36 40)"><circle r="14" fill="${C.purple}"/><circle cx="-4" cy="-4" r="3" fill="#fff"/><circle cx="5" cy="-3" r="3" fill="${C.gold}"/><circle cx="0" cy="6" r="3" fill="${C.red}"/></g>` +
    `<g transform="translate(196 112)"><rect x="-18" y="-10" width="36" height="20" rx="10" fill="${C.blue}"/><rect x="-11" y="-2" width="8" height="3" fill="#fff"/><rect x="-8.5" y="-4.5" width="3" height="8" fill="#fff"/><circle cx="8" cy="-2" r="2.4" fill="${C.gold}"/><circle cx="12" cy="3" r="2.4" fill="${C.red}"/></g>`),

  caremap: svg(C.sky,
    `<rect x="26" y="22" width="188" height="118" rx="6" fill="${C.paper}" stroke="#c9c4b4" stroke-width="2"/>` +
    `<path d="M30 110 C70 84 110 112 150 92 S200 86 210 92 V136 H30Z" fill="#e3cf8f"/><path d="M30 124 C80 104 130 128 210 110 V136 H30Z" fill="#cfb46a"/>` +
    `<path d="M40 60 C80 70 100 40 140 58 S190 66 206 46" stroke="${C.water}" stroke-width="5" fill="none" stroke-linecap="round"/>` +
    tree(178,112,.6) + tree(62,98,.5) + pin(92,74,C.red) + pin(160,62,C.purple) + pin(122,112,C.teal)),

  precheck: svg("#14283a",
    star(30,24,3,"#fff") + star(206,30,2.5,"#fff") + star(214,128,3,"#fff") + star(24,130,2,"#fff") +
    `<circle cx="120" cy="84" r="64" fill="${C.water}" opacity=".22"/><circle cx="120" cy="84" r="46" fill="${C.blue}"/>` +
    `<path d="M92 66 C104 56 116 70 108 82 C100 92 86 84 92 66Z M126 92 C140 84 156 96 146 112 C136 120 120 106 126 92Z M128 52 C138 48 146 56 140 62 C134 66 126 60 128 52Z" fill="${C.leaf}"/>` +
    [[56,40],[186,58],[70,128],[178,124],[52,86]].map(([x,y])=>`<g transform="translate(${x} ${y})"><circle r="5" fill="#3a3a3a" stroke="#888" stroke-width="1"/><circle cx="-9" r="4" fill="${C.red}"/><circle cx="9" r="4" fill="${C.red}"/></g>`).join("") +
    `<path d="M14 14 L74 52" stroke="${C.gold}" stroke-width="4" stroke-linecap="round"/><path d="M68 44 L76 54 L63 55Z" fill="${C.gold}"/>` +
    `<path d="M150 50 q10 -6 14 -16 q4 -10 14 -14" stroke="${C.orange}" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-dasharray="6 5"/>`),

  airmonitor: svg("#e8c08a",
    `<rect width="240" height="160" fill="#c26a2f" opacity=".18"/>` +
    `<rect x="36" y="30" width="62" height="82" rx="12" fill="#fff" stroke="${C.gray}" stroke-width="2"/>` +
    [0,1,2,3].map(i=>`<rect x="48" y="${44+i*9}" width="38" height="4" rx="2" fill="#cfd3cf"/>`).join("") +
    `<circle cx="67" cy="96" r="7" fill="${C.purple}"/><circle cx="67" cy="96" r="12" fill="${C.purple}" opacity=".25"/>` +
    `<path d="M67 112 C67 130 40 128 40 150" stroke="${C.gray}" stroke-width="3" fill="none"/>` +
    `<rect x="120" y="30" width="100" height="104" rx="8" fill="${C.paper}"/>` +
    [[C.leaf,20],[C.gold,36],[C.orange,52],[C.red,70],[C.purple,84],[C.orange,58],[C.gold,40]].map(([c,h],i)=>`<rect x="${130+i*12.5}" y="${124-h}" width="9" height="${h}" rx="2" fill="${c}"/>`).join("") +
    `<path d="M128 124 H212" stroke="${C.ink}" stroke-width="2"/>`),

  boxfan: svg(C.sand,
    `<rect x="62" y="22" width="116" height="116" rx="12" fill="${C.steel}" stroke="${C.gray}" stroke-width="3"/>` +
    `<circle cx="120" cy="80" r="46" fill="#5c605d"/>` +
    [0,90,180,270].map(a=>`<ellipse cx="120" cy="58" rx="12" ry="22" fill="#b9bcb6" transform="rotate(${a+20} 120 80)"/>`).join("") +
    `<circle cx="120" cy="80" r="7" fill="${C.gray}"/>` +
    `<rect x="62" y="22" width="116" height="116" rx="8" fill="#fffdf7" opacity=".55"/>` +
    [0,1,2,3,4,5,6,7].map(i=>`<path d="M${70+i*13.5} 26 V134" stroke="#c9c4b4" stroke-width="2" opacity=".9"/>`).join("") +
    [[62,22,-35],[178,22,35],[62,138,35],[178,138,-35]].map(([x,y,r])=>`<rect x="${x-14}" y="${y-5}" width="28" height="10" rx="2" fill="${C.gold}" opacity=".95" transform="rotate(${r} ${x} ${y})"/>`).join("") +
    `<path d="M196 56 q14 8 0 16 M204 50 q20 14 0 28" stroke="${C.water}" stroke-width="3" fill="none" stroke-linecap="round"/>`),

  whobreathes: svg(C.sky,
    `<rect x="30" y="22" width="180" height="118" rx="6" fill="${C.paper}"/>` +
    [[C.light,C.light,C.gold,C.orange],[C.light,C.gold,C.orange,C.purple],[C.gold,C.orange,C.purple,C.purple]].map((row,r)=>row.map((c,k)=>`<rect x="${38+k*43}" y="${30+r*36}" width="38" height="31" rx="4" fill="${c}" opacity=".85"/>`).join("")).join("") +
    `<g fill="#8a7a70" opacity=".55"><circle cx="188" cy="104" r="9"/><circle cx="198" cy="98" r="7"/><circle cx="180" cy="96" r="6"/></g>` +
    mag(160,92,24)),

  coolroof: svg("#2c3e35",
    `<path d="M95 0 V18" stroke="${C.gray}" stroke-width="3"/><path d="M78 18 H112 L124 40 H66Z" fill="${C.gold}"/><ellipse cx="95" cy="41" rx="20" ry="5" fill="#fff3c4"/>` +
    `<path d="M60 48 L20 120 M95 48 V120 M130 48 L180 120" stroke="#fff3c4" stroke-width="2" stroke-dasharray="4 6" opacity=".7"/>` +
    `<rect y="138" width="240" height="22" fill="#4a3a2c"/>` +
    [[26,"#222"],[96,"#f4f4f0"],[166,"#c6ccd2"]].map(([x,r])=>`<rect x="${x}" y="106" width="48" height="32" fill="#c9a26b"/><path d="M${x-6} 108 L${x+24} 86 L${x+54} 108Z" fill="${r}" stroke="#8b908c" stroke-width="1.5"/>`).join("") +
    [[50,30],[120,10],[190,16]].map(([x,h])=>`<g transform="translate(${x+150-150} 58)"><rect x="-3" y="0" width="6" height="22" rx="3" fill="#fff"/><rect x="-1.5" y="${20-h*.5}" width="3" height="${h*.5+2}" fill="${C.red}"/><circle cy="24" r="4.5" fill="${C.red}"/></g>`).join("")),

  soiljar: svg(C.sand,
    [[40,true],[136,false]].map(([x,good])=>`<g transform="translate(${x} 0)">` +
      (good?`<path d="M32 40 q-10 -14 -2 -24 q6 8 2 24 M32 40 q8 -16 18 -16 q-4 12 -18 16" fill="${C.leaf}"/><path d="M32 40 V48" stroke="${C.leaf}" stroke-width="2.5"/>`:"") +
      `<rect x="2" y="44" width="60" height="100" rx="10" fill="#e8f1f4" stroke="#b7c6cc" stroke-width="2"/>` +
      `<rect x="6" y="${good?60:84}" width="52" height="${good?80:56}" rx="6" fill="${good?C.soil:C.dirt}"/>` +
      (good?`<path d="M32 60 v24 m0 -12 l-10 14 m10 -8 l12 12" stroke="#e8d9b8" stroke-width="1.6" fill="none"/>`:`<rect x="6" y="64" width="52" height="20" fill="#cfe0e8" opacity=".8"/>`) +
      `<rect x="-2" y="38" width="68" height="10" rx="3" fill="${C.gray}"/></g>`).join("")),

  compost: svg("#e7f0de",
    `<rect x="98" y="8" width="44" height="16" rx="4" fill="${C.leaf}"/>` +
    `<path d="M92 24 H148 C160 34 162 40 162 52 V140 C162 148 156 152 148 152 H92 C84 152 78 148 78 140 V52 C78 40 80 34 92 24Z" fill="#eef6f8" stroke="#b7c6cc" stroke-width="2"/>` +
    `<rect x="84" y="112" width="72" height="34" rx="6" fill="${C.soil}"/><rect x="84" y="92" width="72" height="20" fill="${C.leaf}"/><rect x="84" y="78" width="72" height="14" fill="${C.orange}"/><rect x="84" y="62" width="72" height="16" fill="${C.dirt}"/>` +
    `<path d="M96 128 q8 -8 16 0 q8 8 16 0" stroke="${C.pink}" stroke-width="5" fill="none" stroke-linecap="round"/>` +
    `<g transform="translate(196 118)"><path d="M-26 8 q8 -14 18 -4 q10 10 18 -4" stroke="${C.pink}" stroke-width="9" fill="none" stroke-linecap="round"/><circle cx="10" cy="-1" r="1.5" fill="${C.ink}"/></g>` +
    `<path d="M40 60 C36 40 56 30 66 40 C58 46 52 56 40 60Z" fill="${C.leaf}"/><path d="M40 60 L60 40" stroke="${C.green}" stroke-width="1.5"/>`),

  feelings: svg("#efe6f5",
    `<circle cx="120" cy="80" r="52" fill="none" stroke="#d6c6e6" stroke-width="3" stroke-dasharray="4 7"/>` +
    `<path d="M120 94 C104 82 98 72 106 64 C112 58 118 62 120 66 C122 62 128 58 134 64 C142 72 136 82 120 94Z" fill="${C.red}"/>` +
    [[120,10,"#f2cfb0","#5b3a22",C.purple],[178,40,"#b9805a","#241a14",C.orange],[178,104,"#7a4a30","#1e1410",C.teal],[120,130,"#f0c9a6","#c9a050","#8a6420"],[62,104,"#e6be98","#1c1c22",C.blue],[62,40,"#dca883","#4a2c1d",C.red]].map(a=>head(...a)).join("") ),

  stripes: svg("#fff",
    stripesRow(0,160,30) +
    `<path d="M0 118 C50 96 110 104 150 92 C190 82 220 88 240 84 V160 H0Z" fill="#f7f4ec"/>` +
    `<g transform="translate(128 102) rotate(-12)"><rect x="-14" y="-4" width="28" height="6" rx="3" fill="${C.red}"/><path d="M-14 4 H16 q4 0 4 -4" stroke="${C.ink}" stroke-width="2" fill="none"/></g>`),

  seasons: svg(C.sky,
    hills(118,"#a9c39a","#7f9c4b") +
    `<rect x="44" y="30" width="28" height="104" rx="6" fill="#eef6f8" stroke="#9ab" stroke-width="2"/><rect x="47" y="92" width="22" height="40" rx="4" fill="${C.water}"/>` +
    [0,1,2,3,4,5].map(i=>`<path d="M44 ${44+i*14} h8" stroke="#789" stroke-width="2"/>`).join("") +
    `<path d="M40 26 H76 L66 34 H50Z" fill="${C.gray}"/>` +
    `<path d="M164 136 C164 112 166 98 162 84" stroke="${C.green}" stroke-width="3" fill="none"/><path d="M164 118 c10 -8 20 -6 22 0 c-8 6 -16 6 -22 0Z" fill="${C.leaf}"/>` +
    `<g transform="translate(162 74)">${[0,72,144,216,288].map(a=>`<ellipse cy="-8" rx="6" ry="9" fill="${C.pink}" transform="rotate(${a})"/>`).join("")}<circle r="5" fill="${C.gold}"/></g>` +
    `<g transform="translate(200 34)" stroke="#fff" stroke-width="3" stroke-linecap="round">${[0,60,120].map(a=>`<path d="M0 -14 V14" transform="rotate(${a})"/>`).join("")}</g>`),

  heatmap: svg(C.sky,
    sun(208,30) +
    `<rect y="104" width="150" height="56" fill="#3b3b3b"/><rect x="150" y="104" width="90" height="56" fill="${C.leaf}"/>` +
    `<path d="M10 124 H140" stroke="#f4f1e6" stroke-width="3" stroke-dasharray="14 10"/>` +
    `<ellipse cx="190" cy="118" rx="44" ry="10" fill="#2f5a2a" opacity=".55"/>` + tree(196,92,1.5) +
    waves(30,100) + waves(90,100) +
    `<g transform="translate(96 54) rotate(14)"><path d="M0 0 H44 C50 0 52 4 52 9 C52 14 50 18 44 18 H20 L14 36 H4 L8 18 H0Z" fill="${C.gold}" stroke="${C.ink}" stroke-width="2"/><rect x="26" y="4" width="16" height="9" rx="2" fill="${C.green}"/></g>` +
    `<path d="M150 63 L64 124" stroke="${C.red}" stroke-width="2" stroke-dasharray="3 4"/><circle cx="64" cy="124" r="5" fill="${C.red}"/>`),

  shade: svg(C.sky,
    sun(212,26,13) +
    `<rect y="122" width="240" height="38" fill="#cfc6b0"/><path d="M120 18 V160" stroke="#fff" stroke-width="3" stroke-dasharray="6 6"/>` +
    house(14,84,"#efe8d8","#8a4b2f") + house(68,84,"#e8d6c2","#5a6e8a") + tree(56,112,.9) + tree(108,110,.8) + tree(20,114,.7) +
    house(138,84,"#efe8d8","#5a6e8a") + house(190,84,"#e8d6c2","#8a4b2f") +
    waves(150,80) + waves(196,80)),

  heatplan: svg("#fdf1dc",
    clipboard(108,22,96,124, [0,1,2,3].map(i=>checkRow(18,24+i*22,i!==3,50)).join("")) +
    `<g transform="translate(58 50)"><rect x="-18" y="0" width="36" height="88" rx="10" fill="${C.water}"/><rect x="-10" y="-12" width="20" height="14" rx="3" fill="${C.blue}"/><rect x="-18" y="30" width="36" height="22" fill="#fff" opacity=".5"/></g>` +
    `<g transform="translate(208 34)"><circle r="18" fill="#fff" stroke="${C.ink}" stroke-width="3"/><path d="M0 0 V-11 M0 0 L8 5" stroke="${C.ink}" stroke-width="3" stroke-linecap="round"/></g>`),

  sharedvalues: svg("#eaf2e6",
    `<path d="M24 30 H128 a14 14 0 0 1 14 14 V92 a14 14 0 0 1 -14 14 H60 L40 124 V106 H24 a14 14 0 0 1 -14 -14 V44 a14 14 0 0 1 14 -14Z" fill="${C.green}" opacity=".9"/>` +
    `<path d="M216 46 H112 a14 14 0 0 0 -14 14 V108 a14 14 0 0 0 14 14 H180 L200 140 V122 H216 a14 14 0 0 0 14 -14 V60 a14 14 0 0 0 -14 -14Z" fill="${C.gold}" opacity=".9"/>` +
    `<g transform="translate(120 112)"><path d="M0 0 V-58" stroke="${C.soil}" stroke-width="3"/>${[0,1,2,3,4].map(i=>`<ellipse cx="-6" cy="${-24-i*8}" rx="4" ry="7" fill="${C.soil}" transform="rotate(-30 -6 ${-24-i*8})"/><ellipse cx="6" cy="${-28-i*8}" rx="4" ry="7" fill="${C.soil}" transform="rotate(30 6 ${-28-i*8})"/>`).join("")}</g>`),

  parentletter: svg(C.sky,
    `<rect x="52" y="54" width="136" height="88" rx="6" fill="#f1e2c0"/>` +
    `<rect x="66" y="20" width="108" height="96" rx="4" fill="${C.paper}" stroke="#d6d0bf" stroke-width="2"/>` +
    [0,1,2,3,4].map(i=>`<rect x="78" y="${34+i*13}" width="${i===4?50:84}" height="5" rx="2.5" fill="#d6d0bf"/>`).join("") +
    `<path d="M52 60 L120 110 L188 60 V142 H52Z" fill="#ead6a8"/><path d="M52 142 L112 100 M188 142 L128 100" stroke="#d4bd8a" stroke-width="2"/>` +
    `<path d="M120 124 C110 116 106 110 111 105 C115 101 119 104 120 106 C121 104 125 101 129 105 C134 110 130 116 120 124Z" fill="${C.red}"/>`),

  interview: svg("#f4ecdf",
    head(62,70,"#f0c9a6","#c9a050","#8a6420") + head(178,66,"#e8b995","#8a7a68","#6b4a32") +
    `<rect x="40" y="96" width="160" height="10" rx="5" fill="#b07a45"/><rect x="50" y="106" width="8" height="44" fill="#8a5c33"/><rect x="182" y="106" width="8" height="44" fill="#8a5c33"/>` +
    `<g transform="translate(120 70)"><rect x="-7" y="-20" width="14" height="24" rx="7" fill="${C.ink}"/><path d="M-11 -4 a11 11 0 0 0 22 0" stroke="${C.ink}" stroke-width="2.5" fill="none"/><path d="M0 8 V24 M-8 24 H8" stroke="${C.ink}" stroke-width="2.5"/></g>` +
    `<g transform="translate(178 22)"><path d="M-26 -12 H26 a6 6 0 0 1 6 6 V8 a6 6 0 0 1 -6 6 H-12 L-20 22 V14 H-26 a6 6 0 0 1 -6 -6 V-6 a6 6 0 0 1 6 -6Z" fill="#fff"/>${[-12,0,12].map(x=>`<circle cx="${x}" cy="1" r="3" fill="${C.gray}"/>`).join("")}</g>`),

  callbull: svg(C.paper,
    `<path d="M30 20 V130 H214" stroke="${C.ink}" stroke-width="3" fill="none"/>` +
    `<path d="M30 100 C46 88 56 110 72 96 S96 82 108 98 S130 104 140 92" stroke="${C.blue}" stroke-width="3.5" fill="none" stroke-linecap="round"/>` +
    `<path d="M140 92 C156 80 170 60 184 50 S206 30 214 22" stroke="${C.red}" stroke-width="3.5" fill="none" stroke-dasharray="5 6" stroke-linecap="round" opacity=".5"/>` +
    `<path d="M142 16 V134" stroke="${C.red}" stroke-width="2.5" stroke-dasharray="6 5"/>` +
    `<g transform="translate(150 140) rotate(-90)"><circle cx="-4" cy="-6" r="5" fill="none" stroke="${C.ink}" stroke-width="2.5"/><circle cx="-4" cy="6" r="5" fill="none" stroke="${C.ink}" stroke-width="2.5"/><path d="M0 -4 L14 4 M0 4 L14 -4" stroke="${C.ink}" stroke-width="2.5"/></g>` +
    mag(178,64,20)),

  behindmessage: svg("#e4e8ec",
    `<g transform="translate(120 18)"><rect x="-30" y="-6" width="60" height="18" rx="9" fill="#e8b995"/>${[-20,-7,6,19].map(x=>`<rect x="${x-4}" y="8" width="8" height="12" rx="4" fill="#e8b995"/>`).join("")}</g>` +
    [[100,74],[124,86],[146,74]].map(([x,y])=>`<path d="M${x} 38 L${x} ${y}" stroke="${C.gray}" stroke-width="1.5"/>`).join("") +
    `<g transform="translate(80 98)"><path d="M0 -12 L70 -36 V36 L0 12Z" fill="${C.gold}"/><rect x="-20" y="-14" width="22" height="28" rx="4" fill="${C.red}"/><ellipse cx="70" rx="8" ry="36" fill="#d3a43a"/></g>` +
    `<path d="M166 72 q14 26 0 52 M180 64 q20 34 0 68" stroke="${C.ink}" stroke-width="3" fill="none" stroke-linecap="round" opacity=".5"/>` +
    [0,1,2,3].map(i=>`<ellipse cx="40" cy="${146-i*7}" rx="18" ry="5" fill="#d3a43a" stroke="#a7802c" stroke-width="1.5"/>`).join("")),

  worldclimate: svg("#eaf1f6",
    `<circle cx="60" cy="80" r="42" fill="${C.water}"/><path d="M40 52 C54 46 64 60 56 70 C48 80 34 72 40 52Z M64 88 C78 82 92 96 82 112 C72 118 58 104 64 88Z M30 92 C36 88 44 96 38 102 C32 106 26 98 30 92Z" fill="${C.leaf}"/>` +
    `<path d="M60 38 V122 M18 80 H102" stroke="#fff" stroke-width="1.5" opacity=".6"/>` +
    `<path d="M122 132 H226 M122 132 V30" stroke="${C.ink}" stroke-width="2.5"/>` +
    `<path d="M126 122 C146 118 160 104 176 84" stroke="${C.red}" stroke-width="4" fill="none" stroke-linecap="round"/>` +
    `<path d="M176 84 C188 70 196 40 220 22" stroke="${C.red}" stroke-width="3" fill="none" stroke-dasharray="5 5" opacity=".45"/>` +
    `<path d="M176 84 C190 76 204 74 220 74" stroke="${C.leaf}" stroke-width="4" fill="none" stroke-linecap="round"/>`),

  ebus: svg(C.sky,
    `<rect y="128" width="240" height="32" fill="#8a8f8b"/><path d="M0 144 H240" stroke="#f4f1e6" stroke-width="3" stroke-dasharray="16 12"/>` +
    `<g transform="translate(18 58)"><rect x="0" y="0" width="160" height="62" rx="10" fill="${C.gold}"/><rect x="0" y="38" width="160" height="6" fill="${C.ink}" opacity=".7"/>` +
    [0,1,2,3,4].map(i=>`<rect x="${12+i*26}" y="10" width="20" height="18" rx="3" fill="#cfe6f2"/>`).join("") +
    `<rect x="140" y="10" width="14" height="28" rx="2" fill="#cfe6f2"/><path d="M74 46 l-6 10 h6 l-4 10 l12 -14 h-6 l4 -8Z" fill="${C.green}"/>` +
    `<circle cx="34" cy="64" r="12" fill="${C.ink}"/><circle cx="34" cy="64" r="5" fill="${C.gray}"/><circle cx="126" cy="64" r="12" fill="${C.ink}"/><circle cx="126" cy="64" r="5" fill="${C.gray}"/></g>` +
    `<rect x="204" y="70" width="22" height="58" rx="4" fill="${C.green}"/><rect x="208" y="76" width="14" height="10" rx="2" fill="${C.light}"/>` +
    `<path d="M204 100 C190 100 186 92 178 92" stroke="${C.ink}" stroke-width="3" fill="none"/>`),

  squad: svg("#e7eef3",
    `<g transform="translate(60 20)"><rect width="72" height="124" rx="12" fill="${C.ink}"/><rect x="6" y="12" width="60" height="98" rx="4" fill="#dfe9cf"/>` +
    `<path d="M6 60 C24 50 40 70 66 56 V110 H6Z" fill="#c4d6a6"/><path d="M14 30 C30 40 40 26 60 36" stroke="${C.water}" stroke-width="4" fill="none"/>${pin(36,72,C.red)}</g>` +
    `<g transform="translate(176 38)"><ellipse cx="0" cy="0" rx="26" ry="14" fill="#fff"/><ellipse cx="-14" cy="4" rx="16" ry="11" fill="#fff"/><ellipse cx="14" cy="4" rx="16" ry="11" fill="#fff"/></g>` +
    [[164,64],[178,72],[192,62]].map(([x,y])=>`<path d="M${x} ${y} q-3 6 0 8 q3 -2 0 -8Z" fill="${C.water}"/>`).join("") +
    `<rect x="166" y="92" width="22" height="54" rx="5" fill="#eef6f8" stroke="#9ab" stroke-width="2"/><rect x="169" y="122" width="16" height="22" rx="3" fill="${C.water}"/>`),

  letters: svg("#f1ece0",
    `<g transform="translate(150 30)"><path d="M0 22 L40 0 L80 22Z" fill="${C.gray}"/><rect x="2" y="22" width="76" height="8" fill="#c4c8c4"/>${[0,1,2,3].map(i=>`<rect x="${8+i*19}" y="32" width="9" height="62" fill="#e4e6e2"/>`).join("")}<rect x="-2" y="94" width="84" height="12" fill="#c4c8c4"/></g>` +
    envelope(52,112,-12) + envelope(84,82,8,"#fff7e4") + envelope(46,56,-4) +
    `<path d="M70 40 C96 20 120 24 140 40" stroke="${C.green}" stroke-width="2.5" fill="none" stroke-dasharray="5 5"/><path d="M134 32 L142 42 L130 44Z" fill="${C.green}"/>`),

  localleaders: svg(C.sky,
    `<path d="M0 90 L50 40 L90 80 L140 30 L200 86 L240 60 V160 H0Z" fill="#8aa3b5"/><path d="M50 40 L62 52 L40 52Z M140 30 L154 44 L126 44Z" fill="#fff"/>` +
    `<path d="M0 112 C60 96 120 124 240 104 V160 H0Z" fill="${C.leaf}"/>` +
    `<path d="M0 134 C60 118 140 150 240 126 V160 H0 Z" fill="${C.water}"/>` +
    `<g transform="translate(124 96) rotate(-28)"><path d="M-30 0 C-16 -14 14 -14 26 0 C14 14 -16 14 -30 0Z" fill="#d96a4a"/><path d="M-30 0 L-44 -11 L-40 0 L-44 11Z" fill="#b8503a"/><circle cx="16" cy="-2" r="2.4" fill="${C.ink}"/><path d="M-12 -8 C-6 -4 -6 4 -12 8" stroke="#f0a284" stroke-width="2" fill="none"/></g>` +
    `<path d="M96 126 q6 -6 12 0 M150 120 q6 -8 12 0" stroke="#fff" stroke-width="2.5" fill="none"/>`),

  activists: svg("#e8f0f4",
    `<path d="M26 44 C40 30 70 32 78 48 C84 62 70 70 62 86 C56 98 48 96 44 82 C40 68 18 58 26 44Z" fill="#a9c39a"/>` +
    `<path d="M106 34 C124 28 140 36 136 50 C132 60 120 58 118 70 C116 90 128 104 118 116 C108 122 100 104 102 88 C104 72 92 64 96 50 C98 42 100 38 106 34Z" fill="#a9c39a"/>` +
    `<path d="M146 36 C176 28 210 36 214 54 C216 66 200 70 188 68 C178 66 172 76 160 72 C148 66 136 48 146 36Z" fill="#a9c39a"/><path d="M184 98 C198 94 214 102 208 114 C200 122 184 116 184 98Z" fill="#a9c39a"/><path d="M64 98 C74 100 78 116 70 130 C62 136 56 116 64 98Z" fill="#a9c39a"/>` +
    [[46,58],[124,46],[190,82],[68,112],[112,96],[200,108]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="5" fill="${C.gold}" stroke="${C.green}" stroke-width="2"/>`).join("") +
    `<g transform="translate(160 142)"><rect x="-2" y="-46" width="4" height="46" fill="${C.soil}"/><rect x="-28" y="-62" width="56" height="26" rx="3" fill="#fff" stroke="${C.red}" stroke-width="3"/><path d="M-12 -49 h24" stroke="${C.red}" stroke-width="4" stroke-linecap="round"/></g>`),

  climateplan: svg(C.sky,
    `<rect y="126" width="240" height="34" fill="${C.leaf}"/>` +
    `<g fill="#9aa8b5"><rect x="130" y="70" width="22" height="56"/><rect x="156" y="52" width="26" height="74"/><rect x="186" y="80" width="20" height="46"/></g>` +
    `<g transform="translate(220 126)"><path d="M0 0 V-60" stroke="#fff" stroke-width="3"/><g transform="translate(0 -60)">${[0,120,240].map(a=>`<path d="M0 0 L0 -22" stroke="#fff" stroke-width="4" stroke-linecap="round" transform="rotate(${a+15})"/>`).join("")}<circle r="3" fill="${C.gray}"/></g></g>` +
    clipboard(22,24,92,120, [0,1,2,3].map(i=>checkRow(16,24+i*22,i<2,48)).join(""))),

  gratitude: svg("#efe7d8",
    [[C.gold,-4],["#9cc98a",3],["#f3a8b5",-2],["#9fc6e8",5],["#f3a8b5",4],[C.gold,-5],["#9fc6e8",-3],["#9cc98a",2]].map(([c,r],i)=>{
      const x=28+(i%4)*50, y=22+Math.floor(i/4)*66;
      return `<g transform="translate(${x} ${y}) rotate(${r} 22 22)"><rect width="44" height="44" fill="${c}"/><rect x="14" y="-4" width="16" height="8" fill="#fff" opacity=".6"/><path d="M22 32 C14 26 11 21 15 17 C18 14 21 16 22 18 C23 16 26 14 29 17 C33 21 30 26 22 32Z" fill="${C.red}" opacity=".8"/></g>`;
    }).join(""))
};
})();
