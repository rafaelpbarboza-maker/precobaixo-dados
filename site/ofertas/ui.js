/* Preço Baixo Club — peças do visual novo (dez/2026). Usa window.PBC (common.js).
   Também roda no computador da Central (Node) para gerar a versão já pronta das páginas. */
(function (root) {
  var P = root.PBC = root.PBC || {};
  var E = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var URLOK = function (u) { return /^https:\/\//i.test(u || '') ? u : '#'; };
  P.E = E;
  /* 27/12: foto no tamanho do quadro (a loja entrega a versão menor); se a menor falhar, volta a original */
  P.foto = function (u, n) {
    u = String(u || ''); n = n || 400;
    if (/^https:\/\/m\.media-amazon\.com\//.test(u)) return u.replace(/\._AC_S[LXY]\d+_\./, '._AC_SL' + n + '_.');
    if (/^https:\/\/(a-static\.mlcdn\.com\.br|imgnike-a\.akamaihd\.net)\//.test(u)) return u.replace(/\/\d{3,4}x\d{3,4}\//, '/' + n + 'x' + n + '/');
    if (/^https:\/\/[a-z0-9-]+\.vteximg\.com\.br\/arquivos\/ids\/\d+\//.test(u)) return u.replace(/(\/arquivos\/ids\/\d+)\//, '$1-' + n + '-' + n + '/');
    if (/^https:\/\/(down-br\.img\.susercontent\.com|cf\.shopee\.com\.br)\/file\/[^?_]+$/.test(u)) return u + '_tn';
    if (/^https:\/\/cdn\.shopify\.com\/[^?]+$/.test(u)) return u + '?width=' + n;
    return u;
  };
  P.oferta = function (o) { return '/ofertas/oferta/?id=' + encodeURIComponent(o.id); };
  P.naLoja = function (st) { return (/^mercado livre$/i.test(st || '') ? 'no ' : 'na ') + (st || 'loja'); };
  /* preço grande com centavos pequenos: R$ 1.234,56 */
  P.preco = function (p) {
    var s = String(p || '').replace(/^R\$\s*/, ''), m = s.match(/^([\d.]+)(?:,(\d{1,2}))?/);
    if (!m) return E(p);
    return '<span class="rs">R$</span>' + m[1] + '<span class="cs">,' + (m[2] ? (m[2] + '0').slice(0, 2) : '00') + '</span>';
  };
  /* "no Pix ou R$ 1.299 em 10x" -> pílula verde "no Pix" + resto da condição */
  P.pag = function (pay) {
    pay = String(pay || '').replace(/\s*\(?\d+\s?% off[^)]*\)?/gi, '').replace(/\s{2,}/g, ' ').trim(); if (!pay) return '';
    var px = /^no pix\b/i.test(pay), resto = pay.replace(/^no pix\b\s*(ou)?/i, '').trim();
    return (px ? '<span class="pix">no Pix</span>' : '') + (resto ? '<div class="pg">' + E(resto) + '</div>' : '');
  };
  P.selo = function (o) {
    var b = String(o.badge || '');
    if (o.hist || /menor pre/i.test(b)) return '<span class="sl v">' + E(b && /menor pre/i.test(b) ? b : 'Menor preço recente') + '</span>';
    if (/cupom/i.test(b)) return '<span class="sl c">' + E(b) + '</span>';
    return '<span class="sl">Preço conferido</span>';
  };
  P.img = function (o, alt, cedo) {
    if (!o.img) return ''; var u = URLOK(o.img), m = P.foto(u, 400);
    return '<img src="' + E(m) + '"' + (m !== u ? ' data-o="' + E(u) + '" onerror="this.onerror=null;this.src=this.getAttribute(\'data-o\')"' : '') + ' alt="' + E(alt || '') + '" width="400" height="400"' + (cedo ? ' fetchpriority="high"' : ' loading="lazy"') + ' decoding="async" referrerpolicy="no-referrer">';
  };
  P.ago2 = function (iso) { return P.ago ? P.ago(iso) : ''; };
  /* cartão de produto (grade e trilho) */
  P.card = function (o) {
    return '<a class="pc" href="' + P.oferta(o) + '"><div class="im">' + P.img(o, o.title) + P.selo(o) + '</div><div class="bd"><h3>' + E(o.title) + '</h3>' +
      (o.old ? '<div class="de">Antes: <s>' + E(o.old) + '</s></div>' : '') +
      '<div class="pr">' + P.preco(o.price) + '</div>' + P.pag(o.pay) +
      '<div class="lj"><b>' + E(o.store) + '</b>' + (P.ago2(o.checked) ? '<span>conferido ' + E(P.ago2(o.checked)) + '</span>' : '') + '</div></div></a>';
  };
  P.mini = function (o, cedo) {
    return '<a class="mi2" href="' + P.oferta(o) + '"><div class="f">' + P.img(o, o.title, cedo === true) + '</div><b class="pr">' + P.preco(o.price) + '</b><span>' + E(o.title) + '</span></a>';
  };
  P.painel = function (t, sub, cor, lista, link, cedo) {
    if (lista.length < 4) return '';
    return '<section class="pn ' + cor + '"><div class="pt"><div><h2>' + E(t) + '</h2><small>' + E(sub) + '</small></div><a href="' + link + '" aria-label="Ver mais: ' + E(t) + '">›</a></div><div class="g4">' + lista.slice(0, 4).map(function (o) { return P.mini(o, cedo === true); }).join('') + '</div></section>';
  };
  P.codigo = function (c) { var m = String(c.code || '').match(/^(.*?)\s*\((.+)\)\s*$/); return m ? m[1] : String(c.code || ''); };
  P.cupom = function (c) {
    var cod = P.codigo(c), copia = P.isCode && P.isCode(cod), v = String(c.value || '');
    var regra = String(c.rule || '').split(';'), r1 = regra[0] || '', r2 = (regra[1] || '').trim();
    var dentro = '<div class="v' + (v.length > 9 ? ' lg' : '') + '">' + E(v) + '<small>' + E(c.store) + '</small></div><div class="r"><b>' + E(r1 || ('Cupom ' + c.store)) + '</b>' + (r2 ? '<span>' + E(r2) + '</span>' : '') + (c.w ? '<span class="w">' + E(c.w) + '</span>' : '') +
      '<i>' + (copia ? 'Copiar código: ' + E(cod) : 'Ativar na loja ›') + '</i></div>';
    if (copia) return '<button type="button" class="cup js-cp" data-store="' + E(c.store) + '" data-code="' + E(cod) + '">' + dentro + '</button>';
    return '<a class="cup" href="' + E(P.couponUrl ? P.couponUrl(c) : '#') + '" target="_blank" rel="nofollow sponsored noopener">' + dentro + '</a>';
  };
  /* cupons fixos da loja do Clube na Magalu */
  P.CUPONS_FIXOS = [
    { store: 'Magalu', code: '50BAIXOCLUB', value: 'R$ 50 OFF', rule: 'compras a partir de R$ 2.499,90; em produtos vendidos e entregues pela Magalu' },
    { store: 'Magalu', code: '70BAIXOCLUB', value: 'R$ 70 OFF', rule: 'compras a partir de R$ 3.499,90; em produtos vendidos e entregues pela Magalu' },
    { store: 'Magalu', code: '100BAIXOCLUB', value: 'R$ 100 OFF', rule: 'compras a partir de R$ 4.999,90; em produtos vendidos e entregues pela Magalu' }
  ];
  P.cuponsValendo = function (lista, agora) {
    agora = agora || Date.now();
    var vivos = (lista || []).filter(function (c) {
      if (!c || !c.code || !c.store) return false;
      var exp = Date.parse(c.expires || ''); if (exp && exp < agora) return false;
      var chk = Date.parse(c.checked || ''); if (!exp && chk && agora - chk > 48 * 3600000) return false;
      return true;
    }).sort(function (a, b) { return (Date.parse(b.checked) || 0) - (Date.parse(a.checked) || 0); });
    var vistos = {}, out = [];
    vivos.concat(P.CUPONS_FIXOS).forEach(function (c) { var k = (c.store + '|' + P.codigo(c)).toUpperCase(); if (!vistos[k]) { vistos[k] = 1; out.push(c); } });
    return out;
  };
  /* categorias com página própria (as 10 páginas /ofertas/c/) e grupos de nicho */
  P.PAGS_CAT = [
    ['celulares', 'Celulares', '📱'], ['iphone', 'iPhone', '🍎'], ['smart-tv', 'Smart TV', '📺'], ['air-fryer', 'Air fryer', '🍟'],
    ['fone-de-ouvido', 'Fones', '🎧'], ['smartwatch', 'Smartwatch', '⌚'], ['notebook', 'Notebook', '💻'], ['cafeteira', 'Cafeteira', '☕'],
    ['maquina-de-lavar', 'Máquina de lavar', '🧺'], ['geladeira', 'Geladeira', '🧊']
  ];
  P.CURTO = { 'Smartphones, Eletrônicos e TV': 'Eletrônicos', 'Informática e Games': 'Informática e Games', 'Casa e Eletrodomésticos': 'Casa e Eletro', 'Moda e Acessórios': 'Moda', 'Bebês e Crianças': 'Bebês', 'Saúde e Beleza': 'Beleza', 'Esporte e Suplementos': 'Esporte', 'Supermercado': 'Mercado', 'Ferramentas e Jardim': 'Ferramentas', 'Pet': 'Pet', 'Livros e Papelaria': 'Livros' };
  P.ICONE = { 'Smartphones, Eletrônicos e TV': '📱', 'Informática e Games': '🎮', 'Casa e Eletrodomésticos': '🏠', 'Moda e Acessórios': '👟', 'Bebês e Crianças': '🧸', 'Saúde e Beleza': '💄', 'Esporte e Suplementos': '🏋️', 'Supermercado': '🛒', 'Ferramentas e Jardim': '🔧', 'Pet': '🐾', 'Livros e Papelaria': '📚' };
  P.catUrl = function (c, s) { return '/ofertas/todas/?cat=' + encodeURIComponent(c) + (s ? '&sub=' + encodeURIComponent(s) : ''); };

  /* ordem "do Clube": destaque > grupo > menor preço > recente, com um pouco de variedade por visita */
  P.semente = 'pbc';
  P.misturar = function (l) {
    var t = function (o) { return Date.parse(o.checked) || 0; }, agora = Date.now(), m = {};
    var jit = function (o) { var h = 2166136261, s = P.semente + '|' + o.id; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0) / 4294967296; };
    l.forEach(function (o) { var hrs = (agora - t(o)) / 36e5; m[o.id] = (o.featured ? 2 : 0) + (o.group ? 1 : 0) + (o.hist ? 1 : 0) + (hrs < 6 ? .6 : hrs < 24 ? .3 : 0) + jit(o) * 1.6; });
    return l.slice().sort(function (a, b) { return m[b.id] - m[a.id] || t(b) - t(a); });
  };
  /* a vitrine (página inicial e /ofertas/): devolve os pedaços prontos */
  P.vitrine = function (d) {
    var TODAS = (d.offers || []).filter(function (o) { return o.img; }), usados = {};
    var pega = function (l, n, f) { var a = []; l.forEach(function (o) { if (a.length < n && !usados[o.id] && (!f || f(o))) a.push(o); }); a.forEach(function (o) { usados[o.id] = 1; }); return a; };
    var top = P.misturar(TODAS), hist = top.filter(function (o) { return o.hist; });
    var porCat = {}; TODAS.forEach(function (o) { if (o.cat) (porCat[o.cat] = porCat[o.cat] || []).push(o); });
    var cats = (P.CATS || []).map(function (c) { return c[0]; }).filter(function (c) { return porCat[c]; }).sort(function (a, b) { return porCat[b].length - porCat[a].length; });
    var cores = ['p3', 'p4', 'p5', 'p2', 'p1'], k = 0, pn = '';
    pn += P.painel('Achados do dia', 'escolhidos pelo Clube', 'p1', pega(top, 4), '/ofertas/todas/', true);
    if (hist.length >= 4) pn += P.painel('Menor preço recente', 'abaixo do que costuma custar', 'p2', pega(hist, 4), '/ofertas/todas/?ordem=historico');
    cats.forEach(function (c) { if (porCat[c].length >= 4 && k < 5) { var h = P.painel(P.CURTO[c] || c, porCat[c].length + ' ofertas conferidas', cores[k % cores.length], pega(P.misturar(porCat[c]), 4), P.catUrl(c)); if (h) { pn += h; k++; } } });
    var doDia = pega(top, 12), menor = pega(hist.length >= 6 ? hist : top, 12), recentes = pega(TODAS.slice().sort(function (a, b) { return (Date.parse(b.checked) || 0) - (Date.parse(a.checked) || 0); }), 12);
    var bolas = P.PAGS_CAT.map(function (c) { return '<a href="/ofertas/c/' + c[0] + '/"><i>' + c[2] + '</i>' + E(c[1]) + '</a>'; }).join('') +
      cats.map(function (c) { return '<a href="' + P.catUrl(c) + '"><i>' + (P.ICONE[c] || '🛍️') + '</i>' + E(P.CURTO[c] || c) + '</a>'; }).join('');
    return { paineis: pn, doDia: doDia.map(P.card).join(''), menor: menor.map(P.card).join(''), recentes: recentes.map(P.card).join(''), bolas: bolas, total: (d.offers || []).length, cupons: P.cuponsValendo(d.coupons).slice(0, 10).map(P.cupom).join('') };
  };

  if (typeof document === 'undefined') { if (typeof module !== 'undefined') module.exports = P; return; }

  /* ===== só no navegador ===== */
  P.roda = function () {
    var f = document.getElementById('fila2'), p = document.getElementById('pts'); if (!f || !f.children.length) return;
    p.innerHTML = '';
    for (var k = 0; k < f.children.length; k++) p.appendChild(document.createElement('i'));
    var passo = function () { return f.children[0].offsetWidth + 10; };
    function marca() { var i = Math.round(f.scrollLeft / passo()); [].forEach.call(p.children, function (e, j) { e.className = j === i ? 'on' : ''; }); }
    f.addEventListener('scroll', marca, { passive: true });
    /* 27/12: o carrossel não anda mais sozinho; setas para quem usa mouse ou teclado */
    var r = f.parentNode;
    if (r && !r.querySelector('.rb')) [['e', '‹', 'Painéis anteriores', -1], ['d', '›', 'Próximos painéis', 1]].forEach(function (b) {
      var el = document.createElement('button'); el.type = 'button'; el.className = 'rb ' + b[0]; el.setAttribute('aria-label', b[2]); el.textContent = b[1];
      el.onclick = function () { f.scrollLeft += b[3] * passo(); }; r.appendChild(el);
    });
    marca(); clearInterval(P._roda);
  };
  P.ligarCupons = function (raiz) {
    [].forEach.call((raiz || document).querySelectorAll('.js-cp'), function (b) {
      b.onclick = function () { P.copy(b.getAttribute('data-code'), 'Cupom ' + b.getAttribute('data-code') + ' copiado'); b.classList.add('ok'); var i = b.querySelector('.r i'); if (i) i.textContent = 'Código copiado ✓'; try { fbq('trackCustom', 'CopiouCupom', { loja: b.getAttribute('data-store') || '', cupom: b.getAttribute('data-code') }); } catch (_) {} };
    });
  };
  try { var s = sessionStorage.getItem('pbcSeed'); if (!s) { s = String(Math.floor(Math.random() * 1e9)); sessionStorage.setItem('pbcSeed', s); } P.semente = s; } catch (_) {}
  /* busca do topo: vai para a lista de ofertas */
  document.addEventListener('submit', function (e) {
    var f = e.target; if (!f || !f.classList || !f.classList.contains('busca')) return;
    e.preventDefault(); var q = (f.querySelector('input').value || '').trim();
    try { if (q.length >= 3) fbq('track', 'Search', { search_string: q }); } catch (_) {}
    location.href = '/ofertas/todas/' + (q ? '?q=' + encodeURIComponent(q) : '');
  });
  /* seguir Instagram / Shopee Vídeo */
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href*="instagram.com"],a[href*="shp.ee"]'); if (!a) return;
    try { fbq('trackCustom', 'SeguirCanal', { canal: /instagram/.test(a.href) ? 'instagram' : 'shopee_video' }); } catch (_) {}
  });
  document.addEventListener('DOMContentLoaded', function () { P.roda(); P.ligarCupons(); });
})(typeof window !== 'undefined' ? window : globalThis);
