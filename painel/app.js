// Roteador e moldura do painel (cabeçalho, menu e rodapé).
import { sb, configurado, estado, pode, esc, carregarPerfil, carregarUI, texto, caminhosVisiveis, AREAS, NIVEIS, chamar, ACESSO } from './nucleo.js';
import * as login from './telas/login.js';
import * as inicio from './telas/inicio.js';
import * as construtor from './telas/construtor.js';
import * as modelos from './telas/modelos.js';
import * as financeiro from './telas/financeiro.js';
import * as administrativo from './telas/administrativo.js';

const TELAS = { inicio, construtor, modelos, financeiro, administrativo };
const raiz = document.getElementById('raiz');

function moldura(rota) {
  const p = estado.perfil;
  const menu = caminhosVisiveis().filter((c) => ACESSO[c.destino])
    .map((c) => `<a href="#/${c.destino}" class="${c.destino === rota ? 'ativo' : ''}" ${c.destino === rota ? 'aria-current="page"' : ''}>${esc(c.titulo)}</a>`).join('');
  raiz.innerHTML = `
  <div class="app">
    <header class="topo">
      <a href="#/inicio" class="marca"><img src="img/bkw-icone.svg" alt="">BK <b>WEBBUILDER</b></a>
      <nav class="nav" aria-label="Áreas">${menu}</nav>
      <div class="usuario"><span>${esc(p.nome)} · <strong>${esc(NIVEIS[p.nivel])}</strong></span><a href="#/sair">Sair</a></div>
    </header>
    <main class="conteudo" id="tela" tabindex="-1"></main>
    <footer class="rodape"><span>${esc(texto('rodape', 'BK WebBuilder · o Construtor da BK Serviços & Sistemas'))}</span><span>Painel</span></footer>
  </div>`;
  return document.getElementById('tela');
}

function semConfiguracao() {
  raiz.innerHTML = `
  <div class="login"><main>
    <img src="img/bkw-assinatura-clara.svg" alt="BK WebBuilder" style="width:100%;max-width:340px">
    <h1 style="font-size:22px;text-align:center">Falta ligar o banco</h1>
    <p class="aviso" style="text-align:center">O painel ainda não sabe qual projeto do Supabase usar. Preencha <code>SUPABASE_URL</code> e <code>SUPABASE_CHAVE_PUBLICA</code> em <code>site/painel/config.js</code> (passo a passo na seção Configuração do README).</p>
    <a class="btn" href="../">← Voltar ao site</a>
  </main></div>`;
}

async function navegar() {
  if (!configurado) return semConfiguracao();
  const rota = (location.hash.replace(/^#\/?/, '') || 'inicio').split('?')[0];
  if (rota === 'sair') {
    await sb.auth.signOut();
    estado.perfil = null;
    location.hash = '#/login';
    return;
  }
  if (!estado.perfil) await carregarPerfil();
  if (!estado.perfil) {
    await carregarUI();
    return login.mostrar(raiz, rota === 'instalar' ? 'instalar' : 'login', iniciarSessao);
  }
  if (!estado.caminhos.length) await carregarUI();
  const destino = TELAS[rota] ? rota : 'inicio';
  if (destino !== 'inicio' && !pode(destino)) {
    location.hash = '#/inicio';
    return;
  }
  if (window.bkwEditorSujo && !confirm('Há alterações que não foram salvas. Sair mesmo assim?')) return;
  window.bkwEditorSujo = false;
  const alvo = moldura(destino);
  document.title = `BK WebBuilder · ${destino === 'inicio' ? 'Início' : AREAS[destino]}`;
  try {
    await TELAS[destino].mostrar(alvo, { recarregarUI: async () => { await carregarUI(); navegar(); } });
  } catch (e) {
    console.error(e);
    alvo.innerHTML = '<div class="card"><div class="vazio">Algo deu errado ao abrir esta área. Recarregue a página.</div></div>';
  }
}

async function iniciarSessao() {
  await carregarPerfil();
  if (!estado.perfil) {
    await sb.auth.signOut();
    throw new Error('Seu acesso não está liberado. Fale com a administração.');
  }
  chamar('admin', { acao: 'registrar_acesso' }).catch(() => {});
  await carregarUI();
  location.hash = '#/inicio';
  navegar();
}

if (configurado) {
  sb.auth.onAuthStateChange((evento) => {
    if (evento === 'SIGNED_OUT') { estado.perfil = null; estado.caminhos = []; }
  });
}
addEventListener('beforeunload', (e) => { if (window.bkwEditorSujo) { e.preventDefault(); e.returnValue = ''; } });
window.addEventListener('hashchange', navegar);
navegar();
