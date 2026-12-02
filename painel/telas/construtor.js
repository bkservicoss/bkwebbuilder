// Construtor: sites dos clientes (projetos criados a partir de um modelo), o site da própria BK WebBuilder
// e o design do painel (botões e textos, a antiga função Designer da BK Storyworks).
import { sb, esc, aviso, falhou, dataBR, ehNivel, slugificar, usuarioId } from '../nucleo.js';
import { abrirEditor } from './editor.js';
import { montarDocumento } from '../../s/runtime.js';

const STATUS = { construcao: ['Em construção', '#A85400'], no_ar: ['No ar', '#2F6B45'], pausado: ['Pausado', '#5C5650'], arquivado: ['Arquivado', '#1A1A1A'] };
const BASE_SITES = new URL('../s/', location.href).href.split('#')[0];
let aba = 'sites';
let filtro = 'ativos';

export const enderecoSite = (slug) => `${BASE_SITES}?site=${encodeURIComponent(slug)}`;

export async function mostrar(alvo, opcoes) {
  const admin = ehNivel('administrador');
  if (!admin && aba !== 'sites') aba = 'sites';
  const ABAS = [['sites', 'Sites dos clientes'], ...(admin ? [['bk', 'Site da BK WebBuilder'], ['design', 'Design do painel']] : [])];
  alvo.innerHTML = `
  <div style="display:flex;flex-wrap:wrap;gap:14px;align-items:flex-end;justify-content:space-between">
    <h1 class="titulo-pagina">Construtor <span>de sites</span></h1>
    <div class="abas" role="tablist">${ABAS.map(([k, n]) => `<button role="tab" data-aba="${k}" class="${k === aba ? 'ativo' : ''}" aria-selected="${k === aba}">${n}</button>`).join('')}</div>
  </div>
  <div id="construtor-aba"></div>`;
  alvo.querySelectorAll('[data-aba]').forEach((b) => (b.onclick = () => {
    if (aba === b.dataset.aba) return;
    if (window.bkwEditorSujo && !confirm('Há alterações que não foram salvas. Sair mesmo assim?')) return;
    window.bkwEditorSujo = false;
    aba = b.dataset.aba;
    mostrar(alvo, opcoes);
  }));
  const box = alvo.querySelector('#construtor-aba');
  if (aba === 'bk') return (await import('./site-bk.js')).mostrar(box);
  if (aba === 'design') return (await import('./designer.js')).mostrar(box, opcoes);
  const id = Number(new URLSearchParams(location.hash.split('?')[1] || '').get('projeto'));
  return id ? editarProjeto(box, id) : listaProjetos(box);
}

