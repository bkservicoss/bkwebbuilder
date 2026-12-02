// Site da BK WebBuilder (Construtor → Site da BK WebBuilder, só administrador): edita a landing page sem mexer no repositório.
// Visual (arrastar e soltar, GrapesJS), HTML (código direto), Pacotes (formulário) e Versões. Copiado do Construtor da BK Storyworks.
// Rascunho e publicação ficam no Supabase (site_rascunho / site_publicado / site_versoes); a landing lê o publicado.
import { sb, esc, aviso, falhou } from '../nucleo.js';
import pt from '../vendor/grapesjs/pt.mjs';
import { limparHTML, limparCSS } from '../../sanitizar.js';
import { PACOTES as PACOTES_PADRAO, ADICIONAIS as ADICIONAIS_PADRAO } from '../../pacotes-padrao.js';
import { BUCKET } from '../config.js';

const RAIZ = new URL('../', location.href).href.split('#')[0]; // endereço da landing (pasta acima de /painel/)
const FONTES = 'https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,600;0,700;1,700;1,800&family=Inter:wght@400;500;700&display=swap';
const TAM_MAX_IMAGEM = 3 * 1024 * 1024;

let editor = null;          // instância do GrapesJS
let aba = 'visual';
let pacotes = null;         // { categorias, adicionais }
let htmlAtual = '', cssAtual = '';
let origem = '';            // de onde veio o conteúdo carregado
const marcarSujo = (v = true) => { window.bkwEditorSujo = v; const s = document.getElementById('cs-estado'); if (s) s.textContent = v ? 'Alterações não salvas' : s.dataset.salvo || ''; };

