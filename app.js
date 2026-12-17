/* Instituto Stimulus · interações */
(function () {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const WHATS = '5515996465926';
  const calmo = () => document.body.classList.contains('calmo') || matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Saudação conforme o horário */
  const h = new Date().getHours();
  $('#saudacao').textContent = h < 12 ? 'Bom dia' : h < 18 ? 'Boa tarde' : 'Boa noite';

  /* Palavra que alterna no hero */
  const palavras = ['aprender', 'conviver', 'trabalhar', 'escolher', 'criar', 'pertencer', 'crescer'];
  let ip = 0;
  const rot = $('#rot');
  setInterval(() => {
    if (calmo()) return;
    rot.classList.add('saindo');
    setTimeout(() => { ip = (ip + 1) % palavras.length; rot.textContent = palavras[ip]; rot.classList.remove('saindo'); }, 350);
  }, 2600);

  /* Topo ao rolar */
  const topo = $('#topo');
  const aoRolar = () => topo.classList.toggle('rolado', scrollY > 30);
  addEventListener('scroll', aoRolar, { passive: true }); aoRolar();

  /* Menu celular */
  const menu = $('#menu'), menuBtn = $('#menuBtn');
  menuBtn.addEventListener('click', () => {
    const aberto = menu.classList.toggle('aberto');
    menuBtn.setAttribute('aria-expanded', aberto);
  });
  $$('a', menu).forEach(a => a.addEventListener('click', () => { menu.classList.remove('aberto'); menuBtn.setAttribute('aria-expanded', false); }));

  /* Portas de entrada e cartas de boas-vindas */
  const carta = $('#carta');
  const formPerfil = { familia: 0, participante: 1, parceiro: 2 };
  $$('.porta').forEach(p => p.addEventListener('click', () => {
    const qual = p.dataset.porta;
    $$('.porta').forEach(x => x.setAttribute('aria-selected', x === p));
    carta.hidden = false;
    $$('.carta-box').forEach(c => c.classList.toggle('ativo', c.dataset.carta === qual));
    const radios = $$('input[name=perfil]');
    if (radios[formPerfil[qual]]) radios[formPerfil[qual]].checked = true;
    if (qual === 'participante' && !$('#optFacil').checked) { $('#optFacil').click(); }
    carta.scrollIntoView({ behavior: calmo() ? 'auto' : 'smooth', block: 'start' });
  }));
  $$('.carta-fechar').forEach(b => b.addEventListener('click', () => {
    carta.hidden = true;
    $$('.porta').forEach(x => x.setAttribute('aria-selected', false));
  }));

  /* Revelar ao rolar */
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visto'); io.unobserve(e.target); } }), { threshold: .12 });
  $$('.revelar').forEach(el => io.observe(el));

  /* Clínica infantil x Instituto */
  const fases = $('.fases');
  $$('.fases-chave button').forEach(b => b.addEventListener('click', () => {
    const f = b.dataset.fase;
    fases.dataset.fase = f;
    $$('.fases-chave button').forEach(x => x.setAttribute('aria-selected', x === b));
    $$('.fase-painel').forEach(p => p.classList.toggle('ativo', p.dataset.painel === f));
  }));

  /* Um dia no Instituto */
  const momentos = [
    { t: 'Acolhimento e convivência mediada', d: 'A chegada é o momento de cumprimentar, contar como cada um está e se organizar para o dia, com a mediação da equipe para que todos participem.', f: 'inst-2.jpg' },
    { t: 'Atividades pedagógicas e cognitivas', d: 'Aprendizagem funcional, pensada para a vida adulta: ler o que importa no dia a dia, planejar, resolver problemas e treinar a atenção e a memória.', f: 'inst-1.jpg' },
    { t: 'Experiências coletivas', d: 'Oficinas, jogos, movimento e projetos em grupo. É aqui que a convivência vira amizade, colaboração e confiança.', f: 'inst-3.jpg' },
    { t: 'Alimentação e vida social', d: 'A refeição também ensina: servir-se, dividir a mesa, conversar e cuidar do espaço depois. Autonomia no gesto mais cotidiano.', f: 'inst-5.jpg' },
    { t: 'Momentos de descanso', d: 'Pausa para respirar, regular as emoções e recarregar. Respeitar o próprio ritmo faz parte do aprendizado.', f: 'inst-4.jpg' }
  ];
  let im = 0, timer = null;
  const pontos = $$('.dia-ponto');
  const foto = $('#diaFoto');
  function mostrar(i) {
    im = (i + momentos.length) % momentos.length;
    const m = momentos[im];
    pontos.forEach((p, k) => {
      p.classList.toggle('ativo', k === im);
      p.classList.toggle('feito', k < im);
      p.setAttribute('aria-selected', k === im);
    });
    $('#diaProgresso').style.width = (im / (momentos.length - 1)) * 80 + '%';
    $('#diaNum').textContent = `Momento ${im + 1} de ${momentos.length}`;
    $('#diaTitulo').textContent = m.t;
    $('#diaDesc').textContent = m.d;
    foto.classList.add('trocando');
    setTimeout(() => { foto.style.backgroundImage = `url(assets/img/${m.f})`; foto.classList.remove('trocando'); }, calmo() ? 0 : 250);
  }
  function parar() { clearInterval(timer); timer = null; $('#diaPlay').textContent = '▶ Passear pelo dia'; }
  pontos.forEach((p, k) => p.addEventListener('click', () => { parar(); mostrar(k); }));
  $('#diaAnt').addEventListener('click', () => { parar(); mostrar(im - 1); });
  $('#diaProx').addEventListener('click', () => { parar(); mostrar(im + 1); });
  $('#diaPlay').addEventListener('click', () => {
    if (timer) return parar();
    $('#diaPlay').textContent = '❚❚ Pausar';
    if (im === momentos.length - 1) mostrar(0);
    timer = setInterval(() => { if (im === momentos.length - 1) return parar(); mostrar(im + 1); }, 3200);
  });
  momentos.forEach(m => { const i = new Image(); i.src = 'assets/img/' + m.f; });

  /* LabVida: pote de conquistas */
  const pote = $('#pote'), msg = $('#poteMsg');
  const frases = [
    'Toque em uma habilidade para começar',
    'Primeira conquista! Todo caminho começa assim.',
    'Duas! A independência vai ganhando forma.',
    'Cada passo conta, no seu tempo.',
    'Olha quanta cor já tem aqui!',
    'Metade do pote. Que orgulho!',
    'Autonomia se constrói todo dia.',
    'Quase lá!',
    'Pequenas conquistas são um grande progresso.'
  ];
  const posicoes = [];
  function pingar(cor, chave) {
    const n = 7;
    for (let k = 0; k < n; k++) {
      const d = 34 + Math.random() * 46;
      const idx = posicoes.length;
      const fileira = Math.floor(idx / 9);
      const left = 6 + Math.random() * 72;
      const bottom = Math.max(0, fileira * 7 + Math.random() * 6 - 2);
      const b = document.createElement('span');
      b.className = 'pingo';
      b.dataset.chave = chave;
      b.style.cssText = `width:${d}px;height:${d}px;left:${left}%;bottom:${bottom}%;background:${cor};animation-delay:${k * 70}ms;opacity:.92`;
      pote.appendChild(b);
      posicoes.push(b);
    }
  }
  $$('.hab').forEach((b, i) => {
    b.setAttribute('aria-pressed', 'false');
    b.addEventListener('click', () => {
      const on = b.getAttribute('aria-pressed') !== 'true';
      b.setAttribute('aria-pressed', on);
      if (on) pingar(b.dataset.cor, i);
      else $$(`.pingo[data-chave="${i}"]`, pote).forEach(p => { p.classList.add('sai'); setTimeout(() => { p.remove(); posicoes.splice(posicoes.indexOf(p), 1); }, 400); });
      const total = $$('.hab[aria-pressed=true]').length;
      msg.textContent = frases[total];
    });
  });

  /* Roda da qualidade de vida */
  const dims = [
    ['Desenvolvimento pessoal', 'Aprender, desenvolver competências e se sentir capaz de realizar o que deseja.', '--teal'],
    ['Autodeterminação', 'Fazer escolhas, ter objetivos próprios e opinar sobre a própria vida.', '--rosa'],
    ['Relações interpessoais', 'Amizades, família, afetos e uma convivência com respeito e reciprocidade.', '--amarelo-esc'],
    ['Inclusão social', 'Participar da comunidade, ter papéis valorizados e ser reconhecido.', '--verde'],
    ['Direitos', 'Ser respeitado, ter privacidade, dignidade e acesso aos próprios direitos.', '--azul'],
    ['Bem-estar emocional', 'Sentir-se seguro, tranquilo e com autoestima.', '--ciano'],
    ['Bem-estar físico', 'Saúde, movimento, descanso e cuidado com o próprio corpo.', '--rosa'],
    ['Bem-estar material', 'Ter os próprios pertences, um lugar para viver e condições dignas.', '--roxo']
  ];
  const roda = $('#roda'), info = $('#dimInfo');
  dims.forEach(([nome, desc, cor], i) => {
    const ang = (i / dims.length) * Math.PI * 2 - Math.PI / 2;
    const b = document.createElement('button');
    b.className = 'dim';
    b.style.left = 50 + Math.cos(ang) * 37 + '%';
    b.style.top = 50 + Math.sin(ang) * 37 + '%';
    b.style.setProperty('--c', `var(${cor})`);
    b.textContent = nome;
    const ativar = () => {
      $$('.dim', roda).forEach(x => x.classList.toggle('ativo', x === b));
      $('#dimNome').textContent = nome;
      $('#dimDesc').textContent = desc;
      info.style.setProperty('--c', `var(${cor})`);
    };
    b.addEventListener('click', ativar);
    b.addEventListener('mouseenter', ativar);
    b.addEventListener('focus', ativar);
    roda.appendChild(b);
  });

  /* Abas das unidades */
  const abas = $$('.unidades-abas button');
  abas.forEach(a => a.addEventListener('click', () => {
    abas.forEach(x => x.setAttribute('aria-selected', x === a));
    $$('[data-unidade-painel]').forEach(p => { const on = p.dataset.unidadePainel === a.dataset.unidade; p.hidden = !on; p.classList.toggle('ativo', on); });
  }));

  /* Formulário para WhatsApp (link comum, funciona também dentro do claude.ai) */
  const form = $('#form'), enviar = $('#fEnviar');
  function montarLink() {
    const nome = $('#fNome').value.trim() || '(seu nome)';
    const perfil = $('input[name=perfil]:checked').value;
    const assunto = $('#fAssunto').value;
    const extra = $('#fMsg').value.trim();
    let texto = `Olá! Meu nome é ${nome} e sou ${perfil}. Vim pelo site do Instituto Stimulus. ${assunto}.`;
    if (extra) texto += `\n\n${extra}`;
    enviar.href = `https://wa.me/${WHATS}?text=${encodeURIComponent(texto)}`;
  }
  form.addEventListener('input', montarLink);
  form.addEventListener('change', montarLink);
  montarLink();
  enviar.addEventListener('click', e => {
    if (!$('#fNome').value.trim()) { e.preventDefault(); $('#fErro').textContent = 'Conte pra gente o seu nome, por favor.'; $('#fNome').focus(); return; }
    $('#fErro').textContent = '';
    montarLink();
  });
  form.addEventListener('submit', e => { e.preventDefault(); enviar.click(); });

  /* Acessibilidade */
  const painel = $('#a11yPainel'), aBtn = $('#a11yBtn');
  aBtn.addEventListener('click', () => { painel.hidden = !painel.hidden; aBtn.setAttribute('aria-expanded', !painel.hidden); });
  document.addEventListener('click', e => { if (!$('#a11y').contains(e.target)) { painel.hidden = true; aBtn.setAttribute('aria-expanded', false); } });
  let pref = {};
  try { pref = JSON.parse(localStorage.getItem('stimulus-a11y') || '{}'); } catch (e) { pref = {}; }
  const salvar = () => { try { localStorage.setItem('stimulus-a11y', JSON.stringify(pref)); } catch (e) {} };
  const escalas = { '-1': .9, '0': 1, '1': 1.18 };
  function aplicarFonte(v) {
    document.documentElement.style.setProperty('--escala', escalas[v]);
    $$('.a11y-fonte button').forEach(b => b.classList.toggle('ativo', b.dataset.fonte === String(v)));
    pref.fonte = v; salvar();
  }
  $$('.a11y-fonte button').forEach(b => b.addEventListener('click', () => aplicarFonte(b.dataset.fonte)));
  aplicarFonte(pref.fonte ?? '0');
  [['optFacil', 'facil-on'], ['optCalmo', 'calmo'], ['optContraste', 'contraste']].forEach(([id, cls]) => {
    const c = $('#' + id);
    c.checked = !!pref[cls];
    document.body.classList.toggle(cls, c.checked);
    c.addEventListener('change', () => { document.body.classList.toggle(cls, c.checked); pref[cls] = c.checked; salvar(); });
  });
})();
