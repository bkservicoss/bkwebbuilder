// Landing page da BK WebBuilder: pacotes (sem preços), vitrine de modelos, efeitos de rolagem e pedido de orçamento.
// Se houver uma versão publicada em Construtor → Site da BK WebBuilder, ela substitui o conteúdo de #pagina.
// Copiado da landing da BK Storyworks.
import { SUPABASE_URL, SUPABASE_CHAVE_PUBLICA, AREA } from './painel/config.js';
import { PACOTES as PACOTES_PADRAO, ADICIONAIS as ADICIONAIS_PADRAO } from './pacotes-padrao.js';
import { limparHTML, limparCSS } from './sanitizar.js';
import { iniciarCanteiro, operarioDaBarra } from './canteiro.js';

const $ = (s, el = document) => el.querySelector(s);
const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const doisDigitos = (n) => String(n).padStart(2, '0');
const reduzido = matchMedia('(prefers-reduced-motion: reduce)').matches;

let PACOTES = PACOTES_PADRAO;
let ADICIONAIS = ADICIONAIS_PADRAO;

// ---------- versão publicada no Construtor de Sites ----------
async function carregarPublicado() {
  if (!SUPABASE_URL) return;
  const ctrl = new AbortController();
  const limite = setTimeout(() => ctrl.abort(), 2500);
  try {
    const r = await fetch(`${SUPABASE_URL}/rest/v1/site_publicado?select=slug,html,css,dados&slug=in.(inicio,pacotes)`, {
      headers: { apikey: SUPABASE_CHAVE_PUBLICA, 'Accept-Profile': AREA }, signal: ctrl.signal,
    });
    if (!r.ok) return;
    for (const linha of await r.json()) {
      if (linha.slug === 'inicio' && linha.html) {
        $('#pagina').innerHTML = limparHTML(linha.html);
        $('#css-construtor').textContent = limparCSS(linha.css);
      }
      if (linha.slug === 'pacotes' && Array.isArray(linha.dados?.categorias) && linha.dados.categorias.length) {
        PACOTES = linha.dados.categorias;
        if (Array.isArray(linha.dados.adicionais)) ADICIONAIS = linha.dados.adicionais;
      }
    }
  } catch { /* sem conexão ou demorou: fica a versão que veio no HTML */ }
  finally { clearTimeout(limite); }
}

// ---------- pacotes ----------
let abaAtual = null;
function iniciarPacotes() {
  const abas = $('#abas'), cartas = $('#cartas');
  if (abas && cartas && PACOTES.length) {
    abaAtual = PACOTES[0].id;
    const desenhar = () => {
      const cat = PACOTES.find((c) => c.id === abaAtual) || PACOTES[0];
      abas.innerHTML = PACOTES.map((c) => `<button role="tab" id="aba-${esc(c.id)}" aria-selected="${c.id === cat.id}" aria-controls="cartas" data-aba="${esc(c.id)}">${esc(c.nome)}</button>`).join('');
      cartas.setAttribute('aria-labelledby', `aba-${cat.id}`);
      const cont = $('#contador');
      if (cont) cont.textContent = `${doisDigitos(cat.itens.length)} opções · ${cat.nome}`;
      cartas.innerHTML = cat.itens.map((p, i) => `
        <article class="carta${p.destaque ? ' destaque' : ''}" style="animation-delay:${i * 70}ms">
          ${p.tag ? `<span class="tag">${esc(p.tag)}</span>` : ''}
          <h3>${esc(p.nome)}</h3>
          <div class="detalhes">${(p.det || []).map((d) => `<span>· ${esc(d)}</span>`).join('')}</div>
          <p>${esc(p.desc)}</p>
          <button class="btn ${p.destaque ? 'lar' : ''} pedir" data-servico="${esc(p.nome)}">Solicitar orçamento</button>
        </article>`).join('');
    };
    const ir = (id) => { abaAtual = id; desenhar(); document.getElementById(`aba-${id}`)?.focus(); };
    abas.addEventListener('click', (e) => { const b = e.target.closest('[data-aba]'); if (b) ir(b.dataset.aba); });
    abas.addEventListener('keydown', (e) => {
      if (!['ArrowLeft', 'ArrowRight'].includes(e.key)) return;
      const i = PACOTES.findIndex((c) => c.id === abaAtual);
      ir(PACOTES[(i + (e.key === 'ArrowRight' ? 1 : -1) + PACOTES.length) % PACOTES.length].id);
    });
    cartas.addEventListener('click', (e) => {
      const b = e.target.closest('[data-servico]');
      const sel = $('#sel-servico'), alvo = $('#orcamento');
      if (!b || !sel || !alvo) return;
      sel.value = b.dataset.servico;
      alvo.scrollIntoView({ behavior: reduzido ? 'auto' : 'smooth' });
      setTimeout(() => $('[name="descricao"]')?.focus({ preventScroll: true }), reduzido ? 0 : 700);
    });
    desenhar();
  }
  const lista = $('#lista-adicionais');
  if (lista) lista.innerHTML = ADICIONAIS.map((a) => `<span>${esc(a)}</span>`).join('');
  const sel = $('#sel-servico');
  if (sel) sel.insertAdjacentHTML('beforeend',
    PACOTES.map((c) => `<optgroup label="${esc(c.nome)}">${c.itens.map((p) => `<option>${esc(p.nome)}</option>`).join('')}</optgroup>`).join('') +
    '<option>Ainda não sei: quero ajuda para escolher</option>');
  const chk = $('#chk-adicionais');
  if (chk) chk.innerHTML = ADICIONAIS.map((a) => `<label><input type="checkbox" name="adicionais" value="${esc(a)}"> ${esc(a)}</label>`).join('');
}

