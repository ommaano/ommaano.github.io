(()=>{
const II={"globe": "<circle cx=\"12\" cy=\"12\" r=\"10\" /> <path d=\"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20\" /> <path d=\"M2 12h20\" />", "terminal": "<path d=\"M12 19h8\" /> <path d=\"m4 17 6-6-6-6\" />", "network": "<rect x=\"16\" y=\"16\" width=\"6\" height=\"6\" rx=\"1\" /> <rect x=\"2\" y=\"16\" width=\"6\" height=\"6\" rx=\"1\" /> <rect x=\"9\" y=\"2\" width=\"6\" height=\"6\" rx=\"1\" /> <path d=\"M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3\" /> <path d=\"M12 12V8\" />", "file-text": "<path d=\"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z\" /> <path d=\"M14 2v5a1 1 0 0 0 1 1h5\" /> <path d=\"M10 9H8\" /> <path d=\"M16 13H8\" /> <path d=\"M16 17H8\" />", "wifi": "<path d=\"M12 20h.01\" /> <path d=\"M2 8.82a15 15 0 0 1 20 0\" /> <path d=\"M5 12.859a10 10 0 0 1 14 0\" /> <path d=\"M8.5 16.429a5 5 0 0 1 7 0\" />", "battery-full": "<path d=\"M10 10v4\" /> <path d=\"M14 10v4\" /> <path d=\"M22 14v-4\" /> <path d=\"M6 10v4\" /> <rect x=\"2\" y=\"6\" width=\"16\" height=\"12\" rx=\"2\" />", "lock": "<rect width=\"18\" height=\"11\" x=\"3\" y=\"11\" rx=\"2\" ry=\"2\" /> <path d=\"M7 11V7a5 5 0 0 1 10 0v4\" />", "arrow-right": "<path d=\"M5 12h14\" /> <path d=\"m12 5 7 7-7 7\" />", "rotate-cw": "<path d=\"M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8\" /> <path d=\"M21 3v5h-5\" />", "x": "<path d=\"M18 6 6 18\" /> <path d=\"m6 6 12 12\" />", "chevron-left": "<path d=\"m15 18-6-6 6-6\" />", "chevron-right": "<path d=\"m9 18 6-6-6-6\" />", "search": "<path d=\"m21 21-4.34-4.34\" /> <circle cx=\"11\" cy=\"11\" r=\"8\" />", "folder": "<path d=\"M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z\" />", "volume-2": "<path d=\"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z\" /> <path d=\"M16 9a5 5 0 0 1 0 6\" /> <path d=\"M19.364 18.364a9 9 0 0 0 0-12.728\" />", "power": "<path d=\"M12 2v10\" /> <path d=\"M18.4 6.6a9 9 0 1 1-12.77.04\" />", "accessibility": "<path d=\"M13.76 17.5a5 5 0 0 0-6.88-6\" /> <path d=\"M18 19v-5.78a1 1 0 0 0-1.196-.98L13 13\" /> <path d=\"M4.24 14.5a5 5 0 0 0 6.88 6\" /> <path d=\"m5 8 2.527-2.527a1 1 0 0 1 1.091-.215l4.802 2a.5.5 0 0 1 .215.753L11.14 11.5\" /> <circle cx=\"16\" cy=\"4\" r=\"1\" fill=\"currentColor\" />", "user": "<path d=\"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2\" /> <circle cx=\"12\" cy=\"7\" r=\"4\" />", "minus": "<path d=\"M5 12h14\" />", "square": "<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\" />", "settings": "<path d=\"M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915\" /> <circle cx=\"12\" cy=\"12\" r=\"3\" />", "moon": "<path d=\"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401\" />", "sun": "<circle cx=\"12\" cy=\"12\" r=\"4\" /> <path d=\"M12 2v2\" /> <path d=\"M12 20v2\" /> <path d=\"m4.93 4.93 1.41 1.41\" /> <path d=\"m17.66 17.66 1.41 1.41\" /> <path d=\"M2 12h2\" /> <path d=\"M20 12h2\" /> <path d=\"m6.34 17.66-1.41 1.41\" /> <path d=\"m19.07 4.93-1.41 1.41\" />", "log-out": "<path d=\"m16 17 5-5-5-5\" /> <path d=\"M21 12H9\" /> <path d=\"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4\" />", "rotate-ccw": "<path d=\"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8\" /> <path d=\"M3 3v5h5\" />", "house": "<path d=\"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8\" /> <path d=\"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z\" />", "download": "<path d=\"M12 15V3\" /> <path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\" /> <path d=\"m7 10 5 5 5-5\" />", "hard-drive": "<path d=\"M10 16h.01\" /> <path d=\"M2.212 11.577a2 2 0 0 0-.212.896V18a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5.527a2 2 0 0 0-.212-.896L18.55 5.11A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z\" /> <path d=\"M21.946 12.013H2.054\" /> <path d=\"M6 16h.01\" />", "monitor": "<rect width=\"20\" height=\"14\" x=\"2\" y=\"3\" rx=\"2\" /> <line x1=\"8\" x2=\"16\" y1=\"21\" y2=\"21\" /> <line x1=\"12\" x2=\"12\" y1=\"17\" y2=\"21\" />", "file": "<path d=\"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z\" /> <path d=\"M14 2v5a1 1 0 0 0 1 1h5\" />", "folder-open": "<path d=\"m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2\" />", "notebook-pen": "<path d=\"M13.4 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7.4\" /> <path d=\"M2 6h4\" /> <path d=\"M2 10h4\" /> <path d=\"M2 14h4\" /> <path d=\"M2 18h4\" /> <path d=\"M21.378 5.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z\" />", "calendar": "<path d=\"M8 2v3\" /> <path d=\"M16 2v3\" /> <rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\" /> <path d=\"M3 9h18\" />", "plane": "<path d=\"M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2\" />", "refresh-cw": "<path d=\"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8\" /> <path d=\"M21 3v5h-5\" /> <path d=\"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16\" /> <path d=\"M8 16H3v5\" />", "arrow-up": "<path d=\"m5 12 7-7 7 7\" /> <path d=\"M12 19V5\" />", "arrow-left": "<path d=\"m12 19-7-7 7-7\" /> <path d=\"M19 12H5\" />", "lock-keyhole": "<circle cx=\"12\" cy=\"16\" r=\"1\" /> <rect x=\"3\" y=\"10\" width=\"18\" height=\"12\" rx=\"2\" /> <path d=\"M7 10V7a5 5 0 0 1 10 0v3\" />", "music": "<path d=\"M21 16V3a1 1 0 0 0-1.28-.96l-10 2.917a1 1 0 0 0-.72.96V19\" /> <circle cx=\"18\" cy=\"16\" r=\"3\" /> <circle cx=\"6\" cy=\"19\" r=\"3\" />", "play": "<path d=\"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z\" />", "pause": "<rect x=\"14\" y=\"3\" width=\"5\" height=\"18\" rx=\"1\" /> <rect x=\"5\" y=\"3\" width=\"5\" height=\"18\" rx=\"1\" />", "skip-back": "<path d=\"M17.971 4.285A2 2 0 0 1 21 6v12a2 2 0 0 1-3.029 1.715l-9.997-5.998a2 2 0 0 1-.003-3.432z\" /> <path d=\"M3 20V4\" />", "skip-forward": "<path d=\"M21 4v16\" /> <path d=\"M6.029 4.285A2 2 0 0 0 3 6v12a2 2 0 0 0 3.029 1.715l9.997-5.998a2 2 0 0 0 .003-3.432z\" />", "repeat": "<path d=\"m17 2 4 4-4 4\" /> <path d=\"M3 11v-1a4 4 0 0 1 4-4h14\" /> <path d=\"m7 22-4-4 4-4\" /> <path d=\"M21 13v1a4 4 0 0 1-4 4H3\" />", "shuffle": "<path d=\"m18 14 4 4-4 4\" /> <path d=\"m18 2 4 4-4 4\" /> <path d=\"M2 18h1.973a4 4 0 0 0 3.3-1.7l5.454-8.6a4 4 0 0 1 3.3-1.7H22\" /> <path d=\"M2 6h1.972a4 4 0 0 1 3.6 2.2\" /> <path d=\"M22 18h-6.041a4 4 0 0 1-3.3-1.8l-.359-.45\" />"};
const ic=(n,c='currentColor')=>`<svg viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${II[n]||''}</svg>`;
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const COARSE=matchMedia('(pointer: coarse)').matches;
const W=ms=>new Promise(r=>setTimeout(r,RM?Math.min(ms,60):ms));
const TZ='Africa/Johannesburg';
const now=()=>{const d=new Date();return[d.toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit',timeZone:TZ}),d.toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long',timeZone:TZ}),d.toLocaleDateString('en-GB',{day:'2-digit',month:'2-digit',year:'numeric',timeZone:TZ})];};
const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const MAIL=(window.__ct&&window.__ct.e)||'see the contact section';
const wallSvg=(()=>{let s='<svg viewBox="0 0 160 100" preserveAspectRatio="xMidYMid slice"><g stroke="#7896ff" stroke-width=".25" fill="none" opacity=".6">';const P=[[18,22],[44,14],[70,30],[96,18],[128,26],[150,12],[30,52],[60,62],[92,50],[120,64],[146,48],[20,84],[52,90],[86,80],[118,92],[148,82]];const E=[[0,1],[1,2],[2,3],[3,4],[4,5],[0,6],[6,7],[7,8],[2,8],[8,9],[9,10],[4,10],[6,11],[11,12],[12,13],[7,13],[13,14],[9,14],[14,15],[10,15]];E.forEach(([a,b])=>s+=`<line x1="${P[a][0]}" y1="${P[a][1]}" x2="${P[b][0]}" y2="${P[b][1]}"/>`);s+='</g>';P.forEach(([x,y],i)=>s+=`<circle cx="${x}" cy="${y}" r="${i%5?0.9:1.4}" fill="${i%3?'#7896ff':'#FBBF24'}"/>`);return s+'</svg>';})();

/* ---------- keyboard ---------- */
const KROWS=[
 [['esc',1,'escape'],['F1'],['F2'],['F3'],['F4'],['F5'],['F6'],['F7'],['F8'],['F9'],['F10'],['F11'],['F12'],['del',1,'delete']],
 [['`'],['1'],['2'],['3'],['4'],['5'],['6'],['7'],['8'],['9'],['0'],['-'],['='],['⌫',1.9,'backspace']],
 [['tab',1.5,'tab'],['q'],['w'],['e'],['r'],['t'],['y'],['u'],['i'],['o'],['p'],['['],[']'],['\\',1.4]],
 [['caps',1.8,'capslock'],['a'],['s'],['d'],['f'],['g'],['h'],['j'],['k'],['l'],[';'],["'"],['enter',2.1,'enter']],
 [['shift',2.35,'shift'],['z'],['x'],['c'],['v'],['b'],['n'],['m'],[','],['.'],['/'],['shift',2.85,'shift']],
 [['ctrl',1.3,'control'],['fn',1],['⊞',1,'meta'],['alt',1.2,'alt'],['',6.2,' '],['alt',1.2,'alt'],['ctrl',1.2,'control'],['◀',1,'arrowleft'],['▲▼',1,'arrowup'],['▶',1,'arrowright']]];
const heroSvg=(()=>{let rays='';const cx=1180,cy=330;for(let i=0;i<36;i++){const a0=i/36*Math.PI*2,a1=(i+.5)/36*Math.PI*2,R=2200;rays+=`<path d="M${cx} ${cy}L${cx+Math.cos(a0)*R} ${cy+Math.sin(a0)*R}L${cx+Math.cos(a1)*R} ${cy+Math.sin(a1)*R}Z" fill="${['#2448E8','#7C3AED','#E5484D'][i%3]}" opacity=".16"/>`;}
let city='';let x=0;const H=[260,180,320,220,380,150,290,240,340,200,420,170,300,260,360,190,280,230];let i=0;while(x<1600){const w=70+(i*37%60),h=H[i%H.length];city+=`<rect x="${x}" y="${1000-h}" width="${w}" height="${h}" fill="#0a0e22"/>`;for(let wy=1000-h+18;wy<985;wy+=26)for(let wx=x+10;wx<x+w-12;wx+=18)if((wx*7+wy*3+i)%5<2)city+=`<rect x="${wx}" y="${wy}" width="7" height="10" fill="#F5C66B" opacity=".55"/>`;x+=w+6;i++;}
return `<svg viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><radialGradient id="hsky" cx="74%" cy="33%" r="80%"><stop offset="0" stop-color="#3b2a8a"/><stop offset=".45" stop-color="#151a4a"/><stop offset="1" stop-color="#060818"/></radialGradient><pattern id="hdot" width="14" height="14" patternUnits="userSpaceOnUse"><circle cx="7" cy="7" r="2.2" fill="#fff" opacity=".07"/></pattern><radialGradient id="hglow" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#FFD27A" stop-opacity=".9"/><stop offset="1" stop-color="#FFD27A" stop-opacity="0"/></radialGradient><linearGradient id="hcape" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff5a5f"/><stop offset="1" stop-color="#9b1c22"/></linearGradient><linearGradient id="hsuit" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2f5bff"/><stop offset="1" stop-color="#16246e"/></linearGradient><linearGradient id="hsuit2" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8b5cf6"/><stop offset="1" stop-color="#4c1d95"/></linearGradient></defs>
<rect width="1600" height="1000" fill="url(#hsky)"/>${rays}<circle cx="${cx}" cy="${cy}" r="260" fill="url(#hglow)" opacity=".55"/><rect width="1600" height="1000" fill="url(#hdot)"/>${city}
<g class="hz-fly" transform="translate(800 190) rotate(-14) scale(.9)"><g stroke="#cfd8ff" stroke-width="3" opacity=".45" stroke-linecap="round"><line x1="-260" y1="-20" x2="-120" y2="-20"/><line x1="-300" y1="12" x2="-140" y2="12"/><line x1="-240" y1="44" x2="-130" y2="44"/></g>
<path d="M-30 -6 C-110 -40 -190 -10 -250 40 C-180 30 -120 40 -60 30Z" fill="url(#hcape)"/>
<path d="M-60 -14 L60 -18 L66 14 L-56 18Z" fill="url(#hsuit2)"/><path d="M-60 -10 L-150 -4" stroke="#4c1d95" stroke-width="26" stroke-linecap="round"/><path d="M-60 10 L-148 22" stroke="#3b1580" stroke-width="24" stroke-linecap="round"/>
<path d="M58 -12 L150 -26" stroke="#7c4ef0" stroke-width="20" stroke-linecap="round"/><circle cx="156" cy="-27" r="14" fill="#F59E0B"/><circle cx="156" cy="-27" r="26" fill="#FFD27A" opacity=".35"/><path d="M50 12 L110 34" stroke="#5b2bc4" stroke-width="18" stroke-linecap="round"/>
<circle cx="84" cy="-6" r="24" fill="#2a1460"/><path d="M66 -14 L104 -16 L102 -4 L68 -2Z" fill="#F59E0B"/></g>
<g class="hz-hero" transform="translate(1180 440)"><ellipse cx="0" cy="400" rx="190" ry="20" fill="#000" opacity=".35"/>
<path d="M-62 -40 C-150 40 -210 200 -250 360 C-150 330 -60 350 20 330 C10 200 -10 80 -20 -10Z" fill="url(#hcape)"/>
<path d="M-38 160 L-58 270 L-66 380" stroke="#16246e" stroke-width="44" stroke-linecap="round" fill="none"/><path d="M38 160 L64 270 L80 380" stroke="#1b2c86" stroke-width="44" stroke-linecap="round" fill="none"/>
<path d="M-72 380 L-40 380 M64 380 L104 382" stroke="#E5484D" stroke-width="30" stroke-linecap="round"/>
<path d="M-78 -46 L78 -46 L56 170 L-56 170Z" fill="url(#hsuit)"/><path d="M-56 150 L56 150 L58 172 L-58 172Z" fill="#F59E0B"/>
<path d="M-74 -36 L-118 52 L-52 128" stroke="#2448E8" stroke-width="34" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="M74 -36 L118 52 L52 128" stroke="#1d3bc4" stroke-width="34" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
<path d="M0 10 L44 34 L44 82 L0 106 L-44 82 L-44 34Z" fill="#F59E0B" stroke="#fff3cf" stroke-width="5"/><text x="0" y="72" text-anchor="middle" font-family="Segoe UI,system-ui,sans-serif" font-weight="800" font-size="34" fill="#16246e">OM</text>
<rect x="-20" y="-70" width="40" height="30" fill="#1a2a7a"/><circle cx="0" cy="-104" r="44" fill="#1d2f8c"/><path d="M-44 -114 L44 -114 L42 -92 L-42 -92Z" fill="#E5484D"/><path d="M-30 -108 L-8 -106 M8 -106 L30 -108" stroke="#fff" stroke-width="6" stroke-linecap="round"/>
<path d="M-80 -46 C-60 -64 60 -64 80 -46" stroke="#7896ff" stroke-width="4" fill="none" opacity=".7"/></g>
<g transform="translate(250 760) rotate(-8)" class="hz-pow"><path d="M0 -90 L28 -38 L88 -64 L62 -10 L120 8 L60 30 L84 88 L24 54 L0 110 L-22 52 L-86 84 L-58 26 L-118 4 L-60 -14 L-84 -70 L-26 -40Z" fill="#F59E0B" stroke="#0a0e22" stroke-width="8"/><text x="0" y="22" text-anchor="middle" font-family="Impact,Haettenschweiler,'Arial Black',sans-serif" font-size="58" fill="#E5484D" stroke="#0a0e22" stroke-width="4" paint-order="stroke">POW!</text></g>
</svg>`;})();

const kbHTML=()=>'<div class="deck3d" aria-hidden="true"><div class="deck"><div class="kb">'+KROWS.map((r,ri)=>'<div class="kr'+(ri?'':' fn')+'">'+r.map(([l,w=1,k])=>`<span class="ky" style="flex:${w}" data-k="${esc((k||l).toLowerCase())}">${l.length>1&&l.length<6&&!/^F\d/.test(l)&&!/[◀▶▲⊞]/.test(l)?'<small>'+l+'</small>':l}</span>`).join('')+'</div>').join('')+'</div><div class="pad"></div><div class="front"></div></div></div>';

