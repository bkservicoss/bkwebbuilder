// Modelos: modelos de sites guardados por pseudônimo. Cada pseudônimo assina uma linha de modelos com estilo
// próprio (ex.: Miguel Carlos → cafeterias e negócios artesanais). Administrador e Modelista criam e editam;
// o Desenvolvedor vê e usa os modelos para começar os sites dos clientes.
import { sb, esc, aviso, falhou, ehNivel, usuarioId, dataBR } from '../nucleo.js';
import { CORES } from '../icones.js';
import { abrirEditor } from './editor.js';
import { MODELOS_PADRAO, PSEUDONIMOS_PADRAO } from '../modelos-padrao.js';

const BASE_SITES = new URL('../s/', location.href).href.split('#')[0];
let pseuSel = null;

const iniciais = (nome) => String(nome || '?').split(/\s+/).filter(Boolean).slice(0, 2).map((p) => p[0].toUpperCase()).join('');
export const selo = (p) => `<span class="pseudonimo"><i style="background:${esc(p?.cor || '#E47800')}">${esc(iniciais(p?.nome))}</i>${esc(p?.nome || 'Sem pseudônimo')}</span>`;

export async function mostrar(alvo) {
  const id = Number(new URLSearchParams(location.hash.split('?')[1] || '').get('modelo'));
  if (id && ehNivel('administrador', 'modelista')) return editarModelo(alvo, id);
  return lista(alvo);
}

// ---------------- instalar os modelos padrão (site/painel/modelos-padrao.js) ----------------
export async function instalarPadrao() {
  const { data: existentes } = await sb.from('modelos').select('chave');
  const tem = new Set((existentes || []).map((m) => m.chave));
  const faltam = MODELOS_PADRAO.filter((m) => !tem.has(m.chave));
  if (!faltam.length) return 0;
  const { data: pseus } = await sb.from('pseudonimos').select('id, nome');
  const idPorNome = Object.fromEntries((pseus || []).map((p) => [p.nome, p.id]));
  for (const p of PSEUDONIMOS_PADRAO) {
    if (idPorNome[p.nome]) continue;
    const { data, error } = await sb.from('pseudonimos').insert(p).select('id').single();
    if (error) throw new Error(`Não foi possível criar o pseudônimo ${p.nome}: ${error.message}`);
    idPorNome[p.nome] = data.id;
  }
  const quem = await usuarioId();
  const { error } = await sb.from('modelos').insert(faltam.map(({ pseudonimo, ...m }) => ({ ...m, pseudonimo_id: idPorNome[pseudonimo], criado_por: quem })));
  if (error) throw new Error(`Não foi possível instalar os modelos: ${error.message}`);
  return faltam.length;
}

