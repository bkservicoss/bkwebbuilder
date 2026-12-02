// Administrativo: orçamentos da landing, usuários e acessos, cadastro de clientes e matriz de permissões.
import { sb, esc, dataBR, aviso, falhou, aoEnviar, chamar, estado, NIVEIS, COR_NIVEL, ACESSO, AREAS } from '../nucleo.js';

let aba = 'orcamentos';
const ABAS = { orcamentos: 'Orçamentos', usuarios: 'Usuários', clientes: 'Clientes', permissoes: 'Permissões' };

export async function mostrar(alvo) {
  const ABAS_VISIVEIS = estado.perfil?.nivel === 'vendedor' ? Object.fromEntries(Object.entries(ABAS).filter(([k]) => ['orcamentos', 'clientes'].includes(k))) : ABAS;
  if (!ABAS_VISIVEIS[aba]) aba = 'orcamentos';
  alvo.innerHTML = `
  <h1 class="titulo-pagina">Administrativo <span>da BK WebBuilder</span></h1>
  <div class="abas" role="tablist">${Object.entries(ABAS_VISIVEIS).map(([k, n]) => `<button role="tab" data-aba="${k}" class="${k === aba ? 'ativo' : ''}" aria-selected="${k === aba}">${n}</button>`).join('')}</div>
  <div id="aba"></div>`;
  alvo.querySelectorAll('[data-aba]').forEach((b) => (b.onclick = () => { aba = b.dataset.aba; mostrar(alvo); }));
  const box = alvo.querySelector('#aba');
  await ({ orcamentos, usuarios, clientes, permissoes })[aba](box, () => mostrar(alvo));
}

const opcoesNivel = (atual) => Object.entries(NIVEIS).map(([k, n]) => `<option value="${k}" ${k === atual ? 'selected' : ''}>${n}</option>`).join('');

// ---------------- Usuários ----------------
async function usuarios(box) {
  // Banco integrado: os membros são cadastrados na Área da Equipe da BK Serviços & Sistemas,
  // com o nível de cada equipe. Aqui aparecem só os que participam desta equipe (somente leitura).
  let lista;
  try { ({ usuarios: lista } = await chamar('admin', { acao: 'listar_usuarios' })); } catch (e) { return aviso(e.message, true); }
  box.innerHTML = `
  <section class="perg moldura"><div class="faixa">MEMBROS DESTA EQUIPE (${lista.length})</div><div class="corpo">
    <p class="aviso">Membros, níveis e senhas são cuidados na <a href="https://bkservicoss.github.io/equipe/#/administrativo" target="_blank" rel="noopener">Área da Equipe da BK Serviços &amp; Sistemas</a> (Administrativo → Usuários). Cada pessoa usa o mesmo login e senha em todas as equipes de que participa.</p>
    <div class="tabela-caixa"><table><thead><tr><th>NOME</th><th>LOGIN</th><th>NÍVEL</th><th>SITUAÇÃO</th><th>ÚLTIMO ACESSO</th></tr></thead><tbody>
    ${lista.map((u) => `<tr><td>${esc(u.nome)}</td><td>${esc(u.login)}</td>
      <td><span class="selo" style="background:${COR_NIVEL[u.nivel] || '#5E5850'}">${esc(NIVEIS[u.nivel] || u.nivel)}</span></td>
      <td>${u.ativo ? 'Ativo' : 'Bloqueado'}</td><td>${u.ultimo_acesso ? new Date(u.ultimo_acesso).toLocaleString('pt-BR') : 'Nunca'}</td></tr>`).join('') || '<tr><td colspan="5" class="vazio">Nenhum membro nesta equipe.</td></tr>'}
    </tbody></table></div>
  </div></section>`;
}