// ---------------- lista de sites ----------------
async function listaProjetos(box) {
  let consulta = sb.from('projetos').select('id, slug, nome, status, cliente_id, modelo_id, atualizado_em, cad_clientes(nome), modelos(nome)').order('atualizado_em', { ascending: false });
  if (filtro === 'ativos') consulta = consulta.neq('status', 'arquivado');
  else if (filtro !== 'todos') consulta = consulta.eq('status', filtro);
  const [{ data: lista, error }, { data: pub }] = await Promise.all([consulta, sb.from('projetos_publicados').select('projeto_id, publicado_em')]);
  if (error) return falhou(error, 'carregar os sites');
  const publicado = Object.fromEntries((pub || []).map((p) => [p.projeto_id, p.publicado_em]));

  box.innerHTML = `
  <div class="linha" style="align-items:flex-end">
    <label class="campo" style="max-width:240px">Mostrar<select id="filtro">
      ${[['ativos', 'Todos menos arquivados'], ['construcao', 'Em construção'], ['no_ar', 'No ar'], ['pausado', 'Pausados'], ['arquivado', 'Arquivados'], ['todos', 'Todos']].map(([k, n]) => `<option value="${k}" ${k === filtro ? 'selected' : ''}>${n}</option>`).join('')}
    </select></label>
    <div style="display:flex;justify-content:flex-end"><button class="btn principal" id="novo">+ Novo site</button></div>
  </div>
  <div id="form-novo"></div>
  ${lista.length ? `<div class="grade-cartoes">${lista.map((p) => `
    <article class="cartao-site">
      <div class="miniatura"><iframe src="${publicado[p.id] ? enderecoSite(p.slug) : `${BASE_SITES}?rascunho=${p.id}`}" title="Miniatura de ${esc(p.nome)}" loading="lazy" tabindex="-1" aria-hidden="true"></iframe></div>
      <div class="info">
        <div style="display:flex;justify-content:space-between;gap:8px;align-items:center"><h3>${esc(p.nome)}</h3><span class="selo" style="background:${STATUS[p.status][1]}">${STATUS[p.status][0]}</span></div>
        <span class="sub">${esc(p.cad_clientes?.nome || 'Sem cliente')} · modelo ${esc(p.modelos?.nome || 'em branco')}</span>
        <span class="sub">${publicado[p.id] ? `Publicado em ${new Date(publicado[p.id]).toLocaleString('pt-BR')}` : 'Ainda não publicado'} · editado ${dataBR(p.atualizado_em)}</span>
      </div>
      <div class="acoes">
        <a class="btn mini principal" href="#/construtor?projeto=${p.id}">Editar</a>
        ${publicado[p.id] ? `<a class="btn mini" href="${enderecoSite(p.slug)}" target="_blank" rel="noopener">Ver no ar</a>` : ''}
        <button class="btn mini" data-baixar="${p.id}">Baixar HTML</button>
      </div>
    </article>`).join('')}</div>` : '<div class="card"><div class="vazio">Nenhum site aqui ainda. Clique em <strong>+ Novo site</strong> e escolha um modelo para começar.</div></div>'}`;

  box.querySelector('#filtro').onchange = (e) => { filtro = e.target.value; listaProjetos(box); };
  box.querySelector('#novo').onclick = () => formNovo(box);
  const pedido = sessionStorage.getItem('bkw-novo-modelo');
  if (pedido) { sessionStorage.removeItem('bkw-novo-modelo'); formNovo(box, Number(pedido)); }
  box.querySelectorAll('[data-baixar]').forEach((b) => (b.onclick = async () => {
    const { data: p, error: e } = await sb.from('projetos').select('*').eq('id', Number(b.dataset.baixar)).single();
    if (e) return falhou(e, 'baixar');
    baixar(p);
  }));
}

