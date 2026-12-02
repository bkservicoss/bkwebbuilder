// Editor de páginas reutilizável (sites dos clientes e modelos): Visual (arrastar e soltar, GrapesJS),
// HTML (código direto) e abas extras de quem chama. Tudo que sai daqui passa por sanitizar.js.
import { sb, esc, aviso } from '../nucleo.js';
import pt from '../vendor/grapesjs/pt.mjs';
import { limparHTML, limparCSS } from '../../sanitizar.js';
import { urlFontes } from '../../s/runtime.js';
import { BUCKET } from '../config.js';
import { extrasBK } from './designer-extras.js';

const BASE_SITES = new URL('../s/', location.href).href.split('#')[0];
const TAM_MAX_IMAGEM = 3 * 1024 * 1024;

const BLOCOS = [
  // básicos
  { id: 'titulo', label: 'Título', category: 'Básicos', content: '<h2 class="wb-titulo">Um título que chama atenção</h2>' },
  { id: 'texto', label: 'Texto', category: 'Básicos', content: '<p class="wb-texto">Escreva aqui um parágrafo. Clique duas vezes para editar.</p>' },
  { id: 'imagem', label: 'Imagem', category: 'Básicos', content: { type: 'image', style: { 'max-width': '100%' } }, activate: true },
  { id: 'botao', label: 'Botão', category: 'Básicos', content: '<a href="#contato" class="wb-botao">Fale com a gente</a>' },
  { id: 'botao-linha', label: 'Botão contorno', category: 'Básicos', content: '<a href="#" class="wb-botao linha">Saiba mais</a>' },
  { id: 'botao-zap', label: 'Botão WhatsApp', category: 'Básicos', content: '<a href="#" class="wb-botao" data-whatsapp="Olá! Vim pelo site e quero saber mais.">Chamar no WhatsApp</a>' },
  { id: 'link', label: 'Link', category: 'Básicos', content: { type: 'link', content: 'Texto do link', attributes: { href: '#' } } },
  { id: 'video', label: 'Vídeo do YouTube', category: 'Básicos', content: '<div class="wb-video"><iframe src="https://www.youtube-nocookie.com/embed/VIDEO" title="Vídeo" allowfullscreen></iframe></div>' },
  { id: 'mapa', label: 'Mapa', category: 'Básicos', content: '<div class="wb-mapa"><iframe src="https://www.google.com/maps/embed?pb=COLE_AQUI" title="Mapa" loading="lazy"></iframe></div>' },
  // estrutura
  { id: 'secao', label: 'Seção clara', category: 'Estrutura', content: '<section class="wb-secao"><div class="wb-dentro"><h2 class="wb-titulo">Título da seção</h2><p class="wb-texto">Uma frase de apoio para a seção.</p></div></section>' },
  { id: 'secao-escura', label: 'Seção escura', category: 'Estrutura', content: '<section class="wb-secao escura"><div class="wb-dentro"><h2 class="wb-titulo">Título da seção</h2><p class="wb-texto">Uma frase de apoio para a seção.</p></div></section>' },
  { id: 'duas-colunas', label: '2 colunas', category: 'Estrutura', content: '<div class="wb-colunas"><div><h3>Coluna 1</h3><p>Texto da primeira coluna.</p></div><div><h3>Coluna 2</h3><p>Texto da segunda coluna.</p></div></div>' },
  { id: 'tres-cartoes', label: '3 cartões', category: 'Estrutura', content: '<div class="wb-colunas"><article class="wb-cartao revelar"><h3>Item um</h3><p>Descrição curta.</p></article><article class="wb-cartao revelar d1"><h3>Item dois</h3><p>Descrição curta.</p></article><article class="wb-cartao revelar d2"><h3>Item três</h3><p>Descrição curta.</p></article></div>' },
  // peças de venda
  { id: 'faixa', label: 'Faixa em loop', category: 'Peças de venda', content: '<div class="wb-faixa"><div><span>Palavra um</span><span>✦</span><span>Palavra dois</span><span>✦</span><span>Palavra três</span><span>✦</span><span>Palavra um</span><span>✦</span><span>Palavra dois</span><span>✦</span><span>Palavra três</span><span>✦</span></div></div>' },
  { id: 'numeros', label: 'Números que contam', category: 'Peças de venda', content: '<div class="wb-numeros"><div><strong data-contar="10" data-sufixo="+">10+</strong><span>legenda do número</span></div><div><strong data-contar="500">500</strong><span>outra legenda</span></div><div><strong data-contar="24" data-sufixo="h">24h</strong><span>mais uma</span></div></div>' },
  { id: 'citacao', label: 'Depoimento', category: 'Peças de venda', content: '<blockquote class="wb-citacao"><p>“Espaço para o depoimento de um cliente real.”</p><cite>— Nome do cliente</cite></blockquote>' },
  { id: 'chamada', label: 'Chamada final', category: 'Peças de venda', content: '<section class="wb-secao escura" id="contato"><div class="wb-dentro" style="text-align:center"><h2 class="wb-titulo">Bora conversar?</h2><p class="wb-texto" style="margin-inline:auto">Chame no WhatsApp e a gente responde rapidinho.</p><a href="#" class="wb-botao" data-whatsapp="Olá! Vim pelo site.">Chamar no WhatsApp</a></div></section>' },
  { id: 'rodape', label: 'Rodapé', category: 'Peças de venda', content: '<footer class="wb-rodape"><p>© <span data-ano>2026</span> Nome da empresa · Cidade/UF</p></footer>' },
];

