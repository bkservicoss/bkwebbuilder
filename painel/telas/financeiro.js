// Financeiro: painel, cobranças (projetos e mensalidades), vendas, caixa com fechamento diário, despesas, DRE e Excel.
// Copiado do Financeiro da BK Storyworks: no lugar das vendas do bot do Discord entram as cobranças pagas.
import { sb, esc, reais, dataBR, hojeISO, aviso, falhou, aoEnviar, numeroBR, usuarioId } from '../nucleo.js';

const SHEETJS = 'https://cdn.sheetjs.com/xlsx-0.20.3/package/xlsx.mjs';
const TIPOS = { venda: 'Venda manual', entrada: 'Entrada (suprimento)', retirada: 'Retirada', despesa: 'Despesa' };
const CATEGORIAS = ['Domínios', 'Hospedagem e servidores', 'Ferramentas e assinaturas', 'Banco de imagens e fontes', 'Divulgação', 'Taxas de pagamento', 'Freelancer', 'Impostos', 'Outros'];
const TIPOS_COB = { projeto: 'Projeto (criação do site)', mensalidade: 'Mensalidade (hospedagem e manutenção)', avulso: 'Serviço avulso' };
const MESES = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];

let aba = 'painel';
let periodo = { de: hojeISO().slice(0, 8) + '01', ate: hojeISO() };

const dia = (iso) => (iso || '').slice(0, 10);

async function carregar(de, ate) {
  const [p, l, f, c] = await Promise.all([
    sb.from('cobrancas').select('id, descricao, tipo, valor, pago_em, cad_clientes(nome)').eq('status', 'paga').gte('pago_em', de).lte('pago_em', ate).order('pago_em', { ascending: false }),
    sb.from('lancamentos').select('*').gte('data', de).lte('data', ate).order('data', { ascending: false }),
    sb.from('fechamentos').select('*').gte('data', de).lte('data', ate).order('data', { ascending: false }),
    sb.from('cad_clientes').select('id, nome').order('nome'),
  ]);
  for (const r of [p, l, f, c]) if (r.error) throw r.error;
  const recebidos = p.data.map((x) => ({ data: x.pago_em, descricao: `${x.descricao}${x.cad_clientes?.nome ? ' · ' + x.cad_clientes.nome : ''}`, categoria: TIPOS_COB[x.tipo] || 'Cobrança', valor: Number(x.valor), origem: 'Cobrança' }));
  return { recebidos, lanc: l.data, fech: f.data, clientes: c.data };
}

function resumo(d) {
  const soma = (arr) => arr.reduce((s, x) => s + Number(x.valor), 0);
  const cobrancasPagas = soma(d.recebidos);
  const vendasMan = soma(d.lanc.filter((x) => x.tipo === 'venda'));
  const despesas = soma(d.lanc.filter((x) => x.tipo === 'despesa'));
  const entradas = soma(d.lanc.filter((x) => x.tipo === 'entrada'));
  const retiradas = soma(d.lanc.filter((x) => x.tipo === 'retirada'));
  const qtd = d.recebidos.length + d.lanc.filter((x) => x.tipo === 'venda').length;
  const receita = cobrancasPagas + vendasMan;
  return { cobrancasPagas, vendasMan, receita, despesas, entradas, retiradas, lucro: receita - despesas, qtd, ticket: qtd ? receita / qtd : 0 };
}

export async function mostrar(alvo) {
  let d;
  try { d = await carregar(periodo.de, periodo.ate); } catch (e) { return falhou(e, 'carregar o financeiro'); }
  const r = resumo(d);
  alvo.innerHTML = `
  <div style="display:flex;flex-wrap:wrap;gap:12px;align-items:flex-end;justify-content:space-between">
    <h1 class="titulo-pagina">Financeiro <span>da obra</span></h1>
    <form id="periodo" class="linha" style="align-items:flex-end">
      <label class="campo">De<input type="date" name="de" value="${periodo.de}" required></label>
      <label class="campo">Até<input type="date" name="ate" value="${periodo.ate}" required></label>
      <button class="btn">Aplicar</button>
      <button class="btn principal" type="button" id="excel">Exportar Excel</button>
    </form>
  </div>
  <div class="abas" role="tablist">${['painel', 'cobrancas', 'vendas', 'caixa', 'despesas', 'dre'].map((a) => `<button role="tab" data-aba="${a}" class="${a === aba ? 'ativo' : ''}" aria-selected="${a === aba}">${{ painel: 'Painel', cobrancas: 'Cobranças', vendas: 'Vendas', caixa: 'Caixa do dia', despesas: 'Despesas', dre: 'DRE' }[a]}</button>`).join('')}</div>
  <div id="aba"></div>`;

  alvo.querySelectorAll('[data-aba]').forEach((b) => (b.onclick = () => { aba = b.dataset.aba; mostrar(alvo); }));
  aoEnviar(alvo.querySelector('#periodo'), async (fd) => {
    if (fd.get('de') > fd.get('ate')) return aviso('A data inicial é depois da final.', true);
    periodo = { de: fd.get('de'), ate: fd.get('ate') };
    mostrar(alvo);
  });
  alvo.querySelector('#excel').onclick = () => exportar(d, r);
  const box = alvo.querySelector('#aba');
  ({ painel, cobrancas, vendas, caixa, despesas, dre })[aba](box, d, r, alvo);
}

