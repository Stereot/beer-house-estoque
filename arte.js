/* Desenhos dos produtos e ícones, usados pelo gestor e pelo totem.
   Desenhos próprios e genéricos (formato da embalagem + nome), sem logotipos. */
(function(){
'use strict';
const semAcento = s => String(s||'').normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase();
const limpo = s => String(s||'').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* ---------- ícones de linha ---------- */
const I = {
  lata:'<path d="M7 5l1-2h8l1 2v14l-1 2H8l-1-2zM7 6h10M7 18h10"/>',
  longneck:'<path d="M10 2h4v6l2 4v8a2 2 0 01-2 2h-4a2 2 0 01-2-2v-8l2-4zM8 14h8"/>',
  garrafa:'<path d="M10 2h4v5c0 2 3 3 3 6v7a2 2 0 01-2 2H9a2 2 0 01-2-2v-7c0-3 3-4 3-6zM7 14h10M7 18h10"/>',
  taca:'<path d="M7 3h10l-1 7a4 4 0 01-8 0zM12 14v7M8 21h8"/>',
  copo:'<path d="M6 4h12l-2 17H8zM7 11h10"/>',
  pet:'<path d="M10 2h4v3l3 4v11a2 2 0 01-2 2H9a2 2 0 01-2-2V9l3-4zM7 12h10M7 16h10"/>',
  gota:'<path d="M12 3c4 5 6 8 6 11a6 6 0 01-12 0c0-3 2-6 6-11z"/>',
  raio:'<path d="M13 2L5 14h6l-1 8 9-12h-6z"/>',
  floco:'<path d="M12 2v20M3.5 7l17 10M20.500 7l-17 10M9 4l3 3 3-3M9 20l3-3 3 3"/>',
  chama:'<path d="M12 3c1 4 6 6 6 11a6 6 0 01-12 0c0-2 1-4 3-5 0 2 1 3 2 3 1-3-1-5 1-9z"/>',
  maco:'<path d="M6 6h12v15H6zM6 10h12M9 3h6v3"/>',
  pacote:'<path d="M6 3h12l-1 4 1 14H6l1-14zM7 7h10"/>',
  caixa:'<path d="M21 8l-9-5-9 5 9 5zM3 8v8l9 5 9-5V8M12 13v8"/>',
  estrela:'<path d="M12 3l2.700 5.800 6.300.8-4.600 4.300 1.200 6.200L12 17l-5.600 3.100 1.200-6.200L3 9.600l6.300-.8z"/>',
  carrinho:'<path d="M3 4h2l2.500 11h10L20 7H6"/><circle cx="9" cy="19.500" r="1.500"/><circle cx="16" cy="19.500" r="1.500"/>',
  cartao:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18M7 15h4"/>',
  qr:'<path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zM18 18h2v2h-2zM18 14h2M14 18v2"/>',
  certo:'<path d="M5 12.500l4.500 4.500L19 7"/>',
  x:'<path d="M6 6l12 12M18 6L6 18"/>',
  impressora:'<path d="M7 9V3h10v6M7 17H4v-8h16v8h-3M7 14h10v7H7z"/>',
  tela:'<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',
  recarregar:'<path d="M20 11a8 8 0 10-2 6M20 5v6h-6"/>',
  barras:'<path d="M4 5v14M8 5v14M11 5v14M15 5v14M17.500 5v14M20 5v14"/>',
  grafico:'<path d="M4 20h16M7 16v-5M12 16V6M17 16v-8"/>',
  caderno:'<path d="M6 3h12v18H6zM9 3v18M12 8h3M12 12h3"/>',
  lista:'<path d="M4 6l1.500 1.500L8 5M4 13l1.500 1.500L8 12M11 6.500h9M11 13.500h9M11 19h9"/>',
  relogio:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  baixar:'<path d="M12 4v11M7 11l5 5 5-5M5 20h14"/>',
  enviar:'<path d="M12 16V4M7 9l5-5 5 5M5 20h14"/>',
  pasta:'<path d="M3 6h6l2 2h10v11H3z"/>',
  planilha:'<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M4 10h16M4 15h16M10 4v16"/>',
  frasco:'<path d="M9 3h6M10 3v6l-5 10a1.500 1.500 0 001.500 2h11a1.500 1.500 0 001.500-2L14 9V3M8 15h8"/>',
  lixo:'<path d="M4 6h16M9 6V4h6v2M6 6l1 15h10l1-15M10 10v7M14 10v7"/>',
  ajustes:'<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>',
  link:'<path d="M10 14a4 4 0 006 0l3-3a4 4 0 00-6-6l-1 1M14 10a4 4 0 00-6 0l-3 3a4 4 0 006 6l1-1"/>',
  sair:'<path d="M14 4H5v16h9M10 12h11M17 8l4 4-4 4"/>',
  cadeado:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 018 0v4"/>',
  camera:'<path d="M4 7h4l2-3h4l2 3h4v13H4z"/><circle cx="12" cy="13" r="3.500"/>'
};
function ic(nome){ return '<svg class="ic-l" viewBox="0 0 24 24" aria-hidden="true" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + (I[nome] || I.caixa) + '</svg>'; }

/* ---------- que embalagem desenhar ---------- */
function tipo(p){
  const c = semAcento(p.cat), n = semAcento(p.nome);
  if(/cigarr|tabac|fumo|charuto/.test(c+n)) return 'cigarro';
  if(/gelo/.test(c+n)) return 'gelo';
  if(/carv/.test(c+n)) return 'carvao';
  if(/vinho|espumante/.test(c+n)) return 'vinho';
  if(/destil/.test(c)) return 'destilado';
  if(/petis|salgad|amend/.test(c)) return 'pacote';
  if(/energ/.test(c)) return 'latafina';
  if(/agua/.test(c)) return 'agua';
  if(/refri|suco/.test(c)) return /lata/.test(n) ? 'lata' : 'pet';
  if(/long/.test(c+n)) return 'longneck';
  if(/600|litr|garraf|\b1l\b/.test(c+n)) return 'garrafa';
  if(/cerv|chop/.test(c) || /lata/.test(n)) return 'lata';
  return 'caixa';
}
const ICONE = {cigarro:'maco',gelo:'floco',carvao:'chama',vinho:'taca',destilado:'copo',pacote:'pacote',latafina:'raio',agua:'gota',lata:'lata',pet:'pet',longneck:'longneck',garrafa:'garrafa',caixa:'caixa'};
const icCat = cat => ic(/refri/.test(semAcento(cat)) ? 'pet' : ICONE[tipo({cat, nome:''})]);

/* cor da embalagem: pelo nome; se não conhece, uma cor fixa sorteada pelo próprio nome */
const CORES = [[/guarana/,"#1f7a3d"],[/skol|antarctica|corona|original|spaten pils/,'#d99a1c'],[/brahma|budweiser|bud\b|itaipava|coca|smirnoff|campari/,'#b4232a'],[/heineken|spaten|stella|guarana|sprite|becks|tanqueray/,'#1f7a3d'],
  [/amstel|bohemia|fanta|schin/,'#c2570c'],[/red bull|pepsi|absolut|eisenbahn/,'#1e4e8c'],[/monster|zero|jack|black/,'#2b2b2b'],[/agua|crystal|mineral/,'#2b86c5'],[/51|ypioca|cachaca|velho/,'#8a5a1f']];
const SORTE = ['#b45309','#1f7a3d','#1e4e8c','#b4232a','#6d3b8f','#0f766e','#8a5a1f'];
function cor(nome){
  const n = semAcento(nome); for(const [re, c] of CORES) if(re.test(n)) return c;
  let h = 0; for(const l of n) h = (h*31 + l.charCodeAt(0)) >>> 0; return SORTE[h % SORTE.length];
}
/* primeira palavra do nome no rótulo (tamanho ajustado pra caber) */
function rotulo(p, y, larg, fill, max){
  const w = String(p.nome||'').trim().split(/\s+/).find(x => x.length > 1) || ''; if(!w) return '';
  const t = Math.min(max || 13, larg/(w.length*.64));
  return '<text x="40" y="'+y+'" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="800" font-size="'+t.toFixed(1)+'" fill="'+fill+'">'+limpo(w)+'</text>';
}
const brilho = (x,y,w,h) => '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+w/2+'" fill="#fff" opacity=".28"/>';
const D = {
  lata:(p,c) => '<path d="M23 16l4-6h26l4 6v70l-4 6H27l-4-6z" fill="#c9c7c4"/><rect x="22" y="18" width="36" height="66" rx="3" fill="'+c+'"/><rect x="22" y="38" width="36" height="24" fill="#fff"/>'+rotulo(p,54,33,c)+brilho(26,21,4,60),
  latafina:(p,c) => '<path d="M27 12l3-5h20l3 5v76l-3 5H30l-3-5z" fill="#c9c7c4"/><rect x="26" y="14" width="28" height="72" rx="3" fill="'+c+'"/><rect x="26" y="38" width="28" height="22" fill="#fff"/>'+rotulo(p,52,26,c)+brilho(29,17,3,66),
  longneck:(p,c) => vidro('M35 6h10v22c0 6 9 9 9 20v42a4 4 0 01-4 4H30a4 4 0 01-4-4V48c0-11 9-14 9-20z',c,p,26,28,56,24),
  garrafa:(p,c) => vidro('M35 4h10v18c0 8 14 12 14 26v42a5 5 0 01-5 5H26a5 5 0 01-5-5V48c0-14 14-18 14-26z',c,p,21,38,54,28),
  vinho:(p,c) => '<path d="M35 4h10v26c0 4 11 6 11 15v46a4 4 0 01-4 4H28a4 4 0 01-4-4V45c0-9 11-11 11-15z" fill="#3b1220"/><rect x="34" y="4" width="12" height="16" rx="2" fill="'+c+'"/><rect x="24" y="54" width="32" height="26" fill="#f7f1e6"/>'+rotulo(p,71,29,'#3b1220')+brilho(28,46,3,44),
  destilado:(p,c) => '<rect x="34" y="4" width="12" height="13" rx="2" fill="'+c+'"/><path d="M35 17h10v9c8 2 13 6 13 13v50a5 5 0 01-5 5H27a5 5 0 01-5-5V39c0-7 5-11 13-13z" fill="#dfe7ea"/><path d="M24 46h32v42a4 4 0 01-4 4H28a4 4 0 01-4-4z" fill="'+c+'" opacity=".25"/><rect x="22" y="50" width="36" height="28" fill="'+c+'"/>'+rotulo(p,68,32,'#fff')+brilho(26,36,3,52),
  pet:(p,c) => '<rect x="33" y="3" width="14" height="8" rx="2" fill="'+c+'"/><path d="M35 11h10v6c2 6 13 9 13 20v50a7 7 0 01-7 7H29a7 7 0 01-7-7V37c0-11 11-14 13-20z" fill="'+c+'" opacity=".55"/><rect x="22" y="44" width="36" height="24" fill="'+c+'"/>'+rotulo(p,60,32,'#fff')+brilho(27,32,3,56),
  agua:(p,c) => '<rect x="34" y="5" width="12" height="7" rx="2" fill="'+c+'"/><path d="M36 12h8v6c2 5 12 7 12 17v52a7 7 0 01-7 7H31a7 7 0 01-7-7V35c0-10 10-12 12-17z" fill="#cfe6f5"/><rect x="24" y="44" width="32" height="22" fill="'+c+'"/>'+rotulo(p,59,28,'#fff')+brilho(28,32,3,56),
  gelo:p => saco('#d5eaf6','#2b86c5',p,'#fff','<g fill="#fff" stroke="#9cc9e4"><rect x="25" y="66" width="13" height="13" rx="2"/><rect x="41" y="70" width="13" height="13" rx="2"/><rect x="34" y="78" width="12" height="11" rx="2"/></g>'),
  carvao:p => saco('#d9c3a0','#3a332c',p,'#fff','<g fill="#3a332c"><path d="M25 80l6-9 9 2 2 10-9 5z"/><path d="M42 84l3-11 9-1 3 10-7 6z"/></g>'),
  cigarro:(p,c) => '<rect x="22" y="20" width="36" height="62" rx="3" fill="#f4f1ea"/><rect x="22" y="20" width="36" height="18" fill="'+c+'"/><rect x="26" y="12" width="6" height="10" fill="#e9dcc0"/><rect x="33" y="10" width="6" height="12" fill="#e9dcc0"/><rect x="40" y="13" width="6" height="9" fill="#e9dcc0"/>'+rotulo(p,60,32,'#1c1917'),
  pacote:(p,c) => '<path d="M18 12l4 4 4-4 4 4 5-4 5 4 5-4 5 4 4-4 4 4 4-4v76l-4-4-4 4-4-4-5 4-5-4-5 4-5-4-4 4-4-4-4 4z" fill="'+c+'"/><rect x="18" y="38" width="44" height="24" fill="#fff"/>'+rotulo(p,54,40,c),
  caixa:(p,c) => '<path d="M12 30l28-14 28 14v42L40 88 12 72z" fill="#d9c3a0"/><path d="M12 30l28 14v44L12 72z" fill="#cbb087"/><path d="M12 30l28 14 28-14" fill="none" stroke="#a98d62" stroke-width="2"/><path d="M33 20l28 14v10l-8 4V38L26 24z" fill="'+c+'" opacity=".8"/>'
};
function vidro(d, c, p, x, w, y, h){ return '<path d="'+d+'" fill="'+(c === '#1f7a3d' ? '#1b5e33' : '#6b3a12')+'"/><rect x="34" y="4" width="12" height="7" rx="2" fill="#d8b45a"/><rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="#fff"/><rect x="'+x+'" y="'+(y+h-4)+'" width="'+w+'" height="4" fill="'+c+'"/>'+rotulo(p,y+h/2+3,w-2,c)+brilho(x+4,50,3,40); }
function saco(corpo, faixa, p, txt, extra){ return '<path d="M30 8h20l-4 10c12 3 18 9 18 22v46a7 7 0 01-7 7H23a7 7 0 01-7-7V40c0-13 6-19 18-22z" fill="'+corpo+'"/><rect x="32" y="15" width="16" height="5" rx="2" fill="'+faixa+'"/><rect x="16" y="38" width="48" height="22" fill="'+faixa+'"/>'+rotulo(p,53,40,txt,14)+extra; }
function desenho(p){ return '<svg class="arte" viewBox="0 0 80 100" aria-hidden="true">' + D[tipo(p)](p, cor(p.nome)) + '</svg>'; }

/* foto cadastrada ou, sem ela (ou sem internet), o desenho */
function urlFoto(p){ const v = p.foto || ''; return window.BH_API && /^[a-f0-9]{32}$/.test(v) ? window.BH_API + '/foto?id=' + v : ''; }
function imagem(p){ const u = urlFoto(p); return desenho(p) + (u ? '<img class="foto" src="'+u+'" alt="" decoding="async" onerror="this.remove()">' : ''); }

/* reduz a foto antes de enviar (celular tira foto de vários MB) */
async function reduz(arquivo, lado){
  const img = new Image(), u = URL.createObjectURL(arquivo);
  try{ img.src = u; await img.decode(); }catch(e){ throw {msg:'Não deu para abrir essa imagem'}; }finally{ setTimeout(() => URL.revokeObjectURL(u), 1000); }
  const m = Math.min(img.naturalWidth, img.naturalHeight), t = Math.min(lado || 480, m), cv = document.createElement('canvas'); cv.width = cv.height = t;
  const x = cv.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0,0,t,t);
  x.drawImage(img, (img.naturalWidth-m)/2, (img.naturalHeight-m)/2, m, m, 0, 0, t, t);
  return cv.toDataURL('image/jpeg', .82);
}
window.Arte = {ic, icCat, desenho, imagem, urlFoto, reduz};
document.querySelectorAll('[data-ic]').forEach(e => { e.innerHTML = ic(e.dataset.ic) + e.innerHTML; });
})();