// ---------------- Clientes ----------------
async function clientes(box, recarregar, editando = null) {
  const [{ data: lista, error }, { data: sites }] = await Promise.all([
    sb.from('cad_clientes').select('*').order('nome'),
    sb.from('projetos').select('cliente_id'),
  ]);
  if (error) return falhou(error, 'carregar os clientes');
  const qtdSites = {};
  (sites || []).forEach((s) => { if (s.cliente_id) qtdSites[s.cliente_id] = (qtdSites[s.cliente_id] || 0) + 1; });
  const c = editando ? lista.find((x) => x.id === editando) || {} : {};
  box.innerHTML = `
  <section class="card moldura"><div class="faixa">${editando ? 'Editar cliente' : 'Novo cliente'}</div><div class="corpo">
    <form id="cli" style="display:flex;flex-direction:column;gap:12px">
      <div class="linha">
        <label class="campo" style="flex:2 1 220px">Nome do responsável<input name="nome" required maxlength="100" value="${esc(c.nome || '')}"></label>
        <label class="campo" style="flex:2 1 220px">Empresa ou comércio<input name="empresa" maxlength="120" value="${esc(c.empresa || '')}"></label>
        <label class="campo">Segmento<input name="segmento" maxlength="60" value="${esc(c.segmento || '')}" placeholder="Cafeteria, oficina, clínica…"></label>
      </div>
      <div class="linha">
        <label class="campo">E-mail<input name="email" type="email" maxlength="200" value="${esc(c.email || '')}"></label>
        <label class="campo">WhatsApp<input name="whatsapp" maxlength="30" value="${esc(c.whatsapp || '')}" placeholder="27 99999-9999"></label>
        <label class="campo">Cidade/UF<input name="cidade" maxlength="80" value="${esc(c.cidade || '')}"></label>
      </div>
      <label class="campo">Observações<textarea name="observacoes" rows="2" maxlength="1000">${esc(c.observacoes || '')}</textarea></label>
      <div style="display:flex;gap:10px;justify-content:flex-end">
        ${editando ? '<button type="button" class="btn" id="cancelar">Cancelar</button>' : ''}
        <button class="btn principal">${editando ? 'Salvar' : 'Cadastrar'}</button>
      </div>
    </form>
  </div></section>
  <section class="card moldura"><div class="faixa">Clientes (${lista.length})</div><div class="corpo">
    <input id="busca" class="entrada" placeholder="Buscar por nome, empresa ou cidade…" style="max-width:360px" aria-label="Buscar cliente">
    <div class="tabela-caixa"><table><thead><tr><th>Nome</th><th>Empresa</th><th>Segmento</th><th>Contato</th><th>Cidade</th><th>Sites</th><th>Desde</th><th><span class="so-leitor">Ações</span></th></tr></thead><tbody>
    ${lista.map((x) => `<tr data-busca="${esc(`${x.nome} ${x.empresa || ''} ${x.cidade || ''}`.toLowerCase())}">
      <td>${esc(x.nome)}</td><td>${esc(x.empresa || '—')}</td><td>${esc(x.segmento || '—')}</td><td>${esc([x.whatsapp, x.email].filter(Boolean).join(' · ') || '—')}</td><td>${esc(x.cidade || '—')}</td><td>${qtdSites[x.id] || 0}</td><td>${dataBR(x.criado_em)}</td>
      <td style="white-space:nowrap"><button class="btn mini" data-editar="${x.id}">Editar</button>
      <button class="btn mini perigo" data-excluir="${x.id}">Excluir</button></td></tr>`).join('') || '<tr><td colspan="8" class="vazio">Nenhum cliente cadastrado.</td></tr>'}
    </tbody></table></div>
  </div></section>`;

  aoEnviar(box.querySelector('#cli'), async (fd) => {
    const reg = Object.fromEntries(['nome', 'empresa', 'segmento', 'email', 'whatsapp', 'cidade', 'observacoes'].map((k) => [k, String(fd.get(k) || '').trim() || null]));
    if (!reg.nome) return aviso('Informe o nome.', true);
    const { error: e } = editando ? await sb.from('cad_clientes').update(reg).eq('id', editando) : await sb.from('cad_clientes').insert(reg);
    if (e) return falhou(e, 'salvar o cliente');
    aviso(editando ? 'Cliente atualizado.' : 'Cliente cadastrado.');
    clientes(box, recarregar);
  });
  box.querySelector('#cancelar')?.addEventListener('click', () => clientes(box, recarregar));
  box.querySelector('#busca').oninput = (e) => {
    const t = e.target.value.trim().toLowerCase();
    box.querySelectorAll('tr[data-busca]').forEach((tr) => (tr.hidden = t && !tr.dataset.busca.includes(t)));
  };
  box.querySelectorAll('[data-editar]').forEach((b) => (b.onclick = () => { clientes(box, recarregar, Number(b.dataset.editar)); window.scrollTo({ top: 0, behavior: 'smooth' }); }));
  box.querySelectorAll('[data-excluir]').forEach((b) => (b.onclick = async () => {
    if (!confirm('Excluir este cliente? Sites, cobranças e lançamentos ligados a ele ficam sem cliente.')) return;
    const { error: e } = await sb.from('cad_clientes').delete().eq('id', Number(b.dataset.excluir));
    if (e) return falhou(e, 'excluir');
    clientes(box, recarregar);
  }));
}

