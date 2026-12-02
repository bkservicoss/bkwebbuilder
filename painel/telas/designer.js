// Design do painel (Construtor → Design do painel, só administrador): textos do painel e botões da tela inicial
// (criar, editar, reordenar, ícone, cor e quem vê). É a função Designer da BK Storyworks.
import { sb, esc, aviso, falhou, ACESSO, AREAS, NIVEIS } from '../nucleo.js';
import { ICONES, CORES, bloco } from '../icones.js';
import { cartao } from './inicio.js';

const TEXTOS = [
  ['login_titulo', 'Título da tela de entrada', 'PAINEL BK WEBBUILDER'],
  ['login_subtitulo', 'Subtítulo da tela de entrada', 'Entre com o login liberado pela administração.'],
  ['login_rodape', 'Rodapé da tela de entrada', 'Acesso restrito à equipe da BK Serviços & Sistemas.'],
  ['inicio_titulo', 'Título da tela inicial', 'O que a gente vai construir hoje?'],
  ['inicio_subtitulo', 'Frase da tela inicial', 'Escolha por onde começar.'],
  ['rodape', 'Rodapé das telas', 'BK WebBuilder · o Construtor da BK Serviços & Sistemas'],
];

let editando = null; // id do botão em edição, 'novo' ou null

export function mostrar(alvo, opcoes) {
  return mostrarSalao(alvo, opcoes);
}

async function mostrarSalao(alvo, { recarregarUI }) {
  const [{ data: caminhos, error }, { data: txt }] = await Promise.all([
    sb.from('caminhos').select('*').order('ordem').order('id'),
    sb.from('textos_ui').select('*'),
  ]);
  if (error) return falhou(error, 'carregar o Designer');
  const valores = Object.fromEntries((txt || []).map((t) => [t.chave, t.valor]));

  alvo.innerHTML = `
  <div class="colunas">
    <section class="card moldura" style="flex:3 1 460px;min-width:0"><div class="faixa">Botões da tela inicial</div><div class="corpo">
      <div class="tabela-caixa"><table><thead><tr><th>Ordem</th><th>Botão</th><th>Destino</th><th>Quem vê</th><th>Situação</th><th><span class="so-leitor">Ações</span></th></tr></thead><tbody>
      ${caminhos.map((c, i) => `<tr>
        <td style="white-space:nowrap"><button class="btn" data-subir="${i}" ${i === 0 ? 'disabled' : ''} aria-label="Subir" style="min-height:28px;padding:0 8px">▲</button>
          <button class="btn" data-descer="${i}" ${i === caminhos.length - 1 ? 'disabled' : ''} aria-label="Descer" style="min-height:28px;padding:0 8px">▼</button></td>
        <td style="display:flex;gap:8px;align-items:center">${bloco(c.icone, c.cor, 28)}<strong>${esc(c.titulo)}</strong>${c.sistema ? ' <small>(sistema)</small>' : ''}</td>
        <td>${ACESSO[c.destino] ? esc(AREAS[c.destino]) : `<a href="${esc(c.destino)}" target="_blank" rel="noopener">link externo</a>`}</td>
        <td>${esc((ACESSO[c.destino] || c.niveis || []).map((n) => NIVEIS[n]).join(', '))}</td>
        <td><span class="selo" style="background:${c.ativo ? '#2F6B45' : '#5C5650'}">${c.ativo ? 'Visível' : 'Oculto'}</span></td>
        <td><button class="btn" data-editar="${c.id}" style="min-height:30px">Editar</button></td></tr>`).join('')}
      </tbody></table></div>
      <div><button class="btn principal" id="novo" style="border-style:dashed">+ Novo botão</button></div>
      <div id="editor"></div>
    </div></section>

    <section class="card moldura" style="flex:2 1 320px"><div class="faixa">Textos do painel</div><div class="corpo">
      <form id="textos" style="display:flex;flex-direction:column;gap:12px">
        ${TEXTOS.map(([k, rot, pad]) => `<label class="campo">${rot}<input name="${k}" maxlength="120" value="${esc(valores[k] ?? pad)}" placeholder="${esc(pad)}"></label>`).join('')}
        <div style="display:flex;gap:10px;justify-content:flex-end"><button type="button" class="btn" id="padrao">Restaurar padrão</button><button class="btn principal">Salvar textos</button></div>
      </form>
      <p class="aviso">A descrição de cada área da tela inicial é editada no próprio botão, à esquerda.</p>
    </div></section>
  </div>`;

  const recarregar = async () => { await recarregarUI(); };

  // ordem
  const trocar = async (i, j) => {
    const a = caminhos[i], b = caminhos[j];
    const oa = a.ordem === b.ordem ? (i + 1) * 10 : a.ordem, ob = a.ordem === b.ordem ? (j + 1) * 10 : b.ordem;
    const r1 = await sb.from('caminhos').update({ ordem: ob }).eq('id', a.id);
    const r2 = await sb.from('caminhos').update({ ordem: oa }).eq('id', b.id);
    if (r1.error || r2.error) return falhou(r1.error || r2.error, 'mudar a ordem');
    recarregar();
  };
  alvo.querySelectorAll('[data-subir]').forEach((b) => (b.onclick = () => trocar(Number(b.dataset.subir), Number(b.dataset.subir) - 1)));
  alvo.querySelectorAll('[data-descer]').forEach((b) => (b.onclick = () => trocar(Number(b.dataset.descer), Number(b.dataset.descer) + 1)));

  alvo.querySelectorAll('[data-editar]').forEach((b) => (b.onclick = () => { editando = Number(b.dataset.editar); abrirEditor(alvo, caminhos, recarregar); }));
  alvo.querySelector('#novo').onclick = () => { editando = 'novo'; abrirEditor(alvo, caminhos, recarregar); };
  if (editando) abrirEditor(alvo, caminhos, recarregar);

  // textos
  const formT = alvo.querySelector('#textos');
  formT.addEventListener('submit', async (ev) => {
    ev.preventDefault();
    const fd = new FormData(formT);
    const linhas = TEXTOS.map(([k, , pad]) => ({ chave: k, valor: String(fd.get(k) || '').trim() || pad }));
    const { error: e } = await sb.from('textos_ui').upsert(linhas);
    if (e) return falhou(e, 'salvar os textos');
    aviso('Textos salvos.');
    recarregar();
  });
  alvo.querySelector('#padrao').onclick = () => TEXTOS.forEach(([k, , pad]) => (formT.elements[k].value = pad));
}

