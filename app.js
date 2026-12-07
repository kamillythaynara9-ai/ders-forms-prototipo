(function () {
  'use strict';

  var ROXO = '#5E4A92', VERDE = '#0F9655', CLARO = '#EEEAF6', CINZA = '#D9D4E4';

  /* ---------- Ilustrações ---------- */
  function celular(conteudo) {
    return '<svg viewBox="0 0 92 160" aria-hidden="true"><rect x="3" y="3" width="86" height="154" rx="16" fill="#fff" stroke="' + CINZA + '" stroke-width="3"/>' +
      '<rect x="34" y="9" width="24" height="5" rx="2.5" fill="' + CINZA + '"/>' + conteudo + '</svg>';
  }
  var ILUSTRA = {
    mini: celular('<circle cx="46" cy="36" r="12" fill="' + ROXO + '"/><rect x="28" y="53" width="36" height="5" rx="2.5" fill="' + CINZA + '"/>' +
      '<rect x="14" y="66" width="64" height="14" rx="7" fill="' + VERDE + '"/><rect x="14" y="85" width="64" height="14" rx="7" fill="' + CLARO + '"/>' +
      '<rect x="14" y="104" width="64" height="14" rx="7" fill="' + CLARO + '"/><rect x="14" y="123" width="64" height="14" rx="7" fill="' + CLARO + '"/>'),
    divulgacao: celular('<rect x="11" y="20" width="70" height="52" rx="10" fill="' + ROXO + '"/><rect x="18" y="32" width="44" height="6" rx="3" fill="#fff"/>' +
      '<rect x="18" y="43" width="32" height="4" rx="2" fill="#fff" opacity=".7"/><rect x="18" y="55" width="30" height="10" rx="5" fill="' + VERDE + '"/>' +
      '<rect x="11" y="80" width="21" height="21" rx="10.5" fill="' + CLARO + '"/><rect x="36" y="80" width="21" height="21" rx="10.5" fill="' + CLARO + '"/><rect x="61" y="80" width="21" height="21" rx="10.5" fill="' + CLARO + '"/>' +
      '<rect x="11" y="108" width="70" height="4" rx="2" fill="' + CINZA + '"/><rect x="11" y="116" width="54" height="4" rx="2" fill="' + CINZA + '"/>' +
      '<rect x="21" y="130" width="50" height="14" rx="7" fill="' + VERDE + '"/>'),
    empresa: celular('<rect x="11" y="20" width="16" height="6" rx="3" fill="' + ROXO + '"/><rect x="63" y="21" width="18" height="4" rx="2" fill="' + CINZA + '"/>' +
      '<rect x="11" y="32" width="70" height="40" rx="10" fill="' + CLARO + '"/><circle cx="66" cy="44" r="7" fill="' + VERDE + '" opacity=".8"/><path d="M15 66 L33 48 L48 62 L58 54 L77 68 Z" fill="' + ROXO + '" opacity=".45"/>' +
      '<rect x="11" y="80" width="46" height="6" rx="3" fill="' + ROXO + '"/><rect x="11" y="91" width="70" height="4" rx="2" fill="' + CINZA + '"/><rect x="11" y="99" width="60" height="4" rx="2" fill="' + CINZA + '"/>' +
      '<rect x="11" y="112" width="21" height="30" rx="8" fill="' + CLARO + '"/><rect x="36" y="112" width="21" height="30" rx="8" fill="' + CLARO + '"/><rect x="61" y="112" width="21" height="30" rx="8" fill="' + CLARO + '"/>'),
    catalogo: celular('<rect x="11" y="20" width="16" height="6" rx="3" fill="' + ROXO + '"/><circle cx="76" cy="23" r="5" fill="' + VERDE + '"/>' +
      '<rect x="11" y="32" width="70" height="10" rx="5" fill="' + CLARO + '"/>' +
      '<rect x="11" y="48" width="33" height="44" rx="9" fill="' + CLARO + '"/><rect x="48" y="48" width="33" height="44" rx="9" fill="' + CLARO + '"/>' +
      '<rect x="11" y="97" width="33" height="44" rx="9" fill="' + CLARO + '"/><rect x="48" y="97" width="33" height="44" rx="9" fill="' + CLARO + '"/>' +
      '<circle cx="27" cy="64" r="9" fill="' + ROXO + '" opacity=".5"/><circle cx="64" cy="64" r="9" fill="' + ROXO + '" opacity=".5"/><circle cx="27" cy="113" r="9" fill="' + ROXO + '" opacity=".5"/><circle cx="64" cy="113" r="9" fill="' + ROXO + '" opacity=".5"/>' +
      '<rect x="16" y="80" width="16" height="5" rx="2.5" fill="' + VERDE + '"/><rect x="53" y="80" width="16" height="5" rx="2.5" fill="' + VERDE + '"/><rect x="16" y="129" width="16" height="5" rx="2.5" fill="' + VERDE + '"/><rect x="53" y="129" width="16" height="5" rx="2.5" fill="' + VERDE + '"/>'),
    sobmedida: celular('<circle cx="46" cy="44" r="14" fill="' + CLARO + '"/><rect x="40" y="40" width="12" height="10" rx="2" fill="' + ROXO + '"/><path d="M42 40 v-3 a4 4 0 0 1 8 0 v3" fill="none" stroke="' + ROXO + '" stroke-width="2.5"/>' +
      '<rect x="14" y="70" width="64" height="13" rx="6.5" fill="#fff" stroke="' + CINZA + '" stroke-width="2"/><rect x="14" y="89" width="64" height="13" rx="6.5" fill="#fff" stroke="' + CINZA + '" stroke-width="2"/>' +
      '<rect x="14" y="110" width="64" height="15" rx="7.5" fill="' + VERDE + '"/><rect x="30" y="134" width="32" height="4" rx="2" fill="' + CINZA + '"/>'),
    naosei: '<svg viewBox="0 0 92 160" aria-hidden="true"><circle cx="46" cy="80" r="38" fill="' + CLARO + '"/><path d="M34 68 a12 12 0 1 1 18 10 c-4 3 -6 5 -6 10" fill="none" stroke="' + ROXO + '" stroke-width="6" stroke-linecap="round"/><circle cx="46" cy="102" r="4" fill="' + VERDE + '"/></svg>'
  };

  function ic(caminho) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + caminho + '</svg>'; }
  var ICONE = {
    zap: ic('<path d="M3 21l1.6-4.7A8.5 8.5 0 1 1 8 19.6z"/><path d="M9 9.5c.3 1.6 2.4 4 4.5 4.5l1.2-1.2 2 1-.4 1.6c-3.4.4-7.6-3.8-7.2-7.2l1.6-.4 1 2z"/>'),
    vitrine: ic('<path d="M4 7h16l-1 13H5z"/><path d="M9 7a3 3 0 0 1 6 0"/>'),
    confianca: ic('<path d="M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6z"/><path d="M9 12l2 2 4-4"/>'),
    google: ic('<circle cx="11" cy="11" r="7"/><path d="M21 21l-5-5"/>'),
    promo: ic('<path d="M3 11l14-6v14L3 13z"/><path d="M7 13v5h3"/><path d="M20 9v4"/>'),
    agenda: ic('<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/>'),
    catalogo: ic('<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>'),
    carrinho: ic('<circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M2 3h3l2.5 12h11l2-8H6"/>'),
    galeria: ic('<rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-9 9"/>'),
    mapa: ic('<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>'),
    estrela: ic('<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>'),
    form: ic('<rect x="4" y="3" width="16" height="18" rx="3"/><path d="M8 8h8M8 12h8M8 16h5"/>'),
    video: ic('<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M10 9l5 3-5 3z"/>'),
    blog: ic('<path d="M4 4h16v16H4z"/><path d="M8 8h8M8 12h8M8 16h4"/>'),
    login: ic('<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>'),
    pagamento: ic('<rect x="2" y="5" width="20" height="14" rx="3"/><path d="M2 10h20M6 15h4"/>'),
    upload: ic('<path d="M12 16V4M7 9l5-5 5 5"/><path d="M4 16v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3"/>')
  };

  var AJUDA = {
    tipo: {
      t: 'Qual tipo de site escolher?',
      c: '<p><b>Mini Site:</b> uma tela só, com seus botões de contato. Ideal para o link da bio do Instagram.</p>' +
        '<p><b>Página de Divulgação:</b> uma página longa para vender um produto, serviço ou promoção.</p>' +
        '<p><b>Site para Empresa:</b> o site completo do negócio, com quem vocês são, serviços, fotos e contato.</p>' +
        '<p><b>Site com Catálogo:</b> uma vitrine de produtos em que o cliente monta o pedido e envia pelo WhatsApp.</p>' +
        '<p><b>Sob Medida:</b> quando precisa de algo como login de clientes, agenda online ou pagamento no site.</p>' +
        '<p>Na dúvida, marque <b>Não sei, me ajudem</b>. A gente indica o melhor para o seu caso.</p>'
    },
    google: {
      t: 'O que é o Google Meu Negócio?',
      c: '<p>É aquele cartão que aparece quando alguém pesquisa a sua empresa no Google ou no Maps, com endereço, horário, fotos e botão de ligar.</p>' +
        '<div class="folha-ilustra"><svg viewBox="0 0 320 150"><rect x="1" y="1" width="318" height="148" rx="16" fill="#fff" stroke="' + CINZA + '"/>' +
        '<rect x="14" y="14" width="96" height="122" rx="10" fill="' + CLARO + '"/><path d="M62 52 c-10 0 -16 8 -16 16 c0 12 16 26 16 26 s16 -14 16 -26 c0 -8 -6 -16 -16 -16z" fill="' + VERDE + '"/><circle cx="62" cy="68" r="6" fill="#fff"/>' +
        '<rect x="124" y="20" width="120" height="12" rx="6" fill="' + ROXO + '"/><rect x="124" y="40" width="90" height="8" rx="4" fill="' + CINZA + '"/><rect x="124" y="56" width="170" height="8" rx="4" fill="' + CINZA + '"/><rect x="124" y="72" width="140" height="8" rx="4" fill="' + CINZA + '"/>' +
        '<rect x="124" y="98" width="56" height="26" rx="13" fill="' + CLARO + '"/><rect x="188" y="98" width="56" height="26" rx="13" fill="' + CLARO + '"/><rect x="252" y="98" width="56" height="26" rx="13" fill="' + VERDE + '"/></svg></div>' +
        '<p>Se você não sabe se tem, sem problema: marque <b>Não sei</b>.</p>'
    },
    dominio: {
      t: 'O que é domínio?',
      c: '<p>É o endereço do site, o que a pessoa digita no navegador. Por exemplo:</p>' +
        '<div class="navegador"><i></i><i></i><i></i><span>www.suaempresa.com.br</span></div>' +
        '<p>Ele é registrado no seu nome e renovado uma vez por ano. Se ainda não tem, a gente te ajuda a escolher e registrar depois. Para o protótipo, não precisa.</p>'
    },
    referencias: {
      t: 'O que é uma referência?',
      c: '<p>É um site ou perfil que você acha bonito ou que funciona do jeito que você gostaria. Pode ser de outro ramo.</p>' +
        '<p>Exemplo: <i>"Gosto do site da loja X porque é limpo e as fotos são grandes"</i> ou <i>"Gosto do Instagram @fulano pelas cores"</i>.</p>' +
        '<p>Não precisa ter. Se não tiver nenhum, pode deixar em branco.</p>'
    },
    cores: {
      t: 'Cores do site',
      c: '<p>Normalmente o site usa as cores da sua logo. Assim tudo combina e a marca fica reconhecível.</p>' +
        '<div class="folha-ilustra"><svg viewBox="0 0 320 90"><rect x="10" y="15" width="70" height="60" rx="14" fill="' + CLARO + '"/><circle cx="45" cy="45" r="18" fill="' + ROXO + '"/><path d="M45 33 l10 20 h-20z" fill="' + VERDE + '"/>' +
        '<path d="M96 45 h40 m-10 -8 l10 8 -10 8" stroke="' + CINZA + '" stroke-width="4" fill="none" stroke-linecap="round"/>' +
        '<circle cx="176" cy="45" r="22" fill="' + ROXO + '"/><circle cx="230" cy="45" r="22" fill="' + VERDE + '"/><circle cx="284" cy="45" r="22" fill="#17151F"/></svg></div>' +
        '<p>Se quiser outras cores, marque <b>Quero escolher</b> e toque nas bolinhas.</p>'
    },
    estilo: {
      t: 'O clima do site',
      c: '<p>É a sensação que o site passa: mais sério, mais divertido, mais delicado. Muda as fontes, as formas e o tipo de animação.</p>' +
        '<p>Todo site da DERS tem movimento, vídeo e interação. O estilo só ajusta o tom para combinar com o seu público.</p>'
    }
  };

  /* ---------- Passos ---------- */
  var UFS = 'AC AL AP AM BA CE DF ES GO MA MT MS MG PA PB PR PE PI RJ RN RS RO RR SC SP SE TO'.split(' ');

  var PASSOS = [
    {
      nome: 'Você', titulo: 'Primeiro, <em>quem é você?</em>', lead: 'É para a gente saber com quem falar e para onde mandar o protótipo.',
      campos: [
        { id: 'nome', tipo: 'text', rotulo: 'Seu nome', obrig: true, auto: 'name', ph: 'Como você gosta de ser chamado' },
        { id: 'whatsapp', tipo: 'tel', rotulo: 'Seu WhatsApp', obrig: true, auto: 'tel', ph: '(11) 91234-5678', dica: 'O protótipo e o vídeo chegam por aqui.' },
        { id: 'email', tipo: 'email', rotulo: 'E-mail', opcional: true, auto: 'email', ph: 'voce@email.com' },
        { id: 'origem', tipo: 'chips', rotulo: 'Como conheceu a DERS?', obrig: true, opcoes: ['Instagram', 'Indicação', 'Google', 'WhatsApp', 'A DERS me procurou', 'Outro'] }
      ]
    },
    {
      nome: 'Empresa', titulo: 'Agora, <em>sua empresa</em>', lead: 'Assim o site já sai com a cara do seu negócio.',
      campos: [
        { id: 'empresa', tipo: 'text', rotulo: 'Nome da empresa', obrig: true, auto: 'organization', ph: 'Como aparece na fachada ou no Instagram' },
        { id: 'segmento', tipo: 'chips', rotulo: 'Qual é o ramo?', obrig: true, outro: true, opcoes: ['Alimentação', 'Beleza e estética', 'Saúde e bem-estar', 'Moda e acessórios', 'Casa e decoração', 'Pet', 'Serviços profissionais', 'Educação e cursos', 'Construção e reformas', 'Automotivo', 'Festas e eventos', 'Outro'] },
        { id: 'cidade', tipo: 'cidade', rotulo: 'Cidade', obrig: true },
        { id: 'tempo', tipo: 'chips', rotulo: 'Há quanto tempo existe?', obrig: true, opcoes: ['Ainda vai abrir', 'Menos de 1 ano', '1 a 3 anos', '3 a 10 anos', 'Mais de 10 anos'] },
        { id: 'equipe', tipo: 'chips', rotulo: 'Quantas pessoas trabalham?', obrig: true, opcoes: ['Só eu', '2 a 5', '6 a 20', 'Mais de 20'] },
        { id: 'atendimento', tipo: 'chips', multi: true, rotulo: 'Como você atende?', dica: 'Pode marcar mais de um.', obrig: true, opcoes: ['Loja ou espaço físico', 'Online ou com entrega', 'Vou até o cliente'] }
      ]
    },
    {
      nome: 'Internet', titulo: 'Como você aparece <em>na internet hoje?</em>', lead: 'Não tem resposta certa. É só para a gente saber de onde partir.',
      campos: [
        { id: 'instagram', tipo: 'text', rotulo: 'Instagram da empresa', opcional: true, ph: '@suaempresa' },
        { id: 'siteAtual', tipo: 'chips', rotulo: 'Já tem site?', obrig: true, opcoes: ['Não tenho', 'Tenho, mas quero um novo', 'Só tenho link na bio'], extra: { quando: 'Tenho, mas quero um novo', id: 'siteLink', ph: 'Endereço do site atual' } },
        { id: 'google', tipo: 'chips', rotulo: 'Aparece no Google Maps?', ajuda: 'google', obrig: true, opcoes: ['Sim', 'Não', 'Não sei'] }
      ]
    },
    {
      nome: 'Tipo de site', titulo: 'Que tipo de site <em>você imagina?</em>', lead: 'Toque no que mais combina. Os desenhos mostram como cada um fica no celular.',
      campos: [
        { id: 'tipoSite', tipo: 'cartoes', ajuda: 'tipo', rotulo: 'Tipo de site', obrig: true, opcoes: [
          { v: 'Mini Site', il: 'mini', d: 'Uma tela com seus botões de contato e links.', ideal: 'Ideal para o link da bio' },
          { v: 'Página de Divulgação', il: 'divulgacao', d: 'Uma página longa para vender um produto, serviço ou promoção.', ideal: 'Ideal para campanhas e lançamentos' },
          { v: 'Site para Empresa', il: 'empresa', d: 'O site completo: quem vocês são, serviços, fotos e contato.', ideal: 'Ideal para passar confiança' },
          { v: 'Site com Catálogo', il: 'catalogo', d: 'Vitrine de produtos com pedido direto no WhatsApp.', ideal: 'Ideal para quem vende produtos' },
          { v: 'Sob Medida', il: 'sobmedida', d: 'Com login, agenda online, pagamento ou outro sistema.', ideal: 'Ideal para necessidades específicas' },
          { v: 'Não sei, me ajudem', il: 'naosei', d: 'Sem problema. A gente indica o melhor para você.', ideal: '' }
        ] }
      ]
    },
    {
      nome: 'Objetivo', titulo: 'O que o site <em>precisa fazer por você?</em>', lead: 'Escolha o principal. É ele que guia o desenho do site.',
      campos: [
        { id: 'objetivo', tipo: 'pequenos', rotulo: 'Objetivo principal', obrig: true, opcoes: [
          { v: 'Vender mais pelo WhatsApp', i: 'zap' }, { v: 'Mostrar meus produtos', i: 'vitrine' }, { v: 'Passar mais confiança', i: 'confianca' },
          { v: 'Aparecer no Google', i: 'google' }, { v: 'Divulgar uma promoção', i: 'promo' }, { v: 'Receber agendamentos', i: 'agenda' }
        ] },
        { id: 'oQueVende', tipo: 'textarea', rotulo: 'O que você vende ou faz?', obrig: true, ph: 'Ex.: bolos de festa, doces finos e kits para presente', dica: 'Fale dos produtos ou serviços principais, do jeito que você explicaria a um cliente.' },
        { id: 'publico', tipo: 'text', rotulo: 'Quem são seus clientes?', opcional: true, ph: 'Ex.: mães da região, empresas, noivas' }
      ]
    },
    {
      nome: 'Visual', titulo: 'A <em>cara</em> do seu site', lead: 'O site é montado a partir da sua logo. Cada site tem a cara da empresa.',
      campos: [
        { id: 'logo', tipo: 'upload', rotulo: 'Sua logo', obrig: true },
        { id: 'cores', tipo: 'cores', rotulo: 'Cores', ajuda: 'cores' },
        { id: 'estilo', tipo: 'estilos', rotulo: 'Que clima o site deve passar?', ajuda: 'estilo', obrig: true, opcoes: [
          { v: 'Moderno e clean', d: 'Espaço, linhas finas, poucas cores.', bg: 'linear-gradient(135deg,#F4F4F6,#E3E6EC)', cor: '#1E2230', f: "font-family:'DM Sans',sans-serif;font-weight:700;letter-spacing:-.02em" },
          { v: 'Elegante e sofisticado', d: 'Fontes clássicas, tons escuros e dourados.', bg: 'linear-gradient(135deg,#1E1A17,#4A3B2A)', cor: '#E7CF9A', f: "font-family:Georgia,serif;font-style:italic" },
          { v: 'Alegre e colorido', d: 'Cores vivas, formas redondas.', bg: 'linear-gradient(135deg,#FFB547,#FF5FA2 60%,#7B61FF)', cor: '#fff', f: "font-family:'Syne',sans-serif;font-weight:800" },
          { v: 'Natural e acolhedor', d: 'Tons de terra e verde, toque artesanal.', bg: 'linear-gradient(135deg,#EFE6D6,#C9D8B6)', cor: '#4C5A33', f: "font-family:Georgia,serif" },
          { v: 'Forte e marcante', d: 'Contraste alto, letras grandes.', bg: 'linear-gradient(135deg,#0F0F12,#262630)', cor: '#D7FF3A', f: "font-family:'Syne',sans-serif;font-weight:800;text-transform:uppercase" },
          { v: 'Vocês escolhem', d: 'A gente decide pela sua logo e ramo.', bg: 'linear-gradient(120deg,#5E4A92,#0B8A4E)', cor: '#fff', f: "font-family:'Syne',sans-serif;font-weight:700" }
        ] }
      ]
    },
    {
      nome: 'Detalhes', titulo: 'Só mais <em>alguns detalhes</em>', lead: 'Quase lá. Tudo aqui ajuda o protótipo a chegar mais perto do que você quer.',
      campos: [
        { id: 'funcionalidades', tipo: 'pequenos', multi: true, rotulo: 'O que o site precisa ter?', dica: 'Pode marcar vários. O botão de WhatsApp já vem em todos.', opcoes: [
          { v: 'Catálogo de produtos', i: 'catalogo', d: 'Seus produtos com foto e preço' },
          { v: 'Carrinho de pedido', i: 'carrinho', d: 'O cliente monta o pedido e envia no WhatsApp' },
          { v: 'Agendamento', i: 'agenda', d: 'O cliente escolhe dia e horário' },
          { v: 'Galeria de fotos', i: 'galeria', d: 'Fotos do espaço ou dos trabalhos' },
          { v: 'Mapa e como chegar', i: 'mapa', d: 'Endereço com rota no Google Maps' },
          { v: 'Depoimentos', i: 'estrela', d: 'O que seus clientes dizem' },
          { v: 'Formulário de contato', i: 'form', d: 'Para pedir orçamento' },
          { v: 'Vídeo', i: 'video', d: 'Vídeo da empresa no site' },
          { v: 'Blog ou novidades', i: 'blog', d: 'Textos e notícias' },
          { v: 'Área do cliente', i: 'login', d: 'Com login e senha' },
          { v: 'Pagamento online', i: 'pagamento', d: 'Pix ou cartão no site' }
        ] },
        { id: 'referencias', tipo: 'textarea', rotulo: 'Algum site ou perfil que você gosta?', ajuda: 'referencias', opcional: true, ph: 'Cole o link e diga o que gosta nele' },
        { id: 'fotos', tipo: 'chips', rotulo: 'Você tem fotos dos produtos ou do espaço?', obrig: true, opcoes: ['Tenho fotos profissionais', 'Tenho fotos de celular', 'Ainda não tenho'] },
        { id: 'dominio', tipo: 'chips', rotulo: 'Já tem domínio?', ajuda: 'dominio', obrig: true, opcoes: ['Sim, já tenho', 'Ainda não', 'Não sei o que é'] },
        { id: 'prazo', tipo: 'chips', rotulo: 'Para quando você precisa?', obrig: true, opcoes: ['O quanto antes', 'Neste mês', 'Sem pressa'] },
        { id: 'observacoes', tipo: 'textarea', rotulo: 'Quer contar mais alguma coisa?', opcional: true, ph: 'Uma ideia, um detalhe, uma promoção que está rolando...' }
      ]
    },
    {
      nome: 'Conversa', titulo: 'Quando podemos <em>te ligar?</em>', lead: 'Escolha o melhor dia e horário para a gente te ligar e apresentar o protótipo. Os horários começam 2 horas depois do envio, para dar tempo de criar o seu site e o vídeo.',
      campos: [{ id: 'horario', tipo: 'horario', rotulo: 'Dia e horário da conversa', obrig: true }]
    },
    {
      nome: 'Revisão', titulo: 'Tudo <em>certo?</em>', lead: 'Confira as respostas. Se algo estiver errado, é só voltar.',
      campos: [{ id: 'revisao', tipo: 'revisao' }, { id: 'aceite', tipo: 'aceite', obrig: true }]
    }
  ];

  /* ---------- Estado ---------- */
  var CHAVE = 'ders-formulario-v1';
  var respostas = {};
  var logos = []; // [{ nome, tipo, dados(base64), url }] · a primeira é a principal
  var MAX_LOGOS = 6;
  var atual = 0;
  try { respostas = JSON.parse(localStorage.getItem(CHAVE)) || {}; } catch (e) { respostas = {}; }
  function salvar() { try { localStorage.setItem(CHAVE, JSON.stringify(respostas)); } catch (e) { } }

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }

  /* ---------- Montagem ---------- */
  function rotulo(c) {
    var aj = c.ajuda ? '<button type="button" class="ajuda" data-ajuda="' + c.ajuda + '" aria-label="O que é isso?">?</button>' : '';
    var op = c.opcional ? ' <span class="opcional">(opcional)</span>' : '';
    return '<div class="rotulo"><span>' + c.rotulo + op + '</span>' + aj + '</div>' + (c.dica ? '<p class="dica">' + c.dica + '</p>' : '');
  }
  function campoHTML(c) {
    var h = '<div class="campo" data-campo="' + c.id + '">';
    var tipoInput = { text: 'text', tel: 'tel', email: 'email' }[c.tipo];
    if (tipoInput) {
      h += '<label for="f-' + c.id + '">' + c.rotulo + (c.opcional ? ' <span class="opcional">(opcional)</span>' : '') + '</label>' + (c.dica ? '<p class="dica">' + c.dica + '</p>' : '') +
        '<input id="f-' + c.id + '" name="' + c.id + '" type="' + tipoInput + '"' + (c.auto ? ' autocomplete="' + c.auto + '"' : '') + (c.tipo === 'tel' ? ' inputmode="tel"' : '') + ' placeholder="' + esc(c.ph || '') + '">';
    } else if (c.tipo === 'textarea') {
      h += rotulo(c) + '<textarea id="f-' + c.id + '" name="' + c.id + '" placeholder="' + esc(c.ph || '') + '" aria-label="' + esc(c.rotulo) + '"></textarea>';
    } else if (c.tipo === 'cidade') {
      h += '<label for="f-cidade">Cidade e estado</label><div class="linha2"><input id="f-cidade" name="cidade" type="text" autocomplete="address-level2" placeholder="Ex.: São Paulo">' +
        '<select name="uf" id="f-uf" aria-label="Estado"><option value="">UF</option>' + UFS.map(function (u) { return '<option>' + u + '</option>'; }).join('') + '</select></div>';
    } else if (c.tipo === 'chips') {
      h += rotulo(c) + '<div class="chips" role="' + (c.multi ? 'group' : 'radiogroup') + '" aria-label="' + esc(c.rotulo) + '">' + c.opcoes.map(function (o) {
        return '<label class="chip"><input type="' + (c.multi ? 'checkbox' : 'radio') + '" name="' + c.id + '" value="' + esc(o) + '"><span>' + esc(o) + '</span></label>';
      }).join('') + '</div>';
      if (c.outro) h += '<input class="extra" type="text" name="' + c.id + 'Outro" placeholder="Qual é o ramo?" aria-label="Qual é o ramo?" hidden style="margin-top:12px">';
      if (c.extra) h += '<input class="extra" type="url" name="' + c.extra.id + '" placeholder="' + esc(c.extra.ph) + '" aria-label="' + esc(c.extra.ph) + '" hidden style="margin-top:12px">';
    } else if (c.tipo === 'cartoes') {
      h += rotulo(c) + '<div class="cartoes" role="radiogroup" aria-label="' + esc(c.rotulo) + '">' + c.opcoes.map(function (o) {
        return '<label class="cartao"><input type="radio" name="' + c.id + '" value="' + esc(o.v) + '"><div class="caixa"><div class="ilustra">' + ILUSTRA[o.il] + '</div>' +
          '<div class="txt"><h3>' + esc(o.v) + '</h3><p>' + esc(o.d) + '</p>' + (o.ideal ? '<span class="ideal">' + esc(o.ideal) + '</span>' : '') + '</div><span class="marcador"></span></div></label>';
      }).join('') + '</div>';
    } else if (c.tipo === 'pequenos') {
      h += rotulo(c) + '<div class="cartoes pequenos" role="' + (c.multi ? 'group' : 'radiogroup') + '" aria-label="' + esc(c.rotulo) + '">' + c.opcoes.map(function (o) {
        return '<label class="cartao"><input type="' + (c.multi ? 'checkbox' : 'radio') + '" name="' + c.id + '" value="' + esc(o.v) + '"><div class="caixa"><span class="icone">' + ICONE[o.i] + '</span>' +
          '<h3>' + esc(o.v) + '</h3>' + (o.d ? '<p>' + esc(o.d) + '</p>' : '') + '<span class="marcador"></span></div></label>';
      }).join('') + '</div>';
    } else if (c.tipo === 'estilos') {
      h += rotulo(c) + '<div class="cartoes estilos" role="radiogroup" aria-label="' + esc(c.rotulo) + '">' + c.opcoes.map(function (o) {
        return '<label class="cartao estilo"><input type="radio" name="' + c.id + '" value="' + esc(o.v) + '"><div class="caixa"><div class="amostra" style="background:' + o.bg + '"><b style="color:' + o.cor + ';' + o.f + '">Aa</b></div>' +
          '<h3>' + esc(o.v) + '</h3><p>' + esc(o.d) + '</p><span class="marcador"></span></div></label>';
      }).join('') + '</div>';
    } else if (c.tipo === 'upload') {
      h += rotulo(c) + '<label class="upload" id="upload"><input type="file" id="f-logo" multiple accept="image/png,image/jpeg,image/webp,image/svg+xml">' +
        '<span class="previa" id="logo-previa">' + ICONE.upload + '</span><span><b id="logo-titulo">Toque para enviar a logo</b><small id="logo-sub">Pode mandar mais de uma: logo completa, deitada, só o ícone... PNG, JPG ou SVG.</small></span></label>' +
        '<div class="logos-lista" id="logos-lista" hidden></div>' +
        '<label class="sem-logo"><input type="checkbox" name="semLogo" value="sim"> Ainda não tenho logo</label>';
    } else if (c.tipo === 'cores') {
      h += rotulo(c) + '<div class="chips" role="radiogroup" aria-label="Cores"><label class="chip"><input type="radio" name="coresModo" value="Cores da logo"><span>Usar as cores da logo</span></label>' +
        '<label class="chip"><input type="radio" name="coresModo" value="Quero escolher"><span>Quero escolher</span></label></div>' +
        '<div class="cores" id="cores-escolha" hidden>' + ['#5E4A92', '#0F9655', '#17151F'].map(function (cor, i) {
          return '<label class="cor" style="background:' + cor + '" aria-label="Cor ' + (i + 1) + '"><input type="color" name="cor' + (i + 1) + '" value="' + cor + '"></label>';
        }).join('') + '<span class="cores-legenda">Toque numa bolinha para trocar a cor</span></div>';
    } else if (c.tipo === 'horario') {
      h += '<div class="agenda-form" id="agenda-form"><div class="carregando-horarios"><span></span> Carregando horários...</div></div>';
    } else if (c.tipo === 'revisao') {
      h += '<dl class="revisao" id="revisao"></dl>';
    } else if (c.tipo === 'aceite') {
      h += '<label class="aceite"><input type="checkbox" name="aceite" value="sim"><span>Autorizo a DERS a usar estas informações para criar o meu protótipo e entrar em contato comigo pelo WhatsApp. <a href="https://ders-site.vercel.app/privacidade" target="_blank" rel="noopener">Ver a política de privacidade</a>.</span></label>';
    }
    if (c.obrig) h += '<p class="msg-erro">' + (c.tipo === 'aceite' ? 'Marque para continuar.' : 'Responda esta para continuar.') + '</p>';
    return h + '</div>';
  }

  $('#passos').innerHTML = PASSOS.map(function (p, i) {
    return '<div class="passo" data-passo="' + i + '"><h2>' + p.titulo + '</h2><p class="lead">' + p.lead + '</p>' + p.campos.map(campoHTML).join('') + '</div>';
  }).join('');

  /* ---------- Ler e restaurar respostas ---------- */
  var form = $('#form');
  function ler() {
    var d = {};
    $$('input, textarea, select', form).forEach(function (el) {
      if (!el.name || el.type === 'file') return;
      if (el.type === 'radio') { if (el.checked) d[el.name] = el.value; return; }
      if (el.type === 'checkbox') {
        var multi = $$('input[name="' + el.name + '"]', form).length > 1;
        if (multi) { d[el.name] = d[el.name] || []; if (el.checked) d[el.name].push(el.value); }
        else d[el.name] = el.checked ? el.value : '';
        return;
      }
      d[el.name] = el.value.trim();
    });
    return d;
  }
  function restaurar() {
    Object.keys(respostas).forEach(function (k) {
      var v = respostas[k];
      $$('[name="' + k + '"]', form).forEach(function (el) {
        if (el.type === 'radio') el.checked = el.value === v;
        else if (el.type === 'checkbox') el.checked = Array.isArray(v) ? v.indexOf(el.value) > -1 : v === el.value;
        else if (el.type !== 'file' && typeof v === 'string') el.value = v;
      });
    });
    extras();
  }
  function extras() {
    var d = ler();
    var o = $('[name="segmentoOutro"]'); if (o) o.hidden = d.segmento !== 'Outro';
    var s = $('[name="siteLink"]'); if (s) s.hidden = d.siteAtual !== 'Tenho, mas quero um novo';
    var ce = $('#cores-escolha'); if (ce) ce.hidden = d.coresModo !== 'Quero escolher';
    $$('.cor').forEach(function (l) { l.style.background = $('input', l).value; });
    var up = $('#upload'); if (up) up.style.opacity = d.semLogo ? '.45' : '1';
  }
  form.addEventListener('input', function (e) {
    if (e.target.name === 'whatsapp') e.target.value = mascara(e.target.value);
    var campo = e.target.closest('.campo'); if (campo) campo.classList.remove('erro');
    extras(); respostas = ler(); salvar();
  });
  form.addEventListener('change', function () { extras(); respostas = ler(); salvar(); });

  function mascara(v) {
    var n = v.replace(/\D/g, '').slice(0, 11);
    if (n.length <= 2) return n.length ? '(' + n : '';
    if (n.length <= 6) return '(' + n.slice(0, 2) + ') ' + n.slice(2);
    if (n.length <= 10) return '(' + n.slice(0, 2) + ') ' + n.slice(2, 6) + '-' + n.slice(6);
    return '(' + n.slice(0, 2) + ') ' + n.slice(2, 7) + '-' + n.slice(7);
  }

  /* ---------- Logo ---------- */
  var inputLogo = $('#f-logo');
  inputLogo.addEventListener('change', function () { Array.prototype.forEach.call(inputLogo.files, receberLogo); inputLogo.value = ''; });
  var up = $('#upload');
  ['dragenter', 'dragover'].forEach(function (ev) { up.addEventListener(ev, function (e) { e.preventDefault(); up.classList.add('arrastando'); }); });
  ['dragleave', 'drop'].forEach(function (ev) { up.addEventListener(ev, function (e) { e.preventDefault(); up.classList.remove('arrastando'); }); });
  up.addEventListener('drop', function (e) { Array.prototype.forEach.call(e.dataTransfer.files, receberLogo); });

  function receberLogo(f) {
    if (!/^image\//.test(f.type)) { alert('Envie a logo como imagem (PNG, JPG ou SVG).'); return; }
    if (f.size > 15 * 1024 * 1024) { alert('Essa imagem é muito grande. Tente uma de até 15 MB.'); return; }
    if (logos.length >= MAX_LOGOS) { alert('Dá para enviar até ' + MAX_LOGOS + ' versões da logo.'); return; }
    $('#logo-titulo').textContent = 'Carregando...';
    var leitor = new FileReader();
    leitor.onload = function () {
      var url = leitor.result;
      // PNG, JPG e WEBP pequenos vão como estão. O resto (SVG, GIF...) vira PNG aqui no navegador:
      // assim nenhum SVG (que pode levar código escondido) chega ao banco.
      if (/^image\/(png|jpeg|webp)$/.test(f.type) && f.size < 1.5 * 1024 * 1024) { finalizarLogo(f.name, f.type, url); return; }
      var img = new Image();
      img.onload = function () {
        var w = img.naturalWidth || img.width || 1200, h = img.naturalHeight || img.height || 1200;
        var max = 1600, r = f.type === 'image/svg+xml' ? max / Math.max(w, h) : Math.min(1, max / Math.max(w, h));
        var cv = document.createElement('canvas'); cv.width = Math.round(w * r); cv.height = Math.round(h * r);
        cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height);
        finalizarLogo(f.name.replace(/\.\w+$/, '') + '.png', 'image/png', cv.toDataURL('image/png'));
      };
      img.onerror = function () { mostrarLogos(); alert('Não conseguimos abrir essa imagem. Envie a logo em PNG ou JPG.'); };
      img.src = url;
    };
    leitor.readAsDataURL(f);
  }
  function finalizarLogo(nome, tipo, url) {
    if (logos.length >= MAX_LOGOS) return;
    logos.push({ nome: nome, tipo: tipo, dados: url.split(',')[1], url: url });
    var semLogo = $('[name="semLogo"]'); semLogo.checked = false; extras();
    $('[data-campo="logo"]').classList.remove('erro');
    mostrarLogos();
  }
  function mostrarLogos() {
    var lista = $('#logos-lista');
    if (!logos.length) {
      $('#logo-previa').innerHTML = ICONE.upload;
      $('#logo-titulo').textContent = 'Toque para enviar a logo';
      $('#logo-sub').textContent = 'Pode mandar mais de uma: logo completa, deitada, só o ícone... PNG, JPG ou SVG.';
      lista.hidden = true; lista.innerHTML = ''; return;
    }
    $('#logo-previa').innerHTML = '<img src="' + logos[0].url + '" alt="Prévia da logo">';
    $('#logo-titulo').textContent = logos.length === 1 ? 'Logo recebida' : logos.length + ' versões da logo recebidas';
    $('#logo-sub').textContent = logos.length < MAX_LOGOS ? 'Toque para adicionar outra versão (ícone, deitada, branca...)' : 'Limite de ' + MAX_LOGOS + ' versões';
    lista.hidden = false;
    lista.innerHTML = logos.map(function (l, i) {
      return '<figure class="logo-item"><img src="' + l.url + '" alt="Logo ' + (i + 1) + '"><figcaption>' + (i === 0 ? 'Principal' : 'Versão ' + (i + 1)) + '</figcaption>' +
        '<button type="button" class="logo-tirar" data-i="' + i + '" aria-label="Tirar esta logo">×</button></figure>';
    }).join('');
  }
  $('#logos-lista').addEventListener('click', function (e) {
    var b = e.target.closest('.logo-tirar'); if (!b) return;
    e.preventDefault(); logos.splice(+b.getAttribute('data-i'), 1); mostrarLogos();
  });

  /* ---------- Banco do sistema (Supabase) ---------- */
  var banco = (function () {
    var cfg = window.DERS_CONFIG || {};
    var url = (cfg.supabaseUrl || '').replace(/\/$/, ''), chave = cfg.supabaseAnonKey || '';
    function cab(extra) { return Object.assign({ apikey: chave, Authorization: 'Bearer ' + chave }, extra || {}); }
    function uuid() {
      if (window.crypto && crypto.randomUUID) return crypto.randomUUID();
      return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) { var r = Math.random() * 16 | 0; return (c === 'x' ? r : (r & 3 | 8)).toString(16); });
    }
    return {
      ligado: function () { return !!(url && chave); },
      rpc: function (nome, corpo) {
        return fetch(url + '/rest/v1/rpc/' + nome, { method: 'POST', headers: cab({ 'Content-Type': 'application/json' }), body: JSON.stringify(corpo || {}) })
          .then(function (r) { return r.json().catch(function () { return null; }).then(function (j) { if (!r.ok) throw new Error((j && (j.message || j.hint)) || ('http_' + r.status)); return j; }); });
      },
      enviarLogo: function (lg) {
        if (!lg) return Promise.resolve(null);
        var ext = { 'image/png': 'png', 'image/jpeg': 'jpg', 'image/webp': 'webp' }[lg.tipo];
        if (!ext) return Promise.resolve(null);
        var caminho = uuid() + '.' + ext;
        var bin = atob(lg.dados), bytes = new Uint8Array(bin.length);
        for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
        return fetch(url + '/storage/v1/object/logos/' + caminho, { method: 'POST', headers: cab({ 'Content-Type': lg.tipo, 'x-upsert': 'false' }), body: new Blob([bytes], { type: lg.tipo }) })
          .then(function (r) { return r.ok ? caminho : null; }).catch(function () { return null; });
      }
    };
  })();

  /* ---------- Horário da conversa ---------- */
  var FUSO = 'America/Sao_Paulo';
  var horario = { lista: null, escolhido: null, estado: null, dia: null, falhou: false };
  function fmtH(d, op) { return new Intl.DateTimeFormat('pt-BR', Object.assign({ timeZone: FUSO }, op)).format(new Date(d)); }
  function textoHorario(d) { return fmtH(d, { weekday: 'long', day: 'numeric', month: 'long' }) + ', às ' + fmtH(d, { hour: '2-digit', minute: '2-digit' }); }
  function chaveDia(d) { return fmtH(d, { year: 'numeric', month: '2-digit', day: '2-digit' }); }
  // A lista é sempre buscada de novo: a Thaynara pode bloquear horários na agenda a qualquer momento.
  // silencioso = atualização em segundo plano (mantém a lista na tela e não mostra erro).
  function carregarHorarios(silencioso) {
    var area = $('#agenda-form');
    if (!banco.ligado()) { horario.falhou = true; area.innerHTML = '<p class="dica">A agenda ainda não está ligada. Pode continuar: a gente combina o horário pelo WhatsApp.</p>'; return Promise.resolve(); }
    if (horario.lista) desenharHorarios(); else area.innerHTML = '<div class="carregando-horarios"><span></span> Carregando horários...</div>';
    return banco.rpc('horarios_disponiveis').then(function (l) {
      horario.lista = l || []; horario.carregadoEm = Date.now(); horario.falhou = false;
      if (horario.escolhido && !horario.lista.some(function (x) { return new Date(x.inicio).getTime() === new Date(horario.escolhido).getTime(); })) {
        horario.escolhido = null; horario.sumiu = true;
      }
      desenharHorarios();
    }).catch(function () {
      if (silencioso && horario.lista) return;
      horario.falhou = true;
      area.innerHTML = '<p class="dica">Não conseguimos carregar os horários agora. Pode continuar: a gente combina pelo WhatsApp.</p><button type="button" class="btn secundario" id="tentar-horarios">Tentar de novo</button>';
    });
  }
  function desenharHorarios() {
    var area = $('#agenda-form'), porDia = {}, ordem = [];
    horario.lista.forEach(function (x) { var k = chaveDia(x.inicio); if (!porDia[k]) { porDia[k] = []; ordem.push(k); } porDia[k].push(x); });
    if (!ordem.length) { horario.falhou = true; area.innerHTML = '<p class="dica">Os próximos horários estão todos reservados. Pode continuar: a gente combina pelo WhatsApp.</p>'; return; }
    if (!horario.dia || !porDia[horario.dia]) horario.dia = horario.escolhido ? chaveDia(horario.escolhido) : ordem[0];
    if (!porDia[horario.dia]) horario.dia = ordem[0];
    var esc1 = horario.escolhido ? new Date(horario.escolhido).getTime() : 0;
    area.innerHTML = '<div class="dias-form" role="radiogroup" aria-label="Dia">' + ordem.map(function (k) {
      var d = porDia[k][0].inicio;
      return '<button type="button" class="dia-form' + (k === horario.dia ? ' ativo' : '') + '" data-dia="' + k + '"><small>' + esc(fmtH(d, { weekday: 'short' }).replace('.', '')) + '</small><b>' + fmtH(d, { day: '2-digit' }) + '</b><small>' + esc(fmtH(d, { month: 'short' }).replace('.', '')) + '</small></button>';
    }).join('') + '</div><div class="horas-form" role="radiogroup" aria-label="Horário">' + porDia[horario.dia].map(function (x) {
      var t = new Date(x.inicio).getTime();
      return '<button type="button" class="hora-form' + (x.estado === 'sujeito' ? ' sujeito' : '') + (t === esc1 ? ' ativo' : '') + '" data-inicio="' + esc(x.inicio) + '" data-estado="' + x.estado + '">' + fmtH(x.inicio, { hour: '2-digit', minute: '2-digit' }) + '</button>';
    }).join('') + '</div><p class="legenda-horas"><span class="ponto"></span><span>Horário que outra pessoa já pediu: fica <b>sujeito a confirmação</b>.</span></p>' +
      '<p class="escolha-horario" id="escolha-horario">' + (horario.escolhido ? 'Escolhido: <b>' + esc(textoHorario(horario.escolhido)) + '</b>' :
        horario.sumiu ? '<b class="sumiu">O horário que você tinha escolhido acabou de ficar indisponível. Escolha outro, por favor.</b>' : 'Toque num horário.') + '</p>';
  }
  // Enquanto a pessoa está na etapa da conversa, a lista se atualiza sozinha.
  setInterval(function () {
    if (document.visibilityState === 'visible' && PASSOS[atual] && PASSOS[atual].campos[0].tipo === 'horario') carregarHorarios(true);
  }, 30000);
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'visible' && PASSOS[atual] && PASSOS[atual].campos[0].tipo === 'horario') carregarHorarios(true);
  });
  document.addEventListener('click', function (e) {
    var d = e.target.closest('.dia-form'); if (d) { horario.dia = d.dataset.dia; desenharHorarios(); return; }
    var h = e.target.closest('.hora-form');
    if (h) { horario.escolhido = h.dataset.inicio; horario.estado = h.dataset.estado; horario.sumiu = false; desenharHorarios(); $('[data-campo="horario"]').classList.remove('erro'); return; }
    if (e.target.id === 'tentar-horarios') carregarHorarios();
  });

  /* ---------- Validação ---------- */
  function valido(i) {
    var d = ler(), ok = true, primeiro = null;
    PASSOS[i].campos.forEach(function (c) {
      if (!c.obrig) return;
      var v = d[c.id], bom;
      if (c.tipo === 'upload') bom = logos.length > 0 || d.semLogo === 'sim';
      else if (c.tipo === 'horario') bom = !!horario.escolhido || horario.falhou;
      else if (c.tipo === 'cidade') bom = !!d.cidade;
      else if (c.tipo === 'tel') bom = (v || '').replace(/\D/g, '').length >= 10;
      else if (c.tipo === 'aceite') bom = d.aceite === 'sim';
      else if (Array.isArray(v)) bom = v.length > 0;
      else bom = !!v;
      if (c.outro && v === 'Outro' && !d[c.id + 'Outro']) bom = false;
      var el = $('[data-campo="' + c.id + '"]');
      el.classList.toggle('erro', !bom);
      if (!bom) { ok = false; primeiro = primeiro || el; }
    });
    if (primeiro) primeiro.scrollIntoView({ behavior: 'smooth', block: 'center' });
    return ok;
  }

  /* ---------- Navegação ---------- */
  function mostrar(i, voltando) {
    atual = i;
    $$('.passo').forEach(function (p, j) { p.classList.toggle('ativo', j === i); p.classList.toggle('de-volta', j === i && !!voltando); });
    $('#passo-nome').textContent = PASSOS[i].nome;
    $('#passo-num').textContent = (i + 1) + ' de ' + PASSOS.length;
    $('#barra').style.width = ((i + 1) / PASSOS.length * 100) + '%';
    $('#avancar').innerHTML = i === PASSOS.length - 1 ? 'Enviar e receber meu protótipo' : 'Continuar <span aria-hidden="true">→</span>';
    if (i === PASSOS.length - 1) { montarRevisao(); conferirHorario(); }
    if (PASSOS[i].campos[0].tipo === 'horario') carregarHorarios();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  // Na revisão, confere se o horário escolhido ainda está livre; se não, volta para a escolha.
  function conferirHorario() {
    if (!horario.escolhido || !banco.ligado()) return;
    var antes = horario.escolhido;
    banco.rpc('horarios_disponiveis').then(function (l) {
      horario.lista = l || []; horario.carregadoEm = Date.now();
      var ainda = horario.lista.filter(function (x) { return new Date(x.inicio).getTime() === new Date(antes).getTime(); })[0];
      if (ainda) { horario.estado = ainda.estado; montarRevisao(); return; }
      if (atual !== PASSOS.length - 1 || horario.escolhido !== antes) return;
      horario.escolhido = null; horario.sumiu = true;
      alert('O horário que você escolheu acabou de ficar indisponível. Escolha outro, por favor.');
      mostrar(PASSOS.length - 2, true);
    }).catch(function () {});
  }
  function trocarTela(id) {
    $$('.tela').forEach(function (t) { t.classList.toggle('ativa', t.id === id); });
    $('.rodape-form').style.display = id === 'formulario' ? '' : 'none';
    window.scrollTo(0, 0);
  }
  $('#comecar').addEventListener('click', function () { trocarTela('formulario'); mostrar(0); });
  $('#voltar').addEventListener('click', function () { if (atual === 0) trocarTela('abertura'); else mostrar(atual - 1, true); });
  $('#avancar').addEventListener('click', function () {
    if (!valido(atual)) return;
    if (atual < PASSOS.length - 1) mostrar(atual + 1); else enviar();
  });
  $('.rodape-form').style.display = 'none';

  /* ---------- Revisão ---------- */
  function montarRevisao() {
    var d = payload();
    var linhas = [
      ['Nome', d.nome], ['WhatsApp', d.whatsapp], ['Empresa', d.empresa], ['Ramo', d.segmento], ['Cidade', d.cidade],
      ['Tipo de site', d.tipoSite], ['Objetivo', d.objetivo], ['O que vende', d.oQueVende], ['Logo', logos.length ? logos.map(function (l) { return l.nome; }).join(', ') : 'Ainda não tenho'],
      ['Cores', d.cores], ['Estilo', d.estilo], ['Precisa ter', d.funcionalidades.join(', ') || '—'], ['Prazo', d.prazo],
      ['Conversa', horario.escolhido ? textoHorario(horario.escolhido) + (horario.estado === 'sujeito' ? ' (sujeito a confirmação)' : '') : 'Combinar pelo WhatsApp']
    ];
    $('#revisao').innerHTML = linhas.map(function (l) { return '<div><dt>' + l[0] + '</dt><dd>' + esc(l[1] || '—') + '</dd></div>'; }).join('');
  }

  /* ---------- Envio ---------- */
  function payload() {
    var d = ler();
    return {
      nome: d.nome, whatsapp: d.whatsapp, email: d.email, origem: d.origem, empresa: d.empresa,
      segmento: d.segmento === 'Outro' ? (d.segmentoOutro || 'Outro') : d.segmento,
      cidade: d.cidade, uf: d.uf, tempo: d.tempo, equipe: d.equipe, atendimento: d.atendimento || [],
      instagram: d.instagram, siteAtual: d.siteAtual + (d.siteLink && d.siteAtual === 'Tenho, mas quero um novo' ? ' (' + d.siteLink + ')' : ''),
      google: d.google, tipoSite: d.tipoSite, objetivo: d.objetivo, oQueVende: d.oQueVende, publico: d.publico,
      cores: d.coresModo === 'Quero escolher' ? [d.cor1, d.cor2, d.cor3].join(' ') : 'Cores da logo',
      estilo: d.estilo, referencias: d.referencias, dominio: d.dominio, fotos: d.fotos,
      funcionalidades: d.funcionalidades || [], prazo: d.prazo, observacoes: d.observacoes,
      armadilha: d.armadilha,
      logo: logos.length ? { nome: logos[0].nome, tipo: logos[0].tipo, dados: logos[0].dados } : null,
      logosExtras: logos.slice(1).map(function (l) { return { nome: l.nome, tipo: l.tipo, dados: l.dados }; })
    };
  }
  function enviar() {
    var botao = $('#avancar');
    botao.disabled = true; botao.textContent = 'Enviando...';
    var dados = payload();
    dados.horario = horario.escolhido || '';
    var cfg = window.DERS_CONFIG || {};
    var feito = function () {
      try { localStorage.removeItem(CHAVE); } catch (e) { }
      var primeiro = (dados.nome || '').split(' ')[0];
      $('#final-titulo').innerHTML = 'Recebido' + (primeiro ? ', <em>' + esc(primeiro) + '</em>' : '') + '!';
      $('#final-texto').textContent = 'Seu pedido do site da ' + (dados.empresa || 'sua empresa') + ' está em análise. Em breve você recebe uma mensagem nossa no WhatsApp.';
      $('#final-conversa').innerHTML = horario.escolhido
        ? '<b>Nossa conversa:</b> ' + esc(textoHorario(horario.escolhido)) + (horario.estado === 'sujeito' ? '. Outra pessoa também pediu este horário, então ele está sujeito a confirmação. Se precisar mudar, a gente te propõe outro.' : '. A gente confirma pelo WhatsApp.')
        : '<b>Nossa conversa:</b> vamos combinar o melhor horário pelo WhatsApp.';
      trocarTela('final');
    };
    var falhou = function (msg) {
      botao.disabled = false; botao.textContent = 'Tentar enviar de novo';
      alert(msg || 'Não conseguimos enviar agora. Confira a internet e tente de novo.');
    };
    // CRM (planilha): segue como antes, sem travar o envio.
    // codigo: quando o pedido já entrou no Sistema DERS, a linha do CRM leva a marca [SISTEMA código]
    // nas observações, para a produção automática não criar o site antes da aprovação no sistema.
    var paraCrm = function (codigo) {
      if (!cfg.endpoint) return Promise.resolve();
      var crm = dados;
      if (codigo) { crm = Object.assign({}, dados); crm.observacoes = '[SISTEMA ' + codigo + '] ' + (dados.observacoes || ''); }
      return fetch(cfg.endpoint, { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(crm) }).catch(function () { });
    };
    if (!banco.ligado()) {
      if (!cfg.endpoint) { console.info('Modo de teste: nada foi enviado.', dados); setTimeout(feito, 600); return; }
      fetch(cfg.endpoint, { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(dados) }).then(feito).catch(function () { falhou(); });
      return;
    }
    // Sistema DERS (Supabase): logo + pedido com horário.
    Promise.all(logos.map(function (l) { return banco.enviarLogo(l); })).then(function (caminhos) {
      caminhos = caminhos.filter(Boolean);
      var semLogo = Object.assign({}, dados); delete semLogo.logo; delete semLogo.logosExtras;
      if (caminhos[0]) semLogo.logo_path = caminhos[0];
      if (caminhos.length > 1) semLogo.logos_extras = caminhos.slice(1);
      return banco.rpc('criar_pedido', { dados: semLogo, inicio: horario.escolhido || null });
    }).then(function (codigo) { return paraCrm(typeof codigo === 'string' ? codigo : 'pedido'); }).then(feito).catch(function (e) {
      var m = String(e && e.message || e);
      if (/horario_invalido|horario_ocupado/.test(m)) {
        horario.escolhido = null; horario.lista = null; horario.sumiu = true;
        alert('Esse horário acabou de ficar indisponível. Escolha outro, por favor.');
        botao.disabled = false;
        mostrar(PASSOS.length - 2, true);
        return;
      }
      if (/pedido_repetido/.test(m)) { feito(); return; }
      // Sistema fora do ar: o pedido não se perde, vai para a planilha do CRM.
      if (cfg.endpoint) { paraCrm().then(feito); return; }
      falhou();
    });
  }

  /* ---------- Ajuda ---------- */
  var folha = $('#folha');
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-ajuda]');
    if (b) {
      e.preventDefault();
      var a = AJUDA[b.getAttribute('data-ajuda')];
      $('#folha-titulo').textContent = a.t; $('#folha-corpo').innerHTML = a.c;
      folha.hidden = false; $('.folha-fechar').focus();
      return;
    }
    if (e.target.closest('[data-fechar]')) folha.hidden = true;
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') folha.hidden = true; });

  restaurar();
})();