const CSS_EDITOR = '.revelar { opacity: 1 !important; transform: none !important; }';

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

/**
 * Abre o editor em `box`.
 * opcoes: { titulo, html, css, fontes(), pasta, estado, abas: [{ id, nome, desenhar(box) , ler() }], botoes: [{ rotulo, principal, perigo, acao(conteudo) }], voltar }
 * Devolve { conteudo(), marcarSujo(v), redesenhar() }.
 */
export function abrirEditor(box, opcoes) {
  let html = opcoes.html || '', css = opcoes.css || '';
  let editor = null;
  let modo = 'visual';
  const abas = [['visual', 'Visual (arrastar e soltar)'], ['html', 'HTML'], ...(opcoes.abas || []).map((a) => [a.id, a.nome])];

  const marcarSujo = (v = true) => {
    window.bkwEditorSujo = v;
    const s = box.querySelector('.cs-estado');
    if (s) s.textContent = v ? 'Alterações não salvas' : s.dataset.salvo || '';
  };

  function sincronizar() {
    if (modo === 'visual' && editor) {
      html = editor.getHtml().replace(/^<body[^>]*>/i, '').replace(/<\/body>\s*$/i, '');
      css = editor.getCss({ avoidProtected: true }) || '';
    } else if (modo === 'html') {
      const h = box.querySelector('#ed-html'), c = box.querySelector('#ed-css');
      if (h) html = h.value;
      if (c) css = c.value;
    } else {
      opcoes.abas?.find((a) => a.id === modo)?.ler?.();
    }
  }
  const conteudo = () => { sincronizar(); return { html: limparHTML(html), css: limparCSS(css) }; };

  box.innerHTML = `
  <section class="card moldura"><div class="faixa"><span>${esc(opcoes.titulo)}</span>${opcoes.voltar ? '<button class="btn mini" id="ed-voltar" style="background:transparent;color:#fff;border-color:#fff">← Voltar à lista</button>' : ''}</div><div class="corpo">
    <div class="cs-barra">
      <div class="abas" role="tablist" aria-label="Modo de edição">
        ${abas.map(([k, n]) => `<button role="tab" data-modo="${k}" class="${k === modo ? 'ativo' : ''}" aria-selected="${k === modo}">${esc(n)}</button>`).join('')}
      </div>
      <span class="cs-estado" data-salvo="${esc(opcoes.estado || '')}">${esc(opcoes.estado || '')}</span>
      <div class="cs-acoes">
        ${(opcoes.botoes || []).map((b, i) => `<button class="btn ${b.principal ? 'principal' : ''} ${b.perigo ? 'perigo' : ''}" data-botao="${i}">${esc(b.rotulo)}</button>`).join('')}
      </div>
    </div>
    <div id="ed-modo"></div>
  </div></section>`;

  box.querySelectorAll('[data-modo]').forEach((b) => (b.onclick = () => {
    if (b.dataset.modo === modo) return;
    sincronizar();
    modo = b.dataset.modo;
    box.querySelectorAll('[data-modo]').forEach((x) => { x.classList.toggle('ativo', x === b); x.setAttribute('aria-selected', x === b); });
    desenhar();
  }));
  box.querySelectorAll('[data-botao]').forEach((b) => (b.onclick = async () => {
    b.disabled = true;
    try { await opcoes.botoes[Number(b.dataset.botao)].acao(conteudo()); } catch (e) { aviso(e.message, true); }
    b.disabled = false;
  }));
  box.querySelector('#ed-voltar')?.addEventListener('click', () => {
    if (window.bkwEditorSujo && !confirm('Há alterações que não foram salvas. Voltar mesmo assim?')) return;
    if (editor) { editor.destroy(); editor = null; }
    marcarSujo(false);
    opcoes.voltar();
  });

  function desenhar() {
    const alvo = box.querySelector('#ed-modo');
    if (editor) { editor.destroy(); editor = null; }
    if (modo === 'visual') return modoVisual(alvo);
    if (modo === 'html') return modoHTML(alvo);
    const aba = opcoes.abas.find((a) => a.id === modo);
    aba.desenhar(alvo, () => marcarSujo(true));
  }

  async function modoVisual(alvo) {
    alvo.innerHTML = `
    <div class="cs-ferramentas">
      <button class="btn mini" data-cmd="desfazer" title="Desfazer (Ctrl+Z)">↶ Desfazer</button>
      <button class="btn mini" data-cmd="refazer" title="Refazer (Ctrl+Shift+Z)">↷ Refazer</button>
      <span class="cs-sep"></span>
      ${[['Computador', '🖥'], ['Tablet', '▭'], ['Celular', '📱']].map(([d, i]) => `<button class="btn mini" data-device="${d}" title="Ver como ${d.toLowerCase()}">${i} ${d}</button>`).join('')}
      <span class="cs-sep"></span>
      <button class="btn mini" data-cmd="contornos">▢ Contornos</button>
      <button class="btn mini" data-cmd="previa">👁 Prévia</button>
      <span class="aviso" style="margin-left:auto">Arraste os blocos da direita para a página. Clique duas vezes em um texto para editar.</span>
    </div>
    <div class="cs-gjs" id="ed-gjs"><div class="vazio">Carregando o editor visual…</div></div>`;
    try {
      carregarCSS('vendor/grapesjs/grapes.min.css');
      await carregarScript('vendor/grapesjs/grapes.min.js');
    } catch (e) { alvo.querySelector('#ed-gjs').innerHTML = `<div class="vazio ruim">${esc(e.message)}</div>`; return; }
    if (modo !== 'visual') return;
    const caixa = alvo.querySelector('#ed-gjs');
    caixa.innerHTML = '';
    const fontes = urlFontes(opcoes.fontes?.());
    editor = window.grapesjs.init({
      container: caixa,
      height: '78vh',
      width: 'auto',
      fromElement: false,
      components: html,
      style: css,
      storageManager: false,
      plugins: [(ed) => extrasBK(ed, { aviso, marcarSujo })],
      i18n: { locale: 'pt', detectLocale: false, messages: { pt } },
      canvas: { styles: [...(fontes ? [fontes] : []), `${BASE_SITES}blocos.css`] },
      deviceManager: { devices: [
        { id: 'Computador', name: 'Computador', width: '' },
        { id: 'Tablet', name: 'Tablet', width: '820px', widthMedia: '880px' },
        { id: 'Celular', name: 'Celular', width: '390px', widthMedia: '560px' },
      ] },
      blockManager: { blocks: BLOCOS },
      assetManager: { upload: false, uploadFile: (ev) => enviarImagens(ev, editor, opcoes.pasta), assets: [] },
      parser: { optionsHtml: { allowScripts: false, allowUnsafeAttr: false, allowUnsafeAttrValue: false } },
    });
    editor.on('load', () => {
      const doc = editor.Canvas.getDocument();
      doc.head.appendChild(Object.assign(doc.createElement('style'), { textContent: CSS_EDITOR }));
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
      listarImagens(editor, opcoes.pasta);
      setTimeout(() => editor?.on('update', () => marcarSujo(true)), 300);
    });
    alvo.querySelectorAll('[data-device]').forEach((b) => (b.onclick = () => editor.setDevice(b.dataset.device)));
    alvo.querySelector('[data-cmd="desfazer"]').onclick = () => editor.UndoManager.undo();
    alvo.querySelector('[data-cmd="refazer"]').onclick = () => editor.UndoManager.redo();
    alvo.querySelector('[data-cmd="contornos"]').onclick = () => {
      const c = 'core:component-outline';
      editor.Commands.isActive(c) ? editor.stopCommand(c) : editor.runCommand(c);
    };
    alvo.querySelector('[data-cmd="previa"]').onclick = () => editor.runCommand('core:preview');
  }

  function modoHTML(alvo) {
    alvo.innerHTML = `
    <p class="aviso">Edite o código da página. Scripts e atributos como <code>onclick</code> são removidos por segurança. Efeitos prontos: classe <code>revelar</code> (aparece na rolagem), <code>data-contar="100"</code> (número que conta), <code>data-whatsapp="mensagem"</code> (link do WhatsApp com o número das configurações) e <code>data-ano</code>.</p>
    <div class="cs-codigo">
      <label class="campo">HTML<textarea id="ed-html" spellcheck="false" wrap="off">${esc(html)}</textarea></label>
      <label class="campo">CSS<textarea id="ed-css" spellcheck="false" wrap="off">${esc(css)}</textarea></label>
    </div>`;
    alvo.querySelectorAll('textarea').forEach((t) => {
      t.addEventListener('input', () => marcarSujo(true));
      t.addEventListener('keydown', (e) => {
        if (e.key !== 'Tab') return;
        e.preventDefault();
        t.setRangeText('  ', t.selectionStart, t.selectionEnd, 'end'); marcarSujo(true);
      });
    });
  }

  desenhar();
  return {
    conteudo,
    marcarSujo,
    definir(novo) { html = novo.html ?? html; css = novo.css ?? css; desenhar(); marcarSujo(true); },
    salvo(texto) { const s = box.querySelector('.cs-estado'); if (s) s.dataset.salvo = texto; marcarSujo(false); },
    irPara(m) { box.querySelector(`[data-modo="${m}"]`)?.click(); },
  };
}