// ---------------- lista ----------------
async function lista(alvo) {
  const editor = ehNivel('administrador', 'modelista');
  const constroi = ehNivel('administrador', 'desenvolvedor');
  const [{ data: pseus, error }, { data: modelos, error: e2 }] = await Promise.all([
    sb.from('pseudonimos').select('*').order('nome'),
    sb.from('modelos').select('id, chave, pseudonimo_id, nome, segmento, descricao, vitrine, ativo, atualizado_em').order('nome'),
  ]);
  if (error || e2) return falhou(error || e2, 'carregar os modelos');
  if (!pseuSel || !pseus.find((p) => p.id === pseuSel)) pseuSel = pseus[0]?.id || null;
  const p = pseus.find((x) => x.id === pseuSel);
  const doPseu = modelos.filter((m) => m.pseudonimo_id === pseuSel);
  const faltamPadrao = MODELOS_PADRAO.filter((m) => !modelos.some((x) => x.chave === m.chave)).length;

  alvo.innerHTML = `
  <div style="display:flex;flex-wrap:wrap;gap:14px;align-items:flex-end;justify-content:space-between">
    <div><h1 class="titulo-pagina">Modelos <span>por pseudônimo</span></h1>
    <p class="sub" style="margin:4px 0 0">Cada pseudônimo assina uma linha de modelos com estilo próprio. Os sites dos clientes começam a partir deles.</p></div>
    ${editor && faltamPadrao ? `<button class="btn principal" id="instalar">Instalar modelos padrão (${faltamPadrao})</button>` : ''}
  </div>
  <div class="colunas">
    <aside class="lista-pseu" aria-label="Pseudônimos">
      ${pseus.map((x) => `<button class="pseu ${x.id === pseuSel ? 'sel' : ''}" data-pseu="${x.id}" aria-pressed="${x.id === pseuSel}">
        <span class="pseudonimo" style="flex:none"><i style="background:${esc(x.cor)}">${esc(iniciais(x.nome))}</i></span>
        <span><strong>${esc(x.nome)}</strong>${x.ativo ? '' : ' <small>(inativo)</small>'}<small>${modelos.filter((m) => m.pseudonimo_id === x.id).length} modelo(s)</small></span></button>`).join('') || '<p class="aviso">Nenhum pseudônimo ainda.</p>'}
      ${editor ? '<button class="btn" id="novo-pseu" style="border-style:dashed">+ Novo pseudônimo</button>' : ''}
      <div id="form-pseu"></div>
    </aside>
    <section style="flex:1 1 520px;min-width:0;display:flex;flex-direction:column;gap:16px">
      ${p ? `
      <div class="card moldura"><div class="faixa"><span>${esc(p.nome)}</span>${editor ? '<button class="btn mini" id="editar-pseu" style="background:transparent;color:#fff;border-color:#fff">Editar pseudônimo</button>' : ''}</div>
        <div class="corpo"><p style="margin:0">${esc(p.estilo || 'Sem descrição de estilo.')}</p>
        ${editor ? '<div><button class="btn principal" id="novo-modelo">+ Novo modelo de ' + esc(p.nome.split(' ')[0]) + '</button></div>' : ''}</div></div>
      ${doPseu.length ? `<div class="grade-cartoes">${doPseu.map((m) => `
        <article class="cartao-site">
          <div class="miniatura"><iframe src="${BASE_SITES}?modelo=${m.id}" title="Miniatura do modelo ${esc(m.nome)}" loading="lazy" tabindex="-1" aria-hidden="true"></iframe></div>
          <div class="info">
            <div style="display:flex;justify-content:space-between;gap:8px;align-items:center"><h3>${esc(m.nome)}</h3>
              ${m.vitrine ? '<span class="selo" style="background:#2F6B45">Na vitrine</span>' : ''}${m.ativo ? '' : '<span class="selo" style="background:#5C5650">Inativo</span>'}</div>
            <span class="sub">${esc(m.segmento || '')}${m.segmento ? ' · ' : ''}editado ${dataBR(m.atualizado_em)}</span>
            <p class="aviso">${esc(m.descricao || '')}</p>
          </div>
          <div class="acoes">
            ${editor ? `<a class="btn mini principal" href="#/modelos?modelo=${m.id}">Editar</a>` : ''}
            <a class="btn mini" href="${BASE_SITES}?modelo=${m.id}" target="_blank" rel="noopener">Prévia</a>
            ${constroi && m.ativo ? `<button class="btn mini" data-usar="${m.id}">Usar em novo site</button>` : ''}
            ${editor ? `<button class="btn mini" data-duplicar="${m.id}">Duplicar</button>` : ''}
          </div>
        </article>`).join('')}</div>` : `<div class="card"><div class="vazio">${esc(p.nome)} ainda não tem modelos.${editor && faltamPadrao ? ' Clique em <strong>Instalar modelos padrão</strong>.' : ''}</div></div>`}`
      : '<div class="card"><div class="vazio">Crie um pseudônimo para começar a guardar modelos.</div></div>'}
    </section>
  </div>`;

  alvo.querySelectorAll('[data-pseu]').forEach((b) => (b.onclick = () => { pseuSel = Number(b.dataset.pseu); lista(alvo); }));
  alvo.querySelector('#instalar')?.addEventListener('click', async (ev) => {
    ev.target.disabled = true;
    try { const n = await instalarPadrao(); aviso(`${n} modelo(s) instalado(s).`); lista(alvo); } catch (e) { aviso(e.message, true); ev.target.disabled = false; }
  });
  alvo.querySelector('#novo-pseu')?.addEventListener('click', () => formPseu(alvo, null));
  alvo.querySelector('#editar-pseu')?.addEventListener('click', () => formPseu(alvo, p));
  alvo.querySelector('#novo-modelo')?.addEventListener('click', async () => {
    const nome = prompt(`Nome do novo modelo de ${p.nome}:`, '');
    if (!nome?.trim()) return;
    const { data, error: e } = await sb.from('modelos').insert({ pseudonimo_id: p.id, nome: nome.trim(), html: '<section class="wb-secao"><div class="wb-dentro"><h1 class="wb-titulo">Novo modelo</h1><p class="wb-texto">Arraste os blocos para montar.</p></div></section>', fontes: 'Inter:wght@400;600;800', criado_por: await usuarioId() }).select('id').single();
    if (e) return falhou(e, 'criar o modelo');
    location.hash = `#/modelos?modelo=${data.id}`;
  });
  alvo.querySelectorAll('[data-usar]').forEach((b) => (b.onclick = () => { sessionStorage.setItem('bkw-novo-modelo', b.dataset.usar); location.hash = '#/construtor'; }));
  alvo.querySelectorAll('[data-duplicar]').forEach((b) => (b.onclick = async () => {
    const { data: m, error: e } = await sb.from('modelos').select('*').eq('id', Number(b.dataset.duplicar)).single();
    if (e) return falhou(e, 'duplicar');
    const { id, chave, criado_em, atualizado_em, ...resto } = m;
    const { error: e3 } = await sb.from('modelos').insert({ ...resto, nome: `${m.nome} (cópia)`, vitrine: false, criado_por: await usuarioId() });
    if (e3) return falhou(e3, 'duplicar');
    aviso('Modelo duplicado.');
    lista(alvo);
  }));
}