function kpi(rotulo, valor, sub = '') {
  return `<div class="card kpi"><span>${rotulo}</span><strong>${valor}</strong>${sub ? `<small>${sub}</small>` : ''}</div>`;
}

function painel(box, d, r) {
  // receita por categoria
  const porCat = {};
  for (const x of [...d.recebidos, ...d.lanc.filter((l) => l.tipo === 'venda').map((l) => ({ ...l, categoria: l.categoria || 'Venda manual' }))]) porCat[x.categoria] = (porCat[x.categoria] || 0) + Number(x.valor);
  const cats = Object.entries(porCat).sort((a, b) => b[1] - a[1]);
  box.innerHTML = `
  <div class="kpis">
    ${kpi('Receita', reais(r.receita), `${r.qtd} recebimento(s)`)}
    ${kpi('Despesas', reais(r.despesas))}
    ${kpi('Lucro', `<span class="${r.lucro >= 0 ? 'ok' : 'ruim'}">${reais(r.lucro)}</span>`, r.receita ? `Margem ${Math.round((r.lucro / r.receita) * 100)}%` : '')}
    ${kpi('Ticket médio', reais(r.ticket))}
  </div>
  <div class="colunas">
    <section class="card moldura" style="flex:3 1 420px"><div class="faixa">Últimos 6 meses</div><div class="corpo" id="grafico"><span class="aviso">Carregando…</span></div></section>
    <section class="card moldura" style="flex:2 1 300px"><div class="faixa">Receita por tipo</div><div class="corpo">
      ${cats.length ? cats.map(([c, v]) => `<div class="attr" style="grid-template-columns:1fr 2fr auto"><span>${esc(c)}</span><div class="barra"><div style="width:${Math.round((v / cats[0][1]) * 100)}%"></div></div><strong>${reais(v)}</strong></div>`).join('') : '<div class="vazio">Sem vendas no período.</div>'}
    </div></section>
  </div>`;
  grafico(box.querySelector('#grafico'));
}

async function grafico(el) {
  const hoje = new Date();
  const ini = new Date(hoje.getFullYear(), hoje.getMonth() - 5, 1);
  const iniISO = `${ini.getFullYear()}-${String(ini.getMonth() + 1).padStart(2, '0')}-01`;
  try {
    const d = await carregar(iniISO, hojeISO());
    const meses = Array.from({ length: 6 }, (_, i) => { const m = new Date(ini.getFullYear(), ini.getMonth() + i, 1); return { chave: `${m.getFullYear()}-${String(m.getMonth() + 1).padStart(2, '0')}`, nome: MESES[m.getMonth()], rec: 0, desp: 0 }; });
    const achar = (data) => meses.find((m) => data.startsWith(m.chave));
    d.recebidos.forEach((x) => { const m = achar(x.data); if (m) m.rec += x.valor; });
    d.lanc.forEach((x) => { const m = achar(x.data); if (!m) return; if (x.tipo === 'venda') m.rec += Number(x.valor); if (x.tipo === 'despesa') m.desp += Number(x.valor); });
    const max = Math.max(1, ...meses.map((m) => Math.max(m.rec, m.desp)));
    el.innerHTML = `<div class="grafico" role="img" aria-label="Receita e despesas dos últimos 6 meses">${meses.map((m) => `
      <div class="mes" title="${m.nome}: receita ${reais(m.rec)}, despesas ${reais(m.desp)}"><div class="barras">
        <div style="height:${Math.round((m.rec / max) * 160)}px;background:#E47800"></div><div style="height:${Math.round((m.desp / max) * 160)}px;background:#1A1A1A"></div>
      </div><span>${m.nome}</span></div>`).join('')}</div>
      <p class="aviso" style="text-align:center"><span style="color:#E47800">■</span> Receita &nbsp; <span style="color:#1A1A1A">■</span> Despesas</p>`;
  } catch (e) { el.innerHTML = '<span class="aviso">Não foi possível montar o gráfico.</span>'; }
}