// ---------------- Permissões ----------------
function permissoes(box) {
  const desc = {
    administrador: 'Tudo: sites, modelos, financeiro, usuários, orçamentos, site da BK WebBuilder e design do painel.',
    desenvolvedor: 'Constrói e publica os sites dos clientes; vê e usa os modelos.',
    modelista: 'Cria e edita pseudônimos e modelos.',
    financeiro: 'Financeiro (cobranças, caixa, despesas, DRE) e cadastro de clientes.',
  };
  box.innerHTML = `
  <section class="card moldura"><div class="faixa">Quem acessa o quê</div><div class="corpo"><div class="tabela-caixa"><table>
    <thead><tr><th>Nível</th>${Object.values(AREAS).map((a) => `<th style="text-align:center">${a}</th>`).join('')}<th>Resumo</th></tr></thead><tbody>
    ${Object.entries(NIVEIS).map(([k, n]) => `<tr><td><span class="selo" style="background:${COR_NIVEL[k]}">${n}</span></td>
      ${Object.keys(AREAS).map((a) => `<td style="text-align:center" class="${ACESSO[a].includes(k) ? 'ok' : ''}">${ACESSO[a].includes(k) ? '✔' : '—'}</td>`).join('')}
      <td>${desc[k]}</td></tr>`).join('')}
  </tbody></table></div>
  <p class="aviso">As permissões das áreas são fixas e conferidas também no banco. Dentro do Construtor, as abas Site da BK WebBuilder e Design do painel são só do administrador. Botões novos criados no Design do painel têm níveis próprios.</p>
  </div></section>`;
}

// ---------------- Orçamentos (landing page) ----------------
const STATUS_ORC = { novo: ['Novo', '#E47800'], respondido: ['Respondido', '#4F7C8A'], fechado: ['Fechado', '#2F6B45'], arquivado: ['Arquivado', '#5C5650'] };
let filtroOrc = 'abertos';