async function formNovo(box, modeloEscolhido = null) {
  const [{ data: clientes }, { data: modelos }] = await Promise.all([
    sb.from('cad_clientes').select('id, nome, empresa, whatsapp').order('nome'),
    sb.from('modelos').select('id, nome, segmento, pseudonimos(nome)').eq('ativo', true).order('nome'),
  ]);
  const porPseu = {};
  (modelos || []).forEach((m) => (porPseu[m.pseudonimos?.nome || 'Sem pseudônimo'] ||= []).push(m));
  const caixa = box.querySelector('#form-novo');
  caixa.innerHTML = `
  <section class="card moldura"><div class="faixa">Novo site</div><div class="corpo">
    <form id="f-novo" style="display:flex;flex-direction:column;gap:12px">
      <div class="linha">
        <label class="campo" style="flex:2 1 240px">Nome do site<input name="nome" required maxlength="80" placeholder="Ex.: Café da Praça"></label>
        <label class="campo">Endereço (slug)<input name="slug" required pattern="[a-z0-9][a-z0-9\\-]{1,48}[a-z0-9]" maxlength="50" placeholder="cafe-da-praca"></label>
      </div>
      <div class="linha">
        <label class="campo">Cliente<select name="cliente_id"><option value="">— sem cliente por enquanto —</option>${(clientes || []).map((c) => `<option value="${c.id}">${esc(c.nome)}${c.empresa ? ' · ' + esc(c.empresa) : ''}</option>`).join('')}</select></label>
        <label class="campo" style="flex:2 1 260px">Começar a partir do modelo<select name="modelo_id">
          ${Object.entries(porPseu).map(([pseu, ms]) => `<optgroup label="${esc(pseu)}">${ms.map((m) => `<option value="${m.id}" ${m.id === modeloEscolhido ? 'selected' : ''}>${esc(m.nome)}${m.segmento ? ' · ' + esc(m.segmento) : ''}</option>`).join('')}</optgroup>`).join('')}
          <option value="">Página em branco</option>
        </select></label>
      </div>
      ${modelos?.length ? '' : '<p class="aviso">Ainda não há modelos instalados. Peça a quem cuida dos Modelos para clicar em <strong>Instalar modelos padrão</strong>.</p>'}
      <div style="display:flex;gap:10px;justify-content:flex-end"><button type="button" class="btn" id="cancelar">Cancelar</button><button class="btn principal">Criar e abrir no editor</button></div>
    </form>
  </div></section>`;
  const f = caixa.querySelector('#f-novo');
  let slugMexido = false;
  f.elements.slug.addEventListener('input', () => (slugMexido = true));
  f.elements.nome.addEventListener('input', () => { if (!slugMexido) f.elements.slug.value = slugificar(f.elements.nome.value); });
  caixa.querySelector('#cancelar').onclick = () => (caixa.innerHTML = '');
  f.addEventListener('submit', async (ev) => {
    ev.preventDefault();
    const fd = new FormData(f);
    const slug = slugificar(fd.get('slug'));
    if (slug.length < 3) return aviso('O endereço precisa de pelo menos 3 letras ou números.', true);
    const modeloId = fd.get('modelo_id') ? Number(fd.get('modelo_id')) : null;
    const clienteId = fd.get('cliente_id') ? Number(fd.get('cliente_id')) : null;
    let base = { html: '<section class="wb-secao"><div class="wb-dentro"><h1 class="wb-titulo">Novo site</h1><p class="wb-texto">Arraste os blocos da direita para montar a página.</p></div></section>', css: '', fontes: 'Inter:wght@400;600;800' };
    if (modeloId) {
      const { data: m, error } = await sb.from('modelos').select('html, css, fontes').eq('id', modeloId).single();
      if (error) return falhou(error, 'copiar o modelo');
      base = m;
    }
    const cli = (clientes || []).find((c) => c.id === clienteId);
    const { data: novo, error } = await sb.from('projetos').insert({
      slug, nome: fd.get('nome').trim(), cliente_id: clienteId, modelo_id: modeloId, html: base.html, css: base.css,
      config: { titulo: fd.get('nome').trim(), descricao: '', whatsapp: (cli?.whatsapp || '').replace(/\D/g, ''), mensagem: 'Olá! Vim pelo site.', fontes: base.fontes || '' },
      responsavel: await usuarioId(),
    }).select('id').single();
    if (error) return falhou(error, error.code === '23505' ? 'criar: esse endereço já está em uso' : 'criar o site');
    aviso('Site criado a partir do modelo.');
    location.hash = `#/construtor?projeto=${novo.id}`;
  });
  f.elements.nome.focus();
}