/* ---------- file system ---------- */
const TXT={
about:`Omphile Molefe Maano
IT support · Johannesburg

Two years of hands-on IT support at a label printing company
in Krugersdorp: Windows workstations, the office network and
the printers. Now studying for CompTIA A+ and Network+, and
working towards network engineering.`,
skills:`From work        Windows workstations, hardware faults, LAN connectivity,
                 printers and drivers, backups, IT asset records
Studying         CompTIA A+, CompTIA Network+
Certified        CIW Web Foundation, CIW Web Design, CIW E-Commerce,
                 NQF 5 IT / System Development
Hobby projects   HTML, CSS, JavaScript, React, SQL, Supabase`,
projects:`WinLog            Daily wins tracker with a coaching note from the Claude API.
                  React, Supabase, Claude API, Recharts · 2025
                  github.com/ommaanotech-sys/winlog
React To-Do App   A task list I built to learn React hooks · 2025
Movie Store App   Group project on a SQL database · 2021`,
certs:`Studying   CompTIA A+
Studying   CompTIA Network+
2022       National Certificate: IT / System Development, NQF 5 (CTU Training Solutions)
2021       CIW Web Design Specialist
2020       CIW Web Foundation Associate
2020       CIW E-Commerce Specialist`,
contact:`Email    ${MAIL}
Phone    ${window.__ct.d}
GitHub   github.com/ommaanotech-sys`,
experience:`Mar 2022 – Jun 2024 · Krugersdorp
IT Support Assistant / Digital Printer Operator — Justagz and Labels

- Set up Windows workstations, installed software and connected peripherals.
- Kept the LAN connected for production workstations and shared resources.
- Diagnosed and fixed hardware, software and connection problems for staff.
- Installed, configured and troubleshot printers and their drivers.
- Ran the Roland large-format printers in production.
- Ran routine backups and data integrity checks.
- Kept the IT asset inventory up to date.`,
notes:`Network+ study notes

/24  255.255.255.0    256 addresses, 254 hosts
/26  255.255.255.192   64 addresses,  62 hosts
Private: 10.0.0.0/8 · 172.16.0.0/12 · 192.168.0.0/16
169.254.x.x  = no DHCP lease (APIPA)
DHCP = Discover, Offer, Request, Acknowledge

(This is a real Notepad. Type away: changes stay until you leave the page.)`};
const F=(text)=>({t:'f',text});
const D=(c={})=>({t:'d',c});
const ROOT=D({
 'Program Files':D({'Microsoft Office':D()}),
 'Users':D({
  'omphile':D({
   'Desktop':D({'notes.txt':F(TXT.notes),'Portfolio.url':{t:'f',app:'web',size:112}}),
   'Documents':D({'about.txt':F(TXT.about),'skills.txt':F(TXT.skills),'projects.txt':F(TXT.projects),'experience.txt':F(TXT.experience),'certifications.txt':F(TXT.certs),'contact.txt':F(TXT.contact),'Resume.pdf':{t:'f',app:'cv',size:184320}}),
   'Downloads':D({'winlog-main.zip':{t:'f',app:'zip',size:2411724}}),
   'Pictures':D(),'Music':D({'01 Night Drive.mp3':{t:'f',app:'music',track:0,size:6144000},'02 Server Room.mp3':{t:'f',app:'music',track:1,size:7340032},'03 Boot Sequence.mp3':{t:'f',app:'music',track:2,size:5767168},'04 Kerb Runner.mp3':{t:'f',app:'music',track:3,size:6291456}}),'Videos':D()}),
  'Public':D()}),
 'Windows':D({'System32':D({'drivers':D({'etc':D({'hosts':F(`# This is a sample HOSTS file used by TCP/IP for Windows.
#
127.0.0.1       localhost
192.168.1.1     gw-01
192.168.1.10    srv-01
192.168.1.124   ws-24`)})})})})});
const HOME=['Users','omphile'];
const nodeAt=p=>{let n=ROOT;for(const s of p){if(!n||n.t!=='d')return null;const k=Object.keys(n.c).find(x=>x.toLowerCase()===s.toLowerCase());if(!k)return null;n=n.c[k];}return n;};
const realPath=p=>{let n=ROOT,out=[];for(const s of p){const k=Object.keys(n.c).find(x=>x.toLowerCase()===s.toLowerCase());out.push(k);n=n.c[k];}return out;};
const resolve=(cwd,arg)=>{arg=(arg||'').replace(/\//g,'\\').replace(/^"|"$/g,'');let base=[...cwd];
 if(/^[a-z]:/i.test(arg)){if(!/^c:/i.test(arg))return{node:null,path:[arg]};arg=arg.slice(2);base=[];}
 if(arg.startsWith('\\')){base=[];}
 for(const s of arg.split('\\')){if(!s||s==='.')continue;if(s==='..'){base.pop();continue;}base.push(s);}
 const n=nodeAt(base);return n?{node:n,path:realPath(base)}:{node:null,path:base};};
const sizeOf=n=>n.t==='f'?(n.text!=null?new Blob([n.text]).size:n.size||0):0;
const pstr=p=>'C:\\'+p.join('\\');
const typeOf=(name,n)=>n.t==='d'?'File folder':/\.txt$/i.test(name)?'Text Document':/\.pdf$/i.test(name)?'PDF Document':/\.url$/i.test(name)?'Internet Shortcut':/\.zip$/i.test(name)?'Compressed (zipped) Folder':/\.exe$/i.test(name)?'Application':/\.mp3$/i.test(name)?'MP3 audio file':'File';
const fmtN=n=>n.toLocaleString('en-US');
const kb=n=>n?fmtN(Math.max(1,Math.ceil(n/1024)))+' KB':'';

/* ---------- apps ---------- */
const APPS=[
 {id:'web',name:'Portfolio',icon:'globe',c:'#2448E8',kw:'browser web site edge internet'},
 {id:'term',name:'Terminal',icon:'terminal',c:'#2A2F3A',kw:'command prompt cmd shell console'},
 {id:'files',name:'File Explorer',icon:'folder',c:'#2A2F3A',kw:'explorer files documents folder'},
 {id:'note',name:'Notepad',icon:'notebook-pen',c:'#2A2F3A',kw:'text editor notes'},
 {id:'music',name:'Media Player',icon:'music',c:'#2A2F3A',kw:'music audio songs play player media sound'},
 {id:'lan',name:'LAN map',icon:'network',c:'#2A2F3A',kw:'network topology rack switch router'},
 {id:'cv',name:'Résumé',icon:'file-text',c:'#2A2F3A',kw:'cv resume experience record'},
 {id:'set',name:'Settings',icon:'settings',c:'#2A2F3A',kw:'dark mode theme wifi airplane quick settings'}];

const ctl=`<b class="wc"><button type="button" data-c="min" aria-label="Minimise">${ic('minus')}</button><button type="button" data-c="max" aria-label="Maximise">${ic('square')}</button><button type="button" data-c="close" aria-label="Close">${ic('x')}</button></b>`;
const win=(id,title,icon,body,cls='')=>`<section class="win ${cls}" data-w="${id}" aria-label="${title}"><div class="wt"><span class="wtt">${icon}<em>${title}</em></span>${ctl}</div>${body}</section>`;

let ov=null,busy=false;
function start(opts){
 if(ov)return;document.documentElement.classList.add('intro-on');
 const vp=document.querySelector('meta[name=viewport]');if(vp&&COARSE){vp.dataset.orig=vp.content;vp.content='width=device-width,initial-scale=1,maximum-scale=1';}
 ov=document.createElement('div');ov.className='ix';ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');ov.setAttribute('aria-label','Laptop intro: sign in and open the portfolio');
 const [t,dt,ds]=now();
 const PORT=false;
 ov.innerHTML=`<div class="ix-stage"><div class="room" aria-hidden="true"><div class="room-img"></div><div class="room-sun"></div></div><div class="tv" role="group" aria-label="Wall TV"><div class="tv-scr" role="button" tabindex="0" aria-label="Play or pause the TV"><video class="tv-v" src="img/rack.mp4" poster="img/rack.jpg" muted loop playsinline preload="none"></video><canvas class="tv-c" width="640" height="360" hidden></canvas><div class="tv-off"></div><div class="tv-osd"></div><div class="tv-glare"></div></div><div class="tv-bar"><button type="button" data-tv="pow" aria-label="TV power">${ic('power')}</button><button type="button" data-tv="prev" aria-label="Previous channel">${ic('chevron-left')}</button><span class="tv-ch">CH 1</span><button type="button" data-tv="next" aria-label="Next channel">${ic('chevron-right')}</button><button type="button" data-tv="play" aria-label="Pause">${ic('pause')}</button></div><i class="tv-led"></i></div><div class="lap"><div class="lid"><div class="scr">
<div class="wall"><div class="wall-bg"></div><img class="wall-img" src="img/wall.jpg" alt="" decoding="async"></div>
<div class="v lk on" data-v="lock" tabindex="0" role="button" aria-label="Unlock the laptop"><div class="lk-dim" aria-hidden="true"></div><div class="lk-top"><div class="tm">${t}</div><div class="dt">${dt}</div></div><div class="pr">Click or press any key to unlock</div><div class="lk-sys">${ic('wifi')}${ic('battery-full')}</div></div>
<div class="v lg" data-v="login"><div class="lg-box"><div class="av">OM</div><div class="lg-n">Omphile Maano</div>
<div class="pw"><input class="pwi" type="password" placeholder="Password" aria-label="Password" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" enterkeyhint="go"><button type="button" class="si" aria-label="Sign in">${ic('arrow-right')}</button></div>
<div class="lg-busy" hidden><div class="spin"></div><span>Welcome</span></div>
<div class="lg-err" role="alert" hidden><p>The password is incorrect. Try again.</p><button type="button" class="ok">OK</button></div>
<button type="button" class="lg-forgot">I forgot my password</button><div class="lg-hint" aria-live="polite"></div></div>
<div class="lg-users"><span class="on"><i>OM</i>Omphile Maano</span><span><i>${ic('user')}</i>Other user</span></div>
<div class="lk-sys">${ic('wifi')}${ic('accessibility')}${ic('power')}</div></div>
<div class="v bt" data-v="boot"><div class="spin"></div><span class="bt-t">Restarting</span></div>
<div class="v off" data-v="off" tabindex="0" aria-label="Screen is asleep. Press any key to wake it"></div>
<div class="v dsk" data-v="desk">
 <div class="dk-icons">
  <button type="button" class="di" data-a="web" style="--c:#2448E8"><i>${ic('globe')}</i>Portfolio</button>
  <button type="button" class="di" data-a="term" style="--c:#2A2F3A"><i>${ic('terminal')}</i>Terminal</button>
  <button type="button" class="di" data-a="files" style="--c:#2A2F3A"><i>${ic('folder')}</i>File Explorer</button>
  <button type="button" class="di" data-a="lan" style="--c:#2A2F3A"><i>${ic('network')}</i>LAN map</button>
  <button type="button" class="di" data-a="cv" style="--c:#2A2F3A"><i>${ic('file-text')}</i>Résumé</button>
  <button type="button" class="di" data-a="notes" style="--c:#2A2F3A"><i>${ic('notebook-pen')}</i>notes.txt</button>
  <button type="button" class="di" data-a="music" style="--c:#2A2F3A"><i>${ic('music')}</i>Music</button>
 </div>
 <div class="toast" role="status"><b>Connected to OM-LAN</b><span>192.168.1.124, gateway 192.168.1.1</span></div>
 ${win('term','Command Prompt',ic('terminal'),`<div class="cmd" tabindex="-1"><div class="out"></div><div class="ln"><span class="pp"></span><input class="ci" aria-label="Command" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false"></div></div>`,'tm2')}
 ${win('web','Omphile Maano — Portfolio',ic('globe','#7896ff'),`<div class="ub"><button type="button" data-b="back" aria-label="Back">${ic('arrow-left')}</button><button type="button" data-b="fwd" aria-label="Forward">${ic('chevron-right')}</button><button type="button" data-b="ref" aria-label="Refresh">${ic('rotate-cw')}</button><button type="button" data-b="home" aria-label="Home">${ic('house')}</button><label class="url">${ic('lock','#8f95a5')}<input class="ua" aria-label="Address bar" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" enterkeyhint="go"></label></div><div class="pb"></div>
  <div class="pg" data-p="blank">
   <div class="bc" role="button" tabindex="0" aria-label="Open the full site"><div class="bc-sc"><div class="bc-doc" aria-hidden="true"></div></div><span class="bc-cta">Click the page to open the full site ↗</span></div>
   <div class="er"><div><h4>Hmm… can't reach this page</h4><p class="er-u"></p><p>This laptop sits on a private LAN that only serves one website.</p><button type="button" class="er-go">Go to ommano.vercel.app</button></div></div>
   <div class="nt"><div class="nt-s">${ic('search')}<span>Type a web address above</span></div></div>
  </div>`,'br')}
 ${win('files','File Explorer',ic('folder','#F59E0B'),`<div class="xbar"><button type="button" data-x="back" aria-label="Back">${ic('arrow-left')}</button><button type="button" data-x="up" aria-label="Up one level">${ic('arrow-up')}</button><div class="xcr"></div></div><div class="xb"><nav class="xs"><button type="button" data-xp="Users\\omphile">${ic('house')}Home</button><button type="button" data-xp="Users\\omphile\\Desktop">${ic('monitor')}Desktop</button><button type="button" data-xp="Users\\omphile\\Documents">${ic('file-text')}Documents</button><button type="button" data-xp="Users\\omphile\\Downloads">${ic('download')}Downloads</button><button type="button" data-xp="">${ic('hard-drive')}Local Disk (C:)</button></nav><div class="xm"><div class="xh"><span>Name</span><span>Date modified</span><span>Type</span><span>Size</span></div><div class="xl" role="list"></div></div></div><div class="xst"></div>`,'ex')}
 ${win('music','Media Player',ic('music','#f472b6'),`<div class="mp"><div class="mp-l"><div class="mp-art"><canvas class="mp-vis" width="480" height="300"></canvas><div class="mp-cov"><b>OM</b><span>Beats</span></div></div><div class="mp-meta"><b class="mp-t">Night Drive</b><span class="mp-a">OM Beats · Synthwave</span></div><div class="mp-seek"><span class="mp-c">0:00</span><input type="range" class="mp-s" min="0" max="1000" value="0" aria-label="Seek"><span class="mp-d">0:00</span></div><div class="mp-ctl"><button type="button" data-m="shuf" aria-label="Shuffle">${ic('shuffle')}</button><button type="button" data-m="prev" aria-label="Previous">${ic('skip-back')}</button><button type="button" data-m="play" class="mp-pp" aria-label="Play">${ic('play')}</button><button type="button" data-m="next" aria-label="Next">${ic('skip-forward')}</button><button type="button" data-m="loop" aria-label="Repeat">${ic('repeat')}</button></div><label class="mp-vol">${ic('volume-2')}<input type="range" min="0" max="100" value="60" aria-label="Volume"></label></div><ol class="mp-list"></ol></div>`,'mpw')}
 ${win('note','Notepad',ic('notebook-pen','#0EA5E9'),`<div class="npm"><span>File</span><span>Edit</span><span>View</span></div><textarea class="npt" spellcheck="false" aria-label="Notepad text"></textarea><div class="nps"><span class="nps-l">Ln 1, Col 1</span><span>UTF-8</span><span>Windows (CRLF)</span></div>`,'np')}
 <div class="sm" hidden><label class="sm-s">${ic('search')}<input class="sm-in" placeholder="Search for apps, settings and documents" autocomplete="off" spellcheck="false" aria-label="Search"></label>
  <div class="sm-main"><div class="sm-h"><b>Pinned</b></div><div class="sm-g">${APPS.map(a=>`<button type="button" data-app="${a.id}"><i style="--c:${a.c}">${ic(a.icon)}</i><span>${a.name}</span></button>`).join('')}</div>
  <div class="sm-h"><b>Recommended</b></div><div class="sm-r"><button type="button" data-open="Users\\omphile\\Documents\\Resume.pdf">${ic('file-text','#E5484D')}<span>Resume.pdf<small>Documents</small></span></button><button type="button" data-open="Users\\omphile\\Desktop\\notes.txt">${ic('notebook-pen','#0EA5E9')}<span>notes.txt<small>Desktop</small></span></button><button type="button" data-open="Users\\omphile\\Documents\\projects.txt">${ic('file','#cfd3de')}<span>projects.txt<small>Documents</small></span></button><button type="button" data-open="Users\\omphile\\Documents\\certifications.txt">${ic('file','#cfd3de')}<span>certifications.txt<small>Documents</small></span></button></div></div>
  <div class="sm-res" hidden></div>
  <div class="sm-f"><span class="sm-u"><i>OM</i>Omphile Maano</span><button type="button" class="sm-pw" aria-label="Power">${ic('power')}</button>
   <div class="pm" hidden><button type="button" data-pw="lock">${ic('lock')}Lock</button><button type="button" data-pw="signout">${ic('log-out')}Sign out</button><button type="button" data-pw="sleep">${ic('moon')}Sleep</button><button type="button" data-pw="restart">${ic('rotate-ccw')}Restart</button><button type="button" data-pw="shutdown">${ic('power')}Shut down</button></div></div></div>
 <div class="qs" hidden><div class="qs-t"><button type="button" data-q="net" class="on">${ic('network')}<span>OM-LAN</span><small>Connected</small></button><button type="button" data-q="dark">${ic('moon')}<span>Dark mode</span><small></small></button><button type="button" data-q="air">${ic('plane')}<span>Airplane mode</span><small>Off</small></button></div><label class="qs-v">${ic('volume-2')}<input type="range" min="0" max="100" value="60" aria-label="Volume"></label><div class="qs-b">${ic('battery-full')}<span>100%</span><button type="button" data-app="set2" aria-label="All settings">${ic('settings')}</button></div></div>
 <div class="cal" hidden><b class="cal-d"></b><div class="cal-m"></div><div class="cal-g"></div></div>
 <div class="ctx" hidden><button type="button" data-cx="refresh">${ic('refresh-cw')}Refresh</button><button type="button" data-cx="term">${ic('terminal')}Open in Terminal</button><button type="button" data-cx="files">${ic('folder')}Open File Explorer</button><button type="button" data-cx="note">${ic('notebook-pen')}New text document</button><button type="button" data-cx="dark">${ic('moon')}Toggle dark mode</button></div>
 <div class="tb"><span class="tb-c"><button type="button" class="st" aria-label="Start"><i></i><i></i><i></i><i></i></button><button type="button" class="srch" aria-label="Search">${ic('search')}<span>Search</span></button><button type="button" class="pin" data-p="files" aria-label="File Explorer">${ic('folder','#F59E0B')}</button><button type="button" class="pin" data-p="web" aria-label="Browser">${ic('globe','#7896ff')}</button><button type="button" class="pin" data-p="term" aria-label="Terminal">${ic('terminal','#cfd3de')}</button><button type="button" class="pin dyn" data-p="note" aria-label="Notepad">${ic('notebook-pen','#0EA5E9')}</button><button type="button" class="pin dyn" data-p="music" aria-label="Media Player">${ic('music','#f472b6')}</button></span><button type="button" class="sys" aria-label="Quick settings"><span class="net-i">${ic('wifi')}</span>${ic('volume-2')}${ic('battery-full')}</button><button type="button" class="ckd" aria-label="Clock and calendar"><span class="ck">${t}</span><span class="dd">${ds}</span></button></div>
</div>
</div>
<div class="desk" aria-hidden="true"></div>
<div class="note" role="note" aria-label="Sticky note: PC login password is maano2026"><small>PC login</small><b>maano2026</b><em>(yes, I know. I'm IT.)</em></div>
<div class="mug" aria-hidden="true"><b></b><i></i><i></i><i></i></div>
</div>${kbHTML()}
</div></div>
<button type="button" class="ix-skip">Skip intro →</button><div class="ix-hint">Click the laptop screen or press any key to wake it</div>`;
 document.body.appendChild(ov);
 const $=s=>ov.querySelector(s),$$=s=>[...ov.querySelectorAll(s)];
 const view=n=>{$$('.v').forEach(v=>v.classList.toggle('on',v.dataset.v===n));if(ov&&ov._onView)ov._onView(n);};
 const hint=t=>{const h=$('.ix-hint');h.textContent=t;h.style.opacity=t?1:0;};
 const tick=setInterval(()=>{if(!ov)return;const [t,,ds]=now();$$('.tm,.ck').forEach(e=>e.textContent=t);$('.dd').textContent=ds;},5000);
 let stage='lock',airplane=false,welcomed=false;

 /* ---- photoreal scene: Blender render with live overlays mapped onto it ---- */
 const RQ={"desk":{"w":3840,"h":2160,"screen":[[0.37189,0.45043],[0.62811,0.45043],[0.62252,0.72718],[0.37748,0.72718]],"tv":[[0.02468,0.02658],[0.40493,0.02658],[0.41581,0.40512],[0.07906,0.40512]],"note":[[0.71168,0.88919],[0.79046,0.90016],[0.80904,0.98756],[0.72187,0.97419]],"pad":[[0.43731,0.85007],[0.56269,0.85007],[0.56929,0.93276],[0.43071,0.93276]],"keys":[{"k":"escape","q":[[0.3815,0.75645],[0.3969,0.75645],[0.39601,0.7624],[0.38048,0.7624]]},{"k":"f1","q":[[0.39854,0.75645],[0.41395,0.75645],[0.41321,0.7624],[0.39767,0.7624]]},{"k":"f2","q":[[0.41559,0.75645],[0.43099,0.75645],[0.4304,0.7624],[0.41486,0.7624]]},{"k":"f3","q":[[0.43264,0.75645],[0.44804,0.75645],[0.44759,0.7624],[0.43206,0.7624]]},{"k":"f4","q":[[0.44968,0.75645],[0.46509,0.75645],[0.46479,0.7624],[0.44925,0.7624]]},{"k":"f5","q":[[0.46673,0.75645],[0.48213,0.75645],[0.48198,0.7624],[0.46644,0.7624]]},{"k":"f6","q":[[0.48378,0.75645],[0.49918,0.75645],[0.49917,0.7624],[0.48364,0.7624]]},{"k":"f7","q":[[0.50082,0.75645],[0.51623,0.75645],[0.51636,0.7624],[0.50083,0.7624]]},{"k":"f8","q":[[0.51787,0.75645],[0.53327,0.75645],[0.53356,0.7624],[0.51802,0.7624]]},{"k":"f9","q":[[0.53492,0.75645],[0.55032,0.75645],[0.55075,0.7624],[0.53521,0.7624]]},{"k":"f10","q":[[0.55196,0.75645],[0.56736,0.75645],[0.56794,0.7624],[0.55241,0.7624]]},{"k":"f11","q":[[0.56901,0.75645],[0.58441,0.75645],[0.58514,0.7624],[0.5696,0.7624]]},{"k":"f12","q":[[0.58605,0.75645],[0.60146,0.75645],[0.60233,0.7624],[0.58679,0.7624]]},{"k":"delete","q":[[0.6031,0.75645],[0.6185,0.75645],[0.61952,0.7624],[0.60399,0.7624]]},{"k":"`","q":[[0.38023,0.76384],[0.39486,0.76384],[0.39291,0.7768],[0.37801,0.7768]]},{"k":"1","q":[[0.39652,0.76384],[0.41115,0.76384],[0.4095,0.7768],[0.3946,0.7768]]},{"k":"2","q":[[0.41281,0.76384],[0.42744,0.76384],[0.42609,0.7768],[0.41119,0.7768]]},{"k":"3","q":[[0.4291,0.76384],[0.44372,0.76384],[0.44268,0.7768],[0.42778,0.7768]]},{"k":"4","q":[[0.44538,0.76384],[0.46001,0.76384],[0.45927,0.7768],[0.44437,0.7768]]},{"k":"5","q":[[0.46167,0.76384],[0.4763,0.76384],[0.47586,0.7768],[0.46096,0.7768]]},{"k":"6","q":[[0.47796,0.76384],[0.49259,0.76384],[0.49245,0.7768],[0.47755,0.7768]]},{"k":"7","q":[[0.49425,0.76384],[0.50887,0.76384],[0.50904,0.7768],[0.49414,0.7768]]},{"k":"8","q":[[0.51054,0.76384],[0.52516,0.76384],[0.52563,0.7768],[0.51073,0.7768]]},{"k":"9","q":[[0.52682,0.76384],[0.54145,0.76384],[0.54222,0.7768],[0.52732,0.7768]]},{"k":"0","q":[[0.54311,0.76384],[0.55774,0.76384],[0.55881,0.7768],[0.54391,0.7768]]},{"k":"-","q":[[0.5594,0.76384],[0.57403,0.76384],[0.5754,0.7768],[0.5605,0.7768]]},{"k":"=","q":[[0.57569,0.76384],[0.59032,0.76384],[0.59199,0.7768],[0.57709,0.7768]]},{"k":"backspace","q":[[0.59198,0.76384],[0.61977,0.76384],[0.62199,0.7768],[0.59368,0.7768]]},{"k":"tab","q":[[0.37776,0.77831],[0.40015,0.77831],[0.39826,0.79182],[0.37544,0.79182]]},{"k":"q","q":[[0.40185,0.77831],[0.41677,0.77831],[0.4152,0.79182],[0.39999,0.79182]]},{"k":"w","q":[[0.41847,0.77831],[0.4334,0.77831],[0.43214,0.79182],[0.41693,0.79182]]},{"k":"e","q":[[0.43509,0.77831],[0.45002,0.77831],[0.44908,0.79182],[0.43387,0.79182]]},{"k":"r","q":[[0.45172,0.77831],[0.46665,0.77831],[0.46602,0.79182],[0.45081,0.79182]]},{"k":"t","q":[[0.46834,0.77831],[0.48327,0.77831],[0.48296,0.79182],[0.46775,0.79182]]},{"k":"y","q":[[0.48497,0.77831],[0.4999,0.77831],[0.4999,0.79182],[0.48468,0.79182]]},{"k":"u","q":[[0.50159,0.77831],[0.51652,0.77831],[0.51684,0.79182],[0.50162,0.79182]]},{"k":"i","q":[[0.51822,0.77831],[0.53315,0.77831],[0.53378,0.79182],[0.51856,0.79182]]},{"k":"o","q":[[0.53484,0.77831],[0.54977,0.77831],[0.55071,0.79182],[0.5355,0.79182]]},{"k":"p","q":[[0.55147,0.77831],[0.5664,0.77831],[0.56766,0.79182],[0.55244,0.79182]]},{"k":"[","q":[[0.56809,0.77831],[0.58302,0.77831],[0.58459,0.79182],[0.56938,0.79182]]},{"k":"]","q":[[0.58472,0.77831],[0.59965,0.77831],[0.60153,0.79182],[0.58632,0.79182]]},{"k":"\\","q":[[0.60134,0.77831],[0.62225,0.77831],[0.62456,0.79182],[0.60326,0.79182]]},{"k":"capslock","q":[[0.37517,0.79339],[0.40282,0.79339],[0.40095,0.80748],[0.37276,0.80748]]},{"k":"a","q":[[0.40455,0.79339],[0.41992,0.79339],[0.41837,0.80748],[0.40271,0.80748]]},{"k":"s","q":[[0.42165,0.79339],[0.43701,0.79339],[0.43579,0.80748],[0.42013,0.80748]]},{"k":"d","q":[[0.43874,0.79339],[0.4541,0.79339],[0.45321,0.80748],[0.43756,0.80748]]},{"k":"f","q":[[0.45583,0.79339],[0.47119,0.79339],[0.47064,0.80748],[0.45498,0.80748]]},{"k":"g","q":[[0.47292,0.79339],[0.48828,0.79339],[0.48806,0.80748],[0.4724,0.80748]]},{"k":"h","q":[[0.49001,0.79339],[0.50538,0.79339],[0.50548,0.80748],[0.48982,0.80748]]},{"k":"j","q":[[0.50711,0.79339],[0.52247,0.79339],[0.5229,0.80748],[0.50724,0.80748]]},{"k":"k","q":[[0.5242,0.79339],[0.53956,0.79339],[0.54033,0.80748],[0.52467,0.80748]]},{"k":"l","q":[[0.54129,0.79339],[0.55665,0.79339],[0.55775,0.80748],[0.54209,0.80748]]},{"k":";","q":[[0.55838,0.79339],[0.57374,0.79339],[0.57517,0.80748],[0.55951,0.80748]]},{"k":"'","q":[[0.57548,0.79339],[0.59084,0.79339],[0.59259,0.80748],[0.57693,0.80748]]},{"k":"enter","q":[[0.59257,0.79339],[0.62483,0.79339],[0.62724,0.80748],[0.59436,0.80748]]},{"k":"shift","q":[[0.37248,0.80912],[0.4089,0.80912],[0.4071,0.82383],[0.36996,0.82383]]},{"k":"z","q":[[0.41067,0.80912],[0.42617,0.80912],[0.42471,0.82383],[0.40891,0.82383]]},{"k":"x","q":[[0.42794,0.80912],[0.44344,0.80912],[0.44232,0.82383],[0.42652,0.82383]]},{"k":"c","q":[[0.44521,0.80912],[0.46071,0.80912],[0.45993,0.82383],[0.44412,0.82383]]},{"k":"v","q":[[0.46248,0.80912],[0.47797,0.80912],[0.47754,0.82383],[0.46173,0.82383]]},{"k":"b","q":[[0.47974,0.80912],[0.49524,0.80912],[0.49515,0.82383],[0.47934,0.82383]]},{"k":"n","q":[[0.49701,0.80912],[0.51251,0.80912],[0.51276,0.82383],[0.49695,0.82383]]},{"k":"m","q":[[0.51428,0.80912],[0.52978,0.80912],[0.53036,0.82383],[0.51456,0.82383]]},{"k":",","q":[[0.53154,0.80912],[0.54704,0.80912],[0.54797,0.82383],[0.53217,0.82383]]},{"k":".","q":[[0.54881,0.80912],[0.56431,0.80912],[0.56558,0.82383],[0.54978,0.82383]]},{"k":"/","q":[[0.56608,0.80912],[0.58158,0.80912],[0.58319,0.82383],[0.56738,0.82383]]},{"k":"shift","q":[[0.58335,0.80912],[0.62752,0.80912],[0.63004,0.82383],[0.58499,0.82383]]},{"k":"control","q":[[0.36967,0.82554],[0.3894,0.82554],[0.38717,0.84092],[0.36704,0.84092]]},{"k":"fn","q":[[0.39121,0.82554],[0.40639,0.82554],[0.4045,0.84092],[0.38901,0.84092]]},{"k":"meta","q":[[0.4082,0.82554],[0.42338,0.82554],[0.42183,0.84092],[0.40634,0.84092]]},{"k":"alt","q":[[0.42518,0.82554],[0.4434,0.82554],[0.44226,0.84092],[0.42368,0.84092]]},{"k":" ","q":[[0.44521,0.82554],[0.53932,0.82554],[0.54012,0.84092],[0.4441,0.84092]]},{"k":"alt","q":[[0.54113,0.82554],[0.55934,0.82554],[0.56054,0.84092],[0.54196,0.84092]]},{"k":"control","q":[[0.56115,0.82554],[0.57937,0.82554],[0.58097,0.84092],[0.56239,0.84092]]},{"k":"arrowleft","q":[[0.58118,0.82554],[0.59636,0.82554],[0.5983,0.84092],[0.58281,0.84092]]},{"k":"arrowup","q":[[0.59816,0.82554],[0.61334,0.82554],[0.61563,0.84092],[0.60015,0.84092]]},{"k":"arrowright","q":[[0.61515,0.82554],[0.63033,0.82554],[0.63296,0.84092],[0.61748,0.84092]]}],"mug":[0.17103,0.6944]},"phone":{"w":1440,"h":2560,"screen":[[0.28782,0.44094],[0.71218,0.44094],[0.68285,0.57561],[0.31715,0.57561]],"tv":[[-0.03302,0.2868],[0.3934,0.2868],[0.41437,0.42667],[0.07187,0.42667]],"note":[[0.86584,0.68776],[1.01024,0.69806],[1.12447,0.79393],[0.93825,0.77744]],"pad":[[0.39323,0.66251],[0.60677,0.66251],[0.63475,0.74605],[0.36525,0.74605]],"keys":[{"k":"escape","q":[[0.32262,0.59027],[0.34568,0.59027],[0.34311,0.59436],[0.31968,0.59436]]},{"k":"f1","q":[[0.34813,0.59027],[0.37119,0.59027],[0.36905,0.59436],[0.34562,0.59436]]},{"k":"f2","q":[[0.37365,0.59027],[0.39671,0.59027],[0.39499,0.59436],[0.37155,0.59436]]},{"k":"f3","q":[[0.39917,0.59027],[0.42222,0.59027],[0.42093,0.59436],[0.39749,0.59436]]},{"k":"f4","q":[[0.42468,0.59027],[0.44774,0.59027],[0.44687,0.59436],[0.42343,0.59436]]},{"k":"f5","q":[[0.4502,0.59027],[0.47325,0.59027],[0.47281,0.59436],[0.44937,0.59436]]},{"k":"f6","q":[[0.47571,0.59027],[0.49877,0.59027],[0.49875,0.59436],[0.47531,0.59436]]},{"k":"f7","q":[[0.50123,0.59027],[0.52429,0.59027],[0.52469,0.59436],[0.50125,0.59436]]},{"k":"f8","q":[[0.52675,0.59027],[0.5498,0.59027],[0.55063,0.59436],[0.52719,0.59436]]},{"k":"f9","q":[[0.55226,0.59027],[0.57532,0.59027],[0.57657,0.59436],[0.55313,0.59436]]},{"k":"f10","q":[[0.57778,0.59027],[0.60083,0.59027],[0.60251,0.59436],[0.57907,0.59436]]},{"k":"f11","q":[[0.60329,0.59027],[0.62635,0.59027],[0.62845,0.59436],[0.60501,0.59436]]},{"k":"f12","q":[[0.62881,0.59027],[0.65187,0.59027],[0.65438,0.59436],[0.63095,0.59436]]},{"k":"delete","q":[[0.65433,0.59027],[0.67738,0.59027],[0.68032,0.59436],[0.65689,0.59436]]},{"k":"`","q":[[0.31895,0.59537],[0.34106,0.59537],[0.33526,0.60455],[0.31234,0.60455]]},{"k":"1","q":[[0.34358,0.59537],[0.36569,0.59537],[0.36078,0.60455],[0.33786,0.60455]]},{"k":"2","q":[[0.3682,0.59537],[0.39031,0.59537],[0.3863,0.60455],[0.36339,0.60455]]},{"k":"3","q":[[0.39282,0.59537],[0.41493,0.59537],[0.41182,0.60455],[0.38891,0.60455]]},{"k":"4","q":[[0.41744,0.59537],[0.43955,0.59537],[0.43734,0.60455],[0.41443,0.60455]]},{"k":"5","q":[[0.44206,0.59537],[0.46417,0.59537],[0.46287,0.60455],[0.43995,0.60455]]},{"k":"6","q":[[0.46668,0.59537],[0.48879,0.59537],[0.48839,0.60455],[0.46547,0.60455]]},{"k":"7","q":[[0.49131,0.59537],[0.51342,0.59537],[0.51391,0.60455],[0.49099,0.60455]]},{"k":"8","q":[[0.51593,0.59537],[0.53804,0.59537],[0.53943,0.60455],[0.51651,0.60455]]},{"k":"9","q":[[0.54055,0.59537],[0.56266,0.59537],[0.56495,0.60455],[0.54203,0.60455]]},{"k":"0","q":[[0.56517,0.59537],[0.58728,0.59537],[0.59047,0.60455],[0.56755,0.60455]]},{"k":"-","q":[[0.58979,0.59537],[0.6119,0.59537],[0.61599,0.60455],[0.59307,0.60455]]},{"k":"=","q":[[0.61441,0.59537],[0.63653,0.59537],[0.64151,0.60455],[0.61859,0.60455]]},{"k":"backspace","q":[[0.63904,0.59537],[0.68105,0.59537],[0.68766,0.60455],[0.64411,0.60455]]},{"k":"tab","q":[[0.31156,0.60564],[0.34608,0.60564],[0.34022,0.6156],[0.30439,0.6156]]},{"k":"q","q":[[0.34869,0.60564],[0.37171,0.60564],[0.36683,0.6156],[0.34294,0.6156]]},{"k":"w","q":[[0.37432,0.60564],[0.39734,0.60564],[0.39343,0.6156],[0.36954,0.6156]]},{"k":"e","q":[[0.39995,0.60564],[0.42296,0.60564],[0.42003,0.6156],[0.39614,0.6156]]},{"k":"r","q":[[0.42558,0.60564],[0.44859,0.60564],[0.44663,0.6156],[0.42274,0.6156]]},{"k":"t","q":[[0.4512,0.60564],[0.47422,0.60564],[0.47324,0.6156],[0.44935,0.6156]]},{"k":"y","q":[[0.47683,0.60564],[0.49984,0.60564],[0.49984,0.6156],[0.47595,0.6156]]},{"k":"u","q":[[0.50246,0.60564],[0.52547,0.60564],[0.52644,0.6156],[0.50255,0.6156]]},{"k":"i","q":[[0.52808,0.60564],[0.5511,0.60564],[0.55304,0.6156],[0.52915,0.6156]]},{"k":"o","q":[[0.55371,0.60564],[0.57673,0.60564],[0.57964,0.6156],[0.55575,0.6156]]},{"k":"p","q":[[0.57934,0.60564],[0.60235,0.60564],[0.60625,0.6156],[0.58236,0.6156]]},{"k":"[","q":[[0.60497,0.60564],[0.62798,0.60564],[0.63285,0.6156],[0.60896,0.6156]]},{"k":"]","q":[[0.63059,0.60564],[0.65361,0.60564],[0.65945,0.6156],[0.63556,0.6156]]},{"k":"\\","q":[[0.65622,0.60564],[0.68844,0.60564],[0.69561,0.6156],[0.66216,0.6156]]},{"k":"capslock","q":[[0.30354,0.61679],[0.34706,0.61679],[0.34098,0.62764],[0.29573,0.62764]]},{"k":"a","q":[[0.34978,0.61679],[0.37396,0.61679],[0.36895,0.62764],[0.34381,0.62764]]},{"k":"s","q":[[0.37668,0.61679],[0.40086,0.61679],[0.39692,0.62764],[0.37178,0.62764]]},{"k":"d","q":[[0.40358,0.61679],[0.42776,0.61679],[0.42489,0.62764],[0.39975,0.62764]]},{"k":"f","q":[[0.43048,0.61679],[0.45466,0.61679],[0.45286,0.62764],[0.42772,0.62764]]},{"k":"g","q":[[0.45738,0.61679],[0.48156,0.61679],[0.48083,0.62764],[0.45569,0.62764]]},{"k":"h","q":[[0.48429,0.61679],[0.50846,0.61679],[0.5088,0.62764],[0.48366,0.62764]]},{"k":"j","q":[[0.51119,0.61679],[0.53536,0.61679],[0.53677,0.62764],[0.51163,0.62764]]},{"k":"k","q":[[0.53809,0.61679],[0.56226,0.61679],[0.56474,0.62764],[0.5396,0.62764]]},{"k":"l","q":[[0.56499,0.61679],[0.58916,0.61679],[0.59271,0.62764],[0.56757,0.62764]]},{"k":";","q":[[0.59189,0.61679],[0.61606,0.61679],[0.62068,0.62764],[0.59554,0.62764]]},{"k":"'","q":[[0.61879,0.61679],[0.64297,0.61679],[0.64865,0.62764],[0.62351,0.62764]]},{"k":"enter","q":[[0.64569,0.61679],[0.69646,0.61679],[0.70427,0.62764],[0.65148,0.62764]]},{"k":"shift","q":[[0.29481,0.62893],[0.35341,0.62893],[0.34732,0.64078],[0.28627,0.64078]]},{"k":"z","q":[[0.35626,0.62893],[0.3812,0.62893],[0.37626,0.64078],[0.35028,0.64078]]},{"k":"x","q":[[0.38405,0.62893],[0.40898,0.62893],[0.4052,0.64078],[0.37922,0.64078]]},{"k":"c","q":[[0.41183,0.62893],[0.43677,0.62893],[0.43414,0.64078],[0.40817,0.64078]]},{"k":"v","q":[[0.43962,0.62893],[0.46456,0.62893],[0.46308,0.64078],[0.43711,0.64078]]},{"k":"b","q":[[0.4674,0.62893],[0.49234,0.62893],[0.49202,0.64078],[0.46605,0.64078]]},{"k":"n","q":[[0.49519,0.62893],[0.52013,0.62893],[0.52097,0.64078],[0.49499,0.64078]]},{"k":"m","q":[[0.52297,0.62893],[0.54791,0.62893],[0.5499,0.64078],[0.52393,0.64078]]},{"k":",","q":[[0.55076,0.62893],[0.5757,0.62893],[0.57885,0.64078],[0.55287,0.64078]]},{"k":".","q":[[0.57854,0.62893],[0.60349,0.62893],[0.60779,0.64078],[0.58181,0.64078]]},{"k":"/","q":[[0.60633,0.62893],[0.63127,0.62893],[0.63673,0.64078],[0.61075,0.64078]]},{"k":"shift","q":[[0.63412,0.62893],[0.70519,0.62893],[0.71373,0.64078],[0.63969,0.64078]]},{"k":"control","q":[[0.28526,0.64219],[0.31777,0.64219],[0.30983,0.65521],[0.2759,0.65521]]},{"k":"fn","q":[[0.32075,0.64219],[0.34576,0.64219],[0.33904,0.65521],[0.31294,0.65521]]},{"k":"meta","q":[[0.34874,0.64219],[0.37375,0.64219],[0.36825,0.65521],[0.34215,0.65521]]},{"k":"alt","q":[[0.37673,0.64219],[0.40674,0.64219],[0.40268,0.65521],[0.37136,0.65521]]},{"k":" ","q":[[0.40972,0.64219],[0.56479,0.64219],[0.56761,0.65521],[0.40579,0.65521]]},{"k":"alt","q":[[0.56777,0.64219],[0.59778,0.64219],[0.60205,0.65521],[0.57072,0.65521]]},{"k":"control","q":[[0.60076,0.64219],[0.63077,0.64219],[0.63648,0.65521],[0.60515,0.65521]]},{"k":"arrowleft","q":[[0.63375,0.64219],[0.65876,0.64219],[0.66568,0.65521],[0.63958,0.65521]]},{"k":"arrowup","q":[[0.66174,0.64219],[0.68675,0.64219],[0.69489,0.65521],[0.66879,0.65521]]},{"k":"arrowright","q":[[0.68973,0.64219],[0.71474,0.64219],[0.7241,0.65521],[0.698,0.65521]]}],"mug":[-0.0942,0.58425]}};
 const RR={mode:null,zoomed:false,W:0,H:0,L:0,T:0,anim:false};
 const rrCam=document.createElement('div');rrCam.className='rr-cam';
 rrCam.innerHTML='<div class="rr-box"><img class="rr-img" alt="" decoding="async"><svg class="deck3d kbz" viewBox="0 0 1 1" preserveAspectRatio="none" aria-hidden="true"><polygon class="pad" points="0,0 0,0 0,0"/><g class="kbk"></g></svg></div>';
 $('.ix-stage').prepend(rrCam);ov.classList.add('rr');
 const rrBox=rrCam.firstChild,rrImg=$('.rr-img');
 {const old=[...ov.querySelectorAll('.deck3d')].find(d=>!d.classList.contains('kbz'));if(old)old.remove();}
 rrBox.appendChild($('.scr'));rrBox.appendChild($('.tv'));rrBox.appendChild($('.tv-bar'));rrBox.appendChild($('.note'));
 const rrTog=document.createElement('button');rrTog.type='button';rrTog.className='rr-tog';rrTog.textContent='Room view';ov.appendChild(rrTog);
 const homog=(w,h,q)=>{const[[x0,y0],[x1,y1],[x2,y2],[x3,y3]]=q;const sx=x0-x1+x2-x3,sy=y0-y1+y2-y3;let a,b,c,d,e,f,g=0,k=0;
  if(Math.abs(sx)<1e-9&&Math.abs(sy)<1e-9){a=x1-x0;b=x3-x0;d=y1-y0;e=y3-y0;}else{const dx1=x1-x2,dx2=x3-x2,dy1=y1-y2,dy2=y3-y2,den=dx1*dy2-dx2*dy1;g=(sx*dy2-dx2*sy)/den;k=(dx1*sy-sx*dy1)/den;a=x1-x0+g*x1;b=x3-x0+k*x3;d=y1-y0+g*y1;e=y3-y0+k*y3;}
  c=x0;f=y0;const m=[a/w,d/w,0,g/w,b/h,e/h,0,k/h,0,0,1,0,c,f,0,1];return 'matrix3d('+m.map(v=>+v.toFixed(10)).join(',')+')';};
 const rrPick=()=>innerWidth/innerHeight<.82?'phone':'desk';
 const rrKeys=Q=>{$('.kbk').innerHTML=Q.keys.map(k=>`<polygon class="ky" data-k="${esc(k.k)}" points="${k.q.map(p=>p.join(',')).join(' ')}"/>`).join('');$('.kbz .pad').setAttribute('points',Q.pad.map(p=>p.join(',')).join(' '));};
 const rrLen=(p,q)=>Math.hypot(q[0]-p[0],q[1]-p[1]);
 const rrZoom=on=>{if(on!==undefined)RR.zoomed=on;const Q=RQ[RR.mode];if(!Q)return;const vw=innerWidth,vh=innerHeight;let z=1,tx=0,ty=0;
  if(RR.zoomed){const xs=Q.screen.map(p=>p[0]*RR.W),ys=Q.screen.map(p=>p[1]*RR.H);const sx0=Math.min(...xs),sx1=Math.max(...xs),sy0=Math.min(...ys),sy1=Math.max(...ys);const ph=RR.mode==='phone';
   z=Math.max(1,Math.min((ph?.98:.64)*vw/(sx1-sx0),(ph?.56:.72)*vh/(sy1-sy0),(vh-(ph?88:96))/(sy1-sy0)));const cx=RR.L+(sx0+sx1)/2,cy=RR.T+(sy0+sy1)/2;tx=vw/2-cx*z;ty=(ph?.4:.44)*vh-cy*z;{const top=ph?72:76;if(ty+z*(RR.T+sy0)<top)ty=top-z*(RR.T+sy0);}
   tx=Math.min(-z*RR.L,Math.max(vw-z*(RR.L+RR.W),tx));ty=Math.min(-z*RR.T,Math.max(vh-z*(RR.T+RR.H),ty));}
  rrCam.style.transition=RR.anim?'':'none';rrCam.style.transform=`translate(${tx}px,${ty}px) scale(${z})`;if(!RR.anim){void rrCam.offsetWidth;rrCam.style.transition='';}
  rrTog.textContent=RR.zoomed?'Room view':'Laptop view';ov.classList.toggle('rr-in',RR.zoomed);};
 const rrLayout=()=>{if(!ov)return;const m=rrPick(),Q=RQ[m];if(m!==RR.mode){RR.mode=m;rrImg.src='img/office-'+m+'.jpg';rrKeys(Q);ov.dataset.rr=m;}
  const vw=innerWidth,vh=innerHeight,s=Math.max(vw/Q.w,vh/Q.h),W=Q.w*s,H=Q.h*s,L=(vw-W)/2,T=(vh-H)/2;Object.assign(RR,{W,H,L,T});
  Object.assign(rrBox.style,{left:L+'px',top:T+'px',width:W+'px',height:H+'px'});
  const P=q=>q.map(([x,y])=>[x*W,y*H]);
  const sq=P(Q.screen),w0=Math.round(Math.max(rrLen(sq[0],sq[1]),Math.min(innerWidth*(m==='phone'?.98:.64),innerHeight*(m==='phone'?.56:.72)*1.6))),h0=Math.round(w0/1.6),scr=$('.scr');
  Object.assign(scr.style,{width:w0+'px',height:h0+'px',transform:homog(w0,h0,sq)});scr.style.setProperty('--q',m==='phone'?'2.15cqw':'1.24cqw');
  const tq=P(Q.tv),tw=Math.round(Math.max(rrLen(tq[0],tq[1]),480)),th=Math.round(tw*9/16),ts=$('.tv-scr');Object.assign(ts.style,{width:tw+'px',height:th+'px',transform:homog(tw,th,tq)});
  const bar=$('.tv-bar');bar.style.left=((tq[2][0]+tq[3][0])/2)+'px';bar.style.top=(Math.max(tq[2][1],tq[3][1])+8)+'px';
  const nq=P(Q.note),ne=$('.note');Object.assign(ne.style,{width:'200px',height:'200px',transform:homog(200,200,nq)});
  rrZoom();};
 rrTog.addEventListener('click',e=>{e.stopPropagation();RR.anim=true;rrZoom(!RR.zoomed);});
 ov._onView=n=>{const z=n==='login'||n==='desk'||n==='boot';if(z!==RR.zoomed)rrZoom(z);};
 addEventListener('resize',()=>{if(!ov)return;const a=RR.anim;RR.anim=false;rrLayout();RR.anim=a;});
 rrImg.addEventListener('load',()=>ov&&ov.classList.add('rr-ok'));
 rrLayout();setTimeout(()=>{RR.anim=true;},60);
 const keyDown=k=>{k=(k||'').toLowerCase();$$('.ky').forEach(e=>{if(e.dataset.k===k){e.classList.add('dn');clearTimeout(e._t);e._t=setTimeout(()=>e.classList.remove('dn'),140);}});};
 const isDark=()=>document.documentElement.classList.contains('dk');
 const toggleDark=()=>{const b=document.getElementById('thm');if(b)b.click();setTimeout(syncQS,30);};

 /* ---- notifications ---- */
 let toastT;const notify=(title,body)=>{const tt=$('.toast');tt.innerHTML=`<b>${esc(title)}</b><span>${esc(body)}</span>`;tt.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>tt.classList.remove('on'),4200);};

 /* ---- lock / login ---- */
 const PW='maano2026',pwi=$('.pwi');
 const resetLogin=()=>{pwi.value='';$('.pw').hidden=false;$('.lg-forgot').hidden=false;$('.lg-err').hidden=true;$('.lg-busy').hidden=true;$('.lg-hint').textContent='';};
 const unlock=async()=>{if(stage!=='lock')return;stage='login';closeMenus();view('login');resetLogin();hint('Type the password from the sticky note, or click the note');await W(350);pwi.focus({preventScroll:true});};
 const lockScreen=()=>{closeMenus();stage='lock';view('lock');resetLogin();hint('Locked. Click the screen or press any key');$('.lk').focus({preventScroll:true});};
 const signin=async()=>{if(stage!=='login')return;
  if(pwi.value.trim().toLowerCase()!==PW){stage='err';$('.pw').hidden=true;$('.lg-forgot').hidden=true;$('.lg-err').hidden=false;$('.ok').focus();hint('Wrong password. Check the sticky note');return;}
  stage='busy';$('.pw').hidden=true;$('.lg-forgot').hidden=true;$('.lg-hint').textContent='';$('.lg-busy').hidden=false;await W(1100);if(!ov)return;
  stage='desk';view('desk');
  if(!welcomed){welcomed=true;hint('It all works: Start menu, Terminal, File Explorer. Open Portfolio to enter the site');await W(500);notify('Connected to OM-LAN','192.168.1.124, gateway 192.168.1.1');$('.di[data-a=web]').classList.add('pulse');}
  else hint('Open Portfolio to enter the site');
  const top=topWin();(top?top:$('.di[data-a=web]')).focus({preventScroll:true});};
 $('.lk').addEventListener('click',unlock);
 $('.off').addEventListener('click',()=>{if(stage==='sleep')lockScreen();});
 $('.si').addEventListener('click',signin);
 $('.ok').addEventListener('click',()=>{stage='login';resetLogin();pwi.focus();hint('Type the password from the sticky note');});
 $('.lg-forgot').addEventListener('click',()=>{$('.lg-hint').textContent='Hint: it is on the sticky note';wiggle();pwi.focus({preventScroll:true});});
 const wiggle=()=>{const n=$('.note');n.classList.remove('look');void n.offsetWidth;n.classList.add('look');};
 $('.note').addEventListener('click',async()=>{wiggle();if(stage==='lock')await unlock();if(stage==='login'&&ov){pwi.value=PW;signin();}});

 /* ---- power ---- */
 const closeAll=()=>{$$('.win').forEach(w=>closeWin(w.dataset.w));};
 const power=async a=>{closeMenus();
  if(a==='lock')return lockScreen();
  if(a==='signout'){closeAll();stage='login';view('login');resetLogin();hint('Signed out. Type the password to sign back in');pwi.focus({preventScroll:true});return;}
  if(a==='sleep'){stage='sleep';view('off');hint('Asleep. Click the screen or press any key to wake it');$('.off').focus({preventScroll:true});return;}
  if(a==='restart'){closeAll();stage='boot';$('.bt-t').textContent='Restarting';view('boot');hint('');await W(2200);if(!ov)return;stage='lock';lockScreen();return;}
  if(a==='shutdown'){stage='boot';$('.bt-t').textContent='Shutting down';view('boot');hint('');await W(1500);if(!ov)return;view('off');await W(500);finish();}};

 /* ---- window manager ---- */
 let zTop=10;
 const POS=PORT?{term:[3,6,94,56],web:[2,3,96,84],files:[3,8,94,62],note:[5,14,90,52],music:[4,5,92,74]}:{term:[31,8,57,60],web:[26.5,3,71,83],files:[28.5,5,62,67],note:[37,12,46,54],music:[32,6,57,71]};
 $$('.win').forEach(w=>{const p=POS[w.dataset.w];Object.assign(w.style,{left:p[0]+'%',top:p[1]+'%',width:p[2]+'%',height:p[3]+'%'});});
 const W$=id=>$(`.win[data-w="${id}"]`),pin=id=>$(`.pin[data-p="${id}"]`);
 const topWin=()=>$$('.win.on').sort((a,b)=>(+b.style.zIndex||0)-(+a.style.zIndex||0))[0];
 const markAct=()=>{const t=topWin();$$('.win').forEach(w=>w.classList.toggle('act',w===t));$$('.pin').forEach(p=>p.classList.toggle('act',!!t&&p.dataset.p===t.dataset.w));};
 const focusWin=w=>{w.style.zIndex=++zTop;markAct();};
 const openWin=id=>{closeMenus();{const t=$('.toast');if(t){t.classList.remove('on');clearTimeout(toastT);}}const w=W$(id);w.classList.add('on');w.classList.remove('min');focusWin(w);const p=pin(id);p&&p.classList.add('run');if(OPEN[id])OPEN[id]();return w;};
 const closeWin=id=>{const w=W$(id);w.classList.remove('on','min','max');const p=pin(id);p&&p.classList.remove('run');if(CLOSE[id])CLOSE[id]();markAct();};
 const minWin=id=>{const w=W$(id);w.classList.remove('on');w.classList.add('min');markAct();};
 const taskClick=id=>{const w=W$(id);if(!w.classList.contains('on')&&!w.classList.contains('min'))return launch(id);if(w.classList.contains('min'))return openWin(id);if(topWin()===w)return minWin(id);focusWin(w);};
 $$('.win').forEach(w=>{const id=w.dataset.w;
  w.addEventListener('pointerdown',()=>{if(topWin()!==w)focusWin(w);});
  w.querySelectorAll('.wc button').forEach(b=>b.addEventListener('click',e=>{e.stopPropagation();const c=b.dataset.c;if(c==='close')closeWin(id);else if(c==='min')minWin(id);else{w.classList.toggle('max');}}));
  const bar=w.querySelector('.wt');
  bar.addEventListener('dblclick',e=>{if(!e.target.closest('.wc'))w.classList.toggle('max');});
  bar.addEventListener('pointerdown',e=>{if(e.target.closest('.wc')||w.classList.contains('max')||e.button>0)return;const box=w.parentNode.getBoundingClientRect(),r=w.getBoundingClientRect();const ox=e.clientX-r.left,oy=e.clientY-r.top;bar.setPointerCapture(e.pointerId);w.classList.add('drag');
   const mv=ev=>{let x=(ev.clientX-ox-box.left)/box.width*100,y=(ev.clientY-oy-box.top)/box.height*100;x=Math.min(Math.max(x,-r.width/box.width*100+12),88);y=Math.min(Math.max(y,0),86);w.style.left=x+'%';w.style.top=y+'%';};
   const up=()=>{bar.removeEventListener('pointermove',mv);bar.removeEventListener('pointerup',up);bar.removeEventListener('pointercancel',up);w.classList.remove('drag');};
   bar.addEventListener('pointermove',mv);bar.addEventListener('pointerup',up);bar.addEventListener('pointercancel',up);});});
 $$('.pin').forEach(p=>p.addEventListener('click',()=>taskClick(p.dataset.p)));

 /* ---- menus ---- */
 const MENUS=['.sm','.qs','.cal','.ctx'];
 const closeMenus=(except)=>{MENUS.forEach(m=>{if(m!==except){const e=$(m);if(e)e.hidden=true;}});const pm=$('.pm');if(pm)pm.hidden=true;$('.st').classList.toggle('on',!$('.sm').hidden);};
 const toggleMenu=m=>{const e=$(m),o=e.hidden;closeMenus(m);e.hidden=!o;$('.st').classList.toggle('on',!$('.sm').hidden);return !e.hidden;};
 ov.addEventListener('pointerdown',e=>{if(!e.target.closest('.sm,.qs,.cal,.ctx,.st,.srch,.sys,.ckd,.ky'))closeMenus();});
 const openStart=(focus)=>{if(toggleMenu('.sm')){const i=$('.sm-in');i.value='';smFilter();if(focus||!COARSE)setTimeout(()=>i.focus({preventScroll:true}),30);}};
 $('.st').addEventListener('click',()=>openStart(false));
 $('.srch').addEventListener('click',()=>{if($('.sm').hidden)openStart(true);else $('.sm-in').focus();});
 $$('.sm [data-app],.qs [data-app]').forEach(b=>b.addEventListener('click',()=>launch(b.dataset.app)));
 $$('.sm [data-open]').forEach(b=>b.addEventListener('click',()=>{closeMenus();openPath(b.dataset.open.split('\\'));}));
 $('.sm-pw').addEventListener('click',e=>{e.stopPropagation();const pm=$('.pm');pm.hidden=!pm.hidden;});
 $$('.pm [data-pw]').forEach(b=>b.addEventListener('click',()=>power(b.dataset.pw)));
 const smFilter=()=>{const q=$('.sm-in').value.trim().toLowerCase(),res=$('.sm-res');$('.sm-main').hidden=!!q;res.hidden=!q;if(!q)return;
  const apps=APPS.filter(a=>(a.name+' '+a.kw).toLowerCase().includes(q));const files=[];(function walk(n,p){for(const k in n.c){const c=n.c[k];if(c.t==='d')walk(c,[...p,k]);else if(k.toLowerCase().includes(q))files.push([...p,k]);}})(nodeAt(HOME),HOME);
  let h='';if(apps.length)h+='<b>Apps</b>'+apps.map(a=>`<button type="button" data-app="${a.id}"><i style="--c:${a.c}">${ic(a.icon)}</i><span>${a.name}<small>App</small></span></button>`).join('');
  if(files.length)h+='<b>Documents</b>'+files.slice(0,5).map(p=>`<button type="button" data-open="${esc(p.join('\\'))}">${ic('file','#cfd3de')}<span>${esc(p[p.length-1])}<small>${esc(pstr(p.slice(0,-1)))}</small></span></button>`).join('');
  if(/\./.test(q)&&!/\s/.test(q))h+=`<b>Web</b><button type="button" data-url="${esc(q)}">${ic('globe','#7896ff')}<span>${esc(q)}<small>Open in browser</small></span></button>`;
  if(!h)h=`<p class="sm-none">No results for “${esc(q)}”</p>`;res.innerHTML=h;
  res.querySelectorAll('[data-app]').forEach(b=>b.addEventListener('click',()=>launch(b.dataset.app)));
  res.querySelectorAll('[data-open]').forEach(b=>b.addEventListener('click',()=>{closeMenus();openPath(b.dataset.open.split('\\'));}));
  res.querySelectorAll('[data-url]').forEach(b=>b.addEventListener('click',()=>{closeMenus();openWin('web');nav(b.dataset.url);}));};
 $('.sm-in').addEventListener('input',smFilter);
 $('.sm-in').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();const f=$('.sm-res button');if(f)f.click();}});
 $('.sys').addEventListener('click',()=>{toggleMenu('.qs');syncQS();});
 $('.ckd').addEventListener('click',()=>{if(toggleMenu('.cal'))renderCal();});
 const syncQS=()=>{const d=$('.qs [data-q=dark]');d.classList.toggle('on',isDark());d.querySelector('small').textContent=isDark()?'On':'Off';const a=$('.qs [data-q=air]');a.classList.toggle('on',airplane);a.querySelector('small').textContent=airplane?'On':'Off';const n=$('.qs [data-q=net]');n.classList.toggle('on',!airplane);n.querySelector('small').textContent=airplane?'Disconnected':'Connected';$('.net-i').innerHTML=airplane?ic('plane'):ic('wifi');};
 $('.qs [data-q=dark]').addEventListener('click',toggleDark);
 $('.qs [data-q=air]').addEventListener('click',()=>{airplane=!airplane;syncQS();notify(airplane?'Airplane mode on':'Airplane mode off',airplane?'Network disconnected. Try ping now.':'Reconnected to OM-LAN, 192.168.1.124');});
 $('.qs [data-q=net]').addEventListener('click',()=>{if(airplane){airplane=false;syncQS();notify('Connected to OM-LAN','192.168.1.124, gateway 192.168.1.1');}});
 const renderCal=()=>{const d=new Date(new Date().toLocaleString('en-US',{timeZone:TZ}));$('.cal-d').textContent=now()[1];$('.cal-m').textContent=d.toLocaleDateString('en-GB',{month:'long',year:'numeric'});const f=new Date(d.getFullYear(),d.getMonth(),1),days=new Date(d.getFullYear(),d.getMonth()+1,0).getDate(),off=(f.getDay()+6)%7;let h=['Mo','Tu','We','Th','Fr','Sa','Su'].map(x=>`<i>${x}</i>`).join('');for(let i=0;i<off;i++)h+='<span></span>';for(let i=1;i<=days;i++)h+=`<span${i===d.getDate()?' class="td"':''}>${i}</span>`;$('.cal-g').innerHTML=h;};
 const dsk=$('.dsk');[ov,$('.ix-stage'),$('.lap'),$('.lid'),...$$('.scr,.dsk,.v')].forEach(el=>el.addEventListener('scroll',()=>{el.scrollLeft=0;el.scrollTop=0;}));
 dsk.addEventListener('contextmenu',e=>{if(e.target.closest('.win,.tb,.sm,.qs,.cal,.ctx'))return;e.preventDefault();closeMenus();const c=$('.ctx'),r=dsk.getBoundingClientRect();c.hidden=false;const cw=c.offsetWidth,ch=c.offsetHeight;c.style.left=Math.max(2,Math.min(e.clientX-r.left,r.width-cw-4))+'px';c.style.top=Math.max(2,Math.min(e.clientY-r.top,r.height-ch-4))+'px';});
 $$('.ctx [data-cx]').forEach(b=>b.addEventListener('click',()=>{const a=b.dataset.cx;closeMenus();if(a==='refresh'){$('.dk-icons').animate([{opacity:.2},{opacity:1}],{duration:300});}else if(a==='term'){T.cwd=[...HOME,'Desktop'];launch('term');}else if(a==='files'){X.path=[...HOME,'Desktop'];launch('files');}else if(a==='note'){const dir=nodeAt([...HOME,'Desktop']);let n='New Text Document.txt',i=2;while(dir.c[n])n=`New Text Document (${i++}).txt`;dir.c[n]=F('');xRender();openPath([...HOME,'Desktop',n]);}else if(a==='dark')toggleDark();}));

 /* ---- desktop icons ---- */
 $$('.di').forEach(b=>{b.addEventListener('click',()=>{$$('.di').forEach(x=>x.classList.toggle('sel',x===b));if(COARSE)launch(b.dataset.a);});b.addEventListener('dblclick',()=>launch(b.dataset.a));b.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();e.stopPropagation();launch(b.dataset.a);}});});
 dsk.addEventListener('pointerdown',e=>{if(e.target===dsk||e.target.classList.contains('dk-icons'))$$('.di').forEach(x=>x.classList.remove('sel'));});

 /* ---- launcher ---- */
 const launch=id=>{closeMenus();$('.di[data-a=web]').classList.remove('pulse');
  if(id==='web'){openWin('web');if(B.page==='blank')nav('ommano.vercel.app');}
  else if(id==='term')openWin('term');
  else if(id==='files')openWin('files');
  else if(id==='note'){if(!NP.path)openPath([...HOME,'Desktop','notes.txt']);else openWin('note');}
  else if(id==='notes')openPath([...HOME,'Desktop','notes.txt']);
  else if(id==='music'){openWin('music');if(!MU.playing)mpPlay();}
  else if(id==='lan')enterSite(()=>window.openLanMap&&window.openLanMap());
  else if(id==='cv')enterSite(()=>{const e=document.getElementById('experience');e&&e.scrollIntoView({behavior:RM?'auto':'smooth'});});
  else if(id==='set'||id==='set2'){closeMenus();$('.qs').hidden=false;syncQS();}};
 const openPath=p=>{const r=resolve([],p.join('\\'));if(!r.node)return false;if(r.node.t==='d'){X.path=r.path;launch('files');xRender();return true;}const name=r.path[r.path.length-1],n=r.node;
  if(n.app==='web'){launch('web');return true;}if(n.app==='cv'){launch('cv');return true;}if(n.app==='music'){openWin('music');mpLoad(n.track,true);return true;}
  if(n.app==='zip'){notify('winlog-main.zip','A copy of the WinLog repository. The live code is on github.com/ommaanotech-sys/winlog');return true;}
  if(n.app==='exe'){notify('Wireshark installer','Installers are blocked on this demo laptop. Your IT admin says hi.');return true;}
  NP.path=r.path;const ta=$('.npt');ta.value=n.text;W$('note').querySelector('.wtt em').textContent=`${name} - Notepad`;openWin('note');setTimeout(()=>{ta.focus({preventScroll:true});ta.setSelectionRange(ta.value.length,ta.value.length);npPos();},40);return true;};

 /* ---- notepad ---- */
 const NP={path:null};const npt=$('.npt');
 const npPos=()=>{const v=npt.value.slice(0,npt.selectionStart),l=v.split('\n');$('.nps-l').textContent=`Ln ${l.length}, Col ${l[l.length-1].length+1}`;};
 npt.addEventListener('input',()=>{const n=NP.path&&nodeAt(NP.path);if(n)n.text=npt.value;npPos();});
 ['keyup','click'].forEach(ev=>npt.addEventListener(ev,npPos));

 /* ---- file explorer ---- */
 const X={path:[...HOME,'Documents'],hist:[]};
 const xRender=()=>{const n=nodeAt(X.path);if(!n)return;const cr=$('.xcr');const parts=['This PC','Local Disk (C:)',...X.path];cr.innerHTML=parts.map((p,i)=>`<button type="button" data-ci="${i}">${esc(p)}</button>`).join(`<i>›</i>`);
  cr.querySelectorAll('[data-ci]').forEach(b=>b.addEventListener('click',()=>{const i=+b.dataset.ci;xGo(X.path.slice(0,Math.max(0,i-1)));}));
  const keys=Object.keys(n.c).sort((a,b)=>(n.c[b].t==='d')-(n.c[a].t==='d')||a.localeCompare(b));const ds=now()[2]+' '+now()[0];
  $('.xl').innerHTML=keys.length?keys.map(k=>{const c=n.c[k];const icn=c.t==='d'?ic('folder','#F59E0B'):/\.pdf$/i.test(k)?ic('file-text','#E5484D'):/\.txt$/i.test(k)?ic('file-text','#9fb4ff'):/\.url$/i.test(k)?ic('globe','#7896ff'):/\.mp3$/i.test(k)?ic('music','#f472b6'):ic('file','#cfd3de');return `<button type="button" role="listitem" data-n="${esc(k)}"><span>${icn}${esc(k)}</span><span>${ds}</span><span>${typeOf(k,c)}</span><span>${c.t==='f'?kb(sizeOf(c)):''}</span></button>`;}).join(''):'<p class="xe">This folder is empty.</p>';
  $('.xst').textContent=`${keys.length} item${keys.length===1?'':'s'}`;W$('files').querySelector('.wtt em').textContent=X.path.length?X.path[X.path.length-1]:'Local Disk (C:)';
  $$('.xs [data-xp]').forEach(b=>b.classList.toggle('on',b.dataset.xp===X.path.join('\\')));
  $$('.xl [data-n]').forEach(b=>{b.addEventListener('click',()=>{$$('.xl [data-n]').forEach(x=>x.classList.toggle('sel',x===b));if(COARSE)xOpen(b.dataset.n);});b.addEventListener('dblclick',()=>xOpen(b.dataset.n));b.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();e.stopPropagation();xOpen(b.dataset.n);}});});};
 const xGo=p=>{X.hist.push(X.path);X.path=p;xRender();};
 const xOpen=k=>{const p=[...X.path,k];const n=nodeAt(p);if(n.t==='d')xGo(p);else openPath(p);};
 $('[data-x=back]').addEventListener('click',()=>{if(X.hist.length){X.path=X.hist.pop();xRender();}});
 $('[data-x=up]').addEventListener('click',()=>{if(X.path.length)xGo(X.path.slice(0,-1));});
 $$('.xs [data-xp]').forEach(b=>b.addEventListener('click',()=>xGo(b.dataset.xp?b.dataset.xp.split('\\'):[])));

 /* ---- browser ---- */
 const B={page:'blank',url:'',hist:[],fwd:[]};const ua=$('.ua');
 const show=(pg,url,title)=>{B.page=pg;B.url=url;$('.pg').dataset.p=pg;ua.value=url;W$('web').querySelector('.wtt em').textContent=title;$('.bc').classList.toggle('on',pg==='site');if(pg==='site'){buildDoc();if(stage==='desk')hint('Scroll the page here, or click it to open the full site');}};
 const zf=()=>{const d=$('.bc-doc');return parseFloat(d.style.zoom)||1;};
 const fitDoc=()=>{if(!ov)return;const d=$('.bc-doc'),sc=$('.bc-sc');if(!d._built||!sc.clientWidth)return;const y=sc.scrollTop/zf();const W0=document.documentElement.clientWidth||innerWidth;d.style.width=W0+'px';d.style.zoom=sc.clientWidth/W0;sc.scrollTop=y*zf();};
 const buildDoc=()=>{const d=$('.bc-doc');if(d._built)return;d._built=true;
  [document.querySelector('header.top'),document.querySelector('main'),document.querySelector('footer.site')].forEach(n=>{if(n)d.appendChild(n.cloneNode(true));});
  d.querySelectorAll('.rv').forEach(e=>e.classList.add('in'));const h=d.querySelector('h1');h&&h.classList.add('in');
  d.querySelectorAll('a,button,input,textarea,select,[tabindex]').forEach(e=>e.setAttribute('tabindex','-1'));
  d.querySelectorAll('video').forEach(v=>{v.removeAttribute('autoplay');v.preload='none';v.pause&&v.pause();});
  d.querySelectorAll('[aria-live]').forEach(e=>e.removeAttribute('aria-live'));
  d.querySelectorAll('[id]').forEach(e=>{e.dataset.cid=e.id;});
  if(window.ResizeObserver)new ResizeObserver(fitDoc).observe($('.bc-sc'));requestAnimationFrame(fitDoc);};
 const nav=async(raw,push=true)=>{let u=(raw||'').trim();if(!u){show('blank','','New tab');return;}
  const host=u.replace(/^https?:\/\//i,'').replace(/^www\./i,'').split(/[/?#]/)[0].toLowerCase();
  if(push&&B.url&&B.url!==u){B.hist.push(B.url);B.fwd=[];}
  ua.value=u;ua.blur();const pb=$('.pb');pb.style.transition='none';pb.style.width='0';pb.style.opacity=1;void pb.offsetWidth;pb.style.transition='';pb.style.width='70%';
  await W(airplane?500:650);if(!ov)return;pb.style.width='100%';await W(300);pb.style.opacity=0;
  if(!airplane&&(host==='ommano.vercel.app'||host==='localhost'||host==='192.168.1.10'||host==='srv-01')){show('site','ommano.vercel.app','Omphile Maano — Portfolio');}
  else{const why=airplane?'ERR_INTERNET_DISCONNECTED':'DNS_PROBE_FINISHED_NXDOMAIN';$('.er-u').textContent=airplane?'You are offline. Turn off Airplane mode in Quick settings.':`${host||u}’s server IP address could not be found.  ${why}`;show('err',u,'Can’t reach this page');}};
 ua.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();nav(ua.value);}});
 ua.addEventListener('focus',()=>{ua.select();ua._sel=true;});ua.addEventListener('mouseup',e=>{if(ua._sel){e.preventDefault();ua._sel=false;}});
 $('[data-b=back]').addEventListener('click',()=>{if(B.hist.length){B.fwd.push(B.url);nav(B.hist.pop(),false);}});
 $('[data-b=fwd]').addEventListener('click',()=>{if(B.fwd.length){B.hist.push(B.url);nav(B.fwd.pop(),false);}});
 $('[data-b=ref]').addEventListener('click',()=>nav(B.url||'',false));
 $('[data-b=home]').addEventListener('click',()=>nav('ommano.vercel.app'));
 $('.er-go').addEventListener('click',()=>nav('ommano.vercel.app'));
 $('.bc').addEventListener('click',e=>{e.preventDefault();const a=e.target.closest('.bc-doc a[href^="#"]');const id=a&&a.getAttribute('href').slice(1);const y=$('.bc-sc').scrollTop/zf();
  if(id&&id!=='top')enterSite(()=>{const t=document.getElementById(id);t&&t.scrollIntoView({behavior:RM?'auto':'smooth'});},y);else enterSite(null,id==='top'?0:y);});
 $('.bc').addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();e.stopPropagation();enterSite();}});
 const enterSite=async(after,y=0)=>{if(busy)return;busy=true;closeMenus();const w=openWin('web');if(B.page!=='site')await nav('ommano.vercel.app');else await W(250);if(!ov)return;focusWin(w);hint('');await W(350);zoom(after,y);};
 const zt=()=>{const r=$('.bc').getBoundingClientRect(),iw=innerWidth,s=iw/r.width;return `translate(${-r.left*s}px,${-r.top*s}px) scale(${s})`;};
 const zoom=async(after,y=0)=>{const st=$('.ix-stage');const tf=zt();
  if(!RM&&st.animate){await st.animate([{transform:'none'},{transform:tf}],{duration:1100,easing:'cubic-bezier(.6,0,.2,1)',fill:'forwards'}).finished;}
  finish(after,y);};

 /* ---- media player: original tracks synthesised live with Web Audio ---- */
 const MID=n=>440*Math.pow(2,(n-69)/12);
 const TRK=[
  {n:'Night Drive',a:'OM Beats · Synthwave',bpm:100,bars:16,ch:[[57,60,64],[53,57,60],[48,52,55],[55,59,62]],lead:'sawtooth',mel:[0,-1,2,-1,1,-1,2,4,-1,3,-1,2,1,-1,0,-1],bass:[1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0],kick:[0,8],snare:[4,12],hat:[2,6,10,14],pad:1,c1:'#2448E8',c2:'#E5484D'},
  {n:'Server Room',a:'OM Beats · Lo-fi',bpm:80,bars:12,ch:[[62,66,69,73],[59,62,66,69],[64,67,71,74],[57,61,64,67]],lead:'triangle',mel:[2,-1,-1,1,-1,0,-1,-1,3,-1,2,-1,-1,1,-1,-1],bass:[1,0,0,0,0,0,1,0,1,0,0,0,0,0,0,0],kick:[0,7,10],snare:[4,12],hat:[0,2,4,6,8,10,12,14],keys:1,swing:.12,c1:'#7C3AED',c2:'#F59E0B'},
  {n:'Boot Sequence',a:'OM Beats · Electro',bpm:124,bars:16,ch:[[52,55,59],[48,52,55],[55,59,62],[50,54,57]],lead:'square',mel:[0,2,4,2,0,-1,4,-1,3,2,0,-1,2,-1,1,-1],bass:[0,0,1,0,0,0,1,0,0,0,1,0,0,0,1,1],kick:[0,4,8,12],snare:[4,12],hat:[2,6,10,14],ohat:1,pad:1,c1:'#0EA5E9',c2:'#7C3AED'},
  {n:'Kerb Runner',a:'OM Beats · Drum & synth',bpm:140,bars:16,ch:[[50,53,57],[46,50,53],[48,52,55],[45,49,52]],lead:'sawtooth',mel:[0,-1,0,2,-1,4,-1,2,0,-1,1,2,-1,1,0,-1],bass:[1,0,0,1,0,0,1,0,1,0,0,1,0,0,1,0],kick:[0,10],snare:[4,12],hat:[0,2,4,6,8,10,12,14],c1:'#E5484D',c2:'#F59E0B'}];
 const MU={ctx:null,ti:0,step:0,next:0,timer:null,playing:false,loop:false,shuf:false,master:null,an:null,dly:null,vol:.6,raf:0};
 const trDur=t=>t.bars*16*(60/t.bpm/4);
 const fmt=s=>{s=Math.max(0,Math.floor(s));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0');};
 const mpInit=()=>{if(MU.ctx)return;const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;const c=MU.ctx=new AC();
  const comp=c.createDynamicsCompressor();comp.threshold.value=-14;comp.ratio.value=4;MU.master=c.createGain();MU.master.gain.value=MU.vol*.9;MU.an=c.createAnalyser();MU.an.fftSize=256;MU.an.smoothingTimeConstant=.8;
  comp.connect(MU.master);MU.master.connect(MU.an);MU.an.connect(c.destination);MU.bus=comp;
  MU.dly=c.createDelay(1);const fb=c.createGain();fb.gain.value=.32;const wet=c.createGain();wet.gain.value=.28;MU.dly.connect(fb);fb.connect(MU.dly);MU.dly.connect(wet);wet.connect(comp);
  const nb=c.createBuffer(1,c.sampleRate*.5,c.sampleRate),d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;MU.noise=nb;};
 const env=(g,t,a,peak,dec,sus=0.0001)=>{g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(peak,t+a);g.gain.exponentialRampToValueAtTime(Math.max(sus,0.0001),t+a+dec);};
 const voice=(t,f,dur,type,vol,cut,send)=>{const c=MU.ctx,o=c.createOscillator(),o2=c.createOscillator(),fl=c.createBiquadFilter(),g=c.createGain();o.type=o2.type=type;o.frequency.value=f;o2.frequency.value=f;o2.detune.value=7;fl.type='lowpass';fl.frequency.setValueAtTime(cut*2,t);fl.frequency.exponentialRampToValueAtTime(cut,t+dur*.6);fl.Q.value=4;
  o.connect(fl);o2.connect(fl);fl.connect(g);g.connect(MU.bus);if(send)g.connect(MU.dly);g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+.012);g.gain.setValueAtTime(vol,t+dur*.7);g.gain.exponentialRampToValueAtTime(0.0001,t+dur);o.start(t);o2.start(t);o.stop(t+dur+.05);o2.stop(t+dur+.05);};
 const padV=(t,fs,dur)=>{const c=MU.ctx;fs.forEach(f=>{const o=c.createOscillator(),fl=c.createBiquadFilter(),g=c.createGain();o.type='sawtooth';o.frequency.value=f;o.detune.value=(Math.random()-.5)*14;fl.type='lowpass';fl.frequency.value=900;o.connect(fl);fl.connect(g);g.connect(MU.bus);g.gain.setValueAtTime(0.0001,t);g.gain.linearRampToValueAtTime(.032,t+dur*.25);g.gain.linearRampToValueAtTime(.022,t+dur*.8);g.gain.linearRampToValueAtTime(0.0001,t+dur);o.start(t);o.stop(t+dur+.05);});};
 const keysV=(t,fs,dur)=>{const c=MU.ctx;fs.forEach((f,i)=>{const o=c.createOscillator(),o2=c.createOscillator(),g=c.createGain(),g2=c.createGain();o.type='sine';o2.type='sine';o.frequency.value=f;o2.frequency.value=f*2;g2.gain.value=.25;o.connect(g);o2.connect(g2);g2.connect(g);g.connect(MU.bus);g.connect(MU.dly);const tt=t+i*.018;env(g,tt,.01,.09,dur*.9);o.start(tt);o2.start(tt);o.stop(tt+dur+.1);o2.stop(tt+dur+.1);});};
 const kick=t=>{const c=MU.ctx,o=c.createOscillator(),g=c.createGain();o.frequency.setValueAtTime(150,t);o.frequency.exponentialRampToValueAtTime(42,t+.13);g.gain.setValueAtTime(.95,t);g.gain.exponentialRampToValueAtTime(0.0001,t+.38);o.connect(g);g.connect(MU.bus);o.start(t);o.stop(t+.4);};
 const nz=(t,hp,vol,dec)=>{const c=MU.ctx,s=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain();s.buffer=MU.noise;f.type='highpass';f.frequency.value=hp;s.connect(f);f.connect(g);g.connect(MU.bus);g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(0.0001,t+dec);s.start(t);s.stop(t+dec+.02);};
 const snare=t=>{nz(t,1200,.32,.2);const c=MU.ctx,o=c.createOscillator(),g=c.createGain();o.type='triangle';o.frequency.setValueAtTime(220,t);o.frequency.exponentialRampToValueAtTime(140,t+.08);env(g,t,.002,.25,.1);o.connect(g);g.connect(MU.bus);o.start(t);o.stop(t+.15);};
 const schedule=(tr,st,t)=>{const sd=60/tr.bpm/4,bar=Math.floor(st/16),s16=st%16,ch=tr.ch[bar%tr.ch.length],sec=Math.floor(bar/4);
  if(tr.swing&&s16%2)t+=sd*tr.swing;
  if(s16===0){if(tr.pad)padV(t,ch.map(MID),sd*16);if(tr.keys)keysV(t,ch.map(MID),sd*7);}
  if(tr.keys&&s16===8)keysV(t,ch.map(n=>MID(n+12)).slice(0,3),sd*6);
  if(tr.kick.includes(s16)&&!(sec===0&&bar<1&&s16>0&&tr.bpm>120))kick(t);
  if(bar>=1||tr.bpm<100){if(tr.snare.includes(s16))snare(t);if(tr.hat.includes(s16))nz(t,7500,tr.keys?.05:.07,.045);if(tr.ohat&&s16%4===2)nz(t,6000,.05,.18);}
  if(tr.bass[s16])voice(t,MID(ch[0]-24),sd*(tr.bass[(s16+1)%16]?1:1.8),tr.keys?'triangle':'sawtooth',tr.keys?.2:.15,tr.keys?500:420,false);
  if(bar>=4||!tr.pad){const m=tr.mel[s16];if(m>=0&&!(bar%8===7&&s16>8)){const deg=[...ch.map(n=>n+12),...ch.map(n=>n+24)][m%(ch.length*2)];voice(t,MID(deg),sd*1.6,tr.lead,tr.lead==='square'?.045:.06,tr.lead==='triangle'?2200:1800,true);}}
  if(!tr.keys&&!tr.pad&&s16%2===0)voice(t,MID(ch[(s16/2)%ch.length]+12),sd*.9,'square',.03,1400,true);};
 const tick2=()=>{const c=MU.ctx,tr=TRK[MU.ti],sd=60/tr.bpm/4,total=tr.bars*16;while(MU.next<c.currentTime+.12){if(MU.step>=total){mpEnded();return;}schedule(tr,MU.step,MU.next);MU.next+=sd;MU.step++;}};
 const mpEnded=()=>{clearInterval(MU.timer);MU.timer=null;if(MU.loop)return mpLoad(MU.ti,true);let n=MU.shuf?Math.floor(Math.random()*TRK.length):(MU.ti+1)%TRK.length;if(MU.shuf&&n===MU.ti)n=(n+1)%TRK.length;mpLoad(n,true);};
 const mpUI=()=>{const tr=TRK[MU.ti];$('.mp-t').textContent=tr.n;$('.mp-a').textContent=tr.a;$('.mp-d').textContent=fmt(trDur(tr));$('.mpw').style.setProperty('--c1',tr.c1);$('.mpw').style.setProperty('--c2',tr.c2);
  $('.mp-pp').innerHTML=ic(MU.playing?'pause':'play');$('.mp-pp').setAttribute('aria-label',MU.playing?'Pause':'Play');$$('.mp-list li').forEach((li,i)=>li.classList.toggle('on',i===MU.ti));$('.mpw').classList.toggle('playing',MU.playing);
  $('[data-m=loop]').classList.toggle('on',MU.loop);$('[data-m=shuf]').classList.toggle('on',MU.shuf);
  const tt=$('.win[data-w=music] .wtt em');if(tt)tt.textContent=MU.playing?tr.n+' — Media Player':'Media Player';};
 const mpPos=()=>{if(!MU.ctx)return 0;const tr=TRK[MU.ti],sd=60/tr.bpm/4;return Math.max(0,MU.step*sd-(MU.next-MU.ctx.currentTime));};
 const mpLoad=(i,play)=>{mpInit();if(!MU.ctx)return;clearInterval(MU.timer);MU.timer=null;MU.ti=(i+TRK.length)%TRK.length;MU.step=0;MU.next=MU.ctx.currentTime+.08;mpUI();if(play)mpPlay();else{$('.mp-s').value=0;$('.mp-c').textContent='0:00';}};
 const mpPlay=()=>{mpInit();if(!MU.ctx){notify('Media Player','Audio is not supported in this browser.');return;}MU.ctx.resume();if(!MU.timer){if(MU.next<MU.ctx.currentTime)MU.next=MU.ctx.currentTime+.06;MU.timer=setInterval(tick2,25);tick2();}MU.playing=true;mpUI();mpDraw();};
 const mpPause=()=>{if(MU.ctx)MU.ctx.suspend();MU.playing=false;mpUI();};
 const mpStop=()=>{if(MU.ctx){clearInterval(MU.timer);MU.timer=null;MU.ctx.suspend();MU.step=0;MU.next=MU.ctx.currentTime;}MU.playing=false;cancelAnimationFrame(MU.raf);if(ov){mpUI();$('.mp-s').value=0;$('.mp-c').textContent='0:00';}};
 const mpSeek=f=>{if(!MU.ctx)mpInit();if(!MU.ctx)return;const tr=TRK[MU.ti];MU.step=Math.floor(f*tr.bars*16);MU.next=MU.ctx.currentTime+.05;if(!MU.playing)mpPlay();};
 const mpDraw=()=>{cancelAnimationFrame(MU.raf);const cv=$('.mp-vis'),g=cv.getContext('2d'),buf=new Uint8Array(MU.an.frequencyBinCount);
  const fr=()=>{if(!ov||!MU.ctx)return;MU.raf=requestAnimationFrame(fr);const tr=TRK[MU.ti];const p=mpPos(),d=trDur(tr);const sk=$('.mp-s');if(!sk._drag){sk.value=Math.min(1000,p/d*1000);$('.mp-c').textContent=fmt(p);}
   if(!W$('music').classList.contains('on'))return;MU.an.getByteFrequencyData(buf);const w=cv.width,h=cv.height,n=40,bw=w/n;g.clearRect(0,0,w,h);const gr=g.createLinearGradient(0,h,0,0);gr.addColorStop(0,tr.c1);gr.addColorStop(1,tr.c2);g.fillStyle=gr;
   for(let i=0;i<n;i++){const v=buf[Math.floor(i*buf.length*.7/n)]/255;const bh=Math.max(4,v*h*.92);g.globalAlpha=.85;g.fillRect(i*bw+2,h-bh,bw-4,bh);}g.globalAlpha=1;};fr();};
 $('.mp-list').innerHTML=TRK.map((t,i)=>`<li><button type="button" data-tr="${i}"><span class="n">${i+1}</span><span class="t"><b>${t.n}</b><small>${t.a}</small></span><span class="d">${fmt(trDur(t))}</span></button></li>`).join('');
 $$('.mp-list [data-tr]').forEach(b=>b.addEventListener('click',()=>mpLoad(+b.dataset.tr,true)));
 $('[data-m=play]').addEventListener('click',()=>MU.playing?mpPause():mpPlay());
 $('[data-m=next]').addEventListener('click',()=>mpLoad(MU.shuf?Math.floor(Math.random()*TRK.length):MU.ti+1,MU.playing||true));
 $('[data-m=prev]').addEventListener('click',()=>{if(mpPos()>3)mpLoad(MU.ti,true);else mpLoad(MU.ti-1,true);});
 $('[data-m=loop]').addEventListener('click',()=>{MU.loop=!MU.loop;mpUI();});
 $('[data-m=shuf]').addEventListener('click',()=>{MU.shuf=!MU.shuf;mpUI();});
 const sk=$('.mp-s');sk.addEventListener('pointerdown',()=>sk._drag=true);sk.addEventListener('input',()=>{sk._drag=true;$('.mp-c').textContent=fmt(sk.value/1000*trDur(TRK[MU.ti]));});sk.addEventListener('change',()=>{sk._drag=false;mpSeek(sk.value/1000);});
 const setVol=v=>{MU.vol=v/100;if(MU.master)MU.master.gain.setTargetAtTime(MU.vol*.9,MU.ctx.currentTime,.02);$$('.qs-v input,.mp-vol input').forEach(x=>{if(+x.value!==+v)x.value=v;});};
 $$('.qs-v input,.mp-vol input').forEach(x=>x.addEventListener('input',()=>setVol(+x.value)));
 mpUI();
 ov._stopAudio=()=>{try{if(MU.ctx){clearInterval(MU.timer);const c=MU.ctx;MU.master.gain.setTargetAtTime(0.0001,c.currentTime,.15);setTimeout(()=>c.close(),700);}}catch(e){}};

 /* ---- wall TV ---- */
 const TVS={on:true,ch:0,raf:0,t0:performance.now(),paused:true};
 const CHN=[{n:'Server rack',k:'video'},{n:'OM Beats',k:'beats'}];
 const tvV=$('.tv-v'),tvC=$('.tv-c'),tvG=tvC.getContext('2d');
 const osd=t=>{const o=$('.tv-osd');o.textContent=t;o.classList.add('on');clearTimeout(o._t);o._t=setTimeout(()=>o.classList.remove('on'),1800);};
 const tvSync=()=>{const tv=$('.tv'),c=CHN[TVS.ch];tv.classList.toggle('off',!TVS.on);tv.classList.toggle('paused',TVS.paused);$('.tv-ch').textContent='CH '+(TVS.ch+1);
  const vid=c.k==='video';tvV.hidden=!vid;tvC.hidden=vid;
  if(TVS.on&&vid&&!TVS.paused){const pr=tvV.play();pr&&pr.catch(()=>{});}else tvV.pause();
  $('[data-tv=play]').innerHTML=ic(TVS.paused?'play':'pause');$('[data-tv=play]').setAttribute('aria-label',TVS.paused?'Play':'Pause');
  cancelAnimationFrame(TVS.raf);if(TVS.on&&!vid)tvDraw();};
 const tvDraw=()=>{const w=tvC.width,h=tvC.height,g=tvG;TVS._drawn=false;
  const fr=nowT=>{if(!ov||!TVS.on)return;TVS.raf=requestAnimationFrame(fr);if(TVS.paused&&TVS._drawn)return;TVS._drawn=true;const t=(nowT-TVS.t0)/1000,c=CHN[TVS.ch];
   g.fillStyle='#070912';g.fillRect(0,0,w,h);
   {const live=MU.playing&&MU.an;const n=48,bw=w/n;let buf=null;if(live){buf=new Uint8Array(MU.an.frequencyBinCount);MU.an.getByteFrequencyData(buf);}
    const tr=TRK[MU.ti];const gr=g.createLinearGradient(0,h,0,0);gr.addColorStop(0,tr.c1);gr.addColorStop(1,tr.c2);g.fillStyle=gr;
    for(let i=0;i<n;i++){const v=live?buf[Math.floor(i*buf.length*.7/n)]/255:(.14+.1*Math.sin(t*1.6+i*.4)+.06*Math.sin(t*3.1+i));const bh=Math.max(4,v*h*.62);g.globalAlpha=.9;g.fillRect(i*bw+2,h-bh,bw-4,bh);}g.globalAlpha=1;
    g.textAlign='left';g.fillStyle='#fff';g.font='800 40px Segoe UI,system-ui,sans-serif';g.fillText('OM Beats',24,58);g.font='16px Segoe UI,system-ui,sans-serif';g.fillStyle='#cfd3de';g.fillText(live?'Now playing on WS-24: '+tr.n:'Open Music on the laptop to play a track',24,86);}
  };TVS.raf=requestAnimationFrame(fr);};
 $('.tv-scr').addEventListener('click',()=>{if(!TVS.on){TVS.on=true;TVS.paused=false;osd('CH '+(TVS.ch+1)+' · '+CHN[TVS.ch].n);}else{TVS.paused=!TVS.paused;osd(TVS.paused?'Paused':'CH '+(TVS.ch+1)+' · '+CHN[TVS.ch].n);}tvSync();});
 $('.tv-scr').addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();e.stopPropagation();$('.tv-scr').click();}});
 $('[data-tv=pow]').addEventListener('click',()=>{TVS.on=!TVS.on;TVS.paused=false;if(TVS.on)osd('CH '+(TVS.ch+1)+' · '+CHN[TVS.ch].n);tvSync();});
 $('[data-tv=play]').addEventListener('click',()=>{if(!TVS.on)TVS.on=true;TVS.paused=!TVS.paused;osd(TVS.paused?'Paused':'Playing');tvSync();});
 const chg=d=>{TVS.on=true;TVS.paused=false;TVS.ch=(TVS.ch+d+CHN.length)%CHN.length;osd('CH '+(TVS.ch+1)+' · '+CHN[TVS.ch].n);const s2=$('.tv-scr');s2.classList.remove('zap');void s2.offsetWidth;s2.classList.add('zap');tvSync();};
 $('[data-tv=prev]').addEventListener('click',()=>chg(-1));$('[data-tv=next]').addEventListener('click',()=>chg(1));
 $$('.tv button,.tv-scr').forEach(b=>{b.addEventListener('pointerdown',e=>e.stopPropagation());b.addEventListener('click',e=>e.stopPropagation());});
 tvSync();
 const _stopA=ov._stopAudio;ov._stopAudio=()=>{try{tvV.pause();cancelAnimationFrame(TVS.raf);}catch(e){}if(_stopA)_stopA();};

 /* ---- terminal ---- */
 const T={cwd:[...HOME],hist:[],hi:0,job:null,started:false,tab:null};
 const cmdEl=$('.cmd'),tOut=$('.out'),tIn=$('.ci'),tPP=$('.pp'),tLn=$('.ln');
 const prompt=()=>pstr(T.cwd)+'>';
 const tp=(text='',cls)=>{const d=document.createElement('div');if(cls)d.className=cls;d.textContent=text;tOut.appendChild(d);while(tOut.childNodes.length>400)tOut.firstChild.remove();cmdEl.scrollTop=cmdEl.scrollHeight;};
 const tpl=s=>s.split('\n').forEach(l=>tp(l));
 const setPrompt=()=>{tPP.textContent=prompt();tLn.hidden=false;cmdEl.scrollTop=cmdEl.scrollHeight;};
 const OPEN={term:()=>{if(!T.started){T.started=true;tp('Microsoft Windows [Version 10.0.26100.2605]');tp('(c) Microsoft Corporation. All rights reserved.');tp('');tp('Type HELP to see what this terminal can do.','dim');tp('');setPrompt();}setTimeout(()=>tIn.focus({preventScroll:true}),60);},files:()=>xRender()};
 const CLOSE={music:()=>mpStop(),term:()=>{if(T.job)T.job.stop=true;tOut.innerHTML='';T.started=false;T.cwd=[...HOME];},note:()=>{NP.path=null;}};
 cmdEl.addEventListener('click',()=>{if(!getSelection().toString()&&!tLn.hidden)tIn.focus({preventScroll:true});});
 const HOSTS={'localhost':['127.0.0.1',128,0],'127.0.0.1':['127.0.0.1',128,0],'ws-24':['192.168.1.124',128,0],'192.168.1.124':['192.168.1.124',128,0],'gw-01':['192.168.1.1',64,0],'router':['192.168.1.1',64,0],'192.168.1.1':['192.168.1.1',64,0],'srv-01':['192.168.1.10',128,0],'192.168.1.10':['192.168.1.10',128,0],'ommano.vercel.app':['76.76.21.21',54,19],'vercel.com':['76.76.21.21',54,19],'google.com':['142.250.180.14',117,24],'www.google.com':['142.250.180.4',117,24],'8.8.8.8':['8.8.8.8',117,22],'1.1.1.1':['1.1.1.1',58,11],'cloudflare.com':['104.16.132.229',58,12],'github.com':['140.82.121.3',50,168],'anthropic.com':['160.79.104.10',52,190],'claude.ai':['160.79.104.10',52,190]};
 const NAMES={'192.168.1.1':'gw-01','192.168.1.10':'srv-01','192.168.1.124':'ws-24'};
 const look=h=>{h=(h||'').toLowerCase();if(HOSTS[h])return{ip:HOSTS[h][0],ttl:HOSTS[h][1],ms:HOSTS[h][2],name:/[a-z]/.test(h)&&h!=='localhost'?h:null};
  const m=h.match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/);if(m&&m.slice(1).every(x=>+x<256)){if(h.startsWith('192.168.1.'))return{ip:h,dead:true};return{ip:h,ttl:55,ms:38};}return null;};
 const jit=b=>b?Math.max(1,b+Math.round(Math.random()*6-2)):0;
 const ms=v=>v?`time=${v}ms`:'time<1ms';
 const job=()=>{const j={stop:false};T.job=j;tLn.hidden=true;cmdEl.focus({preventScroll:true});return j;};
 const C={};
 C.help=()=>tpl(`For more information on a specific command, type the command name.

  ABOUT        Who I am.
  SKILLS       What I work with.
  PROJECTS     Things I have built.
  EXPERIENCE   Where I have worked.
  CERTS        Certifications and education.
  CONTACT      How to reach me.
  RESUME       Open my résumé on the site.
  SITE         Open the full portfolio.
  LANMAP       Open the interactive LAN map.
  MUSIC        Open Media Player. PLAY 1-4, PAUSE, NEXT, STOP.

  CD           Displays the name of or changes the current directory.
  CLS          Clears the screen.
  DIR          Displays a list of files and subdirectories in a directory.
  ECHO         Displays messages. ECHO text > file writes a file.
  EXIT         Quits the CMD.EXE program (command interpreter).
  IPCONFIG     Shows the network configuration. Try IPCONFIG /ALL.
  PING         Tests a connection. Try PING ommano.vercel.app or PING -t gw-01.
  TRACERT      Traces the route to a host.
  NSLOOKUP     Looks up a host in DNS.
  ARP -A       Shows devices on the LAN.
  NETSTAT      Shows active connections.
  GETMAC, HOSTNAME, WHOAMI, VER, DATE, TIME, SYSTEMINFO, TASKLIST, TREE
  TYPE         Displays the contents of a text file.
  START        Opens a file, folder, app or website.
  NOTEPAD      Opens Notepad.  EXPLORER  Opens File Explorer.
  MKDIR, DEL   Make a folder, delete a file.
  SHUTDOWN     /s shut down, /r restart, /l sign out.

  Keys: Up/Down for history, Tab to complete, Ctrl+C to stop.`);
 const catTxt=k=>tpl(TXT[k]);
 C.about=()=>catTxt('about');C.skills=()=>catTxt('skills');C.projects=()=>catTxt('projects');C.experience=()=>catTxt('experience');C.certs=C.certifications=()=>catTxt('certs');C.contact=()=>catTxt('contact');
 C.resume=C.cv=()=>{tp('Opening the résumé…');setTimeout(()=>launch('cv'),400);};
 C.site=C.portfolio=()=>{tp('Opening ommano.vercel.app…');setTimeout(()=>enterSite(),400);};
 C.lanmap=()=>{tp('Opening the LAN map…');setTimeout(()=>launch('lan'),400);};
 C.cls=()=>{tOut.innerHTML='';};
 C.ver=()=>{tp('');tp('Microsoft Windows [Version 10.0.26100.2605]');};
 C.whoami=a=>{if((a[0]||'').toLowerCase()==='/all'){tpl(`
USER INFORMATION
----------------

User Name            SID
==================== ==============================================
om-lan\\omphile.maano S-1-5-21-3623811015-3361044348-30300820-1013`);}else tp('om-lan\\omphile.maano');};
 C.hostname=()=>tp('WS-24');
 C.date=a=>{const d=new Date(new Date().toLocaleString('en-US',{timeZone:TZ}));const s=d.toLocaleDateString('en-GB',{weekday:'short'})+' '+now()[2];if(/\/t/i.test(a[0]||''))tp(s);else{tp('The current date is: '+s);tp('Enter the new date: (dd-mm-yy) ');tp('A required privilege is not held by the client.');}};
 C.time=a=>{const d=new Date(new Date().toLocaleString('en-US',{timeZone:TZ}));const s=d.toLocaleTimeString('en-GB')+'.'+String(Math.floor(Math.random()*100)).padStart(2,'0');if(/\/t/i.test(a[0]||''))tp(now()[0]);else{tp('The current time is: '+s);tp('Enter the new time: ');tp('A required privilege is not held by the client.');}};
 C.echo=(a,raw)=>{const r=raw.replace(/^echo\s?/i,'');if(!r.trim()){tp('ECHO is on.');return;}const m=r.match(/^(.*?)\s*(>>?)\s*(\S+)\s*$/);if(m){const res=resolve(T.cwd,m[3]);const dir=nodeAt(res.path.slice(0,-1));if(!dir||dir.t!=='d'){tp('The system cannot find the path specified.');return;}const name=res.path[res.path.length-1],ex=Object.keys(dir.c).find(k=>k.toLowerCase()===name.toLowerCase());if(ex&&dir.c[ex].t==='d'){tp('Access is denied.');return;}const k=ex||name;if(!ex||dir.c[k].text==null)dir.c[k]=F('');dir.c[k].text=(m[2]==='>>'?dir.c[k].text:'')+m[1]+'\r\n';if(W$('files').classList.contains('on'))xRender();return;}tp(r);};
 C.title=()=>{};C.color=()=>{};C.rem=()=>{};
 C.exit=()=>{closeWin('term');};
 C.music=C.play=a=>{const n=parseInt((a&&a[0])||'',10);openWin('music');setTimeout(()=>{const t=W$('term');if(t)focusWin(t);},0);if(n>=1&&n<=TRK.length)mpLoad(n-1,true);else mpPlay();tp('Now playing: '+TRK[MU.ti].n+' ('+TRK[MU.ti].a+')');};
 C.pause=()=>{mpPause();tp('Paused.');};C.stop=()=>{mpStop();tp('Stopped.');};C.next=()=>{mpLoad(MU.ti+1,true);tp('Now playing: '+TRK[MU.ti].n);};
 C.cd=C.chdir=a=>{const arg=a.join(' ');if(!arg){tp(pstr(T.cwd));return;}const r=resolve(T.cwd,arg.replace(/^\/d\s+/i,''));if(!r.node){tp('The system cannot find the path specified.');return;}if(r.node.t!=='d'){tp('The directory name is invalid.');return;}T.cwd=r.path;};
 C.dir=a=>{const arg=a.filter(x=>!x.startsWith('/')).join(' ');const r=arg?resolve(T.cwd,arg):{node:nodeAt(T.cwd),path:T.cwd};if(!r.node){tp(' Volume in drive C has no label.');tp(' Volume Serial Number is 6A3F-91C2');tp('');tp(' Directory of '+pstr(T.cwd));tp('');tp('File Not Found');return;}
  let files=r.node.t==='d'?Object.keys(r.node.c):[r.path[r.path.length-1]];const dir=r.node.t==='d'?r.node:nodeAt(r.path.slice(0,-1));const dp=r.node.t==='d'?r.path:r.path.slice(0,-1);
  const [tm,,ds]=now();const pad=(s,n)=>String(s).padStart(n);tp(' Volume in drive C has no label.');tp(' Volume Serial Number is 6A3F-91C2');tp('');tp(' Directory of '+pstr(dp));tp('');
  let nf=0,nd=0,tot=0;if(dp.length&&r.node.t==='d'){tp(`${ds}  ${tm}    <DIR>          .`);tp(`${ds}  ${tm}    <DIR>          ..`);nd=2;}
  files.sort((x,y)=>x.localeCompare(y)).forEach(k=>{const c=dir.c[k];if(c.t==='d'){nd++;tp(`${ds}  ${tm}    <DIR>          ${k}`);}else{nf++;const z=sizeOf(c);tot+=z;tp(`${ds}  ${tm}    ${pad(fmtN(z),14)} ${k}`);}});
  tp(`${pad(nf,16)} File(s) ${pad(fmtN(tot),14)} bytes`);tp(`${pad(nd,16)} Dir(s)  212,481,236,992 bytes free`);};
 C.tree=()=>{tp('Folder PATH listing');tp('Volume serial number is 6A3F-91C2');tp(pstr(T.cwd));const walk=(n,pre)=>{const ks=Object.keys(n.c).filter(k=>n.c[k].t==='d');ks.forEach((k,i)=>{const last=i===ks.length-1;tp(pre+(last?'└───':'├───')+k);walk(n.c[k],pre+(last?'    ':'│   '));});};walk(nodeAt(T.cwd),'');if(!Object.values(nodeAt(T.cwd).c).some(c=>c.t==='d'))tp('No subfolders exist ');};
 C.type=C.more=a=>{const arg=a.join(' ');if(!arg){tp('The syntax of the command is incorrect.');return;}const r=resolve(T.cwd,arg);if(!r.node){tp('The system cannot find the file specified.');return;}if(r.node.t==='d'){tp('Access is denied.');return;}if(r.node.text==null){tp(`${r.path[r.path.length-1]} is a binary file. Use START to open it.`);return;}tpl(r.node.text.replace(/\r/g,''));};
 C.mkdir=C.md=a=>{const arg=a.join(' ');if(!arg){tp('The syntax of the command is incorrect.');return;}const r=resolve(T.cwd,arg);if(r.node){tp(`A subdirectory or file ${arg} already exists.`);return;}const par=nodeAt(r.path.slice(0,-1));if(!par){tp('The system cannot find the path specified.');return;}par.c[r.path[r.path.length-1]]=D();if(W$('files').classList.contains('on'))xRender();};
 C.del=C.erase=a=>{const arg=a.filter(x=>!x.startsWith('/')).join(' ');if(!arg){tp('The syntax of the command is incorrect.');return;}const r=resolve(T.cwd,arg);if(!r.node){tp('Could Not Find '+pstr(r.path));return;}if(r.node.t==='d'){tp(`${pstr(r.path)}\\*, Are you sure (Y/N)? N`);return;}if(r.path[0]==='Windows'){tp('Access is denied.');return;}delete nodeAt(r.path.slice(0,-1)).c[r.path[r.path.length-1]];if(W$('files').classList.contains('on'))xRender();};
 C.notepad=a=>{const arg=a.join(' ');if(!arg){launch('note');return;}const r=resolve(T.cwd,arg);if(!r.node){const par=nodeAt(r.path.slice(0,-1));if(!par){tp('The system cannot find the path specified.');return;}par.c[r.path[r.path.length-1]]=F('');}openPath(realPath(r.path));};
 C.explorer=a=>{const arg=a.join(' ');const r=arg?resolve(T.cwd,arg):{node:nodeAt(T.cwd),path:T.cwd};X.path=r.node&&r.node.t==='d'?r.path:[...HOME];launch('files');xRender();};
 C.start=a=>{const arg=a.filter(x=>x!=='""').join(' ');if(!arg){tp('Opening a new Command Prompt is not supported here. Try START ommano.vercel.app');return;}
  const l=arg.toLowerCase();if(l==='notepad'||l==='notepad.exe')return C.notepad([]);if(l==='explorer'||l==='.')return C.explorer(l==='.'?['.']:[]);if(l==='cmd')return;if(l==='lanmap')return C.lanmap();
  if(/^(https?:\/\/)?[\w-]+(\.[\w-]+)+/i.test(arg)&&!resolve(T.cwd,arg).node){openWin('web');nav(arg);return;}
  const r=resolve(T.cwd,arg);if(!r.node){tp(`The system cannot find the file ${arg}.`);return;}openPath(r.path);};
 C.ipconfig=a=>{const o=(a[0]||'').toLowerCase();
  if(o==='/flushdns'){tp('');tp('Windows IP Configuration');tp('');tp('Successfully flushed the DNS Resolver Cache.');return;}
  if((o==='/release'||o==='/renew')&&airplane){tp('');tp('Windows IP Configuration');tp('');tp('No operation can be performed on Ethernet while it has its media disconnected.');return;}
  if(o==='/release'){T.rel=true;tpl(`
Windows IP Configuration


Ethernet adapter Ethernet:

   Connection-specific DNS Suffix  . :
   Link-local IPv6 Address . . . . . : fe80::3e52:82ff:fe4a:1f24%7
   Default Gateway . . . . . . . . . :`);return;}
  if(o==='/renew')T.rel=false;
  const all=o==='/all',L=['','Windows IP Configuration',''];
  if(all)L.push('   Host Name . . . . . . . . . . . . : WS-24','   Primary Dns Suffix  . . . . . . . : om-lan.local','   Node Type . . . . . . . . . . . . : Hybrid','   IP Routing Enabled. . . . . . . . : No','   WINS Proxy Enabled. . . . . . . . : No','   DNS Suffix Search List. . . . . . : om-lan.local','');
  L.push('Ethernet adapter Ethernet:','');
  if(airplane){L.push('   Media State . . . . . . . . . . . : Media disconnected','   Connection-specific DNS Suffix  . : ');tpl(L.join('\n'));return;}
  if(T.rel&&!all){L.push('   Connection-specific DNS Suffix  . :','   Link-local IPv6 Address . . . . . : fe80::3e52:82ff:fe4a:1f24%7','   Default Gateway . . . . . . . . . :');tpl(L.join('\n'));return;}
  if(all)L.push('   Connection-specific DNS Suffix  . : om-lan.local','   Description . . . . . . . . . . . : Intel(R) Ethernet Connection I219-LM','   Physical Address. . . . . . . . . : 3C-52-82-4A-1F-24','   DHCP Enabled. . . . . . . . . . . : Yes','   Autoconfiguration Enabled . . . . : Yes','   Link-local IPv6 Address . . . . . : fe80::3e52:82ff:fe4a:1f24%7(Preferred)','   IPv4 Address. . . . . . . . . . . : 192.168.1.124(Preferred)','   Subnet Mask . . . . . . . . . . . : 255.255.255.0','   Lease Obtained. . . . . . . . . . : '+now()[1]+' 08:02:11','   Lease Expires . . . . . . . . . . : 8 days from now','   Default Gateway . . . . . . . . . : 192.168.1.1','   DHCP Server . . . . . . . . . . . : 192.168.1.1','   DNS Servers . . . . . . . . . . . : 192.168.1.1','                                       1.1.1.1','   NetBIOS over Tcpip. . . . . . . . : Enabled');
  else L.push('   Connection-specific DNS Suffix  . : om-lan.local','   Link-local IPv6 Address . . . . . : fe80::3e52:82ff:fe4a:1f24%7','   IPv4 Address. . . . . . . . . . . : 192.168.1.124','   Subnet Mask . . . . . . . . . . . : 255.255.255.0','   Default Gateway . . . . . . . . . : 192.168.1.1');
  tpl(L.join('\n'));};
 C.getmac=()=>tpl(`
Physical Address    Transport Name
=================== ==========================================================
3C-52-82-4A-1F-24   \\Device\\Tcpip_{8E4B2C1A-5F3D-4A6B-9C7E-1D2F3A4B5C6D}`);
 C.arp=a=>{if(!/^[-/]a$/i.test(a[0]||'')){tp('Displays and modifies the IP-to-Physical address translation tables. Try ARP -A');return;}tpl(`
Interface: 192.168.1.124 --- 0x7
  Internet Address      Physical Address      Type
  192.168.1.1           a0-63-91-2c-10-01     dynamic
  192.168.1.10          00-15-5d-0a-01-10     dynamic
  192.168.1.255         ff-ff-ff-ff-ff-ff     static
  224.0.0.22            01-00-5e-00-00-16     static
  224.0.0.251           01-00-5e-00-00-fb     static
  255.255.255.255       ff-ff-ff-ff-ff-ff     static`);};
 C.netstat=()=>tpl(`
Active Connections

  Proto  Local Address          Foreign Address        State
  TCP    192.168.1.124:51544    76.76.21.21:443        ESTABLISHED
  TCP    192.168.1.124:51562    192.168.1.10:445       ESTABLISHED
  TCP    192.168.1.124:51570    140.82.121.3:443       TIME_WAIT
  UDP    0.0.0.0:5353           *:*`);
 C.tasklist=()=>tpl(`
Image Name                     PID Session Name        Session#    Mem Usage
========================= ======== ================ =========== ============
System                           4 Services                   0        144 K
explorer.exe                  6120 Console                    1    142,880 K
cmd.exe                       9312 Console                    1      4,212 K
conhost.exe                   9320 Console                    1     19,604 K`+(W$('web').classList.contains('on')||W$('web').classList.contains('min')?`
browser.exe                  10244 Console                    1    188,416 K`:'')+(NP.path?`
notepad.exe                  11008 Console                    1     22,736 K`:''));
 C.systeminfo=()=>tpl(`
Host Name:                 WS-24
OS Name:                   Windows 11 Pro
OS Version:                10.0.26100 N/A Build 26100
Registered Owner:          Omphile Maano
System Model:              Workstation 24
System Type:               x64-based PC
Processor(s):              1 Processor(s) Installed.
Total Physical Memory:     16,234 MB
Domain:                    om-lan.local
Logon Server:              \\\\SRV-01
Network Card(s):           1 NIC(s) Installed.
                           [01]: Intel(R) Ethernet Connection I219-LM
                                 DHCP Enabled:    Yes
                                 DHCP Server:     192.168.1.1
                                 IP address(es)
                                 [01]: 192.168.1.124`);
 C.ping=async a=>{let n=4,t=false,host=null;for(let i=0;i<a.length;i++){const x=a[i].toLowerCase();if(x==='-n'||x==='/n')n=Math.max(1,Math.min(+a[++i]||4,50));else if(x==='-t'||x==='/t')t=true;else host=a[i];}
  if(!host){tpl(`
Usage: ping [-t] [-n count] target_name

Options:
    -t             Ping the specified host until stopped.
                   To stop - type Control-C.
    -n count       Number of echo requests to send.`);return;}
  const h=look(host);if(!h){tp(`Ping request could not find host ${host}. Please check the name and try again.`);return;}
  tp('');tp(`Pinging ${h.name?h.name+' ['+h.ip+']':h.ip} with 32 bytes of data:`);const j=job();let s=0,r=0,tm=[];
  while(t||s<n){await W(s?850:250);if(j.stop||!ov)break;s++;
   if(airplane){tp('PING: transmit failed. General failure. ');continue;}
   if(h.dead){await W(400);if(j.stop)break;tp('Request timed out.');continue;}
   const v=jit(h.ms);tm.push(v);r++;tp(`Reply from ${h.ip}: bytes=32 ${ms(v)} TTL=${h.ttl}`);}
  if(!ov)return;tp('');tp(`Ping statistics for ${h.ip}:`);tp(`    Packets: Sent = ${s}, Received = ${r}, Lost = ${s-r} (${s?Math.round((s-r)/s*100):0}% loss),`);
  if(r){tp('Approximate round trip times in milli-seconds:');tp(`    Minimum = ${Math.min(...tm)}ms, Maximum = ${Math.max(...tm)}ms, Average = ${Math.round(tm.reduce((x,y)=>x+y,0)/tm.length)}ms`);}
  if(j.stop){tp('Control-C');tp('^C');}};
 C.tracert=async a=>{const host=a.filter(x=>!x.startsWith('-'))[0];if(!host){tp('');tp('Usage: tracert target_name');return;}const h=look(host);if(!h){tp(`Unable to resolve target system name ${host}.`);return;}
  tp('');tp(`Tracing route to ${h.name?h.name+' ['+h.ip+']':h.ip}`);tp('over a maximum of 30 hops:');tp('');const j=job();
  const f=v=>(v?String(v)+' ms':'<1 ms').padStart(6);
  const hops=h.ip.startsWith('192.168.1.')||h.ip==='127.0.0.1'?[[NAMES[h.ip]?`${NAMES[h.ip]} [${h.ip}]`:h.ip,0]]:[['gw-01 [192.168.1.1]',0],['10.24.0.1',3],[null],['196.25.14.1',7],['196.60.8.98',9],[h.name?`${h.name} [${h.ip}]`:h.ip,h.ms]];
  for(let i=0;i<hops.length;i++){await W(airplane?600:420);if(j.stop||!ov)break;if(airplane){tp('Transmit error: code 1231.');break;}const [nm,b]=hops[i];if(h.dead){tp(`  1     *        *        *     Request timed out.`);break;}
   tp(nm?`${String(i+1).padStart(3)}  ${f(jit(b))}  ${f(jit(b))}  ${f(jit(b))}  ${nm}`:`${String(i+1).padStart(3)}     *        *        *     Request timed out.`);}
  if(!ov)return;tp('');tp(j.stop?'^C':'Trace complete.');};
 C.nslookup=a=>{const host=a[0];tp('Server:  gw-01');tp('Address:  192.168.1.1');tp('');if(!host){tp('Interactive mode is not supported here. Try NSLOOKUP ommano.vercel.app');return;}const h=look(host);
  if(h&&!h.name){tp(`Name:    ${NAMES[h.ip]||'(no name)'}`);tp(`Address:  ${h.ip}`);return;}if(!h){tp(`*** gw-01 can't find ${host}: Non-existent domain`);return;}
  if(!h.ip.startsWith('192.168.'))tp('Non-authoritative answer:');tp(`Name:    ${h.name}`);tp(`Address:  ${h.ip}`);};
 C.shutdown=a=>{const o=(a[0]||'').toLowerCase();if(o==='/s'){tp('You are about to be signed out. Windows will shut down in less than a minute.');setTimeout(()=>power('shutdown'),900);}else if(o==='/r'){tp('Windows will restart in less than a minute.');setTimeout(()=>power('restart'),900);}else if(o==='/l'){setTimeout(()=>power('signout'),300);}else if(o==='/a'){tp('Unable to abort the system shutdown because no shutdown was in progress.(1116)');}else tpl(`Usage: shutdown [/s | /r | /l | /a]

    /s    Shut down the computer.
    /r    Full shutdown and restart the computer.
    /l    Log off.
    /a    Abort a system shutdown.`);};
 C.doskey=a=>{if(/\/history/i.test(a[0]||''))T.hist.slice(0,-1).forEach(h=>tp(h));};
 const split=s=>{const out=[];s.replace(/"([^"]*)"|(\S+)/g,(m,q,w)=>{out.push(q!=null?q:w);});return out;};
 const run=async line=>{let raw=line.trim();if(!raw)return;
  raw=raw.replace(/^cd\.\./i,'cd ..').replace(/^cd\\/i,'cd \\');
  const parts=split(raw);let c=parts[0].toLowerCase().replace(/\.exe$/,'');const args=parts.slice(1);
  if(/^[a-z]:$/i.test(c)){if(c!=='c:')tp('The system cannot find the drive specified.');return;}
  if(Object.prototype.hasOwnProperty.call(C,c)){try{await C[c](args,raw);}catch(e){tp('The system cannot complete the command.');}return;}
  const r=resolve(T.cwd,raw);if(r.node&&r.node.t==='f'){openPath(r.path);return;}
  tp(`'${parts[0]}' is not recognized as an internal or external command,`);tp('operable program or batch file.');};
 const submit=async()=>{if(T.job)return;const line=tIn.value;tIn.value='';T.tab=null;tp(prompt()+line,'echo');if(line.trim()){T.hist.push(line);}T.hi=T.hist.length;tLn.hidden=true;await run(line);T.job=null;if(!ov||!W$('term').classList.contains('on'))return;if(line.trim()&&!/^cls$/i.test(line.trim()))tp('');setPrompt();if(topWin()===W$('term'))tIn.focus({preventScroll:true});};
 const complete=()=>{const v=tIn.value,m=v.match(/^(.*?)(\S*)$/),pre=m[2];if(!T.tab||T.tab.base!==m[1]||!T.tab.list.includes(v)){const sl=pre.lastIndexOf('\\'),dirPart=sl>=0?pre.slice(0,sl+1):'',stem=(sl>=0?pre.slice(sl+1):pre).toLowerCase();const dn=dirPart?resolve(T.cwd,dirPart).node:nodeAt(T.cwd);if(!dn||dn.t!=='d')return;const list=Object.keys(dn.c).filter(k=>k.toLowerCase().startsWith(stem)).map(k=>m[1]+dirPart+(/\s/.test(k)?`"${k}"`:k));if(!m[1]&&stem){const cm=Object.keys(C).filter(k=>k.startsWith(stem));list.unshift(...cm);}if(!list.length)return;T.tab={base:m[1],list,i:0};}else T.tab.i=(T.tab.i+1)%T.tab.list.length;tIn.value=T.tab.list[T.tab.i];};
 tIn.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();e.stopPropagation();submit();}
  else if(e.key==='ArrowUp'){e.preventDefault();if(T.hi>0){T.hi--;tIn.value=T.hist[T.hi];}}
  else if(e.key==='ArrowDown'){e.preventDefault();if(T.hi<T.hist.length-1){T.hi++;tIn.value=T.hist[T.hi];}else{T.hi=T.hist.length;tIn.value='';}}
  else if(e.key==='Tab'){e.preventDefault();e.stopPropagation();complete();}
  else if(e.key==='Escape'){e.preventDefault();e.stopPropagation();tIn.value='';}
  else if(e.ctrlKey&&e.key.toLowerCase()==='c'&&tIn.selectionEnd===tIn.selectionStart){tp(prompt()+tIn.value+'^C','echo');tIn.value='';e.preventDefault();}
  else if(e.ctrlKey&&e.key.toLowerCase()==='l'){e.preventDefault();C.cls();}});
 W$('term').addEventListener('keydown',e=>{if(T.job&&e.ctrlKey&&e.key.toLowerCase()==='c'){e.preventDefault();T.job.stop=true;}});

 /* ---- virtual keyboard ---- */
 let lastField=null,vShift=false,vCaps=false,vCtrl=false;const SH={'1':'!','2':'@','3':'#','4':'$','5':'%','6':'^','7':'&','8':'*','9':'(','0':')','-':'_','=':'+','[':'{',']':'}','\\':'|',';':':',"'":'"',',':'<','.':'>','/':'?','`':'~'};
 ov.addEventListener('focusin',e=>{if(e.target.matches('input:not([type=range]),textarea'))lastField=e.target;});
 const markMods=()=>{$$('.ky[data-k=shift]').forEach(k=>k.classList.toggle('lit',vShift));$$('.ky[data-k=control]').forEach(k=>k.classList.toggle('lit',vCtrl));};
 const usable=f=>f&&f.isConnected&&f.offsetParent&&!f.closest('[hidden]')&&getComputedStyle(f.closest('.v')||f).visibility!=='hidden'&&(!f.closest('.win')||f.closest('.win').classList.contains('on'));
 const keyAt=(x,y)=>{let best=null,bd=1e9;for(const k of $$('.ky')){const r=k.getBoundingClientRect();if(x>=r.left-1&&x<=r.right+1&&y>=r.top-1&&y<=r.bottom+1){const d=Math.hypot(x-(r.left+r.right)/2,y-(r.top+r.bottom)/2);if(d<bd){bd=d;best=k;}}}return best;};
 $('.deck3d').addEventListener('pointerdown',e=>{e.preventDefault();const kEl=e.target.closest('.ky')||keyAt(e.clientX,e.clientY);if(!kEl)return;const k=kEl.dataset.k;keyDown(k);
  if(stage==='lock'){unlock();return;}if(stage==='sleep'){lockScreen();return;}if(stage==='err'){if(k==='enter'||k===' ')$('.ok').click();return;}
  if(k==='shift'){vShift=!vShift;markMods();return;}if(k==='control'){vCtrl=!vCtrl;markMods();return;}if(k==='capslock'){vCaps=!vCaps;$$('.ky[data-k=capslock]').forEach(x=>x.classList.toggle('lit',vCaps));return;}
  if(k==='meta'){if(stage==='desk')openStart(false);return;}
  const f=usable(lastField)?lastField:(stage==='login'?pwi:stage==='desk'&&W$('term').classList.contains('on')?tIn:null);
  if(!f){if(stage==='desk'&&k.length===1&&k!==' '){openStart(true);setTimeout(()=>{const i=$('.sm-in');i.value+=k;smFilter();},40);}return;}
  f.focus({preventScroll:true});
  const fire=(key,o={})=>f.dispatchEvent(new KeyboardEvent('keydown',Object.assign({key,bubbles:true,cancelable:true},o)));
  if(vCtrl&&k.length===1){vCtrl=false;markMods();fire(k,{ctrlKey:true});return;}
  if(k==='enter'){if(f.tagName==='TEXTAREA'){f.setRangeText('\n',f.selectionStart,f.selectionEnd,'end');f.dispatchEvent(new Event('input',{bubbles:true}));}else fire('Enter');return;}
  if(k==='backspace'){const s=f.selectionStart,en=f.selectionEnd;if(s===en&&s>0)f.setRangeText('',s-1,s,'end');else f.setRangeText('',s,en,'end');f.dispatchEvent(new Event('input',{bubbles:true}));return;}
  if(k==='delete'){const s=f.selectionStart,en=f.selectionEnd;f.setRangeText('',s,s===en?s+1:en,'end');f.dispatchEvent(new Event('input',{bubbles:true}));return;}
  if(k==='tab'){fire('Tab');return;}if(k==='escape'){fire('Escape');return;}
  if(k==='arrowup'){fire('ArrowUp');return;}
  if(k==='arrowleft'||k==='arrowright'){const p=Math.max(0,Math.min(f.value.length,f.selectionStart+(k==='arrowleft'?-1:1)));f.setSelectionRange(p,p);return;}
  if(k.length!==1)return;let ch=k;if(/[a-z]/.test(ch)){if(vShift!==vCaps)ch=ch.toUpperCase();}else if(vShift&&SH[ch])ch=SH[ch];
  f.setRangeText(ch,f.selectionStart,f.selectionEnd,'end');f.dispatchEvent(new Event('input',{bubbles:true}));if(vShift){vShift=false;markMods();}});
 $('.pad').addEventListener('click',()=>{const t=topWin();if(t){const x=t.querySelector('input,textarea');x&&x.focus({preventScroll:true});}});

 /* ---- global keys ---- */
 const skip=()=>finish();
 $('.ix-skip').addEventListener('click',skip);
 ov.addEventListener('keydown',e=>{keyDown(e.key);
  if(e.key==='Escape'){const open=MENUS.some(m=>!$(m).hidden);if(open){closeMenus();return;}if(e.target.closest('.win')||e.target===pwi)return;skip();return;}
  if(stage==='sleep'){e.preventDefault();lockScreen();return;}
  if(stage==='lock'&&!['Tab','Shift','Control','Alt','Meta','CapsLock'].includes(e.key)){e.preventDefault();unlock();return;}
  if(stage==='desk'&&e.key==='Meta'){e.preventDefault();openStart(false);return;}
  if(e.key==='Enter'&&!e.target.closest('button')&&e.target.tagName!=='TEXTAREA'&&!e.target.closest('.win,.sm,.bc')){e.preventDefault();if(stage==='login')signin();}
  if(e.key==='Tab'&&!e.defaultPrevented){const f=[...ov.querySelectorAll('button,input,textarea,[tabindex="0"]')].filter(x=>x.offsetParent&&getComputedStyle(x).visibility!=='hidden'&&!x.closest('[hidden]'));if(!f.length)return;const i=f.indexOf(document.activeElement);if(e.shiftKey&&i<=0){e.preventDefault();f[f.length-1].focus();}else if(!e.shiftKey&&i===f.length-1){e.preventDefault();f[0].focus();}}});
 ov.querySelector('.lk').focus({preventScroll:true});
 ov._tick=tick;
 if(opts&&opts.desk){stage='desk';welcomed=true;view('desk');$('.di[data-a=web]').classList.remove('pulse');B.page='site';const w=openWin('web');show('site','ommano.vercel.app','Omphile Maano — Portfolio');focusWin(w);
  const y=opts.y||0;hint('');requestAnimationFrame(()=>{fitDoc();$('.bc-sc').scrollTop=y*zf();const st=$('.ix-stage');
   if(!RM&&st.animate){busy=true;st.animate([{transform:zt()},{transform:'none'}],{duration:1000,easing:'cubic-bezier(.6,0,.2,1)'}).finished.then(()=>{busy=false;if(ov)hint('Back on Windows. Scroll the page, or open anything else');});}
   else hint('Back on Windows. Scroll the page, or open anything else');});
  $('.bc').focus({preventScroll:true});}
}
function finish(after,y=0){if(!ov)return;try{sessionStorage.setItem('om-intro','1');}catch(e){}const o=ov;if(o._stopAudio)o._stopAudio();ov=null;busy=false;clearInterval(o._tick);const vp=document.querySelector('meta[name=viewport]');if(vp&&vp.dataset.orig){vp.content=vp.dataset.orig;}document.documentElement.classList.remove('intro-on');scrollTo({top:y,left:0,behavior:'instant'});
 o.classList.add('out');setTimeout(()=>o.remove(),550);dispatchEvent(new Event('resize'));
 if(after)setTimeout(after,RM?0:450);}
let seen=false;try{seen=sessionStorage.getItem('om-intro')==='1';}catch(e){}
window.playIntro=()=>{scrollTo(0,0);start();};
const bk=document.createElement('button');bk.type='button';bk.className='bk-win';bk.setAttribute('aria-label','Back to the Windows desktop');
bk.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="8.4" height="8.4" rx="1"/><rect x="12.6" y="3" width="8.4" height="8.4" rx="1"/><rect x="3" y="12.6" width="8.4" height="8.4" rx="1"/><rect x="12.6" y="12.6" width="8.4" height="8.4" rx="1"/></svg><span>Back to Windows</span>';
bk.addEventListener('click',()=>{if(!ov)start({desk:true,y:scrollY});});document.body.appendChild(bk);
if(!seen&&!window.__omIntroManual)start();
})();