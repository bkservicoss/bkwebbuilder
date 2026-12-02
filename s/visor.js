// Visualizador dos sites da BK WebBuilder.
//   ?site=slug          site publicado de um cliente (leitura pública)
//   ?modelo=id          modelo (público se estiver na vitrine; senão, só com login no painel)
//   ?rascunho=id        rascunho de um projeto (só com login no painel)
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';
import { SUPABASE_URL, SUPABASE_CHAVE_PUBLICA, AREA } from '../painel/config.js';
import { limparHTML, limparCSS } from '../sanitizar.js';
import { ativar, urlFontes } from './runtime.js';

const q = new URLSearchParams(location.search);
const $ = (s) => document.querySelector(s);

function mensagem(txt) {
  $('#wb-carregando').innerHTML = `<div><img src="../img/bkw-icone.svg" alt="">${txt}<br><a href="../" style="color:#A85400">BK WebBuilder</a></div>`;
}

async function buscar(sb) {
  if (q.get('site')) {
    const { data } = await sb.from('projetos_publicados').select('html, css, config').eq('slug', q.get('site')).maybeSingle();
    return data && { ...data, previa: false };
  }
  if (q.get('modelo')) {
    const { data } = await sb.from('modelos').select('nome, html, css, fontes').eq('id', Number(q.get('modelo'))).maybeSingle();
    return data && { html: data.html, css: data.css, config: { titulo: `Modelo ${data.nome}`, fontes: data.fontes }, previa: `Prévia do modelo “${data.nome}” · BK WebBuilder` };
  }
  if (q.get('rascunho')) {
    const { data } = await sb.from('projetos').select('nome, html, css, config').eq('id', Number(q.get('rascunho'))).maybeSingle();
    return data && { html: data.html, css: data.css, config: data.config, previa: `Rascunho de “${data.nome}” · ainda não publicado` };
  }
  return null;
}

async function iniciar() {
  if (!SUPABASE_URL || !SUPABASE_CHAVE_PUBLICA) return mensagem('O banco da BK WebBuilder ainda não foi configurado.');
  const sb = createClient(SUPABASE_URL, SUPABASE_CHAVE_PUBLICA, { db: { schema: AREA }, auth: { persistSession: true, storageKey: 'bkw-sessao' } });
  let s;
  try { s = await buscar(sb); } catch (e) { console.error(e); }
  if (!s) return mensagem('Site não encontrado ou fora do ar.');
  const c = s.config || {};
  document.title = c.titulo || 'Site';
  if (c.descricao) document.querySelector('meta[name="description"]').setAttribute('content', c.descricao);
  const fontes = urlFontes(c.fontes);
  if (fontes) document.head.appendChild(Object.assign(document.createElement('link'), { rel: 'stylesheet', href: fontes }));
  $('#css-site').textContent = limparCSS(s.css);
  $('#wb-site').innerHTML = (s.previa ? `<div class="wb-faixa-previa">${s.previa.replace(/[<>&]/g, '')}</div>` : '') + limparHTML(s.html);
  $('#wb-carregando').remove();
  ativar(document, c);
  if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
}

iniciar();