// ---------- cabeçalho: progresso, seção ativa e menu ----------
function iniciarCabecalho() {
  const progresso = $('#progresso');
  if (progresso && !reduzido) progresso.innerHTML = operarioDaBarra();
  addEventListener('scroll', () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    if (progresso) progresso.style.width = `${max > 0 ? (scrollY / max) * 100 : 0}%`;
  }, { passive: true });

  const links = [...document.querySelectorAll('.menu a')];
  const obs = new IntersectionObserver((entradas) => {
    for (const e of entradas) {
      if (!e.isIntersecting) continue;
      links.forEach((a) => a.classList.toggle('ativo', a.getAttribute('href') === `#${e.target.id}`));
    }
  }, { rootMargin: '-45% 0px -50% 0px' });
  document.querySelectorAll('main section[id]').forEach((s) => obs.observe(s));

  const hamb = $('.hamburguer'), movel = $('#menu-movel');
  if (!hamb || !movel) return;
  hamb.addEventListener('click', () => {
    const abrir = movel.hidden;
    movel.hidden = !abrir;
    hamb.setAttribute('aria-expanded', String(abrir));
    hamb.setAttribute('aria-label', abrir ? 'Fechar menu' : 'Abrir menu');
  });
  movel.addEventListener('click', (e) => { if (e.target.tagName === 'A') { movel.hidden = true; hamb.setAttribute('aria-expanded', 'false'); } });
}

// ---------- revelar e contadores ----------
function contar(el) {
  const alvo = Number(el.dataset.contar), mais = 'mais' in el.dataset, suf = el.dataset.sufixo || '';
  if (!Number.isFinite(alvo)) return;
  const fmt = (n) => (('semMilhar' in el.dataset) ? String(n) : n.toLocaleString('pt-BR')) + (mais ? '+' : '') + suf;
  if (reduzido) return (el.textContent = fmt(alvo));
  const ini = alvo > 1000 ? alvo - 40 : 0, t0 = performance.now(), dur = 1400;
  const passo = (t) => {
    const p = Math.min(1, (t - t0) / dur), v = Math.round(ini + (alvo - ini) * (1 - Math.pow(1 - p, 3)));
    el.textContent = fmt(v);
    if (p < 1) requestAnimationFrame(passo);
  };
  requestAnimationFrame(passo);
}

function iniciarEfeitos() {
  const obs = new IntersectionObserver((entradas) => {
    for (const e of entradas) {
      if (!e.isIntersecting) continue;
      e.target.classList.add('visivel');
      e.target.querySelectorAll('[data-contar]').forEach(contar);
      obs.unobserve(e.target);
    }
  }, { threshold: 0.18 });
  document.querySelectorAll('.revelar').forEach((el) => obs.observe(el));

  const ano = $('#ano');
  if (ano) ano.textContent = new Date().getFullYear();
}

// ---------- vitrine de modelos (modelos marcados para a vitrine no painel) ----------
async function iniciarVitrine() {
  const caixa = $('#vitrine'), sel = $('#sel-modelo');
  if (!caixa) return;
  let modelos = [];
  if (SUPABASE_URL) {
    try {
      const r = await fetch(`${SUPABASE_URL}/rest/v1/modelos?select=id,nome,segmento,descricao&vitrine=eq.true&ativo=eq.true&order=nome`, { headers: { apikey: SUPABASE_CHAVE_PUBLICA, 'Accept-Profile': AREA }, signal: AbortSignal.timeout(3000) });
      if (r.ok) modelos = await r.json();
    } catch { /* sem conexão */ }
  }
  if (!modelos.length) {
    caixa.innerHTML = '<p class="vazio">Os modelos aparecem aqui em breve. Enquanto isso, peça o orçamento e a gente mostra opções para o seu ramo.</p>';
    return;
  }
  caixa.innerHTML = modelos.map((m) => `
    <article class="modelo revelar">
      <div class="mini"><iframe src="s/?modelo=${m.id}" title="Miniatura do modelo ${esc(m.nome)}" loading="lazy" tabindex="-1" aria-hidden="true"></iframe></div>
      <div class="info">
        <span class="seg">${esc(m.segmento || 'Modelo')}</span>
        <h3>${esc(m.nome)}</h3>
        <p>${esc(m.descricao || '')}</p>
        <div class="acoes"><a class="btn" href="s/?modelo=${m.id}" target="_blank" rel="noopener">Abrir o modelo</a>
        <button class="btn lar" data-modelo="${esc(m.nome)}">Quero este</button></div>
      </div>
    </article>`).join('');
  if (sel) sel.insertAdjacentHTML('beforeend', modelos.map((m) => `<option>${esc(m.nome)}</option>`).join(''));
  caixa.addEventListener('click', (e) => {
    const b = e.target.closest('[data-modelo]');
    if (!b || !sel) return;
    sel.value = b.dataset.modelo;
    $('#orcamento').scrollIntoView({ behavior: reduzido ? 'auto' : 'smooth' });
  });
}

