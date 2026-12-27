/* Preço Baixo Club — o que cada página faz no navegador (lê body[data-pag]). Depende de common.js e ui.js. */
(function () {
  var P = window.PBC, E = P.E, $ = function (i) { return document.getElementById(i); };
  var pag = document.body.getAttribute('data-pag');
  var gerado = Date.parse(document.body.getAttribute('data-gerado') || '') || 0;
  var velho = !gerado || Date.now() - gerado > 24 * 3600e3;   // a versão pronta da página passou de 24 h
  var vazioTxt = function (o) { return '<div class="vazio">Nenhuma oferta ' + (o || '') + 'passou na nossa conferência nas últimas 24 horas. As novas saem primeiro no grupo do WhatsApp: <a class="js-wa" href="/whatsapp/">entre grátis</a> ou veja <a href="/ofertas/">as ofertas de hoje</a>.</div>'; };
  var porData = function (a, b) { return (Date.parse(b.checked) || 0) - (Date.parse(a.checked) || 0); };
  var put = function (id, h) { var el = $(id); if (el) el.innerHTML = h; return el; };

  /* ---------- vitrine (página inicial e /ofertas/) ---------- */
  function vitrine(d) {
    if (!d.offers.length) { if (velho) { put('fila2', ''); put('dodia', vazioTxt()); put('menor', ''); put('recentes', ''); } return; }
    var v = P.vitrine(d);
    put('fila2', v.paineis); put('bolas', v.bolas); put('dodia', v.doDia); put('menor', v.menor); put('recentes', v.recentes);
    if (v.cupons) put('cupons', v.cupons);
    var n = $('ntotal'); if (n) n.textContent = v.total + ' ofertas conferidas nas últimas 24 horas';
    P.roda(); P.ligarCupons();
  }

  /* ---------- todas as ofertas: busca e filtros ---------- */
  function todas(d) {
    var ALL = d.offers, qs = new URLSearchParams(location.search), POR = 48;
    var st = { cat: qs.get('cat') || '', sub: qs.get('sub') || '', ordem: qs.get('ordem') || 'destaques', q: qs.get('q') || '', loja: qs.get('loja') || '', n: POR };
    var bq = $('bq'); if (bq && st.q) bq.value = st.q;
    var LOJAS = ['Mercado Livre', 'Amazon', 'Shopee', 'Magalu'];
    ALL.forEach(function (o) { if (o.store && LOJAS.indexOf(o.store) < 0) LOJAS.push(o.store); });
    function sync() {
      var p = new URLSearchParams(); if (st.cat) p.set('cat', st.cat); if (st.sub) p.set('sub', st.sub); if (st.ordem !== 'destaques') p.set('ordem', st.ordem); if (st.q) p.set('q', st.q); if (st.loja) p.set('loja', st.loja);
      history.replaceState(null, '', location.pathname + (p.toString() ? '?' + p : ''));
    }
    function filtrar() {
      var q = P.norm(st.q);
      var l = ALL.filter(function (o) {
        if (st.cat && o.cat !== st.cat) return false; if (st.sub && o.sub !== st.sub) return false; if (st.loja && o.store !== st.loja) return false;
        if (q && P.norm(o.title + ' ' + o.store + ' ' + (o.cat || '') + ' ' + (o.sub || '')).indexOf(q) < 0) return false;
        if (st.ordem === 'historico' && !o.hist) return false; return true;
      });
      if (st.ordem === 'destaques') l = P.misturar(l); else l.sort(porData);
      return l;
    }
    function chip(txt, on, attrs, n) { return '<button type="button" class="' + (on ? 'on' : '') + '" ' + attrs + '>' + E(txt) + (n != null ? '<small>' + n + '</small>' : '') + '</button>'; }
    function render() {
      var base = ALL.filter(function (o) { return (!st.loja || o.store === st.loja); });
      var h = '<div class="lin" role="tablist"><span class="rot">Ordem</span>' + [['destaques', 'Destaques'], ['recentes', 'Mais recentes'], ['historico', 'Menor preço recente']].map(function (t) { return chip(t[1], st.ordem === t[0], 'data-ordem="' + t[0] + '"'); }).join('') + '</div>';
      h += '<div class="lin"><span class="rot">Loja</span>' + chip('Todas', !st.loja, 'data-loja=""', ALL.length) + LOJAS.map(function (l) { var n = ALL.filter(function (o) { return o.store === l; }).length; return n ? chip(l, st.loja === l, 'data-loja="' + E(l) + '"', n) : ''; }).join('') + '</div>';
      h += '<div class="lin"><span class="rot">Categoria</span>' + chip('Todas', !st.cat, 'data-cat=""') + (P.CATS || []).map(function (c) { var n = base.filter(function (o) { return o.cat === c[0]; }).length; return n ? chip(P.CURTO[c[0]] || c[0], st.cat === c[0], 'data-cat="' + E(c[0]) + '"', n) : ''; }).join('') + '</div>';
      if (st.cat) { var c = (P.CATS || []).filter(function (x) { return x[0] === st.cat; })[0]; if (c) h += '<div class="lin"><span class="rot">Tipo</span>' + chip('Tudo', !st.sub, 'data-sub=""') + c[1].map(function (s) { var n = base.filter(function (o) { return o.cat === st.cat && o.sub === s; }).length; return n ? chip(s, st.sub === s, 'data-sub="' + E(s) + '"', n) : ''; }).join('') + '</div>'; }
      put('filtros', h);
      var l = filtrar(), mostra = l.slice(0, st.n);
      var rot = st.sub || (st.cat ? (P.CURTO[st.cat] || st.cat) : st.ordem === 'recentes' ? 'Mais recentes' : st.ordem === 'historico' ? 'Menor preço recente' : 'Todas as ofertas');
      if (st.loja) rot += ' · ' + st.loja; if (st.q) rot += ' · busca "' + st.q + '"';
      put('rot', E(rot) + ' <span class="sub">· ' + l.length + (l.length === 1 ? ' oferta' : ' ofertas') + '</span>');
      put('lista', mostra.length ? mostra.map(P.card).join('') : '<div class="vazio" style="grid-column:1/-1">Nenhuma oferta encontrada aqui agora. <a class="js-wa" href="/whatsapp/">Entre no grupo</a> para ser avisado quando aparecer, ou <a href="/ofertas/todas/">veja todas as ofertas</a>.</div>');
      $('mais').hidden = l.length <= mostra.length;
      [].forEach.call($('filtros').querySelectorAll('button'), function (b) {
        b.onclick = function () {
          var a = b.dataset;
          if ('ordem' in a) st.ordem = a.ordem;
          if ('loja' in a) { st.loja = a.loja; try { if (st.loja) fbq('trackCustom', 'FiltroLoja', { loja: st.loja }); } catch (_) {} }
          if ('cat' in a) { st.cat = a.cat; st.sub = ''; try { if (st.cat) fbq('trackCustom', 'FiltroCategoria', { categoria: st.cat, subcategoria: '' }); } catch (_) {} }
          if ('sub' in a) { st.sub = a.sub; try { if (st.sub) fbq('trackCustom', 'FiltroCategoria', { categoria: st.cat, subcategoria: st.sub }); } catch (_) {} }
          st.n = POR; sync(); render();
        };
      });
    }
    $('mais').onclick = function () { st.n += POR; render(); };
    if (bq) { var t; bq.addEventListener('input', function () { st.q = bq.value.trim(); st.n = POR; clearTimeout(t); t = setTimeout(function () { sync(); render(); }, 250); }); }
    var f = document.querySelector('form.busca'); if (f) f.addEventListener('submit', function (e) { e.preventDefault(); e.stopImmediatePropagation(); st.q = bq.value.trim(); sync(); render(); try { if (st.q.length >= 3) fbq('track', 'Search', { search_string: st.q, content_category: st.cat }); } catch (_) {} }, true);
    if (!ALL.length) { put('filtros', ''); put('rot', 'Ofertas de hoje'); if (velho) put('lista', vazioTxt()); $('mais').hidden = true; return; }
    render();
  }

  /* ---------- uma oferta ---------- */
  function oferta(d) {
    var id = new URLSearchParams(location.search).get('id') || '', all = d.offers;
    var o = all.filter(function (x) { return String(x.id) === id; })[0];
    if (!o) {
      document.title = 'Oferta encerrada — veja as ofertas de hoje | Preço Baixo Club';
      var picks = P.misturar(all.filter(function (x) { return x.img; })).slice(0, 12);
      put('op', '<div class="bloco"><h1 class="tit">Essa oferta já saiu do ar</h1><p class="lead">Preço de promoção muda rápido, por isso cada oferta fica no site por pouco tempo.' + (picks.length ? ' Veja as que estão valendo agora, todas conferidas pela nossa equipe:' : '') + '</p></div>' +
        (picks.length ? '<div class="bloco"><div class="tt"><h2>Ofertas valendo agora</h2><a href="/ofertas/">Ver todas ›</a></div><div class="grade">' + picks.map(P.card).join('') + '</div></div>' : '') + grupoBox());
      return;
    }
    document.title = o.title + ' por ' + o.price + ' — Preço Baixo Club';
    var crumb = '<a href="/ofertas/">Ofertas</a>';
    if (o.cat) crumb += ' › <a href="' + P.catUrl(o.cat) + '">' + E(P.CURTO[o.cat] || o.cat) + '</a>';
    if (o.sub) crumb += ' › <a href="' + P.catUrl(o.cat, o.sub) + '">' + E(o.sub) + '</a>';
    put('crumb', crumb);
    var seller = String(o.seller || '').replace(/\s*\|\s*/g, ' · ').trim();
    if (seller && !/^(vendido|loja oficial|enviado)/i.test(seller)) seller = 'Vendido por ' + seller;
    var hist = (window.PBC_MAPA || {})[o.id];
    var why = (o.why || []).map(function (w) { return '<li>' + E(w) + '</li>'; }).join('');
    var h = '<div class="pp"><div class="galeria">' + (o.img ? '<img src="' + E(P.foto(P.safeUrl(o.img), 800)) + '" data-o="' + E(P.safeUrl(o.img)) + '" onerror="this.onerror=null;this.src=this.getAttribute(\'data-o\')" alt="' + E(o.title) + '" width="800" height="800" fetchpriority="high" decoding="async" referrerpolicy="no-referrer">' : '') + '</div>' +
      '<div class="info">' + P.selo(o).replace('class="sl', 'class="selo') + '<h1>' + E(o.title) + '</h1>' +
      '<div class="meta">' + E(o.store) + (seller ? ' · ' + E(seller) : '') + ' · conferido ' + E(P.ago(o.checked)) + ' (' + E(P.clock(o.checked)) + ')</div>' +
      (why ? '<div class="resp"><div class="k">Por que essa oferta é boa</div><ul class="porque">' + why + '</ul></div>' : '') +
      (hist ? '<div class="ver" style="border-color:var(--azul);background:#f1f6fe"><b style="color:var(--azul)">Histórico de preço</b>Veja todos os preços que já conferimos deste produto. <a href="/preco/' + hist + '/" style="color:var(--azul);font-weight:800">Ver histórico ›</a></div>' : '') +
      '<div class="lista"><div>✔ Preço visto na loja na hora da conferência</div><div>✔ Confira frete e prazo para o seu CEP na página da loja</div><div>✔ Você compra direto ' + E(P.naLoja(o.store)) + '</div></div></div>' +
      '<div class="caixa"><div class="k">Preço na conferência · ' + E(o.store) + '</div>' + (o.old ? '<div class="de">Antes: <s>' + E(o.old) + '</s></div>' : '') +
      '<div class="pr">' + P.preco(o.price) + '</div>' + P.pag(o.pay) +
      (o.coupon ? '<button type="button" class="cupom" id="cup"><small>CUPOM</small><b>' + E(o.coupon) + '</b><small>Toque para copiar</small></button>' : '') +
      '<a class="bt a js-buy" data-store="' + E(o.store) + '" href="' + E(P.safeUrl(o.link)) + '" target="_blank" rel="nofollow sponsored noopener">Quero comprar ' + E(P.naLoja(o.store)) + '</a>' +
      '<a class="bt z js-wa" href="/whatsapp/">💬 Receber ofertas no WhatsApp</a>' +
      '<div class="seg">🔒 O preço pode mudar a qualquer momento na loja. Podemos receber comissão pelo link, sem custo extra para você.</div></div></div>';
    var outros = all.filter(function (x) { return x.id !== o.id && x.cat === o.cat && x.img; });
    if (outros.length < 6) outros = outros.concat(all.filter(function (x) { return x.id !== o.id && x.cat !== o.cat && x.img; }));
    outros = P.misturar(outros).slice(0, 12);
    if (outros.length) h += '<div class="bloco"><div class="tt"><h2>Outras ofertas conferidas</h2><a href="' + (o.cat ? P.catUrl(o.cat) : '/ofertas/todas/') + '">Ver mais ›</a></div><div class="trilho">' + outros.map(P.card).join('') + '</div></div>';
    h += grupoBox();
    put('op', h);
    if ($('cup')) $('cup').onclick = function () { P.copy(o.coupon, 'Cupom ' + o.coupon + ' copiado'); };
    try { fbq('track', 'ViewContent', { content_name: o.title, content_category: o.cat || '', value: 0, currency: 'BRL' }); } catch (_) {}
  }
  function grupoBox() { return '<a class="grupo js-wa" href="/whatsapp/"><span class="gi">💬</span><span class="gt"><b>Receba a próxima no WhatsApp</b><small>As ofertas saem primeiro no grupo. É grátis e você sai quando quiser.</small></span><span class="gb">Entrar</span></a>'; }

  /* ---------- cupons ---------- */
  function cupons(d) {
    var vivos = P.cuponsValendo(d.coupons);
    vivos.forEach(function (c) {
      var exp = Date.parse(c.expires || '');
      if (exp) { var dd = new Date(exp), hoje = new Date(), tz = { timeZone: 'America/Sao_Paulo' }; c.w = dd.toLocaleDateString('pt-BR', tz) === hoje.toLocaleDateString('pt-BR', tz) ? 'Válido só até hoje, ' + dd.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit', timeZone: 'America/Sao_Paulo' }) : 'Válido até ' + dd.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', timeZone: 'America/Sao_Paulo' }); }
    });
    put('cupons', vivos.map(P.cupom).join('')); P.ligarCupons();
    var com = P.misturar(d.offers.filter(function (o) { return o.coupon && o.img; })).slice(0, 12);
    var el = put('comcupom', com.map(P.card).join('')); if (el) el.parentNode.style.display = com.length ? '' : 'none';
  }

  /* ---------- páginas de categoria (/ofertas/c/...) ---------- */
  function categoria(d) {
    var re = new RegExp(document.body.getAttribute('data-re'), 'i'), fora = document.body.getAttribute('data-fora'), RF = fora ? new RegExp(fora, 'i') : null;
    var l = d.offers.filter(function (o) { var t = P.norm(o.title + ' ' + (o.sub || '')); return re.test(t) && !(RF && RF.test(t)); });
    l = P.misturar(l);
    var up = $('upd'); if (up && d.updated) up.textContent = 'Atualizado ' + P.ago(d.updated) + ' · ' + l.length + (l.length === 1 ? ' oferta conferida' : ' ofertas conferidas') + ' nas últimas 24 horas';
    if (!l.length) { if (d.offers.length || velho) put('lista', '<div style="grid-column:1/-1">' + vazioTxt('de ' + E(document.body.getAttribute('data-nome')) + ' ') + '</div>'); return; }
    put('lista', l.slice(0, 48).map(P.card).join(''));
  }

  var F = { vitrine: vitrine, todas: todas, oferta: oferta, cupons: cupons, categoria: categoria }[pag];
  if (F) P.load().then(function (d) { d.offers = d.offers || []; F(d); });
})();
