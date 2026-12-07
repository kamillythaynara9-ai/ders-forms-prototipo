(function () {
  'use strict';
  var cfg = window.DERS_CONFIG || {};
  var url = (cfg.supabaseUrl || '').replace(/\/$/, ''), chave = cfg.supabaseAnonKey || '';
  var FUSO = 'America/Sao_Paulo', WHATS_DERS = '5511948925277';
  var area = document.getElementById('conteudo');
  var token = new URLSearchParams(location.search).get('t') || '';

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function fmt(d, op) { return new Intl.DateTimeFormat('pt-BR', Object.assign({ timeZone: FUSO }, op)).format(new Date(d)); }
  function rpc(nome, corpo) {
    return fetch(url + '/rest/v1/rpc/' + nome, { method: 'POST', headers: { apikey: chave, Authorization: 'Bearer ' + chave, 'Content-Type': 'application/json' }, body: JSON.stringify(corpo) })
      .then(function (r) { return r.json().then(function (j) { if (!r.ok) throw new Error(j && j.message); return j; }); });
  }
  function whats(texto) { return 'https://wa.me/' + WHATS_DERS + '?text=' + encodeURIComponent(texto); }
  function erro(t) { area.innerHTML = '<h1>Ops!</h1><p class="lead">' + t + '</p><a class="btn principal" href="' + whats('Oi! Recebi uma proposta de horário da DERS, mas o link não abriu.') + '" target="_blank" rel="noopener">Falar no WhatsApp</a>'; }

  if (!url || !chave || !/^[0-9a-f-]{36}$/i.test(token)) { erro('Este link não está completo. Fale com a gente pelo WhatsApp que a gente resolve.'); return; }

  var proposta;
  rpc('ver_proposta', { p_token: token }).then(function (l) {
    proposta = l && l[0];
    if (!proposta) return erro('Não encontramos esta proposta. Fale com a gente pelo WhatsApp.');
    desenhar();
  }).catch(function () { erro('Não conseguimos carregar agora. Confira a internet e tente de novo.'); });

  function cartao() {
    var d = proposta.inicio;
    return '<div class="cartao-hora"><div class="cal"><small>' + esc(fmt(d, { month: 'short' }).replace('.', '')) + '</small><b>' + fmt(d, { day: '2-digit' }) + '</b></div>' +
      '<p>' + esc(fmt(d, { weekday: 'long' })) + '<strong>às ' + fmt(d, { hour: '2-digit', minute: '2-digit' }) + '</strong>Ligação de até 1 hora</p></div>';
  }
  function desenhar() {
    var nome = esc(proposta.nome);
    if (proposta.status === 'aprovada') { area.innerHTML = '<h1>Tudo certo, <em>' + nome + '</em>!</h1><p class="lead">Nossa conversa está confirmada.</p>' + cartao() + '<p class="miudo">A gente te liga no número que você informou.</p>'; return; }
    if (proposta.status !== 'proposta') { area.innerHTML = '<h1>Combinado, <em>' + nome + '</em></h1><p class="lead">Este horário não está mais valendo. A gente vai te mandar outra opção pelo WhatsApp.</p>'; return; }
    area.innerHTML = '<h1>Oi, <em>' + nome + '</em>!</h1><p class="lead">Para conversarmos sobre o site da <b>' + esc(proposta.empresa) + '</b>, podemos te ligar neste horário?</p>' + cartao() +
      '<div class="botoes"><button class="btn principal" id="aceito" type="button">Pode ser, confirmo</button><button class="btn secundario largo" id="outro" type="button">Prefiro outro horário</button></div>';
    document.getElementById('aceito').onclick = function () { responder(true, this); };
    document.getElementById('outro').onclick = function () { responder(false, this); };
  }
  function responder(aceita, b) {
    b.disabled = true; b.textContent = 'Enviando...';
    rpc('responder_proposta', { p_token: token, aceita: aceita }).then(function (st) {
      var nome = esc(proposta.nome);
      if (st === 'aprovada') { proposta.status = 'aprovada'; area.innerHTML = '<div class="resposta"><h1>Confirmado, <em>' + nome + '</em>!</h1><p class="lead">Obrigada! Te ligamos neste horário:</p>' + cartao() + '<p class="miudo">Se precisar mudar, é só responder a nossa mensagem no WhatsApp.</p></div>'; }
      else if (st === 'ocupado') { area.innerHTML = '<div class="resposta"><h1>Esse horário acabou de ser reservado</h1><p class="lead">Desculpa! A gente vai te mandar outra opção pelo WhatsApp em breve.</p></div>'; }
      else { area.innerHTML = '<div class="resposta"><h1>Sem problema, <em>' + nome + '</em></h1><p class="lead">A gente vai te propor outro horário. Se quiser, já diga qual é melhor para você:</p><a class="btn principal" target="_blank" rel="noopener" href="' + whats('Oi! Prefiro outro horário para a conversa sobre o site da ' + proposta.empresa + '. O melhor para mim é: ') + '">Sugerir pelo WhatsApp</a></div>'; }
    }).catch(function () { b.disabled = false; b.textContent = 'Tentar de novo'; alert('Não conseguimos enviar agora. Confira a internet e tente de novo.'); });
  }
})();
