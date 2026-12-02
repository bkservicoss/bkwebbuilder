// Modelos do pseudônimo Alicia Di Martino: landings de lançamento de jogos e aplicativos.
// Estilo de referência: página de lançamento de jogo mobile (tela de carregamento, herói com artes em rotação,
// botões das lojas, vídeo, história com personagens, notícias datadas, ficha do app, redes e rodapé com selos).
// Tudo original: marca de exemplo fictícia ("Rota Estelar"), artes desenhadas em CSS, nenhum nome, personagem,
// arte ou selo de outra empresa. Textos entre colchetes são para o cliente trocar.

const HTML = `
<div class="ad-carregando" aria-hidden="true"><span>CARREGANDO…</span></div>

<header class="ad-topo">
  <a href="#inicio" class="ad-logo"><span class="ad-logo-icone">RE</span><span>ROTA <b>ESTELAR</b></span></a>
  <nav class="ad-menu" aria-label="Seções">
    <a href="#noticias">Notícias</a><a href="#mundo">Mundo</a><a href="#personagens">Personagens</a><a href="#sistema">Sistema</a><a href="#videos">Vídeos</a>
  </nav>
  <div class="ad-topo-dir">
    <a class="ad-social" href="#redes" aria-label="Comunidade no Discord">DC</a>
    <a class="ad-social" href="#redes" aria-label="Perfil no X">X</a>
    <span class="ad-idioma"><b>PT</b> / EN</span>
  </div>
</header>

<section class="ad-heroi" id="inicio">
  <div class="ad-slides" aria-hidden="true">
    <div class="ad-slide s1"><i class="ad-planeta"></i><i class="ad-anel"></i></div>
    <div class="ad-slide s2"><i class="ad-planeta"></i><i class="ad-anel"></i></div>
    <div class="ad-slide s3"><i class="ad-planeta"></i><i class="ad-anel"></i></div>
    <div class="ad-estrelas"></div>
  </div>
  <div class="ad-heroi-txt">
    <p class="ad-chapeu">[Gênero do jogo] · disponível para celular</p>
    <h1>ROTA <span>ESTELAR</span></h1>
    <p class="ad-lead">[Uma frase de impacto que resume a aventura: quem você é, para onde vai e o que está em jogo.]</p>
    <a href="#baixar" class="ad-btn">Jogue agora</a>
  </div>
  <div class="ad-pontos" aria-hidden="true"><i></i><i></i><i></i></div>
</section>

<section class="ad-baixar" id="baixar">
  <h2 class="ad-titulo-faixa">Disponível agora!</h2>
  <div class="ad-lojas">
    <a class="ad-loja" href="#">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M16.4 12.6c0-2.2 1.8-3.3 1.9-3.4-1-1.5-2.6-1.7-3.2-1.7-1.4-.1-2.6.8-3.3.8-.7 0-1.7-.8-2.9-.8-1.5 0-2.9.9-3.6 2.2-1.6 2.7-.4 6.7 1.1 8.9.7 1.1 1.6 2.3 2.8 2.2 1.1 0 1.5-.7 2.9-.7s1.7.7 2.9.7c1.2 0 2-1.1 2.7-2.2.9-1.2 1.2-2.4 1.2-2.5 0 0-2.4-.9-2.5-3.5zM14.2 6c.6-.7 1-1.8.9-2.8-.9 0-2 .6-2.6 1.3-.6.6-1.1 1.7-.9 2.7 1 .1 2-.5 2.6-1.2z"/></svg>
      <span><small>Baixe na</small>App Store</span></a>
    <a class="ad-loja" href="#">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M4 3.5v17a1 1 0 0 0 1.5.9l14.6-8.5a1 1 0 0 0 0-1.8L5.5 2.6A1 1 0 0 0 4 3.5z"/></svg>
      <span><small>Disponível no</small>Google Play</span></a>
  </div>
  <p class="ad-nota">[Troque os links pelos endereços oficiais do app nas lojas.]</p>
</section>

<section class="ad-secao ad-video" id="videos">
  <div class="ad-dentro">
    <h2 class="ad-titulo">Então, boa viagem!</h2>
    <a class="ad-thumb revelar" href="https://www.youtube.com/" target="_blank" rel="noopener" aria-label="Assistir ao trailer">
      <span class="ad-play" aria-hidden="true"></span><span class="ad-thumb-txt">TRAILER OFICIAL</span>
    </a>
    <p class="ad-nota">[Troque o link pelo vídeo do trailer no YouTube.]</p>
  </div>
</section>

<section class="ad-secao ad-mundo" id="mundo">
  <div class="ad-dentro">
    <p class="ad-frase revelar">[Uma frase forte sobre o mundo do jogo.]</p>
    <p class="ad-texto revelar d1">[Dois ou três parágrafos curtos apresentando a história: o cenário, o conflito e o convite ao jogador. Escreva como um narrador, criando curiosidade sem contar tudo.]</p>
    <div class="ad-personagens" id="personagens">
      <article class="ad-pers revelar"><div class="ad-retrato p1"><span>A</span></div><h3>[Personagem 1]</h3><p>[Papel na história em uma linha.]</p></article>
      <article class="ad-pers revelar d1"><div class="ad-retrato p2"><span>B</span></div><h3>[Personagem 2]</h3><p>[Papel na história em uma linha.]</p></article>
      <article class="ad-pers revelar d2"><div class="ad-retrato p3"><span>C</span></div><h3>[Personagem 3]</h3><p>[Papel na história em uma linha.]</p></article>
    </div>
  </div>
</section>

<section class="ad-secao ad-sistema" id="sistema">
  <div class="ad-dentro">
    <h2 class="ad-titulo">Sistema de jogo</h2>
    <div class="ad-recursos">
      <article class="revelar"><b>01</b><h3>[Recurso 1]</h3><p>[Como funciona, em uma frase.]</p></article>
      <article class="revelar d1"><b>02</b><h3>[Recurso 2]</h3><p>[Como funciona, em uma frase.]</p></article>
      <article class="revelar d2"><b>03</b><h3>[Recurso 3]</h3><p>[Como funciona, em uma frase.]</p></article>
    </div>
  </div>
</section>

<section class="ad-secao ad-noticias" id="noticias">
  <div class="ad-dentro">
    <h2 class="ad-titulo">Notícias</h2>
    <ul class="ad-lista">
      <li><time>[00.00.0000]</time><span class="ad-tag">Aviso</span><a href="#">[Título da notícia mais recente]</a></li>
      <li><time>[00.00.0000]</time><span class="ad-tag ev">Evento</span><a href="#">[Título de um evento ou campanha]</a></li>
      <li><time>[00.00.0000]</time><span class="ad-tag">Atualização</span><a href="#">[Título de uma atualização do app]</a></li>
    </ul>
    <a class="ad-mais" href="#">VER MAIS</a>
  </div>
</section>

<section class="ad-secao ad-ficha">
  <div class="ad-dentro ad-ficha-in">
    <div class="ad-icone-app" aria-hidden="true">RE</div>
    <dl>
      <div><dt>Título</dt><dd>Rota Estelar</dd></div>
      <div><dt>Gênero</dt><dd>[Gênero]</dd></div>
      <div><dt>Preço</dt><dd>[Gratuito com compras no app]</dd></div>
      <div><dt>Plataformas</dt><dd>iOS / Android</dd></div>
      <div><dt>Classificação</dt><dd>[Classificação indicativa]</dd></div>
    </dl>
  </div>
</section>

<section class="ad-secao ad-redes" id="redes">
  <div class="ad-dentro">
    <h2 class="ad-titulo">Redes oficiais</h2>
    <div class="ad-botoes">
      <a class="ad-rede" href="#">X</a><a class="ad-rede" href="#">Facebook</a><a class="ad-rede" href="#">Instagram</a><a class="ad-rede" href="#">Discord</a>
    </div>
    <h2 class="ad-titulo pequeno">Conheça também</h2>
    <div class="ad-botoes">
      <a class="ad-relacionado" href="#">[Produto relacionado 1]</a><a class="ad-relacionado" href="#">[Produto relacionado 2]</a>
    </div>
  </div>
</section>

<footer class="ad-rodape">
  <nav aria-label="Rodapé"><a href="#">Política de privacidade</a><a href="#">Termos de uso</a><a href="#">Contato</a><a href="#">Ajuda</a></nav>
  <p class="ad-aviso">[Aviso legal: marcas e direitos do jogo, regras de compras no app e requisitos do aparelho.]</p>
  <div class="ad-selos"><span>[Selo do estúdio]</span><span>[Selo da publicadora]</span><span>[Selo parceiro]</span></div>
  <p class="ad-copy">© <span data-ano>2026</span> [Nome do estúdio]. Todos os direitos reservados.</p>
</footer>
`;

