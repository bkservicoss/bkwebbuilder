// Núcleo do painel: Supabase, sessão, permissões, utilidades e chamadas às Edge Functions.
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';
import { SUPABASE_URL, SUPABASE_CHAVE_PUBLICA, AREA } from './config.js';

export const configurado = !!(SUPABASE_URL && SUPABASE_CHAVE_PUBLICA);
export const sb = configurado
  ? createClient(SUPABASE_URL, SUPABASE_CHAVE_PUBLICA, { db: { schema: AREA }, auth: { persistSession: true, autoRefreshToken: true, storageKey: 'bkw-sessao' } })
  : null;

export const estado = { perfil: null, textos: {}, caminhos: [] };

// Permissões fixas das áreas do sistema (as mesmas das políticas RLS no banco).
export const ACESSO = {
  construtor: ['administrador', 'desenvolvedor'],
  modelos: ['administrador', 'desenvolvedor', 'modelista'],
  financeiro: ['administrador', 'financeiro'],
  administrativo: ['administrador', 'vendedor'],
};
export const AREAS = { construtor: 'Construtor', modelos: 'Modelos', financeiro: 'Financeiro', administrativo: 'Administrativo' };
export const NIVEIS = { administrador: 'Administrador', desenvolvedor: 'Desenvolvedor', modelista: 'Modelista', financeiro: 'Financeiro', vendedor: 'Vendedor' };
export const COR_NIVEL = { administrador: '#1A1A1A', desenvolvedor: '#E47800', modelista: '#A85400', financeiro: '#4F7C8A', vendedor: '#2F6B45' };

export const pode = (area) => !!estado.perfil && (ACESSO[area] || []).includes(estado.perfil.nivel);
export const ehNivel = (...niveis) => !!estado.perfil && niveis.includes(estado.perfil.nivel);

// Login único da BK Serviços & Sistemas: o mesmo usuário e senha em todas as equipes de que a pessoa participa.
export const loginParaEmail = (login) => `${String(login).trim().toLowerCase()}@usuarios.bkservicoss.app`;

export function esc(v) {
  return String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

export const reais = (v) => Number(v || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
export const dataBR = (d) => (d ? new Date(d.length === 10 ? d + 'T12:00:00' : d).toLocaleDateString('pt-BR') : '—');
export const hojeISO = () => new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10);
export const numeroBR = (t) => Number(String(t ?? '').replace(/\s|R\$/g, '').replace(/\.(?=\d{3}(\D|$))/g, '').replace(',', '.'));
export const slugificar = (t) => String(t || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')
  .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 50);

let timerMsg;
export function aviso(texto, erro = false) {
  document.querySelector('.msg')?.remove();
  const el = document.createElement('div');
  el.className = 'msg' + (erro ? ' erro' : '');
  el.setAttribute('role', erro ? 'alert' : 'status');
  el.textContent = texto;
  document.body.appendChild(el);
  clearTimeout(timerMsg);
  timerMsg = setTimeout(() => el.remove(), erro ? 7000 : 3500);
}

/** Chama uma Edge Function (admin ou orcamento) e devolve os dados, ou lança erro com a mensagem em português. */
export async function chamar(funcao, corpo) {
  const { data, error } = await sb.functions.invoke(`${AREA}-${funcao}`, { body: corpo });
  if (error) {
    let msg = 'Não foi possível concluir. Tente de novo.';
    try { const j = await error.context.json(); if (j?.erro) msg = j.erro; } catch { /* sem corpo */ }
    const e = new Error(msg);
    e.status = error.context?.status;
    throw e;
  }
  return data;
}

/** Erros do banco em português simples. */
export function falhou(error, contexto = 'salvar') {
  console.error(error);
  aviso(`Não foi possível ${contexto}: ${error?.message || error}`, true);
}

export async function carregarPerfil() {
  const { data: { session } } = await sb.auth.getSession();
  if (!session) { estado.perfil = null; return null; }
  const { data } = await sb.from('perfis').select('*').eq('user_id', session.user.id).maybeSingle();
  estado.perfil = data && data.ativo ? data : null;
  return estado.perfil;
}

export async function carregarUI() {
  const { data } = await sb.from('textos_ui').select('chave, valor');
  estado.textos = Object.fromEntries((data || []).map((r) => [r.chave, r.valor]));
  if (estado.perfil) {
    const { data: c } = await sb.from('caminhos').select('*').order('ordem');
    estado.caminhos = c || [];
  }
}

export const texto = (chave, padrao = '') => estado.textos[chave] || padrao;

/** Caminhos (botões da tela inicial) que o usuário atual pode ver. */
export function caminhosVisiveis() {
  const nivel = estado.perfil?.nivel;
  return estado.caminhos.filter((c) => c.ativo && (ACESSO[c.destino] ? ACESSO[c.destino].includes(nivel) : (c.niveis || []).includes(nivel)));
}

/** Liga um formulário: impede o envio padrão e trava os botões enquanto trabalha. */
export function aoEnviar(form, fn) {
  form.addEventListener('submit', async (ev) => {
    ev.preventDefault();
    const botoes = form.querySelectorAll('button');
    botoes.forEach((b) => (b.disabled = true));
    try { await fn(new FormData(form)); } finally { botoes.forEach((b) => (b.disabled = false)); }
  });
}

export const usuarioId = async () => (await sb.auth.getUser()).data.user?.id;