function abrirEditor(alvo, caminhos, recarregar) {
  const box = alvo.querySelector('#editor');
  const novo = editando === 'novo';
  const orig = novo ? null : caminhos.find((c) => c.id === editando);
  if (!novo && !orig) { editando = null; box.innerHTML = ''; return; }
  const c = orig ? { ...orig } : { titulo: '', descricao: '', icone: 'tijolo', cor: CORES[0], destino: 'https://', niveis: ['administrador'], ativo: true, sistema: false, ordem: (caminhos.at(-1)?.ordem || 0) + 10 };
  const interno = !!ACESSO[c.destino];

  box.innerHTML = `
  <fieldset class="card" style="padding:16px;border:1px solid rgba(26,26,26,.12);display:flex;flex-direction:column;gap:12px">
    <legend style="font:italic 800 15px Montserrat,sans-serif;padding:0 6px">${novo ? 'Novo botão' : 'Editar botão'}</legend>
    <div class="colunas" style="align-items:flex-start">
      <form id="cam" style="flex:3 1 300px;display:flex;flex-direction:column;gap:12px">
        <label class="campo">Título<input name="titulo" required maxlength="30" value="${esc(c.titulo)}"></label>
        <label class="campo">Descrição<textarea name="descricao" rows="2" maxlength="140">${esc(c.descricao || '')}</textarea></label>
        <div class="campo">Ícone<div class="icones" role="radiogroup" aria-label="Ícone">
          ${Object.keys(ICONES).map((i) => `<button type="button" role="radio" aria-checked="${i === c.icone}" aria-label="${i}" title="${i}" data-icone="${i}" class="${i === c.icone ? 'sel' : ''}">${bloco(i, c.cor, 40)}</button>`).join('')}
        </div></div>
        <div class="campo">Cor do bloco<div class="linha" style="align-items:center">
          ${CORES.map((k) => `<button type="button" data-cor="${k}" aria-label="Cor ${k}" style="width:30px;height:30px;border-radius:50%;background:${k};border:3px solid ${k === c.cor ? '#E47800' : '#CFC6B8'};cursor:pointer"></button>`).join('')}
          <input type="color" name="cor" value="${esc(c.cor)}" aria-label="Outra cor" style="width:44px;height:34px;padding:0">
        </div></div>
        ${c.sistema ? `<p class="aviso">Botão do sistema: leva para <strong>${esc(AREAS[c.destino])}</strong> e segue as permissões fixas. Dá para mudar título, descrição, ícone, cor e ocultar.</p>`
        : `<label class="campo">Destino<select name="tipo_destino"><option value="externo" ${interno ? '' : 'selected'}>Link externo (https://)</option>
            ${Object.entries(AREAS).map(([k, n]) => `<option value="${k}" ${c.destino === k ? 'selected' : ''}>Área: ${n}</option>`).join('')}</select></label>
          <label class="campo" id="campo-url" ${interno ? 'hidden' : ''}>Endereço<input name="url" type="url" maxlength="300" value="${interno ? '' : esc(c.destino)}" placeholder="https://"></label>
          <fieldset id="campo-niveis" ${interno ? 'hidden' : ''} style="border:0;padding:0;margin:0"><legend class="campo">Quem vê este botão</legend><div class="linha">
            ${Object.entries(NIVEIS).map(([k, n]) => `<label class="chip" style="display:flex;gap:6px;align-items:center"><input type="checkbox" name="niveis" value="${k}" ${(c.niveis || []).includes(k) ? 'checked' : ''}> ${n}</label>`).join('')}
          </div></fieldset>`}
        <label class="chip" style="display:flex;gap:6px;align-items:center;align-self:flex-start"><input type="checkbox" name="ativo" ${c.ativo ? 'checked' : ''}> Visível na tela inicial</label>
        <div style="display:flex;gap:10px;justify-content:flex-end;flex-wrap:wrap">
          ${!novo && !c.sistema ? '<button type="button" class="btn perigo" id="excluir">Excluir</button>' : ''}
          <button type="button" class="btn" id="fechar">Cancelar</button>
          <button class="btn principal">Salvar botão</button>
        </div>
      </form>
      <div style="flex:1 1 200px;display:flex;flex-direction:column;align-items:center;gap:8px;background:#F5F1EB;border-radius:12px;padding:16px">
        <span class="sub">Prévia</span><div id="previa" style="width:220px"></div>
      </div>
    </div>
  </fieldset>`;
  box.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

  const form = box.querySelector('#cam');
  const previa = () => {
    c.titulo = form.elements.titulo.value || 'Título';
    c.descricao = form.elements.descricao.value;
    box.querySelector('#previa').innerHTML = cartao(c, false);
    box.querySelectorAll('[data-icone]').forEach((b) => (b.innerHTML = bloco(b.dataset.icone, c.cor, 40)));
  };
  form.addEventListener('input', previa);
  box.querySelectorAll('[data-icone]').forEach((b) => (b.onclick = () => {
    c.icone = b.dataset.icone;
    box.querySelectorAll('[data-icone]').forEach((x) => { x.classList.toggle('sel', x === b); x.setAttribute('aria-checked', x === b); });
    previa();
  }));
  box.querySelectorAll('[data-cor]').forEach((b) => (b.onclick = () => {
    c.cor = b.dataset.cor; form.elements.cor.value = c.cor;
    box.querySelectorAll('[data-cor]').forEach((x) => (x.style.borderColor = x === b ? '#E47800' : '#CFC6B8'));
    previa();
  }));
  form.elements.cor.addEventListener('input', (e) => { c.cor = e.target.value; previa(); });
  const tipo = form.elements.tipo_destino;
  if (tipo) tipo.onchange = () => {
    const ext = tipo.value === 'externo';
    box.querySelector('#campo-url').hidden = !ext;
    box.querySelector('#campo-niveis').hidden = !ext;
  };
  previa();

  box.querySelector('#fechar').onclick = () => { editando = null; box.innerHTML = ''; };
  box.querySelector('#excluir')?.addEventListener('click', async () => {
    if (!confirm(`Excluir o botão "${orig.titulo}"?`)) return;
    const { error } = await sb.from('caminhos').delete().eq('id', orig.id);
    if (error) return falhou(error, 'excluir');
    editando = null;
    aviso('Botão excluído.');
    recarregar();
  });

  form.addEventListener('submit', async (ev) => {
    ev.preventDefault();
    const fd = new FormData(form);
    const reg = {
      titulo: fd.get('titulo').trim(),
      descricao: fd.get('descricao').trim() || null,
      icone: ICONES[c.icone] ? c.icone : 'tijolo',
      cor: /^#[0-9a-f]{6}$/i.test(c.cor) ? c.cor : CORES[0],
      ativo: !!fd.get('ativo'),
    };
    if (!reg.titulo) return aviso('Dê um título ao botão.', true);
    if (!c.sistema) {
      const t = fd.get('tipo_destino');
      if (t === 'externo') {
        const url = String(fd.get('url') || '').trim();
        if (!/^https:\/\/[^\s]+\.[^\s]+/i.test(url)) return aviso('O link precisa começar com https://', true);
        const niveis = fd.getAll('niveis');
        if (!niveis.length) return aviso('Marque pelo menos um nível que pode ver o botão.', true);
        Object.assign(reg, { destino: url, niveis });
      } else {
        Object.assign(reg, { destino: t, niveis: ACESSO[t] });
      }
    }
    const { error } = novo ? await sb.from('caminhos').insert({ ...reg, ordem: c.ordem }) : await sb.from('caminhos').update(reg).eq('id', orig.id);
    if (error) return falhou(error, 'salvar o botão');
    editando = null;
    aviso('Botão salvo.');
    recarregar();
  });
}