function formLancamento(tipos, d) {
  return `
  <form id="novo" class="linha" style="align-items:flex-end">
    <label class="campo">Tipo<select name="tipo">${tipos.map((t) => `<option value="${t}">${TIPOS[t]}</option>`).join('')}</select></label>
    <label class="campo">Data<input type="date" name="data" value="${hojeISO()}" required></label>
    <label class="campo" style="flex:2 1 220px">Descrição<input name="descricao" required maxlength="200"></label>
    ${tipos.includes('despesa') ? `<label class="campo">Categoria<select name="categoria">${CATEGORIAS.map((c) => `<option>${c}</option>`).join('')}</select></label>`
      : `<label class="campo">Cliente<select name="cliente_id"><option value="">—</option>${d.clientes.map((c) => `<option value="${c.id}">${esc(c.nome)}</option>`).join('')}</select></label>`}
    <label class="campo">Valor (R$)<input name="valor" inputmode="decimal" required placeholder="0,00"></label>
    <button class="btn principal">Lançar</button>
  </form>`;
}

function ligarLancamento(box, alvo) {
  aoEnviar(box.querySelector('#novo'), async (fd) => {
    const valor = numeroBR(fd.get('valor'));
    if (!(valor > 0)) return aviso('Informe um valor maior que zero.', true);
    const reg = { tipo: fd.get('tipo'), data: fd.get('data'), descricao: fd.get('descricao').trim(), valor, categoria: fd.get('categoria') || null, cliente_id: fd.get('cliente_id') ? Number(fd.get('cliente_id')) : null };
    const { data: { user } } = await sb.auth.getUser();
    const { error } = await sb.from('lancamentos').insert({ ...reg, criado_por: user.id });
    if (error) return falhou(error, 'lançar');
    aviso('Lançado.');
    mostrar(alvo);
  });
  box.querySelectorAll('[data-excluir]').forEach((b) => (b.onclick = async () => {
    if (!confirm('Excluir este lançamento?')) return;
    const { error } = await sb.from('lancamentos').delete().eq('id', Number(b.dataset.excluir));
    if (error) return falhou(error, 'excluir');
    mostrar(alvo);
  }));
}

const linhaLanc = (x) => `<tr><td>${dataBR(x.data)}</td><td>${esc(TIPOS[x.tipo] || x.tipo)}</td><td>${esc(x.descricao)}</td><td>${esc(x.categoria || '—')}</td>
  <td class="${x.tipo === 'despesa' || x.tipo === 'retirada' ? 'ruim' : 'ok'}" style="text-align:right">${reais(x.valor)}</td>
  <td><button class="btn mini" data-excluir="${x.id}">Excluir</button></td></tr>`;

function tabela(cab, linhas, vazio) {
  return `<div class="tabela-caixa"><table><thead><tr>${cab.map((c) => `<th>${c}</th>`).join('')}</tr></thead><tbody>${linhas || `<tr><td colspan="${cab.length}" class="vazio">${vazio}</td></tr>`}</tbody></table></div>`;
}