// ---------- endereços: no editor as imagens precisam do endereço completo; no banco ficam relativos ----------
const absolutizar = (html) => String(html || '').replace(/(\s(?:src|href|poster)=")(?!https?:|#|mailto:|tel:|data:|\/\/)([^"]+)"/gi, (_, a, url) => `${a}${RAIZ}${url}"`);
const relativizar = (txt) => String(txt || '').split(RAIZ).join('');

function carregarScript(src) {
  return new Promise((ok, erro) => {
    if (window.grapesjs) return ok();
    const s = document.createElement('script');
    s.src = src; s.onload = ok; s.onerror = () => erro(new Error('Não foi possível carregar o editor visual.'));
    document.head.appendChild(s);
  });
}
function carregarCSS(href) {
  if (document.querySelector(`link[href="${href}"]`)) return;
  document.head.appendChild(Object.assign(document.createElement('link'), { rel: 'stylesheet', href }));
}

// ---------- conteúdo: rascunho → publicado → HTML original do site ----------
async function carregarConteudo() {
  const [{ data: rasc }, { data: pub }] = await Promise.all([
    sb.from('site_rascunho').select('*').in('slug', ['inicio', 'pacotes']),
    sb.from('site_publicado').select('*').in('slug', ['inicio', 'pacotes']),
  ]);
  const pega = (lista, slug) => (lista || []).find((l) => l.slug === slug);
  const ri = pega(rasc, 'inicio'), pi = pega(pub, 'inicio');
  if (ri?.html) { htmlAtual = ri.html; cssAtual = ri.css || ''; origem = `rascunho salvo em ${new Date(ri.atualizado_em).toLocaleString('pt-BR')}`; }
  else if (pi?.html) { htmlAtual = pi.html; cssAtual = pi.css || ''; origem = 'versão publicada'; }
  else {
    const r = await fetch(`${RAIZ}index.html`, { cache: 'no-store' });
    const doc = new DOMParser().parseFromString(await r.text(), 'text/html');
    htmlAtual = doc.getElementById('pagina')?.innerHTML.trim() || '';
    cssAtual = '';
    origem = 'site original';
  }
  const rp = pega(rasc, 'pacotes')?.dados, pp = pega(pub, 'pacotes')?.dados;
  const base = rp?.categorias ? rp : pp?.categorias ? pp : { categorias: PACOTES_PADRAO, adicionais: ADICIONAIS_PADRAO };
  pacotes = JSON.parse(JSON.stringify(base));
}

// ---------- tela ----------
export async function mostrar(alvo) {
  alvo.innerHTML = '<div class="vazio">Abrindo o Construtor de Sites…</div>';
  try { await carregarConteudo(); } catch (e) { return falhou(e, 'carregar o site'); }
  editor = null;
  marcarSujo(false);
  alvo.innerHTML = `
  <section class="card moldura construtor"><div class="faixa">Site da BK WebBuilder · landing page</div><div class="corpo">
    <div class="cs-barra">
      <div class="abas" role="tablist" aria-label="Modo de edição">
        ${[['visual', 'Visual (arrastar e soltar)'], ['html', 'HTML'], ['pacotes', 'Pacotes'], ['versoes', 'Versões']].map(([k, n]) => `<button role="tab" data-modo="${k}" class="${k === aba ? 'ativo' : ''}" aria-selected="${k === aba}">${n}</button>`).join('')}
      </div>
      <span class="cs-estado" id="cs-estado" data-salvo="Carregado: ${esc(origem)}">Carregado: ${esc(origem)}</span>
      <div class="cs-acoes">
        <a class="btn" href="${RAIZ}" target="_blank" rel="noopener">Ver site publicado</a>
        <button class="btn" id="cs-salvar">Salvar rascunho</button>
        <button class="btn principal" id="cs-publicar">Publicar</button>
      </div>
    </div>
    <div id="cs-modo"></div>
    <p class="aviso">Lembrete: o site <strong>não mostra preços</strong>; tudo é sob orçamento. O cabeçalho (menu e botão Área da equipe) continua fixo; o resto da página é editável.</p>
  </div></section>`;

  alvo.querySelectorAll('[data-modo]').forEach((b) => (b.onclick = () => trocarModo(alvo, b.dataset.modo)));
  alvo.querySelector('#cs-salvar').onclick = (ev) => comBotao(ev, () => salvarRascunho(true));
  alvo.querySelector('#cs-publicar').onclick = (ev) => comBotao(ev, () => publicar(alvo));
  addEventListener('beforeunload', avisarSaida);
  desenharModo(alvo);
}

function avisarSaida(e) { if (window.bkwEditorSujo) { e.preventDefault(); e.returnValue = ''; } }

async function comBotao(ev, fn) {
  const b = ev.currentTarget; b.disabled = true;
  try { await fn(); } catch (e) { aviso(e.message, true); }
  b.disabled = false;
}

function sincronizarDoModo() {
  // traz para htmlAtual/cssAtual o que está no modo aberto
  if (aba === 'visual' && editor) {
    htmlAtual = relativizar(editor.getHtml().replace(/^<body[^>]*>/i, '').replace(/<\/body>\s*$/i, ''));
    cssAtual = relativizar(editor.getCss({ avoidProtected: true }) || '');
  } else if (aba === 'html') {
    const h = document.getElementById('cs-html'), c = document.getElementById('cs-css');
    if (h) htmlAtual = h.value;
    if (c) cssAtual = c.value;
  } else if (aba === 'pacotes') {
    lerPacotesDoFormulario();
  }
}

function trocarModo(alvo, novo) {
  if (novo === aba) return;
  sincronizarDoModo();
  aba = novo;
  alvo.querySelectorAll('[data-modo]').forEach((b) => { b.classList.toggle('ativo', b.dataset.modo === aba); b.setAttribute('aria-selected', b.dataset.modo === aba); });
  desenharModo(alvo);
}

function desenharModo(alvo) {
  const box = alvo.querySelector('#cs-modo');
  if (editor) { editor.destroy(); editor = null; }
  ({ visual: modoVisual, html: modoHTML, pacotes: modoPacotes, versoes: modoVersoes })[aba](box, alvo);
}

// ---------- modo visual (GrapesJS) ----------
const BLOCOS = [
  // básicos
  { id: 'titulo', label: 'Título', category: 'Básicos', content: '<h2>Um título <span>com destaque.</span></h2>' },
  { id: 'texto', label: 'Texto', category: 'Básicos', content: '<p class="lead">Escreva aqui um parágrafo. Clique duas vezes para editar.</p>' },
  { id: 'chapeu', label: 'Chapéu', category: 'Básicos', content: '<p class="chapeu">Chapéu da seção</p>' },
  { id: 'imagem', label: 'Imagem', category: 'Básicos', content: { type: 'image', style: { 'max-width': '100%' } }, activate: true },
  { id: 'botao-laranja', label: 'Botão laranja', category: 'Básicos', content: '<a href="#orcamento" class="btn lar">Solicitar orçamento</a>' },
  { id: 'botao-linha', label: 'Botão contorno', category: 'Básicos', content: '<a href="#pacotes" class="btn">Ver os pacotes</a>' },
  { id: 'link', label: 'Link', category: 'Básicos', content: { type: 'link', content: 'Texto do link', attributes: { href: '#' } } },
  { id: 'video', label: 'Vídeo do YouTube', category: 'Básicos', content: '<div class="bk-video" style="position:relative;aspect-ratio:16/9;border-radius:16px;overflow:hidden"><iframe src="https://www.youtube-nocookie.com/embed/VIDEO" title="Vídeo" allowfullscreen style="position:absolute;inset:0;width:100%;height:100%;border:0"></iframe></div>' },
  // estrutura
  { id: 'secao-clara', label: 'Seção areia', category: 'Estrutura', content: '<section class="secao"><div class="sec-in"><header class="sec-cab"><p class="chapeu">Nova seção</p><h2>Título da seção <span>em destaque.</span></h2><p class="lead">Uma frase de apoio para a seção.</p></header></div></section>' },
  { id: 'secao-branca', label: 'Seção branca', category: 'Estrutura', content: '<section class="secao branco"><div class="sec-in"><header class="sec-cab"><p class="chapeu">Nova seção</p><h2>Título da seção <span>em destaque.</span></h2><p class="lead">Uma frase de apoio para a seção.</p></header></div></section>' },
  { id: 'secao-escura', label: 'Seção grafite', category: 'Estrutura', content: '<section class="secao escuro"><div class="sec-in"><header class="sec-cab"><p class="chapeu">Nova seção</p><h2>Título da seção <span>em destaque.</span></h2><p class="lead">Uma frase de apoio para a seção.</p></header></div></section>' },
  // peças da BK
  { id: 'pilares', label: '3 pilares', category: 'Peças da BK', content: '<div class="pilares"><article><h3>Pilar um</h3><p>Descrição curta.</p></article><article><h3>Pilar dois</h3><p>Descrição curta.</p></article><article><h3>Pilar três</h3><p>Descrição curta.</p></article></div>' },
  { id: 'passos', label: 'Passos numerados', category: 'Peças da BK', content: '<ol class="passos"><li><span class="n">01</span><h3>Passo um</h3><p>Descrição.</p></li><li><span class="n">02</span><h3>Passo dois</h3><p>Descrição.</p></li><li><span class="n">03</span><h3>Passo três</h3><p>Descrição.</p></li><li><span class="n">04</span><h3>Passo quatro</h3><p>Descrição.</p></li></ol>' },
  { id: 'chips', label: 'Selos (chips)', category: 'Peças da BK', content: '<div class="chips"><span>Selo um</span><span>Selo dois</span><span>Selo três</span></div>' },
  { id: 'faixa', label: 'Faixa em loop', category: 'Peças da BK', content: '<div class="faixa"><div><span>Palavra um</span><span>Palavra dois</span><span>Palavra três</span><span>Palavra um</span><span>Palavra dois</span><span>Palavra três</span></div></div>' },
];

const CSS_EDITOR = `
  #cartas:empty::before, #abas:empty::before, #lista-adicionais:empty::before, #chk-adicionais:empty::before, #vitrine:empty::before {
    display: block; padding: 18px; border: 2px dashed #A85400; border-radius: 10px; color: #A85400;
    font: 600 13px Inter, sans-serif; text-align: center; background: rgba(255,255,255,.4);
  }
  #cartas:empty::before { content: 'Aqui aparecem os cartões dos pacotes. Edite-os na aba PACOTES.'; }
  #abas:empty::before { content: 'Abas das categorias de pacotes (automáticas)'; }
  #lista-adicionais:empty::before, #chk-adicionais:empty::before { content: 'Adicionais (vêm da aba PACOTES)'; }
  #vitrine:empty::before { content: 'Vitrine de modelos (automática: modelos marcados para a vitrine em Modelos)'; }
  .revelar { opacity: 1 !important; transform: none !important; }