async function enviarImagens(ev, editor, pasta) {
  const arquivos = [...(ev.dataTransfer ? ev.dataTransfer.files : ev.target.files)];
  for (const arq of arquivos) {
    if (!/^image\/(png|jpeg|webp|gif)$/.test(arq.type)) { aviso(`${arq.name}: use PNG, JPG, WebP ou GIF.`, true); continue; }
    if (arq.size > TAM_MAX_IMAGEM) { aviso(`${arq.name}: a imagem passa de 3 MB.`, true); continue; }
    const nome = `${pasta}/${Date.now()}-${arq.name.toLowerCase().replace(/[^a-z0-9.]+/g, '-')}`;
    const { error } = await sb.storage.from(BUCKET).upload(nome, arq, { contentType: arq.type, upsert: false });
    if (error) { aviso(`Não foi possível enviar ${arq.name}: ${error.message}`, true); continue; }
    const { data } = sb.storage.from(BUCKET).getPublicUrl(nome);
    editor?.AssetManager.add({ src: data.publicUrl, name: arq.name });
  }
  aviso('Imagem enviada. Clique nela para usar.');
}

async function listarImagens(editor, pasta) {
  const { data } = await sb.storage.from(BUCKET).list(pasta, { limit: 200, sortBy: { column: 'created_at', order: 'desc' } });
  for (const f of data || []) {
    if (!f.name || f.name.startsWith('.')) continue;
    editor?.AssetManager.add({ src: sb.storage.from(BUCKET).getPublicUrl(`${pasta}/${f.name}`).data.publicUrl, name: f.name });
  }
}
