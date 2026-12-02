// Tela inicial: botões (caminhos) definidos em Construtor → Design do painel, filtrados pelo nível do usuário.
import { esc, texto, caminhosVisiveis, ACESSO } from '../nucleo.js';
import { bloco } from '../icones.js';

export function cartao(c, comoLink = true) {
  const externo = !ACESSO[c.destino];
  const href = externo ? (/^https:\/\//i.test(c.destino) ? c.destino : '#/inicio') : `#/${c.destino}`;
  const corpo = `${bloco(c.icone, c.cor)}<h2>${esc(c.titulo)}</h2><p>${esc(c.descricao || '')}</p>`;
  const estilo = `style="border-top-color:${/^#[0-9a-f]{6}$/i.test(c.cor) ? c.cor : '#E47800'}"`;
  if (!comoLink) return `<div class="bloco-card" ${estilo}>${corpo}</div>`;
  return `<a class="bloco-card" ${estilo} href="${esc(href)}" ${externo ? 'target="_blank" rel="noopener"' : ''}>${corpo}</a>`;
}

export function mostrar(alvo) {
  const caminhos = caminhosVisiveis();
  alvo.innerHTML = `
    <div style="display:flex;flex-direction:column;gap:6px;padding-top:8px">
      <h1 class="titulo-pagina" style="font-size:38px">${esc(texto('inicio_titulo', 'O que a gente vai construir hoje?'))}</h1>
      <p class="sub" style="font-size:17px;margin:0">${esc(texto('inicio_subtitulo', 'Escolha por onde começar.'))}</p>
    </div>
    ${caminhos.length ? `<div class="blocos">${caminhos.map((c) => cartao(c)).join('')}</div>`
      : '<div class="card"><div class="vazio">Nenhuma área liberada para o seu nível. Fale com a administração.</div></div>'}`;
}
