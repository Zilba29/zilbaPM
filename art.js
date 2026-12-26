// Illustrations SVG dessinées à la main (lumière en haut à gauche).
const ART=(()=>{
const sv=(vb,inner)=>`<svg viewBox="${vb}" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">${inner}</svg>`;
const sh=(cx,cy,rx)=>`<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${rx*.14}" fill="#000" opacity=".28"/>`;
// pseudo-hasard stable
const rnd=s=>()=>((s=Math.sin(s)*10000)-Math.floor(s));
// ---------- bol ----------
function bowl(base,bits,seed=3){
  const r=rnd(seed);let b='';
  for(const [kind,n] of bits){for(let i=0;i<n;i++){const x=30+r()*60,y=40+r()*10-Math.abs(x-60)*.12;b+=BIT[kind](x,y,r)}}
  return sv('0 0 120 92',`${sh(60,84,46)}
  <path d="M16 46 Q60 14 104 46Z" fill="${base}"/>${b}
  <path d="M12 46h96c0 22-20 36-48 36S12 68 12 46Z" fill="#e9edf8"/>
  <path d="M60 46h48c0 22-20 36-48 36Z" fill="#c4cbe2"/>
  <path d="M16 52c3 12 14 21 28 25" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".9"/>
  <rect x="12" y="44" width="96" height="5" rx="2.5" fill="#f7f9ff"/>`);
}
const BIT={
  riz:(x,y)=>`<ellipse cx="${x}" cy="${y}" rx="3" ry="1.6" fill="#fffdf6" transform="rotate(${(x*7)%60-30} ${x} ${y})"/>`,
  poulet:(x,y)=>`<rect x="${x-6}" y="${y-5}" width="12" height="8" rx="3" fill="#d89a55"/><rect x="${x-6}" y="${y}" width="12" height="3" rx="1.5" fill="#a96a30"/><rect x="${x-4}" y="${y-4}" width="6" height="1.6" rx=".8" fill="#f2c48a"/>`,
  boeuf:(x,y)=>`<circle cx="${x}" cy="${y}" r="3.6" fill="#7a3f2a"/><circle cx="${x-1}" cy="${y-1}" r="1.4" fill="#a8604a"/>`,
  sauce:(x,y)=>`<ellipse cx="${x}" cy="${y}" rx="8" ry="3.4" fill="#d8432f"/>`,
  vert:(x,y)=>`<rect x="${x-5}" y="${y-1.6}" width="10" height="3.2" rx="1.6" fill="#3fae5a" transform="rotate(${(x*11)%70-35} ${x} ${y})"/>`,
  carotte:(x,y)=>`<circle cx="${x}" cy="${y}" r="2.6" fill="#ff8a2a"/><circle cx="${x-.8}" cy="${y-.8}" r=".9" fill="#ffc08a"/>`,
  pates:(x,y)=>`<path d="M${x-7} ${y}q3.5-5 7 0t7 0" fill="none" stroke="#f4c54e" stroke-width="3" stroke-linecap="round"/>`,
  pdt:(x,y)=>`<rect x="${x-5}" y="${y-4}" width="10" height="8" rx="3" fill="#e9b75a"/><rect x="${x-5}" y="${y}" width="10" height="4" rx="2" fill="#c48d33"/>`,
  lentille:(x,y)=>`<circle cx="${x}" cy="${y}" r="1.8" fill="#8a5a2b"/>`,
  banane:(x,y)=>`<circle cx="${x}" cy="${y}" r="4.4" fill="#fbe7a1"/><circle cx="${x}" cy="${y}" r="1.4" fill="#d8b85c"/>`,
  baie:(x,y)=>`<circle cx="${x}" cy="${y}" r="3" fill="#c2185b"/><circle cx="${x-1}" cy="${y-1}" r="1" fill="#f06292"/>`,
  courgette:(x,y)=>`<circle cx="${x}" cy="${y}" r="3.6" fill="#2e7d32"/><circle cx="${x}" cy="${y}" r="2.6" fill="#dce8a8"/>`,
  fromage:(x,y)=>`<rect x="${x-3}" y="${y-.8}" width="6" height="1.6" rx=".8" fill="#ffe27a" transform="rotate(${(x*5)%90} ${x} ${y})"/>`,
  thon:(x,y)=>`<path d="M${x-5} ${y+2}l3-6 4 2 3-3 2 6Z" fill="#c9a48a"/>`
};
// ---------- verre / shake ----------
function glass(liq,top,extra=''){return sv('0 0 120 92',`${sh(60,86,26)}
  <path d="M38 8h44l-7 76H45Z" fill="#dfe6ff" opacity=".35"/>
  <path d="M40 28h40l-5.2 56H45.2Z" fill="${liq}"/>
  <path d="M60 28h20l-5.2 56H60Z" fill="#000" opacity=".12"/>
  <ellipse cx="60" cy="28" rx="20" ry="4" fill="${top}"/>${extra}
  <path d="M44 14l5 66" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".7"/>
  <rect x="38" y="6" width="44" height="4" rx="2" fill="#eef2ff"/>`)}
const straw=`<path d="M66 2l-6 40" stroke="#ff5a4e" stroke-width="5" stroke-linecap="round"/><path d="M66 2l-1 7" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".5"/>`;
// ---------- tartines ----------
function toast(top,top2){const sl=(x,y,c)=>`<g transform="translate(${x} ${y})"><path d="M0 50V18C0 2 44 2 44 18v32Z" fill="#b8742f"/><path d="M4 48V19C4 7 40 7 40 19v29Z" fill="#f2d39b"/><path d="M22 48V9c10 1 18 5 18 10v29Z" fill="#000" opacity=".08"/>${c?`<path d="M7 22c4-6 26-6 30 0v20H7Z" fill="${c}"/>`:''}</g>`;
  return sv('0 0 120 92',`${sh(60,84,46)}${sl(14,26,top)}${sl(54,32,top2||top)}`)}
// ---------- wrap ----------
function wrap(){const w=(x,y)=>`<g transform="translate(${x} ${y})"><rect x="0" y="0" width="74" height="24" rx="12" fill="#f0d29a"/><rect x="0" y="12" width="74" height="12" rx="6" fill="#d3ad66"/><circle cx="66" cy="12" r="11" fill="#f6dfb1"/><circle cx="66" cy="12" r="8" fill="#fff6e2"/><circle cx="64" cy="10" r="3" fill="#d89a55"/><circle cx="69" cy="14" r="2.4" fill="#ff8a2a"/><circle cx="64" cy="15" r="1.8" fill="#ffe27a"/><path d="M8 5h40" stroke="#fff8e8" stroke-width="2.5" stroke-linecap="round"/></g>`;
  return sv('0 0 120 92',`${sh(60,84,46)}${w(10,30)}${w(30,54)}`)}
// ---------- burger ----------
function burger(){return sv('0 0 120 92',`${sh(60,86,44)}
  <path d="M22 72h76v6c0 5-6 8-14 8H36c-8 0-14-3-14-8Z" fill="#d08a3c"/>
  <rect x="18" y="58" width="84" height="14" rx="7" fill="#6b3522"/><rect x="18" y="66" width="84" height="6" rx="3" fill="#4d2417"/>
  <path d="M16 58h88l-10 8-8-5-10 6-10-6-10 6-10-6-10 6-10-5Z" fill="#ffd34d"/>
  <path d="M20 56c0-22 18-36 40-36s40 14 40 36Z" fill="#e8a14c"/><path d="M60 20c22 0 40 14 40 36H60Z" fill="#000" opacity=".1"/>
  <path d="M30 42c4-10 12-15 20-16" stroke="#fbd08e" stroke-width="4" fill="none" stroke-linecap="round"/>
  ${[[42,34],[54,28],[68,32],[78,40],[50,44]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="2.2" ry="1.2" fill="#fff3d6"/>`).join('')}`)}
// ---------- bonbons ----------
function bear(x,y,c,s=1){return `<g transform="translate(${x} ${y}) scale(${s})"><circle cx="-6" cy="-16" r="4" fill="${c}"/><circle cx="6" cy="-16" r="4" fill="${c}"/><circle cx="0" cy="-10" r="8" fill="${c}"/><ellipse cx="0" cy="6" rx="10" ry="12" fill="${c}"/><circle cx="-9" cy="-1" r="3.5" fill="${c}"/><circle cx="9" cy="-1" r="3.5" fill="${c}"/><circle cx="-6" cy="16" r="4" fill="${c}"/><circle cx="6" cy="16" r="4" fill="${c}"/><ellipse cx="-4" cy="2" rx="3" ry="6" fill="#fff" opacity=".35"/><ellipse cx="4" cy="6" rx="5" ry="9" fill="#000" opacity=".12"/></g>`}
function candy(){return sv('0 0 120 92',`${sh(60,86,44)}${bear(32,58,'#ff4d5e')}${bear(60,52,'#3fae5a',1.1)}${bear(88,60,'#ff9f1c')}`)}
function bottleCandy(){return sv('0 0 120 92',`${sh(60,86,44)}
  <rect x="22" y="14" width="30" height="70" rx="10" fill="#5fa8ff" opacity=".75"/><rect x="22" y="40" width="30" height="44" rx="10" fill="#2f7be0" opacity=".8"/>
  <rect x="27" y="6" width="20" height="10" rx="3" fill="#ff5a4e"/><path d="M28 22v52" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".7"/>
  ${bear(80,58,'#ff4d5e',1.1)}${bear(100,66,'#ffd34d',.8)}`)}
// ---------- gâteau / chocolat ----------
function cake(){return sv('0 0 120 92',`${sh(60,86,44)}
  <path d="M18 78V46l84-18v50Z" fill="#6b3a24"/><path d="M18 62l84-14v8L18 70Z" fill="#fff0e0"/><path d="M60 37l42-9v50H60Z" fill="#000" opacity=".15"/>
  <path d="M18 46l84-18-6-8L14 40Z" fill="#8a4c2f"/><path d="M14 40l82-20c2 4-3 6-8 7-6 2-8 7-14 8s-8 6-14 7-9 5-15 6-9 5-15 6-8 2-16-14Z" fill="#fff6ea"/>
  <circle cx="74" cy="18" r="6" fill="#d81b3a"/><circle cx="72" cy="16" r="2" fill="#ff8aa0"/>`)}
function choco(){return sv('0 0 120 92',`${sh(60,86,44)}
  <rect x="20" y="22" width="80" height="56" rx="5" fill="#5a2e1b"/>${[0,1,2,3].map(i=>[0,1,2].map(j=>`<rect x="${24+i*19}" y="${26+j*17}" width="16" height="14" rx="2" fill="#7a412a"/><rect x="${24+i*19}" y="${26+j*17}" width="16" height="3" rx="1.5" fill="#9a5a3e"/>`).join('')).join('')}
  <path d="M60 22h40v56H60Z" fill="#000" opacity=".12"/>`)}
function milkTreat(t){return sv('0 0 120 92',`${sh(60,86,48)}
  <path d="M18 14h30l-4 70H22Z" fill="#dfe6ff" opacity=".35"/><path d="M19.5 30h27l-3 54h-21Z" fill="#fbfcff"/><path d="M33 30h13.5l-3 54H33Z" fill="#000" opacity=".1"/><path d="M23 20l3 60" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
  <g transform="translate(46 22) scale(.62)">${t}</g>`)}
// ---------- fruits ----------
const banana=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-30 -8C-20 22 22 24 34 -6c3-6 7-6 6 0C34 30-18 38-36-4c-2-6 4-8 6-4Z" fill="#ffd23f"/><path d="M-32 -4C-16 30 26 26 38 -4c1 12-20 34-48 26-14-4-22-14-22-26Z" fill="#e3a91c"/><path d="M-26 0c8 12 22 16 36 12" stroke="#fff6c2" stroke-width="3" fill="none" stroke-linecap="round"/><rect x="34" y="-10" width="6" height="6" rx="2" fill="#6b4a12"/></g>`;
const apple=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M0-14c-10-6-26-2-26 14 0 16 12 26 20 26 3 0 4-2 6-2s3 2 6 2c8 0 20-10 20-26 0-16-16-20-26-14Z" fill="#e63946"/><path d="M0-14c10-6 26-2 26 14 0 16-12 26-20 26-3 0-4-2-6-2Z" fill="#000" opacity=".15"/><ellipse cx="-14" cy="-2" rx="4" ry="7" fill="#fff" opacity=".35"/><path d="M0-14c0-6 2-10 5-12" stroke="#5b3a1a" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M4-22c6-6 14-4 16-2-6 4-12 4-16 2Z" fill="#3fae5a"/></g>`;
// ---------- produits (64x64) ----------
const P={
  sack:(c,l)=>`${sh(32,60,22)}<path d="M14 14h36l4 44H10Z" fill="${c}"/><path d="M32 14h18l4 44H32Z" fill="#000" opacity=".15"/><path d="M14 14l3-6h30l3 6Z" fill="${c}"/><path d="M15 9h34" stroke="#fff" stroke-width="2" stroke-dasharray="3 2" opacity=".6"/><rect x="16" y="28" width="32" height="16" rx="3" fill="#fff"/><text x="32" y="40" text-anchor="middle" style="font:800 9px Rubik;fill:${c}">${l}</text><path d="M17 18v36" stroke="#fff" stroke-width="2" opacity=".35"/>`,
  can:(c,l)=>`${sh(32,60,20)}<rect x="12" y="16" width="40" height="42" rx="4" fill="${c}"/><rect x="32" y="16" width="20" height="42" fill="#000" opacity=".15"/><ellipse cx="32" cy="16" rx="20" ry="5" fill="#d7dbe8"/><ellipse cx="32" cy="16" rx="15" ry="3" fill="#b5bbd0"/><rect x="12" y="28" width="40" height="16" fill="#fff"/><text x="32" y="40" text-anchor="middle" style="font:800 9px Rubik;fill:${c}">${l}</text>`,
  jar:(c,l)=>`${sh(32,60,20)}<rect x="16" y="8" width="32" height="10" rx="3" fill="#ff5a4e"/><path d="M14 20c0-3 2-4 4-4h28c2 0 4 1 4 4v34c0 3-2 4-4 4H18c-2 0-4-1-4-4Z" fill="${c}"/><path d="M32 16h14c2 0 4 1 4 4v34c0 3-2 4-4 4H32Z" fill="#000" opacity=".15"/><rect x="16" y="30" width="32" height="14" rx="2" fill="#fff"/><text x="32" y="41" text-anchor="middle" style="font:800 8px Rubik;fill:#333">${l}</text><path d="M18 22v28" stroke="#fff" stroke-width="2.5" opacity=".5"/>`,
  carton:(c)=>`${sh(32,60,18)}<path d="M16 22l8-12h16l8 12v36H16Z" fill="#fbfcff"/><path d="M32 10h8l8 12v36H32Z" fill="#000" opacity=".1"/><path d="M16 22h32" stroke="#c9cfe4" stroke-width="2"/><rect x="16" y="34" width="32" height="14" fill="${c}"/><text x="32" y="45" text-anchor="middle" style="font:800 9px Rubik;fill:#fff">LAIT</text>`,
  tray:(c,l)=>`${sh(32,60,26)}<path d="M4 34h56l-4 22H8Z" fill="#e8ebf5"/><path d="M32 34h28l-4 22H32Z" fill="#000" opacity=".1"/><ellipse cx="22" cy="34" rx="14" ry="7" fill="${c}"/><ellipse cx="42" cy="33" rx="14" ry="7" fill="${c}"/><ellipse cx="19" cy="31" rx="6" ry="2" fill="#fff" opacity=".35"/><path d="M4 30h56" stroke="#fff" stroke-width="2" opacity=".6"/><text x="32" y="52" text-anchor="middle" style="font:800 8px Rubik;fill:#555">${l}</text>`,
  bottle:(c)=>`${sh(32,60,14)}<rect x="27" y="4" width="10" height="8" rx="2" fill="#2e5e2e"/><path d="M27 12h10v8l6 8v28c0 2-2 4-4 4H25c-2 0-4-2-4-4V28l6-8Z" fill="${c}"/><path d="M32 12h5v8l6 8v28c0 2-2 4-4 4h-7Z" fill="#000" opacity=".15"/><rect x="21" y="34" width="22" height="12" fill="#fff8dc"/><path d="M24 30v24" stroke="#fff" stroke-width="2" opacity=".5"/>`,
  tub:(c,l)=>`${sh(32,60,22)}<rect x="12" y="10" width="40" height="8" rx="3" fill="#20243f"/><path d="M12 18h40l-2 40H14Z" fill="${c}"/><path d="M32 18h20l-2 40H32Z" fill="#000" opacity=".15"/><rect x="14" y="28" width="36" height="16" fill="#fff"/><text x="32" y="40" text-anchor="middle" style="font:800 8px Rubik;fill:#20243f">${l}</text>`,
  bread:()=>`${sh(32,60,26)}<rect x="6" y="26" width="52" height="30" rx="6" fill="#c98a45"/><path d="M6 30c0-12 10-16 26-16s26 4 26 16" fill="#d99c55"/><rect x="32" y="20" width="26" height="36" fill="#000" opacity=".1"/><path d="M14 22c4-4 10-5 16-5" stroke="#f5cf95" stroke-width="3" fill="none" stroke-linecap="round"/>`,
  wraps:()=>`${sh(32,60,26)}${[0,1,2].map(i=>`<ellipse cx="32" cy="${50-i*7}" rx="26" ry="8" fill="${i%2?'#e9c98b':'#f3dba8'}"/>`).join('')}<circle cx="22" cy="34" r="1.5" fill="#b98b48"/><circle cx="40" cy="36" r="1.5" fill="#b98b48"/>`,
  cheese:()=>`${sh(32,60,24)}<path d="M8 46l48-22v30H8Z" fill="#ffd54f"/><path d="M8 46l48-22-14-6L8 40Z" fill="#ffe58a"/><circle cx="20" cy="50" r="3" fill="#e6b52e"/><circle cx="40" cy="44" r="4" fill="#e6b52e"/><circle cx="48" cy="52" r="2" fill="#e6b52e"/>`,
  carrot:()=>`${sh(32,60,22)}<path d="M10 50L48 16c6-2 8 2 6 6L18 58c-4 2-10-2-8-8Z" fill="#ff8a2a"/><path d="M48 16c6-2 8 2 6 6L18 58Z" fill="#000" opacity=".12"/><path d="M50 14c2-6 6-8 10-8-2 4-4 6-8 8 4 0 6 2 8 4-4 2-8 0-10-4Z" fill="#3fae5a"/>`,
  courgette:()=>`${sh(32,60,26)}<path d="M8 44c0-8 40-22 48-14 4 6-40 24-46 20-2-1-2-3-2-6Z" fill="#2e7d32"/><path d="M10 48c8 2 40-10 46-18 2 6-40 24-46 20Z" fill="#1b5e20"/><path d="M14 42c10-4 24-9 32-10" stroke="#7cc47f" stroke-width="2" fill="none"/>`,
  potato:()=>`${sh(32,60,24)}<ellipse cx="24" cy="44" rx="16" ry="12" fill="#d9a35a"/><ellipse cx="42" cy="40" rx="14" ry="11" fill="#e6b46a"/><ellipse cx="42" cy="44" rx="14" ry="7" fill="#000" opacity=".1"/>${[[20,40],[28,48],[40,36],[46,42]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.4" fill="#9c6b2c"/>`).join('')}`,
  berries:()=>`${sh(32,60,24)}<path d="M10 26h44l-4 30H14Z" fill="#cfe3ff" opacity=".6"/>${[[20,28],[30,24],[40,28],[25,34],[36,34],[46,32]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="6" fill="#c2185b"/><circle cx="${x-2}" cy="${y-2}" r="1.8" fill="#f06292"/>`).join('')}<rect x="10" y="34" width="44" height="14" fill="#2f7be0"/><text x="32" y="44" text-anchor="middle" style="font:800 8px Rubik;fill:#fff">SURGELÉ</text>`,
  frozen:(c,l)=>`${sh(32,60,22)}<path d="M10 12h44l-2 46H12Z" fill="#2f7be0"/><path d="M32 12h22l-2 46H32Z" fill="#000" opacity=".15"/>${[[18,20,'#3fae5a'],[26,18,'#ff8a2a'],[36,22,c],[44,18,'#ffd34d']].map(([x,y,k])=>`<circle cx="${x}" cy="${y}" r="4" fill="${k}"/>`).join('')}<rect x="12" y="30" width="40" height="14" fill="#fff"/><text x="32" y="40" text-anchor="middle" style="font:800 8px Rubik;fill:#2f7be0">${l}</text>`
};
const pw=s=>sv('0 0 64 64',s);
const PROD={
  avoine:pw(P.sack('#c78a3b','AVOINE')),lait:pw(P.carton('#3d6bff')),whey:pw(P.tub('#ff5a4e','WHEY')),
  banane:pw(banana(32,34,.7)),pomme:pw(apple(32,34,1)),rouges:pw(P.berries()),cacahuete:pw(P.jar('#b9772f','CACAHUÈTE')),
  riz:pw(P.sack('#e9edf8','RIZ').replace('fill="#e9edf8"/><path','fill="#e9edf8"/><path')),pates:pw(P.sack('#f4b400','PÂTES')),pdt:pw(P.potato()),
  pain:pw(P.bread()),wrap:pw(P.wraps()),poulet:pw(P.tray('#f6c3a8','POULET')),boeuf:pw(P.tray('#b5432f','BŒUF 5%')),
  jambon:pw(P.tray('#f7a6b8','JAMBON')),thon:pw(P.can('#2f7be0','THON')),lentilles:pw(P.can('#8a5a2b','LENTILLES')),
  huile:pw(P.bottle('#b6c43a')),emmental:pw(P.cheese()),poelee:pw(P.frozen('#d8432f','POÊLÉE')),haricots:pw(P.frozen('#3fae5a','HARICOTS')),
  tomate:pw(P.can('#d8432f','TOMATES')),courgette:pw(P.courgette()),carotte:pw(P.carrot()),miel:pw(P.jar('#f2b632','MIEL')),
  amandes:pw(P.sack('#a0673a','AMANDES')),bonbons:pw(`${bear(32,34,'#ff4d5e',1.2)}`),gateau:pw(`<g transform="scale(.55) translate(-4 6)">${cake().replace(/^<svg[^>]*>|<\/svg>$/g,'')}</g>`),
  choco:pw(`<g transform="scale(.55) translate(-6 4)">${choco().replace(/^<svg[^>]*>|<\/svg>$/g,'')}</g>`),
  creatine:pw(P.tub('#e9edf8','CRÉATINE')),epices:pw(P.jar('#c0392b','ÉPICES')),jus:pw(P.carton('#ff9f1c').replace('LAIT','JUS'))
};

const bar=(c1,c2,l)=>`${sh(32,58,26)}<path d="M4 24l4-4 4 4 4-4 4 4h24l4-4 4 4 4-4 4 4v20l-4 4-4-4-4 4-4-4H20l-4 4-4-4-4 4-4-4Z" fill="${c1}"/><path d="M4 34h56v10l-4 4-4-4-4 4-4-4H20l-4 4-4-4-4 4-4-4Z" fill="#000" opacity=".18"/><rect x="16" y="26" width="32" height="12" rx="3" fill="${c2}"/><text x="32" y="35" text-anchor="middle" style="font:800 8px Rubik;fill:#fff">${l}</text><path d="M8 26h8" stroke="#fff" stroke-width="2" opacity=".5"/>`;
P.barre=()=>bar('#3d2a7a','#ff5a4e','PROTEIN');
P.cookie=()=>`${sh(32,58,22)}<circle cx="32" cy="34" r="22" fill="#c98a45"/><path d="M32 12a22 22 0 0 1 0 44Z" fill="#000" opacity=".12"/>${[[24,26],[38,24],[30,38],[42,40],[20,42]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3.2" fill="#4a2414"/>`).join('')}<path d="M16 28c2-6 6-10 12-12" stroke="#f0c48a" stroke-width="3" fill="none" stroke-linecap="round"/>`;
P.jerky=()=>`${sh(32,58,24)}<path d="M8 40c4-14 14-22 30-24 10-1 18 4 18 10-6 14-18 24-36 26-8 1-14-4-12-12Z" fill="#7a2f1e"/><path d="M8 40c6 4 22 2 34-6 6-4 12-8 14-8-6 14-18 24-36 26-8 1-14-4-12-12Z" fill="#000" opacity=".2"/><path d="M18 34c6-6 14-10 24-12" stroke="#b5543a" stroke-width="2.5" fill="none" stroke-linecap="round"/>`;
P.sardines=()=>`${sh(32,58,26)}<rect x="4" y="22" width="56" height="30" rx="12" fill="#c9ced9"/><rect x="8" y="26" width="48" height="22" rx="9" fill="#f2c14e"/><path d="M14 31h26l8 4-8 4H14ZM14 39h26l8 4-8 4H14Z" fill="#8aa0b8"/><path d="M14 31h26l8 4-8 1H14Z" fill="#c9d6e4"/><rect x="32" y="22" width="28" height="30" rx="12" fill="#000" opacity=".08"/>`;
P.nuts=()=>`${sh(32,58,26)}<path d="M8 30h48l-4 24H12Z" fill="#ff5a4e"/><path d="M32 30h24l-4 24H32Z" fill="#000" opacity=".15"/>${[[16,28],[24,24],[32,27],[40,23],[48,28],[28,20],[38,18]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="5" ry="3.5" fill="#d9a35a"/><ellipse cx="${x-1}" cy="${y-1}" rx="2" ry="1" fill="#f3cf92"/>`).join('')}`;
P.chickpeas=()=>`${sh(32,58,26)}<path d="M8 30h48l-4 24H12Z" fill="#3d6bff"/>${[[16,28],[24,24],[32,27],[40,23],[48,28],[28,20],[38,19]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="4.4" fill="#e0b56a"/><circle cx="${x-1.5}" cy="${y-1.5}" r="1.5" fill="#f6dba5"/>`).join('')}`;
P.edamame=()=>`${sh(32,58,24)}${[[0,0],[10,-8],[-8,8]].map(([dx,dy])=>`<g transform="translate(${32+dx} ${36+dy}) rotate(-20)"><rect x="-20" y="-6" width="40" height="12" rx="6" fill="#4caf50"/><circle cx="-11" cy="0" r="4" fill="#7ccf6f"/><circle cx="0" cy="0" r="4" fill="#7ccf6f"/><circle cx="11" cy="0" r="4" fill="#7ccf6f"/></g>`).join('')}`;
P.pudding=()=>`${sh(32,58,18)}<path d="M16 22h32l-4 34H20Z" fill="#fbfcff"/><path d="M32 22h16l-4 34H32Z" fill="#000" opacity=".1"/><rect x="14" y="18" width="36" height="6" rx="2" fill="#5a2e1b"/><rect x="18" y="32" width="28" height="12" fill="#5a2e1b"/><text x="32" y="41" text-anchor="middle" style="font:800 7px Rubik;fill:#fff">PROTÉINÉ</text>`;
P.hipro=()=>`${sh(32,60,14)}<rect x="24" y="4" width="16" height="8" rx="2" fill="#3d6bff"/><path d="M24 12h16v6c4 2 6 5 6 9v28c0 3-2 5-5 5H23c-3 0-5-2-5-5V27c0-4 2-7 6-9Z" fill="#fbfcff"/><path d="M32 12h8v6c4 2 6 5 6 9v28c0 3-2 5-5 5h-9Z" fill="#000" opacity=".1"/><rect x="18" y="30" width="28" height="16" fill="#3d6bff"/><text x="32" y="41" text-anchor="middle" style="font:800 8px Rubik;fill:#fff">HIPRO</text><path d="M22 24v28" stroke="#fff" stroke-width="2" opacity=".6"/>`;
Object.assign(PROD,{hipro:pw(P.hipro()),barre:pw(P.barre()),cookie:pw(P.cookie()),jerky:pw(P.jerky()),sardines:pw(P.sardines()),cacahuetes:pw(P.nuts()),poischiches:pw(P.chickpeas()),edamame:pw(P.edamame()),dinde:pw(P.tray('#f3d2c1','DINDE')),pudding:pw(P.pudding())});
// ---------- plats ----------
const B=(base,bits,s)=>bowl(base,bits,s);
function dish(name){
  const n=name.toLowerCase();
  if(/porridge/.test(n))return B('#e8d3a8',n.includes('rouges')?[['baie',9]]:[['banane',7],['lentille',4]],5);
  if(/barre protéinée/.test(n))return sv('0 0 120 92',`<g transform="translate(4 0) scale(1.75)">${P.barre()}</g>`);
  if(/barre/.test(n))return choco();
  if(/fruits/.test(n))return sv('0 0 120 92',`${sh(60,84,46)}${banana(48,50,.9)}${apple(84,52,1.1)}`);
  if(/^plaisir/.test(n))return cake();
  if(/croque/.test(n))return toast('#ffe27a','#f7a6b8');
  if(/sandwich/.test(n))return toast('#f7a6b8','#ffe27a');
  if(/gainer|shake/.test(n))return glass('#e9d2b0','#f7ead6',straw);
  if(/cookies/.test(n))return sv('0 0 120 92',`${sh(60,84,46)}<g transform="translate(6 14) scale(1.1)">${P.cookie()}</g><g transform="translate(44 22) scale(1.05)">${P.cookie()}</g>`);
  if(/sardines/.test(n))return toast('#8aa0b8','#d8432f');
  if(/quesadilla/.test(n))return wrap();
  if(/mug cake/.test(n))return glass('#6b3a24','#8a4c2f',`<circle cx="60" cy="24" r="5" fill="#3b1d10"/>`);
  if(/tartine/.test(n))return toast(n.includes('miel')?'#f2b632':n.includes('jambon')?'#f7a6b8':'#b9772f',n.includes('miel')?'#f7a6b8':null);
  if(/wrap/.test(n))return wrap();
  if(/burger/.test(n))return burger();
  if(/bonbon|eau/.test(n))return bottleCandy();
  if(/lait/.test(n))return milkTreat(n.includes('amande')?P.sack('#a0673a','AMANDES'):bear(30,30,'#ff4d5e',1.4));
  if(/pâtes|pates/.test(n))return B('#f4c54e',n.includes('thon')?[['pates',10],['sauce',2],['thon',5]]:[['pates',10],['sauce',2],['boeuf',8],['courgette',3]],7);
  if(/chili/.test(n))return B('#f5f1e6',[['riz',20],['sauce',3],['boeuf',8],['lentille',14]],9);
  if(/pommes de terre|potatoes/.test(n))return B('#f0e2c0',[['pdt',8],['poulet',4],['vert',7]],11);
  if(/riz/.test(n))return B('#f5f1e6',[['riz',26],['poulet',5],['vert',5],['carotte',6]],13);
  return B('#f5f1e6',[['riz',20],['poulet',4]],2);
}
// ---------- avatar : il prend du muscle avec toi ----------
function avatar(p,lvl){ // p = progression 0..1
  const sw=34+p*26, aw=9+p*7, nk=9+p*4;
  return sv('0 0 200 200',`
  <circle cx="100" cy="104" r="88" fill="#000" opacity=".16"/>
  ${sh(100,190,56)}
  <path d="M${100-sw} 120c0-24 ${sw*.4}-38 ${sw} -38s${sw} 14 ${sw} 38v60H${100-sw}Z" fill="#ff5a4e"/>
  <path d="M100 82c${sw*.6} 0 ${sw} 14 ${sw} 38v60H100Z" fill="#000" opacity=".15"/>
  <path d="M${100-sw*.5} 112q${sw*.5} 14 ${sw} 0" stroke="#fff" stroke-width="3" fill="none" opacity=".5"/>
  <text x="100" y="158" text-anchor="middle" style="font:400 ${22+p*6}px Bungee;fill:#fff">${lvl}</text>
  <rect x="${100-sw-aw-2}" y="98" width="${aw*2}" height="66" rx="${aw}" fill="#f2b58f" transform="rotate(10 ${100-sw} 98)"/>
  <rect x="${100+sw-aw+2}" y="98" width="${aw*2}" height="66" rx="${aw}" fill="#e19c75" transform="rotate(-10 ${100+sw} 98)"/>
  <ellipse cx="${100-sw-2}" cy="${118}" rx="${aw*1.15}" ry="${aw*1.5}" fill="#f6c3a2" opacity="${p}"/>
  <rect x="${100-nk}" y="62" width="${nk*2}" height="24" fill="#e19c75"/>
  <circle cx="100" cy="46" r="27" fill="#f2b58f"/><path d="M100 19a27 27 0 0 1 0 54Z" fill="#000" opacity=".08"/>
  <path d="M73 42c0-18 12-26 27-26s27 8 27 24c-8-6-16-8-27-8s-19 3-27 10Z" fill="#2b1d14"/>
  <rect x="72" y="34" width="56" height="8" rx="4" fill="#3d6bff"/>
  <circle cx="90" cy="50" r="3.2" fill="#1b1b2f"/><circle cx="110" cy="50" r="3.2" fill="#1b1b2f"/>
  <path d="M90 60q10 8 20 0" stroke="#1b1b2f" stroke-width="3" fill="none" stroke-linecap="round"/>`);
}
function boss(){return sv('0 0 170 150',`${sh(85,142,62)}
  <rect x="20" y="70" width="130" height="66" rx="18" fill="#e9edf8"/><rect x="85" y="70" width="65" height="66" rx="18" fill="#000" opacity=".12"/>
  <rect x="44" y="84" width="82" height="34" rx="8" fill="#1b2150"/><text x="85" y="108" text-anchor="middle" style="font:400 20px Bungee;fill:#ff5a4e">??.?</text>
  <path d="M40 70l-10-30 26 18Z" fill="#ff5a4e"/><path d="M130 70l10-30-26 18Z" fill="#ff5a4e"/>
  <circle cx="60" cy="58" r="10" fill="#fff"/><circle cx="110" cy="58" r="10" fill="#fff"/><circle cx="62" cy="60" r="5" fill="#1b2150"/><circle cx="108" cy="60" r="5" fill="#1b2150"/>
  <path d="M46 44l24 8M124 44l-24 8" stroke="#1b2150" stroke-width="5" stroke-linecap="round"/>`)}
function glassIcon(full){return `<svg viewBox="0 0 30 38" aria-hidden="true"><path d="M3 2h24l-3 34H6Z" fill="#dfe6ff" opacity=".3"/>${full?'<path d="M5 10h20l-2.4 26H7.4Z" fill="#5fa8ff"/><path d="M15 10h10l-2.4 26H15Z" fill="#2f7be0"/>':''}<path d="M3 2h24l-3 34H6Z" fill="none" stroke="#aab1d8" stroke-width="2"/></svg>`}
function medal(c,inner){return sv('0 0 72 72',`<path d="M22 4h10l6 22H28ZM40 4h10l-6 22H34Z" fill="#3d6bff"/><circle cx="36" cy="44" r="24" fill="${c}"/><circle cx="36" cy="44" r="18" fill="none" stroke="#fff" stroke-width="2" opacity=".5"/><path d="M36 20a24 24 0 0 1 0 48Z" fill="#000" opacity=".12"/><g transform="translate(36 44)">${inner}</g>`)}
const ICON={
  fork:`<path d="M-8-12v8a4 4 0 0 0 4 4v12M-4-12v6M0-12v8a4 4 0 0 1-4 4M8-12c-4 2-4 10 0 12v12" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>`,
  fire:`<path d="M0-14c4 8 10 10 10 18a10 10 0 0 1-20 0c0-5 3-7 4-11 2 3 3 5 4 5 0-5 1-8 2-12Z" fill="#fff"/>`,
  star:`<path d="M0-13l4 9 10 1-8 6 3 10-9-6-9 6 3-10-8-6 10-1Z" fill="#fff"/>`,
  drop:`<path d="M0-14C6-5 10 0 10 5a10 10 0 0 1-20 0c0-5 4-10 10-19Z" fill="#fff"/>`,
  scale:`<rect x="-12" y="-10" width="24" height="20" rx="5" fill="#fff"/><rect x="-7" y="-6" width="14" height="6" rx="2" fill="#1b2150"/>`,
  arm:`<path d="M-12 10c0-10 4-14 8-16l-2-6 6-2 4 8c6 0 10 6 10 16Z" fill="#fff"/>`,
  crown:`<path d="M-13 8l-2-16 8 7 7-11 7 11 8-7-2 16Z" fill="#fff"/>`,
  cart:`<path d="M-14-10h5l4 16h16l3-11H-7" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="-3" cy="11" r="2.5" fill="#fff"/><circle cx="9" cy="11" r="2.5" fill="#fff"/>`
};
return {dish,PROD,avatar,boss,glassIcon,medal,ICON};
})();