async function orcamentos(box, recarregar) {
  let cfg;
  let consulta = sb.from('orcamentos').select('*').order('criado_em', { ascending: false }).limit(200);
  if (filtroOrc === 'abertos') consulta = consulta.in('status', ['novo', 'respondido']);
  else if (filtroOrc !== 'todos') consulta = consulta.eq('status', filtroOrc);
  const [{ data: lista, error }, c] = await Promise.all([consulta, Promise.resolve({ erro: 'O aviso por e-mail é configurado na Área da Equipe da BK (Administrativo → E-mail).' })]);
  if (error) return falhou(error, 'carregar os orçamentos');
  cfg = c;
  const novos = lista.filter((o) => o.status === 'novo').length;

  box.innerHTML = `
  <section class="card moldura"><div class="faixa">Pedidos da landing page${novos ? ` · ${novos} novo${novos > 1 ? 's' : ''}` : ''}</div><div class="corpo">
    <div class="linha" style="align-items:center">
      <label class="campo" style="max-width:220px">Mostrar<select id="filtro-orc">
        ${[['abertos', 'Novos e respondidos'], ['novo', 'Só novos'], ['fechado', 'Fechados'], ['arquivado', 'Arquivados'], ['todos', 'Todos']].map(([k, n]) => `<option value="${k}" ${k === filtroOrc ? 'selected' : ''}>${n}</option>`).join('')}
      </select></label>
    </div>
    ${lista.length ? lista.map((o) => `
      <details class="card" style="padding:12px 16px" data-id="${o.id}">
        <summary style="cursor:pointer;display:flex;flex-wrap:wrap;gap:10px;align-items:center">
          <span class="selo" style="background:${STATUS_ORC[o.status][1]}">${STATUS_ORC[o.status][0]}</span>
          <strong>Nº ${o.id} · ${esc(o.nome)}</strong><span>${esc(o.servico)}</span>
          <small style="margin-left:auto">${new Date(o.criado_em).toLocaleString('pt-BR')}${o.email_enviado ? '' : ' · <span class="ruim" title="' + esc(o.erro_email || '') + '">e-mail não enviado</span>'}</small>
        </summary>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:8px 18px;margin:12px 0">
          <div><small>E-MAIL</small><br><a href="mailto:${esc(o.email)}?subject=${encodeURIComponent('Orçamento BK WebBuilder nº ' + o.id)}">${esc(o.email)}</a></div>
          ${o.whatsapp ? `<div><small>WHATSAPP</small><br>${esc(o.whatsapp)}</div>` : ''}
          ${o.empresa ? `<div><small>EMPRESA</small><br>${esc(o.empresa)}</div>` : ''}
          ${o.segmento ? `<div><small>SEGMENTO</small><br>${esc(o.segmento)}</div>` : ''}
          ${o.modelo ? `<div><small>MODELO ESCOLHIDO</small><br>${esc(o.modelo)}</div>` : ''}
          ${o.site_atual ? `<div><small>SITE ATUAL</small><br>${esc(o.site_atual)}</div>` : ''}
          ${o.prazo ? `<div><small>PRAZO DESEJADO</small><br>${esc(o.prazo)}</div>` : ''}
          ${o.adicionais?.length ? `<div><small>ADICIONAIS</small><br>${esc(o.adicionais.join(', '))}</div>` : ''}
        </div>
        <p style="white-space:pre-wrap;margin:0 0 12px">${esc(o.descricao)}</p>
        <div class="linha" style="align-items:center">
          ${Object.entries(STATUS_ORC).map(([k, [n]]) => `<button class="btn mini" data-status="${k}" ${k === o.status ? 'disabled' : ''}>${n}</button>`).join('')}
          <button class="btn mini" data-cliente>Cadastrar como cliente</button>
          <button class="btn mini perigo" data-apagar style="margin-left:auto">Excluir</button>
        </div>
      </details>`).join('') : '<div class="vazio">Nenhum pedido aqui.</div>'}
  </div></section>

  <section class="card moldura"><div class="faixa">Para onde vai o aviso</div><div class="corpo">
    ${cfg.erro ? `<p class="ruim">${esc(cfg.erro)}</p>` : `
    <div class="linha" style="align-items:flex-end">
      <label class="campo" style="flex:2 1 260px">E-mail que recebe os orçamentos<input type="email" id="orc-destino" value="${esc(cfg.destino)}" maxlength="200"></label>
      <label class="campo">Serviço de envio<select id="orc-provedor">
        <option value="brevo" ${cfg.provedor === 'brevo' ? 'selected' : ''}>Brevo (grátis, 300/dia)</option>
        <option value="resend" ${cfg.provedor === 'resend' ? 'selected' : ''}>Resend (grátis, 100/dia)</option>
      </select></label>
    </div>
    <div class="colunas">
      <fieldset class="card" style="padding:14px;display:flex;flex-direction:column;gap:10px">
        <legend style="font:italic 800 14px Montserrat,sans-serif;padding:0 6px">BREVO</legend>
        <label class="campo">Chave de API ${cfg.chave_brevo ? `<small>(salva: ${esc(cfg.chave_brevo)})</small>` : '<small>(nenhuma salva)</small>'}<input type="password" id="orc-chave-brevo" autocomplete="off" placeholder="xkeysib-…"></label>
        <label class="campo">Remetente verificado no Brevo<input type="email" id="orc-remetente" value="${esc(cfg.remetente)}"></label>
        <p class="aviso" style="margin:0">Crie a chave em app.brevo.com → <em>SMTP &amp; API → API Keys</em> e verifique o remetente em <em>Senders, Domains &amp; Dedicated IPs</em>.</p>
      </fieldset>
      <fieldset class="card" style="padding:14px;display:flex;flex-direction:column;gap:10px">
        <legend style="font:italic 800 14px Montserrat,sans-serif;padding:0 6px">RESEND</legend>
        <label class="campo">Chave de API ${cfg.chave_resend ? `<small>(salva: ${esc(cfg.chave_resend)})</small>` : '<small>(nenhuma salva)</small>'}<input type="password" id="orc-chave-resend" autocomplete="off" placeholder="re_…"></label>
        <label class="campo">Remetente<input type="email" id="orc-remetente-resend" value="${esc(cfg.remetente_resend)}"></label>
        <p class="aviso" style="margin:0">Sem domínio próprio, o Resend só entrega no e-mail da conta dele. Para outro destino, verifique um domínio.</p>
      </fieldset>
    </div>
    <p class="aviso">Mesmo se o e-mail falhar, todo pedido fica guardado aqui. A pessoa que pediu aparece como "responder para", então é só responder o e-mail.</p>
    <div style="display:flex;gap:10px;justify-content:flex-end;flex-wrap:wrap">
      <button class="btn" id="orc-testar">Enviar e-mail de teste</button>
      <button class="btn principal" id="orc-salvar">Salvar</button>
    </div>`}
  </div></section>`;

  box.querySelector('#filtro-orc').onchange = (e) => { filtroOrc = e.target.value; orcamentos(box, recarregar); };
  box.querySelectorAll('details[data-id]').forEach((d) => {
    const id = Number(d.dataset.id), o = lista.find((x) => x.id === id);
    d.querySelectorAll('[data-status]').forEach((b) => (b.onclick = async () => {
      const { error: e } = await sb.from('orcamentos').update({ status: b.dataset.status }).eq('id', id);
      if (e) return falhou(e, 'mudar a situação');
      orcamentos(box, recarregar);
    }));
    d.querySelector('[data-cliente]').onclick = async () => {
      const { error: e } = await sb.from('cad_clientes').insert({ nome: o.nome, empresa: o.empresa, segmento: o.segmento, email: o.email, whatsapp: o.whatsapp, observacoes: `Veio do orçamento nº ${o.id} (${o.servico}${o.modelo ? ', modelo ' + o.modelo : ''}).` });
      if (e) return falhou(e, 'cadastrar o cliente');
      aviso('Cliente cadastrado.');
    };
    d.querySelector('[data-apagar]').onclick = async () => {
      if (!confirm(`Excluir o pedido nº ${id}?`)) return;
      const { error: e } = await sb.from('orcamentos').delete().eq('id', id);
      if (e) return falhou(e, 'excluir');
      orcamentos(box, recarregar);
    };
  });
  if (cfg.erro) return;

  const salvar = async () => {
    const corpo = { acao: 'config_salvar', destino: box.querySelector('#orc-destino').value.trim(), provedor: box.querySelector('#orc-provedor').value,
      remetente: box.querySelector('#orc-remetente').value.trim(), remetente_resend: box.querySelector('#orc-remetente-resend').value.trim() };
    for (const p of ['brevo', 'resend']) { const v = box.querySelector(`#orc-chave-${p}`).value.trim(); if (v) corpo[`chave_${p}`] = v; }
    await chamar('orcamento', corpo);
  };
  const btSalvarOrc = box.querySelector('#orc-salvar');
  if (btSalvarOrc) btSalvarOrc.onclick = async (ev) => {
    ev.target.disabled = true;
    try { await salvar(); aviso('Configuração salva.'); orcamentos(box, recarregar); } catch (e) { aviso(e.message, true); ev.target.disabled = false; }
  };
  const btTestarOrc = box.querySelector('#orc-testar');
  if (btTestarOrc) btTestarOrc.onclick = async (ev) => {
    ev.target.disabled = true;
    try { await salvar(); const r = await chamar('orcamento', { acao: 'testar' }); aviso(`E-mail de teste enviado para ${r.para}. Confira a caixa de entrada e o spam.`); }
    catch (e) { aviso(e.message, true); }
    ev.target.disabled = false;
  };
}