const CSS = `
:root { --ad-azul: #007AFF; --ad-ciano: #3FE0FF; --ad-noite: #050B1F; --ad-noite2: #0B1740; --ad-lilas: #8B5CFF; --ad-branco: #FFFFFF; --ad-cinza: #A9B6D8; --ad-tit: "Exo 2", "Inter", sans-serif; }
body { background: var(--ad-noite); color: var(--ad-branco); font-family: Inter, system-ui, sans-serif; }
h1, h2, h3 { font-family: var(--ad-tit); margin: 0; letter-spacing: .02em; }
p { margin: 0; }
.ad-dentro { max-width: 1080px; margin: 0 auto; }
.ad-secao { padding: clamp(60px, 8vw, 110px) max(5vw, 18px); position: relative; }
.ad-titulo { font-size: clamp(28px, 4vw, 44px); font-style: italic; font-weight: 800; text-transform: uppercase; text-align: center; margin-bottom: 34px; }
.ad-titulo::after { content: ""; display: block; width: 64px; height: 4px; margin: 14px auto 0; background: linear-gradient(90deg, var(--ad-azul), var(--ad-ciano)); border-radius: 4px; }
.ad-titulo.pequeno { font-size: 22px; margin: 50px 0 22px; }
.ad-nota { text-align: center; font-size: 13px; color: var(--ad-cinza); margin-top: 14px; }
.ad-btn { display: inline-flex; align-items: center; justify-content: center; min-height: 54px; padding: 0 34px; border-radius: 999px; background: linear-gradient(90deg, var(--ad-azul), var(--ad-ciano)); color: var(--ad-noite); font: italic 800 18px var(--ad-tit); text-transform: uppercase; text-decoration: none; box-shadow: 0 0 30px rgba(0, 122, 255, .55); transition: transform .2s, box-shadow .2s; }
.ad-btn:hover { transform: translateY(-2px); box-shadow: 0 0 44px rgba(63, 224, 255, .7); }

/* carregamento (some sozinho) */
.ad-carregando { position: fixed; inset: 0; z-index: 9000; display: grid; place-items: center; background: var(--ad-noite); pointer-events: none; animation: ad-some .5s ease 1.1s forwards; }
.ad-carregando span { font: italic 800 18px var(--ad-tit); letter-spacing: .3em; color: var(--ad-ciano); animation: ad-pisca 1s ease-in-out infinite; }
@keyframes ad-some { to { opacity: 0; visibility: hidden; } }
@keyframes ad-pisca { 50% { opacity: .35; } }

/* topo */
.ad-topo { position: sticky; top: 0; z-index: 50; display: flex; align-items: center; gap: 24px; padding: 12px max(4vw, 16px); background: rgba(5, 11, 31, .85); backdrop-filter: blur(10px); border-bottom: 1px solid rgba(63, 224, 255, .2); }
.ad-logo { display: flex; align-items: center; gap: 10px; text-decoration: none; color: var(--ad-branco); font: italic 800 20px var(--ad-tit); letter-spacing: .06em; }
.ad-logo b { color: var(--ad-ciano); }
.ad-logo-icone, .ad-icone-app { display: grid; place-items: center; width: 40px; height: 40px; border-radius: 12px; background: linear-gradient(135deg, var(--ad-azul), var(--ad-lilas)); font: italic 800 15px var(--ad-tit); color: #fff; }
.ad-menu { display: flex; gap: 26px; margin-left: auto; }
.ad-menu a { color: var(--ad-cinza); text-decoration: none; font: 700 14px var(--ad-tit); letter-spacing: .12em; text-transform: uppercase; }
.ad-menu a:hover { color: var(--ad-ciano); }
.ad-topo-dir { display: flex; align-items: center; gap: 10px; }
.ad-social { width: 34px; height: 34px; border-radius: 50%; display: grid; place-items: center; border: 1px solid rgba(255, 255, 255, .35); color: #fff; text-decoration: none; font: 800 11px var(--ad-tit); }
.ad-social:hover { border-color: var(--ad-ciano); color: var(--ad-ciano); }
.ad-idioma { font-size: 13px; color: var(--ad-cinza); margin-left: 6px; white-space: nowrap; }
.ad-idioma b { color: #fff; }

/* herói com artes em rotação */
.ad-heroi { position: relative; min-height: min(92vh, 820px); display: grid; place-items: center; text-align: center; overflow: hidden; padding: 80px 18px; }
.ad-slides { position: absolute; inset: 0; }
.ad-slide { position: absolute; inset: 0; opacity: 0; animation: ad-gira 15s infinite; }
.ad-slide.s1 { background: radial-gradient(ellipse at 30% 40%, #1A3FA8 0%, transparent 60%), radial-gradient(ellipse at 80% 70%, #5B2BB8 0%, transparent 55%), var(--ad-noite); }
.ad-slide.s2 { background: radial-gradient(ellipse at 70% 30%, #0063D1 0%, transparent 60%), radial-gradient(ellipse at 20% 80%, #00A3C4 0%, transparent 55%), var(--ad-noite); animation-delay: 5s; }
.ad-slide.s3 { background: radial-gradient(ellipse at 50% 20%, #6A2BD1 0%, transparent 60%), radial-gradient(ellipse at 60% 90%, #003C9E 0%, transparent 55%), var(--ad-noite); animation-delay: 10s; }
@keyframes ad-gira { 0% { opacity: 0; transform: scale(1.06); } 6% { opacity: 1; } 33% { opacity: 1; } 40% { opacity: 0; transform: scale(1); } 100% { opacity: 0; } }
.ad-planeta { position: absolute; width: 38vmin; height: 38vmin; border-radius: 50%; right: 8%; top: 14%; background: radial-gradient(circle at 35% 30%, #9FE8FF, #2C6BFF 45%, #12124A 80%); box-shadow: 0 0 80px rgba(63, 224, 255, .45); }
.s2 .ad-planeta { left: 6%; right: auto; top: 50%; width: 30vmin; height: 30vmin; background: radial-gradient(circle at 35% 30%, #FFE9A8, #FF7A3C 45%, #4A1240 80%); box-shadow: 0 0 80px rgba(255, 122, 60, .4); }
.s3 .ad-planeta { right: 30%; top: 8%; width: 24vmin; height: 24vmin; background: radial-gradient(circle at 35% 30%, #F3C6FF, #8B5CFF 45%, #1B0F4A 80%); box-shadow: 0 0 80px rgba(139, 92, 255, .5); }
.ad-anel { position: absolute; width: 60vmin; height: 14vmin; right: -2%; top: 26%; border: 2px solid rgba(63, 224, 255, .5); border-radius: 50%; transform: rotate(-18deg); }
.s2 .ad-anel { left: -6%; right: auto; top: 58%; transform: rotate(12deg); border-color: rgba(255, 180, 120, .45); }
.s3 .ad-anel { right: 20%; top: 14%; width: 42vmin; transform: rotate(-8deg); border-color: rgba(200, 160, 255, .5); }
.ad-estrelas { position: absolute; inset: 0; background-image: radial-gradient(1px 1px at 10% 20%, #fff, transparent), radial-gradient(1px 1px at 30% 70%, #fff, transparent), radial-gradient(2px 2px at 60% 30%, #9FE8FF, transparent), radial-gradient(1px 1px at 80% 80%, #fff, transparent), radial-gradient(1px 1px at 90% 10%, #fff, transparent), radial-gradient(2px 2px at 45% 85%, #fff, transparent); background-size: 300px 300px; opacity: .8; }
.ad-heroi-txt { position: relative; z-index: 2; display: flex; flex-direction: column; align-items: center; gap: 18px; }
.ad-chapeu { font: 700 14px var(--ad-tit); letter-spacing: .2em; text-transform: uppercase; color: var(--ad-ciano); }
.ad-heroi h1 { font-size: clamp(54px, 11vw, 140px); font-style: italic; font-weight: 900; line-height: .9; text-shadow: 0 0 40px rgba(0, 122, 255, .7); }
.ad-heroi h1 span { background: linear-gradient(90deg, var(--ad-ciano), #fff, var(--ad-azul)); -webkit-background-clip: text; background-clip: text; color: transparent; }
.ad-lead { max-width: 36em; font-size: 19px; color: #DDE6FF; }
.ad-pontos { position: absolute; bottom: 26px; left: 50%; transform: translateX(-50%); display: flex; gap: 10px; z-index: 2; }
.ad-pontos i { width: 34px; height: 4px; border-radius: 4px; background: rgba(255, 255, 255, .3); position: relative; overflow: hidden; }
.ad-pontos i::after { content: ""; position: absolute; inset: 0; background: var(--ad-ciano); transform: scaleX(0); transform-origin: left; animation: ad-ponto 15s infinite; }
.ad-pontos i:nth-child(2)::after { animation-delay: 5s; } .ad-pontos i:nth-child(3)::after { animation-delay: 10s; }
@keyframes ad-ponto { 0% { transform: scaleX(0); } 33% { transform: scaleX(1); opacity: 1; } 34%, 100% { opacity: 0; } }

/* baixar */
.ad-baixar { padding: 54px max(5vw, 18px); background: linear-gradient(90deg, #0040C8, var(--ad-azul) 50%, #0040C8); text-align: center; }
.ad-titulo-faixa { font: italic 900 clamp(26px, 4vw, 40px) var(--ad-tit); text-transform: uppercase; margin-bottom: 22px; }
.ad-lojas { display: flex; gap: 16px; justify-content: center; flex-wrap: wrap; }
.ad-loja { display: inline-flex; align-items: center; gap: 12px; min-width: 210px; padding: 10px 22px; border-radius: 14px; background: #000; color: #fff; text-decoration: none; border: 1px solid rgba(255, 255, 255, .4); text-align: left; transition: transform .2s; }
.ad-loja:hover { transform: translateY(-3px); }
.ad-loja svg { width: 30px; height: 30px; }
.ad-loja span { display: flex; flex-direction: column; font: 700 20px var(--ad-tit); line-height: 1.1; }
.ad-loja small { font: 500 11px Inter, sans-serif; color: #cfd6ea; }
.ad-baixar .ad-nota { color: #DDE6FF; }

/* vídeo */
.ad-thumb { position: relative; display: grid; place-items: center; aspect-ratio: 16 / 9; max-width: 900px; margin: 0 auto; border-radius: 22px; overflow: hidden; text-decoration: none; background: radial-gradient(ellipse at 30% 30%, #2453D6, transparent 60%), radial-gradient(ellipse at 80% 80%, #6A2BD1, transparent 60%), var(--ad-noite2); border: 1px solid rgba(63, 224, 255, .35); box-shadow: 0 30px 80px -30px rgba(0, 122, 255, .6); }
.ad-play { width: 92px; height: 92px; border-radius: 50%; background: rgba(255, 255, 255, .95); position: relative; box-shadow: 0 0 0 14px rgba(255, 255, 255, .15); transition: transform .2s; }
.ad-play::after { content: ""; position: absolute; left: 36px; top: 28px; border-left: 28px solid var(--ad-azul); border-top: 18px solid transparent; border-bottom: 18px solid transparent; }
.ad-thumb:hover .ad-play { transform: scale(1.08); }
.ad-thumb-txt { position: absolute; bottom: 20px; left: 24px; font: italic 800 16px var(--ad-tit); letter-spacing: .2em; color: #fff; }

/* mundo e personagens */
.ad-mundo { background: linear-gradient(180deg, var(--ad-noite), var(--ad-noite2)); text-align: center; }
.ad-frase { font: italic 900 clamp(26px, 4vw, 46px)/1.15 var(--ad-tit); max-width: 18em; margin: 0 auto 22px; }
.ad-texto { max-width: 42em; margin: 0 auto; font-size: 18px; line-height: 1.8; color: #DDE6FF; }
.ad-personagens { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 22px; margin-top: 60px; }
.ad-pers { background: rgba(255, 255, 255, .04); border: 1px solid rgba(63, 224, 255, .2); border-radius: 22px; padding: 26px 20px; display: flex; flex-direction: column; align-items: center; gap: 10px; transition: transform .25s, border-color .25s; }
.ad-pers:hover { transform: translateY(-6px); border-color: var(--ad-ciano); }
.ad-retrato { width: 150px; height: 150px; border-radius: 50%; display: grid; place-items: center; font: italic 900 56px var(--ad-tit); color: rgba(255, 255, 255, .9); }
.ad-retrato.p1 { background: radial-gradient(circle at 35% 30%, #9FE8FF, #2C6BFF 60%, #12124A); }
.ad-retrato.p2 { background: radial-gradient(circle at 35% 30%, #FFE9A8, #FF7A3C 60%, #4A1240); }
.ad-retrato.p3 { background: radial-gradient(circle at 35% 30%, #F3C6FF, #8B5CFF 60%, #1B0F4A); }
.ad-pers h3 { font-size: 22px; font-style: italic; }
.ad-pers p { color: var(--ad-cinza); font-size: 15px; }

/* sistema */
.ad-recursos { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 20px; }
.ad-recursos article { padding: 26px 22px; border-radius: 18px; background: linear-gradient(160deg, rgba(0, 122, 255, .18), rgba(139, 92, 255, .1)); border: 1px solid rgba(63, 224, 255, .25); }
.ad-recursos b { font: italic 900 40px var(--ad-tit); color: var(--ad-ciano); }
.ad-recursos h3 { font-size: 21px; margin: 6px 0; }
.ad-recursos p { color: var(--ad-cinza); }

/* notícias */
.ad-noticias { background: #F2F6FF; color: #0B1740; }
.ad-noticias .ad-titulo { color: #0B1740; }
.ad-lista { list-style: none; margin: 0; padding: 0; max-width: 860px; margin: 0 auto; }
.ad-lista li { display: flex; align-items: center; gap: 16px; padding: 18px 6px; border-bottom: 1px solid #D5DEF2; flex-wrap: wrap; }
.ad-lista time { font: 700 15px var(--ad-tit); color: #5B6B94; min-width: 100px; }
.ad-tag { font: 700 12px Inter, sans-serif; padding: 4px 12px; border-radius: 999px; background: var(--ad-azul); color: #fff; }
.ad-tag.ev { background: var(--ad-lilas); }
.ad-lista a { color: #0B1740; text-decoration: none; font-weight: 600; flex: 1; min-width: 200px; }
.ad-lista a:hover { color: var(--ad-azul); }
.ad-mais { display: table; margin: 30px auto 0; padding: 12px 40px; border: 2px solid #0B1740; border-radius: 999px; color: #0B1740; text-decoration: none; font: italic 800 15px var(--ad-tit); letter-spacing: .15em; }
.ad-mais:hover { background: #0B1740; color: #fff; }

/* ficha */
.ad-ficha { background: var(--ad-noite2); }
.ad-ficha-in { display: flex; gap: 34px; align-items: center; justify-content: center; flex-wrap: wrap; }
.ad-icone-app { width: 132px; height: 132px; border-radius: 30px; font-size: 44px; box-shadow: 0 20px 50px -20px rgba(0, 122, 255, .8); }
.ad-ficha dl { margin: 0; display: grid; gap: 0; min-width: min(100%, 460px); }
.ad-ficha dl div { display: grid; grid-template-columns: 150px 1fr; padding: 12px 0; border-bottom: 1px solid rgba(255, 255, 255, .12); }
.ad-ficha dt { color: var(--ad-ciano); font: 700 14px var(--ad-tit); letter-spacing: .1em; text-transform: uppercase; }
.ad-ficha dd { margin: 0; }

/* redes */
.ad-redes { text-align: center; }
.ad-botoes { display: flex; gap: 12px; justify-content: center; flex-wrap: wrap; }
.ad-rede { min-width: 150px; padding: 14px 22px; border-radius: 14px; background: rgba(255, 255, 255, .06); border: 1px solid rgba(255, 255, 255, .25); color: #fff; text-decoration: none; font: 700 16px var(--ad-tit); }
.ad-rede:hover { border-color: var(--ad-ciano); color: var(--ad-ciano); }
.ad-relacionado { min-width: 240px; padding: 18px 26px; border-radius: 14px; background: linear-gradient(135deg, #1A2A66, #0B1740); border: 1px solid rgba(63, 224, 255, .3); color: #fff; text-decoration: none; font: italic 800 16px var(--ad-tit); }

/* rodapé */
.ad-rodape { background: #02050F; color: var(--ad-cinza); text-align: center; padding: 40px max(5vw, 18px); font-size: 13px; display: flex; flex-direction: column; gap: 16px; align-items: center; }
.ad-rodape nav { display: flex; gap: 20px; flex-wrap: wrap; justify-content: center; }
.ad-rodape a { color: #DDE6FF; text-decoration: none; }
.ad-aviso { max-width: 60em; }
.ad-selos { display: flex; gap: 14px; flex-wrap: wrap; justify-content: center; }
.ad-selos span { padding: 10px 18px; border: 1px dashed rgba(255, 255, 255, .3); border-radius: 10px; }

@media (max-width: 900px) {
  .ad-menu { display: none; }
  .ad-topo-dir { margin-left: auto; }
  .ad-personagens, .ad-recursos { grid-template-columns: 1fr; }
}
@media (max-width: 560px) {
  .ad-planeta, .ad-anel { opacity: .35; }
  .ad-logo { font-size: 16px; }
  .ad-social { width: 30px; height: 30px; }
}
@media (prefers-reduced-motion: reduce) { .ad-carregando { display: none; } .ad-slide.s1 { opacity: 1; } }
`;

export const MODELOS_ALICIA_DI_MARTINO = [
  {
    chave: 'alicia-di-martino/lancamento-de-jogo',
    pseudonimo: 'Alicia Di Martino',
    nome: 'Lançamento de Jogo',
    segmento: 'Jogos e aplicativos',
    descricao: 'Landing de lançamento de jogo ou app: tela de carregamento, herói com três artes em rotação, botões das lojas, trailer, história com personagens, sistema de jogo, notícias datadas, ficha do app, redes oficiais e rodapé com selos.',
    html: HTML.trim(),
    css: CSS.trim(),
    fontes: 'Exo 2:ital,wght@0,700;0,800;1,800;1,900|Inter:wght@400;500;600;700',
    vitrine: false,
  },
];