// ---------------- cobranças (projeto, mensalidade, avulso) ----------------
let filtroCob = 'abertas';
async function cobrancas(box, d, r, alvo) {
  let consulta = sb.from('cobrancas').select('*, cad_clientes(nome), projetos(nome)').order('vencimento');
  if (filtroCob === 'abertas') consulta = consulta.eq('status', 'aberta');
  else if (filtroCob === 'periodo') consulta = consulta.gte('vencimento', periodo.de).lte('vencimento', periodo.ate);
  const [{ data: lista, error }, { data: projetos }] = await Promise.all([consulta, sb.from('projetos').select('id, nome, cliente_id').order('nome')]);
  if (error) return falhou(error, 'carregar as cobranças');
  const hoje = hojeISO();
  const abertas = lista.filter((c) => c.status === 'aberta');
  const vencidas = abertas.filter((c) => c.vencimento < hoje);
  const soma = (arr) => arr.reduce((s, x) => s + Number(x.valor), 0);
  box.innerHTML = `
  <div class="kpis">${kpi('A receber', reais(soma(abertas)), `${abertas.length} cobrança(s) aberta(s)`)}${kpi('Vencidas', `<span class="${vencidas.length ? 'ruim' : 'ok'}">${reais(soma(vencidas))}</span>`, `${vencidas.length} cobrança(s)`)}${kpi('Recebido no período', reais(r.cobrancasPagas))}</div>
  <section class="card moldura"><div class="faixa">Nova cobrança</div><div class="corpo">
    <form id="nova-cob" style="display:flex;flex-direction:column;gap:12px">
      <div class="linha" style="align-items:flex-end">
        <label class="campo">Tipo<select name="tipo">${Object.entries(TIPOS_COB).map(([k, n]) => `<option value="${k}">${n}</option>`).join('')}</select></label>
        <label class="campo">Cliente<select name="cliente_id"><option value="">—</option>${d.clientes.map((c) => `<option value="${c.id}">${esc(c.nome)}</option>`).join('')}</select></label>
        <label class="campo">Site<select name="projeto_id"><option value="">—</option>${(projetos || []).map((p) => `<option value="${p.id}" data-cliente="${p.cliente_id || ''}">${esc(p.nome)}</option>`).join('')}</select></label>
      </div>
      <div class="linha" style="align-items:flex-end">
        <label class="campo" style="flex:2 1 240px">Descrição<input name="descricao" required maxlength="200" placeholder="Ex.: Criação do site · entrada 50%"></label>
        <label class="campo">Valor (R$)<input name="valor" inputmode="decimal" required placeholder="0,00"></label>
        <label class="campo">Vencimento<input type="date" name="vencimento" value="${hoje}" required></label>
        <label class="chip" style="display:flex;gap:6px;align-items:center;flex:none"><input type="checkbox" name="recorrente"> Repetir todo mês</label>
        <button class="btn principal" style="flex:none">Criar cobrança</button>
      </div>
    </form>
    <p class="aviso">Mensalidade com <em>Repetir todo mês</em>: ao marcar como paga, a cobrança do mês seguinte é criada sozinha. Cobranças pagas entram na receita do período.</p>
  </div></section>
  <section class="card moldura"><div class="faixa"><span>Cobranças</span>
    <select id="filtro-cob" class="entrada" style="max-width:220px;padding:6px 10px">${[['abertas', 'Só abertas'], ['periodo', 'Vencimento no período'], ['todas', 'Todas']].map(([k, n]) => `<option value="${k}" ${k === filtroCob ? 'selected' : ''}>${n}</option>`).join('')}</select></div><div class="corpo">
    ${tabela(['Vencimento', 'Cliente', 'Site', 'Descrição', 'Tipo', 'Valor', 'Situação', ''], lista.map((c) => {
      const venc = c.status === 'aberta' && c.vencimento < hoje;
      const sit = c.status === 'paga' ? `<span class="selo" style="background:#2F6B45">Paga ${dataBR(c.pago_em)}</span>` : c.status === 'cancelada' ? '<span class="selo" style="background:#5C5650">Cancelada</span>' : `<span class="selo" style="background:${venc ? '#B3261E' : '#A85400'}">${venc ? 'Vencida' : 'Aberta'}</span>`;
      return `<tr><td>${dataBR(c.vencimento)}</td><td>${esc(c.cad_clientes?.nome || '—')}</td><td>${esc(c.projetos?.nome || '—')}</td><td>${esc(c.descricao)}${c.recorrente ? ' <small title="Repete todo mês">↻</small>' : ''}</td>
        <td>${esc(TIPOS_COB[c.tipo].split(' (')[0])}</td><td style="text-align:right">${reais(c.valor)}</td><td>${sit}</td>
        <td style="white-space:nowrap">${c.status === 'aberta' ? `<button class="btn mini principal" data-pagar="${c.id}">Recebi</button> <button class="btn mini" data-cancelar="${c.id}">Cancelar</button>` : `<button class="btn mini" data-reabrir="${c.id}">Reabrir</button>`}</td></tr>`;
    }).join(''), 'Nenhuma cobrança aqui.')}
  </div></section>`;

  const f = box.querySelector('#nova-cob');
  f.elements.projeto_id.onchange = (e) => { const cli = e.target.selectedOptions[0]?.dataset.cliente; if (cli) f.elements.cliente_id.value = cli; };
  f.elements.tipo.onchange = (e) => { f.elements.recorrente.checked = e.target.value === 'mensalidade'; };
  aoEnviar(f, async (fd) => {
    const valor = numeroBR(fd.get('valor'));
    if (!(valor > 0)) return aviso('Informe um valor maior que zero.', true);
    const { error: e } = await sb.from('cobrancas').insert({
      tipo: fd.get('tipo'), descricao: fd.get('descricao').trim(), valor, vencimento: fd.get('vencimento'), recorrente: !!fd.get('recorrente'),
      cliente_id: fd.get('cliente_id') ? Number(fd.get('cliente_id')) : null, projeto_id: fd.get('projeto_id') ? Number(fd.get('projeto_id')) : null, criado_por: await usuarioId(),
    });
    if (e) return falhou(e, 'criar a cobrança');
    aviso('Cobrança criada.');
    mostrar(alvo);
  });
  box.querySelector('#filtro-cob').onchange = (e) => { filtroCob = e.target.value; mostrar(alvo); };
  box.querySelectorAll('[data-pagar]').forEach((b) => (b.onclick = async () => {
    const c = lista.find((x) => x.id === Number(b.dataset.pagar));
    const dia = prompt('Data do recebimento (AAAA-MM-DD):', hoje);
    if (!dia) return;
    if (!/^\d{4}-\d{2}-\d{2}$/.test(dia)) return aviso('Use a data no formato AAAA-MM-DD.', true);
    const { error: e } = await sb.from('cobrancas').update({ status: 'paga', pago_em: dia }).eq('id', c.id);
    if (e) return falhou(e, 'marcar como paga');
    if (c.recorrente) {
      const prox = proximoMes(c.vencimento);
      await sb.from('cobrancas').insert({ tipo: c.tipo, descricao: c.descricao, valor: c.valor, vencimento: prox, recorrente: true, cliente_id: c.cliente_id, projeto_id: c.projeto_id, criado_por: await usuarioId() });
      aviso(`Recebido. A próxima mensalidade vence em ${dataBR(prox)}.`);
    } else aviso('Recebido.');
    mostrar(alvo);
  }));
  const mudar = (sel, status, msg) => box.querySelectorAll(sel).forEach((b) => (b.onclick = async () => {
    if (!confirm(msg)) return;
    const id = Number(b.dataset.cancelar || b.dataset.reabrir);
    const { error: e } = await sb.from('cobrancas').update({ status, pago_em: null }).eq('id', id);
    if (e) return falhou(e, 'atualizar a cobrança');
    mostrar(alvo);
  }));
  mudar('[data-cancelar]', 'cancelada', 'Cancelar esta cobrança?');
  mudar('[data-reabrir]', 'aberta', 'Reabrir esta cobrança? Se estava paga, ela sai da receita.');
}