// ---------- pedido de orçamento ----------
function iniciarFormulario() {
  const form = $('#form-orcamento');
  if (!form) return;
  const retorno = $('#retorno') || form.appendChild(Object.assign(document.createElement('p'), { className: 'retorno', role: 'status' }));
  const descricao = form.elements.descricao;
  const conta = $('#conta');
  if (descricao && conta) descricao.addEventListener('input', () => (conta.textContent = `${descricao.value.length} / 4000`));

  function validar() {
    const erros = [];
    const marcar = (campo, ok, msg) => { if (!campo) return; campo.setAttribute('aria-invalid', String(!ok)); if (!ok) erros.push([campo, msg]); };
    const el = form.elements;
    marcar(el.nome, (el.nome?.value || '').trim().length >= 2, 'Informe seu nome.');
    marcar(el.email, /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test((el.email?.value || '').trim()), 'Informe um e-mail válido.');
    marcar(el.servico, !!el.servico?.value, 'Escolha o tipo de site.');
    marcar(descricao, (descricao?.value || '').trim().length >= 30, 'Conte um pouco mais sobre o que você precisa (pelo menos 30 caracteres).');
    if (!erros.length && el.aceite && !el.aceite.checked) erros.push([el.aceite, 'Marque a caixa de concordância para enviar.']);
    return erros;
  }

  form.addEventListener('submit', async (ev) => {
    ev.preventDefault();
    const erros = validar();
    if (erros.length) {
      retorno.className = 'retorno erro';
      retorno.textContent = erros[0][1];
      erros[0][0].focus();
      return;
    }
    const fd = new FormData(form);
    const corpo = { acao: 'enviar', ...Object.fromEntries(['nome', 'email', 'whatsapp', 'empresa', 'segmento', 'servico', 'modelo', 'site_atual', 'prazo', 'descricao', 'site'].map((k) => [k, String(fd.get(k) || '').trim()])), adicionais: fd.getAll('adicionais'), aceite: true };
    const botao = form.querySelector('button[type="submit"], button:not([type])');
    const textoBotao = botao?.textContent;
    if (botao) { botao.disabled = true; botao.textContent = 'Enviando…'; }
    retorno.className = 'retorno';
    retorno.textContent = '';
    try {
      if (!SUPABASE_URL) throw new Error('O envio de orçamentos ainda não está configurado. Fale com a gente pelo e-mail bkservicoss@gmail.com.');
      const r = await fetch(`${SUPABASE_URL}/functions/v1/${AREA}-orcamento`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', apikey: SUPABASE_CHAVE_PUBLICA },
        body: JSON.stringify(corpo),
      });
      const dados = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(dados.erro || 'Não foi possível enviar agora. Tente de novo em instantes.');
      form.innerHTML = `
        <div class="enviado" tabindex="-1">
          <img src="img/bkw-icone.svg" alt="">
          <h3>Pedido recebido!</h3>
          <p>Seu pedido é o nº <strong>${esc(dados.numero)}</strong>. A gente responde no e-mail <strong>${esc(corpo.email)}</strong> com a proposta e o prazo.</p>
          <a href="#modelos" class="btn">Ver os modelos</a>
        </div>`;
      $('.enviado', form).focus();
    } catch (e) {
      retorno.className = 'retorno erro';
      retorno.textContent = e.message === 'Failed to fetch' ? 'Sem conexão com o servidor. Verifique a internet e tente de novo.' : e.message;
      if (botao) { botao.disabled = false; botao.textContent = textoBotao; }
    }
  });
  form.addEventListener('input', (e) => { if (e.target.getAttribute?.('aria-invalid') === 'true') e.target.setAttribute('aria-invalid', 'false'); });
}

// ---------- início ----------
await carregarPublicado();
document.documentElement.classList.remove('carregando');
iniciarCabecalho();
iniciarCanteiro({ reduzido });
iniciarPacotes();
await iniciarVitrine();
iniciarEfeitos();
iniciarFormulario();