function formPseu(alvo, p) {
  const caixa = alvo.querySelector('#form-pseu');
  const cor = p?.cor || CORES[1];
  caixa.innerHTML = `
  <form class="card" id="f-pseu" style="padding:14px;display:flex;flex-direction:column;gap:10px">
    <strong>${p ? 'Editar pseudônimo' : 'Novo pseudônimo'}</strong>
    <label class="campo">Nome<input name="nome" required maxlength="60" value="${esc(p?.nome || '')}" placeholder="Ex.: Miguel Carlos"></label>
    <label class="campo">Estilo dos modelos dele<textarea name="estilo" rows="3" maxlength="400" placeholder="Que tipo de site esse pseudônimo cria?">${esc(p?.estilo || '')}</textarea></label>
    <label class="campo">Cor<input type="color" name="cor" value="${esc(cor)}" style="height:40px;padding:2px"></label>
    ${p ? `<label class="chip" style="display:flex;gap:6px;align-items:center;align-self:flex-start"><input type="checkbox" name="ativo" ${p.ativo ? 'checked' : ''}> Ativo</label>` : ''}
    <div style="display:flex;gap:8px;justify-content:flex-end;flex-wrap:wrap">
      ${p ? '<button type="button" class="btn mini perigo" id="excluir-pseu">Excluir</button>' : ''}
      <button type="button" class="btn mini" id="cancelar-pseu">Cancelar</button><button class="btn mini principal">Salvar</button>
    </div>
  </form>`;
  caixa.querySelector('#cancelar-pseu').onclick = () => (caixa.innerHTML = '');
  caixa.querySelector('#excluir-pseu')?.addEventListener('click', async () => {
    if (!confirm(`Excluir o pseudônimo ${p.nome}? Só dá para excluir quem não tem modelos.`)) return;
    const { error } = await sb.from('pseudonimos').delete().eq('id', p.id);
    if (error) return aviso(error.code === '23503' ? 'Esse pseudônimo ainda tem modelos. Mova ou exclua os modelos antes.' : error.message, true);
    pseuSel = null;
    lista(alvo);
  });
  caixa.querySelector('#f-pseu').addEventListener('submit', async (ev) => {
    ev.preventDefault();
    const fd = new FormData(ev.target);
    const reg = { nome: fd.get('nome').trim(), estilo: fd.get('estilo').trim() || null, cor: fd.get('cor') };
    if (p) reg.ativo = !!fd.get('ativo');
    const r = p ? await sb.from('pseudonimos').update(reg).eq('id', p.id).select('id').single() : await sb.from('pseudonimos').insert(reg).select('id').single();
    if (r.error) return falhou(r.error, r.error.code === '23505' ? 'salvar: já existe um pseudônimo com esse nome' : 'salvar o pseudônimo');
    pseuSel = r.data.id;
    aviso('Pseudônimo salvo.');
    lista(alvo);
  });
  caixa.querySelector('input').focus();
}