// ---------------- editor de um site ----------------
async function editarProjeto(box, id) {
  box.innerHTML = '<div class="vazio">Abrindo o site…</div>';
  const [{ data: p, error }, { data: clientes }, { data: pubInicial }] = await Promise.all([
    sb.from('projetos').select('*').eq('id', id).single(),
    sb.from('cad_clientes').select('id, nome').order('nome'),
    sb.from('projetos_publicados').select('slug, publicado_em').eq('projeto_id', id).maybeSingle(),
  ]);
  let pub = pubInicial;
  if (error) { falhou(error, 'abrir o site'); location.hash = '#/construtor'; return; }
  const cfg = { titulo: '', descricao: '', whatsapp: '', mensagem: '', fontes: '', ...(p.config || {}) };
  const dados = { nome: p.nome, slug: p.slug, cliente_id: p.cliente_id, status: p.status, dominio: p.dominio || '' };

  const abaConfig = {
    id: 'config', nome: 'Configurações',
    desenhar(alvo, sujo) {
      alvo.innerHTML = `
      <form id="cfg" style="display:flex;flex-direction:column;gap:12px">
        <div class="linha">
          <label class="campo" style="flex:2 1 220px">Nome do site<input name="nome" maxlength="80" value="${esc(dados.nome)}"></label>
          <label class="campo">Endereço (slug)<input name="slug" maxlength="50" value="${esc(dados.slug)}"></label>
          <label class="campo">Situação<select name="status">${Object.entries(STATUS).map(([k, [n]]) => `<option value="${k}" ${k === dados.status ? 'selected' : ''}>${n}</option>`).join('')}</select></label>
        </div>
        <div class="linha">
          <label class="campo">Cliente<select name="cliente_id"><option value="">—</option>${(clientes || []).map((c) => `<option value="${c.id}" ${c.id === dados.cliente_id ? 'selected' : ''}>${esc(c.nome)}</option>`).join('')}</select></label>
          <label class="campo">Domínio próprio <small>(opcional)</small><input name="dominio" maxlength="120" value="${esc(dados.dominio)}" placeholder="www.cafedapraca.com.br"></label>
        </div>
        <label class="campo">Título da aba do navegador (SEO)<input name="titulo" maxlength="70" value="${esc(cfg.titulo)}"></label>
        <label class="campo">Descrição para o Google (SEO)<textarea name="descricao" rows="2" maxlength="160">${esc(cfg.descricao)}</textarea></label>
        <div class="linha">
          <label class="campo">WhatsApp do cliente <small>(com DDI e DDD, só números)</small><input name="whatsapp" inputmode="numeric" maxlength="15" value="${esc(cfg.whatsapp)}" placeholder="5527999999999"></label>
          <label class="campo" style="flex:2 1 260px">Mensagem pronta do WhatsApp<input name="mensagem" maxlength="200" value="${esc(cfg.mensagem)}"></label>
        </div>
        <label class="campo">Fontes do Google <small>(separe por |, ex.: Fraunces:ital,wght@0,600;1,600|Inter:wght@400;600)</small><input name="fontes" maxlength="300" value="${esc(cfg.fontes)}"></label>
        <p class="aviso">Com o WhatsApp preenchido, o site ganha o botão flutuante e todo link com <code>data-whatsapp</code> abre a conversa com a mensagem pronta. O endereço público fica <code>${esc(enderecoSite(dados.slug))}</code>.</p>
      </form>`;
      alvo.querySelector('#cfg').addEventListener('input', sujo);
    },
    ler() {
      const f = document.getElementById('cfg');
      if (!f) return;
      const fd = new FormData(f);
      Object.assign(dados, { nome: fd.get('nome').trim() || dados.nome, slug: slugificar(fd.get('slug')) || dados.slug, status: fd.get('status'), cliente_id: fd.get('cliente_id') ? Number(fd.get('cliente_id')) : null, dominio: fd.get('dominio').trim() });
      Object.assign(cfg, { titulo: fd.get('titulo').trim(), descricao: fd.get('descricao').trim(), whatsapp: fd.get('whatsapp').replace(/\D/g, ''), mensagem: fd.get('mensagem').trim(), fontes: fd.get('fontes').trim() });
    },
  };

  const abaVersoes = {
    id: 'versoes', nome: 'Versões',
    async desenhar(alvo) {
      alvo.innerHTML = '<div class="vazio">Carregando…</div>';
      const { data: v, error: e } = await sb.from('projetos_versoes').select('id, nota, criado_em').eq('projeto_id', id).order('criado_em', { ascending: false }).limit(40);
      if (e) return falhou(e, 'carregar as versões');
      alvo.innerHTML = `
      <p>${pub ? `No ar desde <strong>${new Date(pub.publicado_em).toLocaleString('pt-BR')}</strong>.` : 'Este site ainda não foi publicado.'}</p>
      <div class="tabela-caixa"><table><thead><tr><th>Publicado em</th><th>Nota</th><th><span class="so-leitor">Ações</span></th></tr></thead><tbody>
      ${(v || []).map((x) => `<tr><td>${new Date(x.criado_em).toLocaleString('pt-BR')}</td><td>${esc(x.nota || '—')}</td><td><button class="btn mini" data-abrir="${x.id}">Abrir no editor</button></td></tr>`).join('') || '<tr><td colspan="3" class="vazio">Nenhuma publicação ainda.</td></tr>'}
      </tbody></table></div>
      ${pub ? '<div style="display:flex;justify-content:flex-end;margin-top:12px"><button class="btn perigo" id="tirar">Tirar o site do ar</button></div>' : ''}`;
      alvo.querySelectorAll('[data-abrir]').forEach((b) => (b.onclick = async () => {
        const { data: x, error: e2 } = await sb.from('projetos_versoes').select('*').eq('id', Number(b.dataset.abrir)).single();
        if (e2) return falhou(e2, 'abrir a versão');
        if (x.config) Object.assign(cfg, x.config);
        ed.definir({ html: x.html, css: x.css });
        ed.irPara('visual');
        aviso('Versão aberta no editor. Salve ou publique para usá-la.');
      }));
      alvo.querySelector('#tirar')?.addEventListener('click', async () => {
        if (!confirm('Tirar o site do ar? O endereço público para de funcionar até você publicar de novo.')) return;
        const { error: e3 } = await sb.from('projetos_publicados').delete().eq('projeto_id', id);
        if (e3) return falhou(e3, 'tirar do ar');
        await sb.from('projetos').update({ status: 'pausado' }).eq('id', id);
        aviso('Site fora do ar.');
        editarProjeto(box, id);
      });
    },
  };

  async function salvar(c, avisar = true) {
    abaConfig.ler();
    const { error: e } = await sb.from('projetos').update({ ...dados, html: c.html, css: c.css, config: cfg, atualizado_em: new Date().toISOString() }).eq('id', id);
    if (e) throw new Error(e.code === '23505' ? 'Esse endereço já está em uso por outro site.' : `Não foi possível salvar: ${e.message}`);
    if (pub && pub.slug !== dados.slug) { await sb.from('projetos_publicados').update({ slug: dados.slug }).eq('projeto_id', id); pub.slug = dados.slug; }
    ed.salvo(`Rascunho salvo às ${new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}`);
    if (avisar) aviso('Rascunho salvo. O site no ar só muda quando você publicar.');
  }

  const ed = abrirEditor(box, {
    titulo: `Site · ${p.nome}`,
    html: p.html, css: p.css,
    fontes: () => cfg.fontes,
    pasta: `projetos/${id}`,
    estado: pub ? `No ar desde ${new Date(pub.publicado_em).toLocaleString('pt-BR')}` : 'Rascunho (ainda não publicado)',
    abas: [abaConfig, abaVersoes],
    voltar: () => { location.hash = '#/construtor'; },
    botoes: [
      { rotulo: 'Salvar rascunho', acao: (c) => salvar(c) },
      { rotulo: 'Ver rascunho', acao: async (c) => { await salvar(c, false); open(`${BASE_SITES}?rascunho=${id}`, '_blank', 'noopener'); } },
      { rotulo: 'Baixar HTML', acao: async (c) => { abaConfig.ler(); await baixar({ ...p, ...dados, html: c.html, css: c.css, config: cfg }); } },
      { rotulo: 'Publicar', principal: true, acao: async (c) => {
        if (!c.html.trim()) throw new Error('A página está vazia. Nada foi publicado.');
        const nota = prompt('Publicar agora? Escreva uma nota curta para esta versão (opcional):', '');
        if (nota === null) return;
        await salvar(c, false);
        const quem = await usuarioId();
        const agora = new Date().toISOString();
        const { error: e } = await sb.from('projetos_publicados').upsert({ slug: dados.slug, projeto_id: id, html: c.html, css: c.css, config: cfg, publicado_em: agora, publicado_por: quem }, { onConflict: 'projeto_id' });
        if (e) throw new Error(`Não foi possível publicar: ${e.message}`);
        await sb.from('projetos_versoes').insert({ projeto_id: id, html: c.html, css: c.css, config: cfg, nota: nota.trim() || null, criado_por: quem });
        if (dados.status === 'construcao' || dados.status === 'pausado') { dados.status = 'no_ar'; await sb.from('projetos').update({ status: 'no_ar' }).eq('id', id); }
        pub = { slug: dados.slug, publicado_em: agora };
        ed.salvo(`Publicado às ${new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}`);
        aviso('Site publicado!');
        open(enderecoSite(dados.slug), '_blank', 'noopener');
      } },
    ],
  });
}

// ---------------- baixar como arquivo HTML único ----------------
export async function baixar(p) {
  const blocosCSS = await fetch(`${BASE_SITES}blocos.css`).then((r) => r.text()).catch(() => '');
  const html = montarDocumento({ html: p.html, css: p.css, config: p.config, blocosCSS });
  const url = URL.createObjectURL(new Blob([html], { type: 'text/html;charset=utf-8' }));
  const a = Object.assign(document.createElement('a'), { href: url, download: `${p.slug || 'site'}.html` });
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
  aviso('Arquivo baixado. Dá para hospedar em qualquer lugar (GitHub Pages, hospedagem do cliente) como index.html.');
}