/** Mesmo dia no mês seguinte (ou o último dia, se o mês for mais curto). */
export function proximoMes(iso) {
  const [a, m, d] = iso.split('-').map(Number);
  const ultimo = new Date(Date.UTC(a, m + 1, 0)).getUTCDate();
  const dt = new Date(Date.UTC(a, m, Math.min(d, ultimo)));
  return dt.toISOString().slice(0, 10);
}

function vendas(box, d, r, alvo) {
  const manuais = d.lanc.filter((x) => x.tipo === 'venda');
  box.innerHTML = `
  <section class="card moldura"><div class="faixa">Venda manual</div><div class="corpo">${formLancamento(['venda'], d)}
    <p class="aviso">As cobranças marcadas como pagas entram sozinhas. Use a venda manual para o que foi recebido fora das cobranças.</p></div></section>
  <section class="card moldura"><div class="faixa">Recebido no período · ${reais(r.receita)}</div><div class="corpo">
    ${tabela(['Data', 'Origem', 'Descrição', 'Tipo', 'Valor', ''],
      [...d.recebidos.map((x) => `<tr><td>${dataBR(x.data)}</td><td><span class="selo" style="background:#E47800;color:#1A1A1A">Cobrança</span></td><td>${esc(x.descricao)}</td><td>${esc(x.categoria)}</td><td class="ok" style="text-align:right">${reais(x.valor)}</td><td></td></tr>`),
       ...manuais.map((x) => `<tr><td>${dataBR(x.data)}</td><td><span class="selo" style="background:#5C5650">Manual</span></td><td>${esc(x.descricao)}</td><td>${esc(x.categoria || 'Venda manual')}</td><td class="ok" style="text-align:right">${reais(x.valor)}</td><td><button class="btn mini" data-excluir="${x.id}">Excluir</button></td></tr>`)].join(''),
      'Nenhuma venda no período.')}
  </div></section>`;
  ligarLancamento(box, alvo);
}