`;

async function modoVisual(box) {
  box.innerHTML = `
  <div class="cs-ferramentas">
    <button class="btn" data-cmd="desfazer" title="Desfazer (Ctrl+Z)">↶ Desfazer</button>
    <button class="btn" data-cmd="refazer" title="Refazer (Ctrl+Shift+Z)">↷ Refazer</button>
    <span class="cs-sep"></span>
    ${[['Computador', '🖥'], ['Tablet', '▭'], ['Celular', '📱']].map(([d, i]) => `<button class="btn" data-device="${d}" title="Ver como ${d.toLowerCase()}">${i} ${d}</button>`).join('')}
    <span class="cs-sep"></span>
    <button class="btn" data-cmd="contornos" title="Mostrar o contorno dos blocos">▢ Contornos</button>
    <button class="btn" data-cmd="previa" title="Ver sem as ferramentas">👁 Prévia</button>
    <span class="aviso" style="margin-left:auto">Arraste os blocos da direita para a página. Clique duas vezes em um texto para editar.</span>
  </div>
  <div id="cs-gjs" class="cs-gjs"><div class="vazio">Carregando o editor visual…</div></div>`;
  try {
    carregarCSS('vendor/grapesjs/grapes.min.css');
    await carregarScript('vendor/grapesjs/grapes.min.js');
  } catch (e) { box.querySelector('#cs-gjs').innerHTML = `<div class="vazio ruim">${esc(e.message)}</div>`; return; }

  const alvo = box.querySelector('#cs-gjs');
  alvo.innerHTML = '';
  editor = window.grapesjs.init({
    container: alvo,
    height: '78vh',
    width: 'auto',
    fromElement: false,
    components: absolutizar(htmlAtual),
    style: absolutizar(cssAtual),
    storageManager: false,
    i18n: { locale: 'pt', detectLocale: false, messages: { pt } },
    canvas: { styles: [FONTES, `${RAIZ}landing.css`] },
    deviceManager: { devices: [
      { id: 'Computador', name: 'Computador', width: '' },
      { id: 'Tablet', name: 'Tablet', width: '820px', widthMedia: '880px' },
      { id: 'Celular', name: 'Celular', width: '390px', widthMedia: '560px' },
    ] },
    blockManager: { blocks: BLOCOS },
    assetManager: {
      upload: false,
      uploadFile: enviarImagens,
      assets: [`${RAIZ}img/bkw-icone.svg`, `${RAIZ}img/bkw-assinatura-escura.svg`, `${RAIZ}img/bkw-assinatura-clara.svg`],
    },
    parser: { optionsHtml: { allowScripts: false, allowUnsafeAttr: false, allowUnsafeAttrValue: false } },
  });
  editor.on('load', async () => {
    const doc = editor.Canvas.getDocument();
    doc.head.appendChild(Object.assign(doc.createElement('style'), { textContent: CSS_EDITOR }));
    // o tema padrão usa ícones que não carregamos: troca por nomes em português
    const nomes = {
      'views:open-sm': 'Estilos', 'views:open-tm': 'Atributos', 'views:open-layers': 'Camadas', 'views:open-blocks': 'Blocos',
      'options:sw-visibility': 'Contornos', 'options:preview': 'Prévia', 'options:fullscreen': 'Tela cheia', 'options:export-template': 'Ver código',
    };
    for (const [chave, rotulo] of Object.entries(nomes)) {
      const [painel, id] = chave.split(':');
      const bt = editor.Panels.getButton(painel, id);
      if (bt) { bt.set('label', rotulo); bt.set('className', 'cs-bt-texto'); bt.set('attributes', { title: rotulo }); }
    }
    editor.runCommand('core:open-blocks');
    editor.Panels.getButton('views', 'open-blocks')?.set('active', true);
    marcarSujo(false);
    listarImagens();
  });
  editor.on('update', () => marcarSujo(true));

  box.querySelectorAll('[data-device]').forEach((b) => (b.onclick = () => editor.setDevice(b.dataset.device)));
  box.querySelector('[data-cmd="desfazer"]').onclick = () => editor.UndoManager.undo();
  box.querySelector('[data-cmd="refazer"]').onclick = () => editor.UndoManager.redo();
  box.querySelector('[data-cmd="contornos"]').onclick = () => {
    const c = 'core:component-outline';
    editor.Commands.isActive(c) ? editor.stopCommand(c) : editor.runCommand(c);
  };
  box.querySelector('[data-cmd="previa"]').onclick = () => editor.runCommand('core:preview');
}

async function enviarImagens(ev) {
  const arquivos = [...(ev.dataTransfer ? ev.dataTransfer.files : ev.target.files)];
  for (const arq of arquivos) {
    if (!/^image\/(png|jpeg|webp|gif)$/.test(arq.type)) { aviso(`${arq.name}: use PNG, JPG, WebP ou GIF.`, true); continue; }
    if (arq.size > TAM_MAX_IMAGEM) { aviso(`${arq.name}: a imagem passa de 3 MB.`, true); continue; }
    const nome = `bkwebbuilder/${Date.now()}-${arq.name.toLowerCase().replace(/[^a-z0-9.]+/g, '-')}`;
    const { error } = await sb.storage.from(BUCKET).upload(nome, arq, { contentType: arq.type, upsert: false });
    if (error) { aviso(`Não foi possível enviar ${arq.name}: ${error.message}`, true); continue; }
    const { data } = sb.storage.from(BUCKET).getPublicUrl(nome);
    editor?.AssetManager.add({ src: data.publicUrl, name: arq.name });
    aviso('Imagem enviada.');
  }
}

async function listarImagens() {
  const { data } = await sb.storage.from(BUCKET).list('bkwebbuilder', { limit: 200, sortBy: { column: 'created_at', order: 'desc' } });
  for (const f of data || []) {
    if (!f.name || f.name.startsWith('.')) continue;
    editor?.AssetManager.add({ src: sb.storage.from(BUCKET).getPublicUrl(`bkwebbuilder/${f.name}`).data.publicUrl, name: f.name });
  }
}

// ---------- modo HTML ----------
function modoHTML(box) {
  box.innerHTML = `
  <p class="aviso">Edite o código da página (tudo abaixo do cabeçalho). Scripts e atributos como <code>onclick</code> são removidos por segurança. Mantenha os <code>id</code> <code>#abas</code>, <code>#cartas</code>, <code>#vitrine</code>, <code>#sel-servico</code>, <code>#sel-modelo</code> e <code>#form-orcamento</code> para os pacotes, a vitrine e o formulário continuarem funcionando.</p>
  <div class="cs-codigo">
    <label class="campo">HTML<textarea id="cs-html" spellcheck="false" wrap="off">${esc(htmlAtual)}</textarea></label>
    <label class="campo">CSS extra <small>(somado ao estilo da landing)</small><textarea id="cs-css" spellcheck="false" wrap="off" placeholder=".minha-classe { color: #E47800; }">${esc(cssAtual)}</textarea></label>
  </div>
  <div style="display:flex;gap:10px;justify-content:flex-end;flex-wrap:wrap">
    <button class="btn" id="cs-formatar">Organizar código</button>
    <button class="btn" id="cs-original">Trazer o HTML original do site</button>
  </div>`;
  const h = box.querySelector('#cs-html'), c = box.querySelector('#cs-css');
  [h, c].forEach((t) => {
    t.addEventListener('input', () => marcarSujo(true));
    t.addEventListener('keydown', (e) => { // Tab insere espaços
      if (e.key !== 'Tab') return;
      e.preventDefault();
      const i = t.selectionStart; t.setRangeText('  ', i, t.selectionEnd, 'end'); marcarSujo(true);
    });
  });
  box.querySelector('#cs-formatar').onclick = () => { h.value = formatarHTML(h.value); marcarSujo(true); };
  box.querySelector('#cs-original').onclick = async () => {
    if (!confirm('Trocar o HTML do editor pelo original do site? O que estiver aqui sem salvar se perde.')) return;
    const r = await fetch(`${RAIZ}index.html`, { cache: 'no-store' });
    const doc = new DOMParser().parseFromString(await r.text(), 'text/html');
    h.value = doc.getElementById('pagina')?.innerHTML.trim() || '';
    c.value = '';
    marcarSujo(true);
  };
}

function formatarHTML(html) {
  const blocos = /^(section|div|header|footer|main|article|aside|nav|ol|ul|li|form|fieldset|figure|blockquote|table|thead|tbody|tr)$/i;
  let nivel = 0;
  return html.replace(/>\s+</g, '><').replace(/</g, '\n<').split('\n').filter((l) => l.trim()).map((l) => {
    const fecha = /^<\/(\w+)/.exec(l), abre = /^<(\w+)[^>]*>/.exec(l);
    if (fecha && blocos.test(fecha[1])) nivel = Math.max(0, nivel - 1);
    const linha = '  '.repeat(nivel) + l.trim();
    if (abre && blocos.test(abre[1]) && !new RegExp(`</${abre[1]}>\\s*$`, 'i').test(l) && !/\/>$/.test(l)) nivel++;
    return linha;
  }).join('\n').replace(/\n(?!\s*<)/g, '').trim();
}

// ---------- modo pacotes (sem código) ----------
const slug = (t) => String(t || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || `cat-${Date.now()}`;

function modoPacotes(box) {
  const cats = pacotes.categorias;
  box.innerHTML = `
  <p class="aviso">Cada categoria vira uma aba na seção de pacotes, e cada pacote vira um cartão com botão de orçamento. <strong>Não coloque preços.</strong></p>
  <div id="cs-cats">${cats.map((c, ci) => `
    <fieldset class="card cs-cat" data-ci="${ci}">
      <legend>Categoria ${ci + 1}</legend>
      <div class="linha" style="align-items:flex-end">
        <label class="campo" style="flex:2 1 240px">Nome da aba<input data-campo="nome" value="${esc(c.nome)}" maxlength="40"></label>
        <button class="btn" data-acao="cat-subir" ${ci === 0 ? 'disabled' : ''}>▲</button>
        <button class="btn" data-acao="cat-descer" ${ci === cats.length - 1 ? 'disabled' : ''}>▼</button>
        <button class="btn perigo" data-acao="cat-remover">Remover categoria</button>
      </div>
      ${c.itens.map((p, pi) => `
      <div class="cs-item" data-pi="${pi}">
        <div class="linha" style="align-items:flex-end">
          <label class="campo" style="flex:2 1 220px">Nome do pacote<input data-campo="nome" value="${esc(p.nome)}" maxlength="80"></label>
          <label class="campo">Etiqueta<input data-campo="tag" value="${esc(p.tag || '')}" maxlength="30"></label>
          <label class="chip" style="display:flex;gap:6px;align-items:center"><input type="checkbox" data-campo="destaque" ${p.destaque ? 'checked' : ''}> Destaque</label>
        </div>
        <label class="campo">Detalhes <small>(separe por vírgula: páginas, prazo, revisões)</small><input data-campo="det" value="${esc((p.det || []).join(', '))}" maxlength="200"></label>
        <label class="campo">Descrição<textarea data-campo="desc" rows="2" maxlength="400">${esc(p.desc || '')}</textarea></label>
        <div style="display:flex;gap:8px;justify-content:flex-end">
          <button class="btn" data-acao="item-subir" ${pi === 0 ? 'disabled' : ''}>▲</button>
          <button class="btn" data-acao="item-descer" ${pi === c.itens.length - 1 ? 'disabled' : ''}>▼</button>
          <button class="btn perigo" data-acao="item-remover">Remover pacote</button>
        </div>
      </div>`).join('')}
      <button class="btn" data-acao="item-novo" style="border-style:dashed">+ Novo pacote nesta categoria</button>
    </fieldset>`).join('')}</div>
  <button class="btn" id="cs-cat-nova" style="border-style:dashed">+ Nova categoria</button>
  <label class="campo" style="margin-top:14px">Adicionais <small>(um por linha; aparecem abaixo dos pacotes e no formulário)</small>
    <textarea id="cs-adicionais" rows="5" maxlength="1000">${esc((pacotes.adicionais || []).join('\n'))}</textarea></label>
  <div style="display:flex;justify-content:flex-end"><button class="btn" id="cs-pac-padrao">Voltar aos pacotes padrão</button></div>`;

  box.oninput = () => marcarSujo(true);
  box.querySelectorAll('[data-acao]').forEach((b) => (b.onclick = () => {
    lerPacotesDoFormulario();
    const ci = Number(b.closest('[data-ci]').dataset.ci), lista = pacotes.categorias, itens = lista[ci].itens;
    const pi = b.closest('[data-pi]') ? Number(b.closest('[data-pi]').dataset.pi) : -1;
    const troca = (arr, i, j) => ([arr[i], arr[j]] = [arr[j], arr[i]]);
    switch (b.dataset.acao) {
      case 'cat-subir': troca(lista, ci, ci - 1); break;
      case 'cat-descer': troca(lista, ci, ci + 1); break;
      case 'cat-remover': if (!confirm(`Remover a categoria "${lista[ci].nome}" e seus pacotes?`)) return; lista.splice(ci, 1); break;
      case 'item-subir': troca(itens, pi, pi - 1); break;
      case 'item-descer': troca(itens, pi, pi + 1); break;
      case 'item-remover': if (!confirm(`Remover o pacote "${itens[pi].nome}"?`)) return; itens.splice(pi, 1); break;
      case 'item-novo': itens.push({ nome: 'Novo pacote', tag: '', det: [], desc: '' }); break;
    }
    marcarSujo(true);
    modoPacotes(box);
  }));
  box.querySelector('#cs-cat-nova').onclick = () => { lerPacotesDoFormulario(); pacotes.categorias.push({ id: `cat-${Date.now()}`, nome: 'Nova categoria', itens: [{ nome: 'Novo pacote', tag: '', det: [], desc: '' }] }); marcarSujo(true); modoPacotes(box); };
  box.querySelector('#cs-pac-padrao').onclick = () => {
    if (!confirm('Trocar pelos pacotes padrão do site?')) return;
    pacotes = JSON.parse(JSON.stringify({ categorias: PACOTES_PADRAO, adicionais: ADICIONAIS_PADRAO }));
    marcarSujo(true); modoPacotes(box);
  };
}

function lerPacotesDoFormulario() {
  const cats = document.querySelectorAll('#cs-cats .cs-cat');
  if (!cats.length && !document.getElementById('cs-cats')) return;
  pacotes.categorias = [...cats].map((fs) => {
    const nome = fs.querySelector(':scope > .linha [data-campo="nome"]').value.trim() || 'Categoria';
    const antiga = pacotes.categorias[Number(fs.dataset.ci)];
    return {
      id: antiga?.id && !antiga.id.startsWith('cat-') ? antiga.id : slug(nome),
      nome,
      itens: [...fs.querySelectorAll('.cs-item')].map((it) => {
        const v = (c) => it.querySelector(`[data-campo="${c}"]`);
        const item = { nome: v('nome').value.trim() || 'Pacote', tag: v('tag').value.trim(), det: v('det').value.split(',').map((d) => d.trim()).filter(Boolean), desc: v('desc').value.trim() };
        if (v('destaque').checked) item.destaque = true;
        return item;
      }),
    };
  });
  const ad = document.getElementById('cs-adicionais');
  if (ad) pacotes.adicionais = ad.value.split('\n').map((a) => a.trim()).filter(Boolean);
}

// ---------- versões ----------
async function modoVersoes(box, alvo) {
  box.innerHTML = '<div class="vazio">Carregando…</div>';
  const [{ data: versoes, error }, { data: pub }] = await Promise.all([
    sb.from('site_versoes').select('id, slug, nota, criado_em').order('criado_em', { ascending: false }).limit(40),
    sb.from('site_publicado').select('slug, publicado_em'),
  ]);
  if (error) return falhou(error, 'carregar as versões');
  const pi = (pub || []).find((p) => p.slug === 'inicio');
  box.innerHTML = `
  <p>${pi ? `Página publicada pelo Construtor em <strong>${new Date(pi.publicado_em).toLocaleString('pt-BR')}</strong>.` : 'O site está mostrando a <strong>versão original</strong> (nada publicado pelo Construtor ainda).'}</p>
  <div class="tabela-caixa"><table><thead><tr><th>Data</th><th>Parte</th><th>Nota</th><th><span class="so-leitor">Ações</span></th></tr></thead><tbody>
  ${(versoes || []).map((v) => `<tr><td>${new Date(v.criado_em).toLocaleString('pt-BR')}</td><td>${v.slug === 'inicio' ? 'Página' : 'Pacotes'}</td><td>${esc(v.nota || '—')}</td>
    <td><button class="btn" data-restaurar="${v.id}" style="min-height:30px">Abrir no editor</button></td></tr>`).join('') || '<tr><td colspan="4" class="vazio">Nenhuma publicação ainda.</td></tr>'}
  </tbody></table></div>
  <div style="display:flex;justify-content:flex-end;margin-top:12px">
    <button class="btn perigo" id="cs-voltar-original" ${pi || (pub || []).length ? '' : 'disabled'}>Voltar o site para a versão original</button>
  </div>`;
  box.querySelectorAll('[data-restaurar]').forEach((b) => (b.onclick = async () => {
    const { data: v, error: e } = await sb.from('site_versoes').select('*').eq('id', Number(b.dataset.restaurar)).single();
    if (e) return falhou(e, 'abrir a versão');
    if (v.slug === 'inicio') { htmlAtual = v.html || ''; cssAtual = v.css || ''; } else if (v.dados?.categorias) pacotes = v.dados;
    marcarSujo(true);
    aviso('Versão aberta no editor. Salve o rascunho ou publique para usá-la.');
    trocarModo(alvo, v.slug === 'inicio' ? 'visual' : 'pacotes');
  }));
  box.querySelector('#cs-voltar-original').onclick = async () => {
    if (!confirm('O site volta a mostrar a versão original do código, e o que foi publicado pelo Construtor sai do ar (as versões continuam guardadas). Continuar?')) return;
    const { error: e } = await sb.from('site_publicado').delete().in('slug', ['inicio', 'pacotes']);
    if (e) return falhou(e, 'voltar ao original');
    aviso('O site voltou para a versão original.');
    modoVersoes(box, alvo);
  };
}

// ---------- salvar e publicar ----------
function conteudoAtual() {
  sincronizarDoModo();
  return { html: limparHTML(htmlAtual), css: limparCSS(cssAtual), dados: { categorias: pacotes.categorias, adicionais: pacotes.adicionais || [] } };
}

async function salvarRascunho(avisar) {
  const c = conteudoAtual();
  const { data: { user } } = await sb.auth.getUser();
  const agora = new Date().toISOString();
  const { error } = await sb.from('site_rascunho').upsert([
    { slug: 'inicio', html: c.html, css: c.css, dados: null, atualizado_em: agora, atualizado_por: user.id },
    { slug: 'pacotes', html: null, css: null, dados: c.dados, atualizado_em: agora, atualizado_por: user.id },
  ]);
  if (error) throw new Error(`Não foi possível salvar: ${error.message}`);
  const est = document.getElementById('cs-estado');
  if (est) est.dataset.salvo = `Rascunho salvo às ${new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}`;
  marcarSujo(false);
  if (avisar) aviso('Rascunho salvo. O site só muda quando você publicar.');
  return c;
}

const temPreco = (txt) => /R\$\s?\d|\d+,\d{2}\s?reais/i.test(txt);

async function publicar(alvo) {
  const c = conteudoAtual();
  if (!c.html.trim()) throw new Error('A página está vazia. Nada foi publicado.');
  const tudo = c.html + JSON.stringify(c.dados);
  if (temPreco(tudo) && !confirm('Parece que há preço na página ou nos pacotes (ex.: "R$"). O site da BK WebBuilder não mostra preços. Publicar mesmo assim?')) return;
  const nota = prompt('Publicar agora? Escreva uma nota curta para esta versão (opcional):', '');
  if (nota === null) return;
  await salvarRascunho(false);
  const { data: { user } } = await sb.auth.getUser();
  const agora = new Date().toISOString();
  const { error } = await sb.from('site_publicado').upsert([
    { slug: 'inicio', html: c.html, css: c.css, dados: null, publicado_em: agora, publicado_por: user.id },
    { slug: 'pacotes', html: null, css: null, dados: c.dados, publicado_em: agora, publicado_por: user.id },
  ]);
  if (error) throw new Error(`Não foi possível publicar: ${error.message}`);
  await sb.from('site_versoes').insert([
    { slug: 'inicio', html: c.html, css: c.css, nota: nota.trim() || null, criado_por: user.id },
    { slug: 'pacotes', dados: c.dados, nota: nota.trim() || null, criado_por: user.id },
  ]);
  aviso('Site publicado! Atualize a página do site para ver.');
  if (aba === 'versoes') desenharModo(alvo);
}
