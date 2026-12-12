/* Avise-me: modo modelo x segmento (24/11/2026) */
window.pbcavJoin=function(m,v){var K='pbcav_pedidos',key=function(x){return x.split(' | ')[0].trim().toLowerCase();},l=[];try{var o=JSON.parse(localStorage.getItem(K)||'null');if(o&&o.e===m.toLowerCase()&&Array.isArray(o.l))l=o.l;}catch(x){}l=[v].concat(l.filter(function(x){return key(x)!==key(v);})).slice(0,3);try{localStorage.setItem(K,JSON.stringify({e:m.toLowerCase(),l:l}));}catch(x){}return l.join(' ;; ');};
window.pbcavSeg=function(p){p=(p||'').trim();if(!p)return '';if(/^air\s*fryer/i.test(p))return 'Air fryer';var w=p.split(/\s+/);var two=['air','smart','fone','tenis','tênis','jogo','maquina','máquina','ar','cadeira','panela','caixa','kit','robo','robô','escova','secador','chapinha','toalha','lençol'];var s=(w.length>1&&two.indexOf(w[0].toLowerCase())>=0)?w[0]+' '+w[1]:w[0];if(/^iphone$/i.test(s))return 'iPhone';if(/^ipad$/i.test(s))return 'iPad';return s.charAt(0).toUpperCase()+s.slice(1);};
window.pbcavProd=function(f,p){var r=f.querySelector('input[name=pbcav_modo]:checked');if(r&&r.value==='seg'){var raw=(f.SEG&&f.SEG.value.trim())||p;var s=window.pbcavSeg(raw);if(s){var pref=(p&&p.toLowerCase()!==s.toLowerCase())?p:((raw.toLowerCase()!==s.toLowerCase())?raw:'');return 'SEGMENTO: '+s+(pref?' | '+pref:'');}}return p;};
(function(){function fill(f){if(f&&f.SEG&&!f.SEG.dataset.edited&&f.PRODUTO)f.SEG.value=window.pbcavSeg(f.PRODUTO.value);}
document.addEventListener('input',function(e){var el=e.target;if(!el||!el.form)return;if(el.name==='PRODUTO')fill(el.form);if(el.name==='SEG'){el.dataset.edited='1';var r=el.form.querySelector('input[name=pbcav_modo][value=seg]');if(r)r.checked=true;}},true);
document.addEventListener('change',function(e){var el=e.target;if(el&&el.name==='pbcav_modo'&&el.value==='seg'&&el.form&&el.form.SEG&&!el.form.SEG.value)fill(el.form);},true);
document.addEventListener('focusin',function(e){var el=e.target;if(el&&el.name==='SEG'&&el.form){var r=el.form.querySelector('input[name=pbcav_modo][value=seg]');if(r)r.checked=true;if(!el.value)fill(el.form);}},true);})();
/* Preço Baixo Club — balão "A gente te avisa" (pedidos de alerta por e-mail via Brevo) */
(function () {
  if (window.__pbcAvise) return; window.__pbcAvise = 1;
  var FORM = 'https://5e7e9578.sibforms.com/serve/MUIFAIcu1gAQbFsAQ-FHiCvBgHQASkNWrei76sjv3yH4DWs3_4LZhO8X64KsmZUVjeABhBf0X4_F3og-zB06fZTefVwPsCNJfh_-ZLAYfdbvc_cVPkqgVMebcPqTN-s2KkYsRILcgdjwoo-pyvUNQroVIuIzWuN7W_FXS03_TbVF8MsTQxvd3voFG04QwAOOQ7Y2NIFE8ATt8hN8EA==';
  var css = '' +
    '.pbcav-fab{position:fixed;right:16px;bottom:20px;z-index:9998;width:56px;height:56px;border-radius:28px;border:0;background:#FF6A1A;box-shadow:0 6px 18px rgba(255,106,26,.45);display:flex;align-items:center;justify-content:center;cursor:pointer}' +
    '.pbcav-tip{position:fixed;right:16px;bottom:88px;z-index:9998;width:250px;background:#fff;border-radius:14px;padding:12px 14px;box-shadow:0 8px 24px rgba(22,24,29,.18);font:14px Inter,Arial,sans-serif;color:#16181D}' +
    '.pbcav-tip b{display:block;margin-bottom:4px}.pbcav-tip p{margin:0;color:#3D424B;font-size:13px;line-height:1.4}' +
    '.pbcav-tip .pbcav-go{margin-top:6px;background:none;border:0;padding:6px 0;color:#C2410C;font:700 14px Inter,Arial,sans-serif;cursor:pointer}' +
    '.pbcav-tip .pbcav-x{position:absolute;top:4px;right:4px;width:32px;height:32px;border:0;background:none;color:#5B606A;font-size:18px;cursor:pointer}' +
    '.pbcav-dim{position:fixed;inset:0;z-index:9999;background:rgba(22,24,29,.45)}' +
    '.pbcav-sh{position:fixed;left:0;right:0;bottom:0;z-index:10000;background:#fff;border-radius:20px 20px 0 0;padding:20px 20px 28px;font:14px Inter,Arial,sans-serif;color:#16181D;max-width:480px;margin:0 auto;box-sizing:border-box}' +
    '@media(min-width:700px){.pbcav-sh{bottom:24px;border-radius:20px}}' +
    '.pbcav-sh h3{margin:0 0 10px;font-size:19px;font-weight:800}.pbcav-sh p{margin:0 0 12px;color:#3D424B;line-height:1.45}' +
    '.pbcav-sh label{display:block;margin:0 0 12px;font-size:13px;font-weight:600}' +
    '.pbcav-sh input[type=text],.pbcav-sh input[type=email]{display:block;width:100%;box-sizing:border-box;margin-top:6px;height:46px;border:1px solid #B9BEC6;border-radius:10px;padding:0 12px;font:16px Inter,Arial,sans-serif}' +
    '.pbcav-ck{display:flex!important;gap:10px;align-items:flex-start;font-weight:400!important;color:#3D424B;font-size:12px!important;line-height:1.4}' +
    '.pbcav-ck input{width:20px;height:20px;margin:0;accent-color:#FF6A1A;flex:none}' +
    '.pbcav-modo{border:1px solid #E3E5E8;border-radius:12px;padding:10px 12px;display:grid;gap:8px;margin:2px 0 4px}' +
    '.pbcav-modo label{display:flex!important;gap:8px;align-items:center;font-weight:400!important;font-size:13px!important;color:#16181D;margin:0!important;flex-wrap:nowrap}' +
    '.pbcav-modo input[type=radio]{width:16px!important;height:16px!important;margin:0!important;padding:0!important;accent-color:#FF6A1A;flex:none}' +
    '.pbcav-modo input[type=text]{flex:1 1 auto;width:auto!important;min-width:0;padding:5px 8px!important;font-size:13px!important;height:auto!important;margin:0!important}' +
    '.pbcav-btn{display:block;width:100%;height:50px;border:0;border-radius:12px;background:#FF6A1A;color:#16181D;font:800 16px Inter,Arial,sans-serif;cursor:pointer}' +
    '.pbcav-btn[disabled]{opacity:.6}' +
    '.pbcav-sm{font-size:11px;color:#5B606A;text-align:center;margin-top:10px}.pbcav-sm a{color:#007185}' +
    '.pbcav-err{color:#B42318;font-size:13px;margin:-4px 0 10px;display:none}' +
    '.pbcav-close{position:absolute;top:12px;right:12px;width:44px;height:44px;border:0;background:#F2F3F3;border-radius:22px;cursor:pointer;font-size:18px}' +
    '.pbcav-wa{display:flex;align-items:center;justify-content:center;height:48px;border-radius:12px;background:#16181D;color:#fff!important;font-weight:700;text-decoration:none;margin-top:12px}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  var bell = '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#16181D" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/></svg>';
  var fab = document.createElement('button');
  fab.className = 'pbcav-fab'; fab.type = 'button'; fab.setAttribute('aria-label', 'Não encontrou? A gente te avisa quando aparecer em oferta'); fab.innerHTML = bell;
  document.body.appendChild(fab);

  var tip = null;
  function ss(k, v) { try { if (v === undefined) return sessionStorage.getItem(k); sessionStorage.setItem(k, v); } catch (e) { return null; } }
  function showTip() {
    if (tip || ss('pbcav_tip')) return; ss('pbcav_tip', '1');
    tip = document.createElement('div'); tip.className = 'pbcav-tip'; tip.setAttribute('role', 'status');
    tip.innerHTML = '<button type="button" class="pbcav-x" aria-label="Fechar">×</button><b>Não encontrou o que procurava?</b><p>Diga o produto e a gente te avisa por e-mail quando ele aparecer em oferta.</p><button type="button" class="pbcav-go">Quero ser avisado ›</button>';
    document.body.appendChild(tip);
    tip.querySelector('.pbcav-x').onclick = function () { tip.remove(); };
    tip.querySelector('.pbcav-go').onclick = function () { open(); };
  }
  setTimeout(showTip, 12000);

  var dim, sh, lastQ = '';
  function close() { if (dim) dim.remove(); if (sh) sh.remove(); dim = sh = null; fab.focus(); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function open(pref) {
    if (tip) { tip.remove(); }
    if (sh) return;
    dim = document.createElement('div'); dim.className = 'pbcav-dim'; dim.onclick = close;
    sh = document.createElement('div'); sh.className = 'pbcav-sh'; sh.setAttribute('role', 'dialog'); sh.setAttribute('aria-modal', 'true'); sh.setAttribute('aria-label', 'A gente te avisa');
    sh.innerHTML = '<button type="button" class="pbcav-close" aria-label="Fechar">×</button>' +
      '<form novalidate><h3>A gente te avisa</h3><p>Conferimos ofertas todos os dias. Quando o produto aparecer com preço bom, mandamos um e-mail com o link.</p>' +
      '<label>O que você procura?<input type="text" name="PRODUTO" maxlength="80" required placeholder="Ex.: iPhone 17, toalha de mesa, air fryer" value="' + esc(pref || lastQ || '') + '"></label>' +
      '<div class="pbcav-modo" role="radiogroup" aria-label="Como avisar"><label><input type="radio" name="pbcav_modo" value="modelo" checked> Só quando sair este modelo</label><label><input type="radio" name="pbcav_modo" value="seg"> Sempre que sair oferta de <input type="text" name="SEG" maxlength="40" aria-label="Tipo de produto" placeholder="ex.: iPhone"></label></div>' +
      '<label>Seu e-mail<input type="email" name="EMAIL" required autocomplete="email" placeholder="voce@email.com"></label>' +
      '<input type="text" name="email_address_check" value="" tabindex="-1" autocomplete="off" style="position:absolute;left:-9999px" aria-hidden="true">' +
      '<label class="pbcav-ck"><input type="checkbox" name="ok" checked> Aceito receber e-mails de aviso do Preço Baixo Club. Posso cancelar quando quiser.</label>' +
      '<div class="pbcav-err" role="alert"></div>' +
      '<button class="pbcav-btn" type="submit">Me avise</button>' +
      '<div class="pbcav-sm">Seu e-mail é usado só para estes avisos. <a href="/privacidade/">Política de privacidade</a></div></form>';
    document.body.appendChild(dim); document.body.appendChild(sh);
    sh.querySelector('.pbcav-close').onclick = close;
    var f = sh.querySelector('form'), err = sh.querySelector('.pbcav-err');
    setTimeout(function () { (f.PRODUTO.value ? f.EMAIL : f.PRODUTO).focus(); }, 50);
    f.onsubmit = function (e) {
      e.preventDefault();
      var p = f.PRODUTO.value.trim(), m = f.EMAIL.value.trim();if(p.length<2){var rr=f.querySelector('input[name=pbcav_modo]:checked');if(rr&&rr.value==='seg'&&f.SEG&&f.SEG.value.trim().length>=2)p=f.SEG.value.trim();}
      function bad(t) { err.textContent = t; err.style.display = 'block'; }
      if (p.length < 2) return bad('Diga qual produto você procura.');
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(m)) return bad('Confira o seu e-mail.');
      if (!f.ok.checked) return bad('Marque a caixa para receber os avisos.');
      if (f.email_address_check.value) return;
      var b = f.querySelector('.pbcav-btn'); b.disabled = true; b.textContent = 'Enviando…';
      var fd = new FormData(); fd.append('PRODUTO', window.pbcavJoin(m, window.pbcavProd(f, p))); fd.append('EMAIL', m); fd.append('email_address_check', ''); fd.append('locale', 'pt'); fd.append('html_type', 'simple');
      fetch(FORM, { method: 'POST', body: fd, mode: 'no-cors' }).then(function () {
        try { fbq('trackCustom', 'AviseMe', { content_name: 'avise_me', content_category: p.slice(0, 40) }); } catch (x) {}
        sh.innerHTML = '<button type="button" class="pbcav-close" aria-label="Fechar">×</button><h3>Pronto!</h3><p>Já vamos ficar de olho em ' + (function () { var v = window.pbcavProd(f, p); return v.indexOf('SEGMENTO: ') === 0 ? 'ofertas de <b>' + esc(v.slice(10).split(' | ')[0]) + '</b>' : '<b>"' + esc(p) + '"</b>'; })() + '.  Quando aparecer oferta conferida, você recebe o link por e-mail.</p><p><b>Fique atento também à caixa de spam</b> (ou lixo eletrônico e promoções): às vezes o aviso cai lá.</p><a class="pbcav-wa" href="/grupo/">Quer receber antes? Entre no grupo do WhatsApp</a>';
        sh.querySelector('.pbcav-close').onclick = close;
      }).catch(function () { b.disabled = false; b.textContent = 'Me avise'; bad('Não deu para enviar agora. Tente de novo em instantes.'); });
    };
  }
  fab.onclick = function () { open(); };
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && sh) close(); });

  /* Busca sem resultado: guarda o termo e mostra o balão */
  var t;
  document.addEventListener('input', function (e) {
    var el = e.target; if (!el || el.tagName !== 'INPUT' || !/search|text/.test(el.type) || (sh && sh.contains(el))) return;
    lastQ = el.value.trim().slice(0, 80);
    clearTimeout(t); t = setTimeout(function () {
      if (lastQ.length < 3) return;
      var txt = (document.querySelector('main') || document.body).innerText || '';
      if (/nenhuma oferta|nenhum resultado|não encontramos/i.test(txt)) { ss('pbcav_tip', ''); if (tip) tip.remove(); tip = null; showTip(); }
    }, 1200);
  }, true);
})();