async function caixa(box, d, r, alvo) {
  const hoje = hojeISO();
  const [{ data: ped }, { data: lan }, { data: fe }] = await Promise.all([
    sb.from('cobrancas').select('valor').eq('status', 'paga').eq('pago_em', hoje),
    sb.from('lancamentos').select('*').eq('data', hoje).order('criado_em'),
    sb.from('fechamentos').select('*').eq('data', hoje).maybeSingle(),
  ]);
  const s = (t) => (lan || []).filter((x) => x.tipo === t).reduce((a, x) => a + Number(x.valor), 0);
  const pagasHoje = (ped || []).reduce((a, x) => a + Number(x.valor), 0);
  const esperado = pagasHoje + s('venda') + s('entrada') - s('retirada') - s('despesa');
  box.innerHTML = `
  <div class="kpis">${kpi('Cobranças pagas hoje', reais(pagasHoje))}${kpi('Vendas manuais', reais(s('venda')))}${kpi('Entradas', reais(s('entrada')))}${kpi('Saídas', reais(s('retirada') + s('despesa')), 'Retiradas + despesas')}${kpi('Saldo esperado', reais(esperado))}</div>
  <section class="card moldura"><div class="faixa">Movimento de hoje · ${dataBR(hoje)}</div><div class="corpo">
    ${formLancamento(['entrada', 'retirada', 'venda'], d)}
    ${tabela(['Data', 'Tipo', 'Descrição', 'Categoria', 'Valor', ''], (lan || []).map(linhaLanc).join(''), 'Nenhum lançamento hoje.')}
  </div></section>
  <section class="card moldura"><div class="faixa">Fechamento do dia</div><div class="corpo">
    ${fe ? `<p>Caixa fechado: esperado <strong>${reais(fe.esperado)}</strong>, informado <strong>${reais(fe.informado)}</strong>,
      diferença <strong class="${Number(fe.informado) - Number(fe.esperado) === 0 ? 'ok' : 'alerta'}">${reais(Number(fe.informado) - Number(fe.esperado))}</strong>.${fe.observacao ? ` Obs.: ${esc(fe.observacao)}` : ''}</p>
      <button class="btn" id="reabrir">Reabrir o caixa</button>`
    : `<form id="fechar" class="linha" style="align-items:flex-end">
        <label class="campo">Saldo conferido (R$)<input name="informado" inputmode="decimal" required value="${esperado.toFixed(2).replace('.', ',')}"></label>
        <label class="campo" style="flex:2 1 240px">Observação<input name="observacao" maxlength="300"></label>
        <button class="btn principal">Fechar o caixa</button></form>`}
  </div></section>
  <section class="card moldura"><div class="faixa">Fechamentos do período</div><div class="corpo">
    ${tabela(['Data', 'Esperado', 'Informado', 'Diferença', 'Observação'], d.fech.map((f) => { const dif = Number(f.informado) - Number(f.esperado); return `<tr><td>${dataBR(f.data)}</td><td>${reais(f.esperado)}</td><td>${reais(f.informado)}</td><td class="${dif === 0 ? 'ok' : 'alerta'}">${reais(dif)}</td><td>${esc(f.observacao || '')}</td></tr>`; }).join(''), 'Nenhum fechamento no período.')}
  </div></section>`;
  ligarLancamento(box, alvo);
  const fechar = box.querySelector('#fechar');
  if (fechar) aoEnviar(fechar, async (fd) => {
    const informado = numeroBR(fd.get('informado'));
    if (!(informado >= 0)) return aviso('Informe o saldo conferido.', true);
    const { data: { user } } = await sb.auth.getUser();
    const { error } = await sb.from('fechamentos').insert({ data: hoje, esperado: Number(esperado.toFixed(2)), informado, observacao: fd.get('observacao').trim() || null, criado_por: user.id });
    if (error) return falhou(error, 'fechar o caixa');
    aviso('Caixa fechado.');
    mostrar(alvo);
  });
  const reabrir = box.querySelector('#reabrir');
  if (reabrir) reabrir.onclick = async () => {
    if (!confirm('Reabrir o caixa de hoje? O fechamento será apagado.')) return;
    const { error } = await sb.from('fechamentos').delete().eq('data', hoje);
    if (error) return falhou(error, 'reabrir');
    mostrar(alvo);
  };
}

