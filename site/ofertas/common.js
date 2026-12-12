/* Preço Baixo Club — vitrine de ofertas (dados em /ofertas/ofertas.json) */
(function(){
  var PBC = window.PBC = {};
  PBC.GROUP = 'https://precobaixobr.com.br/whatsapp';
  PBC.MAX_AGE_H = 24;
  PBC.CATS = [
    ['Smartphones, Eletrônicos e TV', ['Celulares','Smartwatch','Fone de ouvido','Caixa de som','TVs','Acessórios']],
    ['Informática e Games', ['Notebooks','Monitores','Periféricos','Consoles e jogos']],
    ['Casa e Eletrodomésticos', ['Geladeira','Fogão','Máquina de lavar','Fritadeira elétrica','Aspirador de pó','Ar-condicionado e ventilação','Eletroportáteis','Cama, mesa e banho','Utilidades domésticas','Móveis e decoração']],
    ['Moda e Acessórios', ['Moda masculina','Moda feminina','Calçados','Relógios e joias','Mochilas e malas']],
    ['Bebês e Crianças', ['Fraldas','Brinquedos','Higiene do bebê','Carrinhos e cadeirinhas']],
    ['Saúde e Beleza', ['Perfumes','Cabelo','Corpo e banho','Maquiagem','Cuidados pessoais']],
    ['Esporte e Suplementos', ['Suplementos','Fitness','Bicicletas','Camping e lazer']],
    ['Supermercado', ['Bebidas','Alimentos','Limpeza']],
    ['Ferramentas e Jardim', ['Ferramentas','Jardim','Automotivo']],
    ['Pet', ['Cães','Gatos']],
    ['Livros e Papelaria', ['Livros','Material escolar e escritório']]
  ];
  PBC.WA_SVG = '<svg width="26" height="26" viewBox="0 0 32 32" aria-hidden="true"><path d="M16 4.5C9.6 4.5 4.5 9.6 4.5 15.9c0 2.2.6 4.3 1.8 6.1L4.5 27.5l5.7-1.8c1.7 1 3.7 1.5 5.8 1.5 6.3 0 11.5-5.1 11.5-11.4S22.3 4.5 16 4.5z" fill="none" stroke="#FFFFFF" stroke-width="2.4" stroke-linejoin="round"/><path d="M12.2 10.6c.3-.6.6-.6.9-.6h.7c.2 0 .5 0 .7.5l1 2.4c.1.3.1.5-.1.8l-.6.7c-.2.2-.2.4 0 .7.4.7 1 1.5 1.7 2.1.8.7 1.6 1.2 2.3 1.4.3.1.5.1.7-.1l.8-1c.2-.3.5-.3.8-.2l2.3 1.1c.3.2.5.3.5.5 0 .9-.4 1.8-1.2 2.3-.7.4-1.6.6-2.6.3-1.6-.5-3.2-1.3-4.6-2.6-1.4-1.3-2.5-2.8-3.1-4.4-.5-1.3-.2-2.7.8-3.9z" fill="#FFFFFF"/></svg>';
  PBC.WA_SVG_DARK = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#08311A" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.4 8.4 0 0 1-12.4 7.4L3 21l2.1-5.4A8.4 8.4 0 1 1 21 11.5z"/></svg>';

  PBC.esc = function(s){ return String(s == null ? '' : s).replace(/[&<>"']/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); };
  PBC.norm = function(s){ return String(s||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,''); };
  PBC.safeUrl = function(u){ return /^https:\/\//i.test(u||'') ? u : '#'; };
  PBC.isCode = function(s){ s = String(s||'').trim(); return /^[A-Za-z0-9][A-Za-z0-9_\-]{2,24}$/.test(s) && /[A-Za-z]/.test(s) && !/^(ativar|resgatar|sem)/i.test(s); };
  PBC.couponUrl = function(c){ if (c && c.link) return PBC.safeUrl(c.link); var u = {'mercado livre':'https://www.mercadolivre.com.br/cupons','shopee':'https://shopee.com.br/cupons','amazon':'https://www.amazon.com.br/promocoes'}[String(c && c.store || '').toLowerCase()]; return u || ('/ofertas/todas/?loja=' + encodeURIComponent(c && c.store || '')); };

  PBC.ago = function(iso){
    var t = Date.parse(iso); if (!t) return '';
    var m = Math.max(0, Math.round((Date.now() - t) / 60000));
    if (m < 1) return 'agora';
    if (m < 60) return 'há ' + m + ' min';
    var h = Math.floor(m / 60);
    if (h < 24) return 'há ' + h + ' h';
    return 'há ' + Math.floor(h / 24) + ' d';
  };
  PBC.clock = function(iso){
    var d = new Date(iso); if (isNaN(d)) return '';
    return d.toLocaleDateString('pt-BR',{day:'2-digit',month:'2-digit',timeZone:'America/Sao_Paulo'}) + ' às ' +
           d.toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit',timeZone:'America/Sao_Paulo'});
  };

  PBC.GH = 'rafaelpbarboza-maker/precobaixo-dados';
  PBC.ghUrl = function(){
    var main = 'https://raw.githubusercontent.com/' + PBC.GH + '/main/ofertas.json';
    return fetch('https://api.github.com/repos/' + PBC.GH + '/commits/main', {headers:{Accept:'application/vnd.github.sha'}, cache:'no-store'})
      .then(function(r){ return r.ok ? r.text() : ''; })
      .then(function(sha){ sha = (sha || '').trim(); return /^[0-9a-f]{40}$/.test(sha) ? 'https://raw.githubusercontent.com/' + PBC.GH + '/' + sha + '/ofertas.json' : main; })
      .catch(function(){ return main; });
  };
  PBC.load = function(){
    var get = function(u){
      return fetch(u.indexOf('raw.githubusercontent.com') > -1 ? u : u + '?v=' + Date.now(), {cache:'no-store'})
        .then(function(r){ return r.ok ? r.json() : {offers:[]}; })
        .catch(function(){ return {offers:[]}; });
    };
    return PBC.ghUrl().then(function(gh){ return Promise.all([gh, '/ofertas/ofertas.json'].map(get)); }).then(function(all){
      var seen = {}, cseen = {}, offers = [], coupons = [], upd = '';
      all.forEach(function(d){
        if (!d) return;
        if (d.updated && (!upd || Date.parse(d.updated) > Date.parse(upd))) upd = d.updated;
        (d.offers || []).forEach(function(o){ if (o && o.id && !seen[o.id]){ seen[o.id] = 1; offers.push(o); } });
        (d.coupons || []).forEach(function(c){ var k = ((c && c.store) + '|' + (c && c.code)).toUpperCase(); if (c && !cseen[k]){ cseen[k] = 1; coupons.push(c); } });
      });
      offers.sort(function(a,b){ return (Date.parse(b.checked)||0) - (Date.parse(a.checked)||0); });
      return { updated: upd, offers: offers, coupons: coupons.length ? coupons : null };
    }).then(function(d){
        var now = Date.now(), lim = PBC.MAX_AGE_H * 3600000;
        var list = (d && d.offers || []).filter(function(o){
          var t = Date.parse(o.checked); return o && o.id && o.title && o.link && t && (now - t) <= lim;
        });
        list.forEach(function(o){
          o.old = o.old || o.old_price || '';
          o.hist = !!(o.hist || /menor pre[cç]o|hist[oó]rico/i.test(o.badge || ''));
          o.why = Array.isArray(o.why) ? o.why : [];
        });
        return { updated: d && d.updated, offers: list, coupons: d && d.coupons };
      });
  };

  PBC.toast = function(msg){
    var t = document.getElementById('toast');
    if (!t){ t = document.createElement('div'); t.id = 'toast'; t.className = 'toast'; t.setAttribute('role','status'); document.body.appendChild(t); }
    t.textContent = msg; t.classList.add('show');
    clearTimeout(PBC._tt); PBC._tt = setTimeout(function(){ t.classList.remove('show'); }, 2200);
  };

  PBC.copy = function(text, okMsg){
    function done(){ PBC.toast(okMsg || ('Copiado: ' + text)); }
    if (navigator.clipboard && navigator.clipboard.writeText){
      navigator.clipboard.writeText(text).then(done, function(){ fallback(); });
    } else fallback();
    function fallback(){
      var ta = document.createElement('textarea'); ta.value = text; ta.setAttribute('readonly',''); ta.style.position='fixed'; ta.style.left='-9999px';
      document.body.appendChild(ta); ta.select(); try{ document.execCommand('copy'); done(); }catch(e){ PBC.toast('Código: ' + text); } document.body.removeChild(ta);
    }
  };

  /* tracking: grupo e cliques em ofertas */
  document.addEventListener('click', function(e){
    var a = e.target.closest && e.target.closest('a');
    if (!a) return;
    try{
      var h = a.getAttribute('href') || '';
      if ((a.classList.contains('js-wa') || /\/whatsapp\/?|chat\.whatsapp\.com/.test(h)) && window.fbq) fbq('track','Lead',{content_name:'entrar_grupo_vitrine'});
      if ((a.classList.contains('js-buy') || /link\.amazon|amzn\.to|amazon\.com\.br|meli\.la|mercadolivre\.com|s\.shopee|shope\.ee|shopee\.com\.br|is\.gd\/|magazinevoce|magazineluiza|awin1\.com|nike\.com\.br/.test(h)) && window.fbq) fbq('trackCustom','CliqueOferta',{loja:a.getAttribute('data-store')||''});
    }catch(_){}
  });
})();