// ---------------- editor de modelo ----------------
async function editarModelo(alvo, id) {
  alvo.innerHTML = '<div class="vazio">Abrindo o modelo…</div>';
  const [{ data: m, error }, { data: pseus }] = await Promise.all([
    sb.from('modelos').select('*').eq('id', id).single(),
    sb.from('pseudonimos').select('id, nome').order('nome'),
  ]);
  if (error) { falhou(error, 'abrir o modelo'); location.hash = '#/modelos'; return; }
  const dados = { nome: m.nome, pseudonimo_id: m.pseudonimo_id, segmento: m.segmento || '', descricao: m.descricao || '', fontes: m.fontes || '', vitrine: m.vitrine, ativo: m.ativo };
  pseuSel = m.pseudonimo_id;

  const abaDados = {
    id: 'dados', nome: 'Dados do modelo',
    desenhar(box, sujo) {
      box.innerHTML = `
      <form id="dados-modelo" style="display:flex;flex-direction:column;gap:12px">
        <div class="linha">
          <label class="campo" style="flex:2 1 220px">Nome do modelo<input name="nome" maxlength="80" value="${esc(dados.nome)}"></label>
          <label class="campo">Pseudônimo (autor)<select name="pseudonimo_id">${(pseus || []).map((p) => `<option value="${p.id}" ${p.id === dados.pseudonimo_id ? 'selected' : ''}>${esc(p.nome)}</option>`).join('')}</select></label>
          <label class="campo">Segmento<input name="segmento" maxlength="60" value="${esc(dados.segmento)}" placeholder="Cafeteria, padaria, empório…"></label>
        </div>
        <label class="campo">Descrição<textarea name="descricao" rows="2" maxlength="300">${esc(dados.descricao)}</textarea></label>
        <label class="campo">Fontes do Google <small>(separe por |)</small><input name="fontes" maxlength="300" value="${esc(dados.fontes)}"></label>
        <div class="linha" style="flex:none">
          <label class="chip" style="display:flex;gap:6px;align-items:center;flex:none"><input type="checkbox" name="vitrine" ${dados.vitrine ? 'checked' : ''}> Mostrar na vitrine pública da landing</label>
          <label class="chip" style="display:flex;gap:6px;align-items:center;flex:none"><input type="checkbox" name="ativo" ${dados.ativo ? 'checked' : ''}> Ativo (disponível para novos sites)</label>
        </div>
        <p class="aviso">Na vitrine aparece só o nome e o segmento do modelo; o pseudônimo é interno. Mudanças no modelo não alteram os sites que já foram criados a partir dele.</p>
        ${m.chave ? `<p class="aviso">Modelo padrão (<code>${esc(m.chave)}</code>). O original continua em <code>site/painel/modelos-padrao.js</code>.</p>` : ''}
      </form>`;
      box.querySelector('#dados-modelo').addEventListener('input', sujo);
    },
    ler() {
      const f = document.getElementById('dados-modelo');
      if (!f) return;
      const fd = new FormData(f);
      Object.assign(dados, { nome: fd.get('nome').trim() || dados.nome, pseudonimo_id: Number(fd.get('pseudonimo_id')), segmento: fd.get('segmento').trim(), descricao: fd.get('descricao').trim(), fontes: fd.get('fontes').trim(), vitrine: !!fd.get('vitrine'), ativo: !!fd.get('ativo') });
    },
  };

  const salvar = async (c, avisar = true) => {
    abaDados.ler();
    const { error: e } = await sb.from('modelos').update({ ...dados, html: c.html, css: c.css, atualizado_em: new Date().toISOString() }).eq('id', id);
    if (e) throw new Error(`Não foi possível salvar: ${e.message}`);
    ed.salvo(`Salvo às ${new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}`);
    if (avisar) aviso('Modelo salvo.');
  };

  const padrao = MODELOS_PADRAO.find((x) => x.chave === m.chave);
  const ed = abrirEditor(alvo, {
    titulo: `Modelo · ${m.nome}`,
    html: m.html, css: m.css,
    fontes: () => dados.fontes,
    pasta: `modelos/${id}`,
    estado: `Editado em ${new Date(m.atualizado_em).toLocaleString('pt-BR')}`,
    abas: [abaDados],
    voltar: () => { location.hash = '#/modelos'; },
    botoes: [
      ...(padrao ? [{ rotulo: 'Restaurar original', perigo: true, acao: async () => {
        if (!confirm('Trocar o HTML e o CSS deste modelo pelo original do pacote padrão?')) return;
        ed.definir({ html: padrao.html, css: padrao.css });
      } }] : []),
      { rotulo: 'Prévia', acao: async (c) => { await salvar(c, false); open(`${BASE_SITES}?modelo=${id}`, '_blank', 'noopener'); } },
      { rotulo: 'Salvar modelo', principal: true, acao: (c) => salvar(c) },
    ],
  });
}