function despesas(box, d, r, alvo) {
  const lista = d.lanc.filter((x) => x.tipo === 'despesa');
  box.innerHTML = `
  <section class="card moldura"><div class="faixa">Nova despesa</div><div class="corpo">${formLancamento(['despesa'], d)}</div></section>
  <section class="card moldura"><div class="faixa">Despesas do período · ${reais(r.despesas)}</div><div class="corpo">
    ${tabela(['Data', 'Tipo', 'Descrição', 'Categoria', 'Valor', ''], lista.map(linhaLanc).join(''), 'Nenhuma despesa no período.')}
  </div></section>`;
  ligarLancamento(box, alvo);
}

function linhasDRE(d, r) {
  const porCat = {};
  d.lanc.filter((x) => x.tipo === 'despesa').forEach((x) => (porCat[x.categoria || 'Outros'] = (porCat[x.categoria || 'Outros'] || 0) + Number(x.valor)));
  return [
    ['(+) Receita de cobranças (projetos e mensalidades)', r.cobrancasPagas],
    ['(+) Receita de vendas manuais', r.vendasMan],
    ['(=) RECEITA BRUTA', r.receita, true],
    ...Object.entries(porCat).sort((a, b) => b[1] - a[1]).map(([c, v]) => [`(−) ${c}`, -v]),
    ['(=) TOTAL DE DESPESAS', -r.despesas, true],
    ['(=) RESULTADO DO PERÍODO', r.lucro, true],
  ];
}

function dre(box, d, r) {
  box.innerHTML = `
  <section class="card moldura"><div class="faixa">DRE · ${dataBR(periodo.de)} a ${dataBR(periodo.ate)}</div><div class="corpo">
    <div class="tabela-caixa"><table><tbody>
    ${linhasDRE(d, r).map(([n, v, forte]) => `<tr style="${forte ? 'background:#F5F1EB;font-weight:700' : ''}"><td>${esc(n)}</td><td class="${v < 0 ? 'ruim' : ''}" style="text-align:right">${reais(v)}</td></tr>`).join('')}
    </tbody></table></div>
    <p class="aviso">Entradas (${reais(r.entradas)}) e retiradas (${reais(r.retiradas)}) movimentam o caixa, mas não são receita nem despesa, por isso ficam fora do DRE.</p>
  </div></section>`;
}

async function exportar(d, r) {
  try {
    aviso('Montando a planilha…');
    const XLSX = await import(SHEETJS);
    const wb = XLSX.utils.book_new();
    const vendasAba = [...d.recebidos.map((x) => ({ Data: x.data, Origem: 'Cobrança', Descrição: x.descricao, Tipo: x.categoria, Valor: x.valor })),
      ...d.lanc.filter((x) => x.tipo === 'venda').map((x) => ({ Data: x.data, Origem: 'Manual', Descrição: x.descricao, Tipo: x.categoria || 'Venda manual', Valor: Number(x.valor) }))];
    XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(vendasAba.length ? vendasAba : [{ Data: '', Origem: '', Descrição: 'Sem vendas', Tipo: '', Valor: 0 }]), 'Vendas');
    XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(d.lanc.map((x) => ({ Data: x.data, Tipo: TIPOS[x.tipo], Descrição: x.descricao, Categoria: x.categoria || '', Valor: Number(x.valor) }))), 'Lançamentos');
    XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(d.fech.map((f) => ({ Data: f.data, Esperado: Number(f.esperado), Informado: Number(f.informado), Diferença: Number(f.informado) - Number(f.esperado), Observação: f.observacao || '' }))), 'Fechamentos');
    XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet([['Linha', 'Valor'], ...linhasDRE(d, r).map(([n, v]) => [n, Number(v.toFixed(2))])]), 'DRE');
    XLSX.writeFile(wb, `bkwebbuilder-financeiro-${periodo.de}-a-${periodo.ate}.xlsx`);
  } catch (e) { aviso('Não foi possível gerar a planilha: ' + e.message, true); }
}

// usado nos testes de mesa
export const _interno = { resumo, linhasDRE, dia, proximoMes };
