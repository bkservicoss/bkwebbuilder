// Modelos padrão da BK WebBuilder, guardados por pseudônimo.
// São instalados no banco pelo painel (Modelos → Instalar modelos padrão); depois disso, cada um
// pode ser editado no próprio painel. Para criar um novo modelo padrão, acrescente aqui com uma `chave` nova.
// Regras: sem <script> (os efeitos vêm de site/s/runtime.js), textos de exemplo claramente editáveis,
// nada de marcas, depoimentos ou números reais inventados. Exceção: os modelos do Bernardo Leite são os
// sites da própria BK (gerados por ferramentas/gerar_modelos_bk.py em site/painel/modelos/bernardo-leite.js).
import { MODELOS_BERNARDO_LEITE } from './modelos/bernardo-leite.js';
import { MODELOS_ALICIA_DI_MARTINO } from './modelos/alicia-di-martino.js';
import { MODELOS_GABRIELA_PATRICIA } from './modelos/gabriela-patricia.js';

export const PSEUDONIMOS_PADRAO = [
  {
    nome: 'Miguel Carlos',
    estilo: 'Cafeterias, empórios e negócios artesanais: página única que se monta na rolagem, faixa em loop, números que contam, cardápio em cartões e chamadas constantes para o WhatsApp.',
    cor: '#7A4A2A',
  },
  {
    nome: 'Bernardo Leite',
    estilo: 'Modelos da BK Serviços & Sistemas: os sites da própria BK e das suas marcas (BK Serviços, BK Storyworks), prontos para servir de base a novos sites da casa.',
    cor: '#E47800',
  },
  {
    nome: 'Alicia Di Martino',
    estilo: 'Landings de lançamento de jogos e aplicativos: tela de carregamento, herói com artes em rotação, botões das lojas, trailer, história com personagens, notícias datadas, ficha do app, redes oficiais e rodapé com selos. Visual noturno, azul elétrico e títulos em itálico.',
    cor: '#007AFF',
  },
  {
    nome: 'Gabriela Patricia',
    estilo: 'Sites de festas: plataformas de convite e organização e o site da própria festa. Seções que alternam roxo-escuro e claro, jornada passo a passo com celulares de demonstração, recursos em cartões, tipos de festa, confirmação de presença pelo WhatsApp e perguntas em sanfona. Confete, balões e cores alegres.',
    cor: '#EF4B2C',
  },
];

// ---------------------------------------------------------------------------------------------
// Miguel Carlos · Café Artesanal
// Marca de exemplo: "Torra Serrana" (fictícia). Troque nome, textos, endereço e WhatsApp no editor.
// ---------------------------------------------------------------------------------------------
const XICARA = `<svg class="mc-xicara" viewBox="0 0 320 300" role="img" aria-label="Xícara de café fumegante">
  <path class="mc-vapor" d="M120 92c-14-18 14-30 0-50" />
  <path class="mc-vapor v2" d="M160 86c-14-18 14-30 0-50" />
  <path class="mc-vapor v3" d="M200 92c-14-18 14-30 0-50" />
  <ellipse cx="160" cy="262" rx="132" ry="22" fill="#2A1A12" opacity=".18"/>
  <path d="M58 118h204v34c0 62-46 100-102 100S58 214 58 152z" fill="#F6EEE2" stroke="#2A1A12" stroke-width="6"/>
  <path d="M262 140h14a30 30 0 0 1 0 60h-22" fill="none" stroke="#2A1A12" stroke-width="12" stroke-linecap="round"/>
  <ellipse cx="160" cy="118" rx="102" ry="16" fill="#5A3420" stroke="#2A1A12" stroke-width="6"/>
  <path d="M96 168c18 22 46 30 64 30" fill="none" stroke="#C4592E" stroke-width="6" stroke-linecap="round" opacity=".7"/>
  <g fill="#5A3420" stroke="#2A1A12" stroke-width="3">
    <ellipse cx="38" cy="250" rx="14" ry="10" transform="rotate(-25 38 250)"/>
    <ellipse cx="282" cy="256" rx="14" ry="10" transform="rotate(20 282 256)"/>
    <ellipse cx="300" cy="230" rx="12" ry="8" transform="rotate(-10 300 230)"/>
  </g>
</svg>`;

const CAFE_HTML = `
<header class="mc-topo">
  <a href="#inicio" class="mc-marca"><span class="mc-selo">TS</span>Torra Serrana</a>
  <nav class="mc-menu">
    <a href="#historia">Nossa história</a>
    <a href="#processo">Do grão à xícara</a>
    <a href="#cafes">Cafés</a>
    <a href="#visite">Visite</a>
  </nav>
  <a href="#" class="mc-btn mc-btn-claro" data-whatsapp="Olá! Quero fazer um pedido.">Pedir pelo WhatsApp</a>
</header>

<section class="mc-hero" id="inicio">
  <div class="mc-hero-texto">
    <p class="mc-chapeu">Cafeteria e torrefação artesanal</p>
    <h1>Café de verdade, <em>da roça pra sua xícara.</em></h1>
    <p class="mc-lead">Grãos especiais escolhidos de perto, torra feita em pequenos lotes e um balcão onde todo mundo é chamado pelo nome. Troque este texto pela história do seu café.</p>
    <div class="mc-acoes">
      <a href="#" class="mc-btn" data-whatsapp="Olá! Quero conhecer os cafés de vocês.">Pedir pelo WhatsApp</a>
      <a href="#cafes" class="mc-btn mc-btn-linha">Conhecer os cafés</a>
    </div>
    <p class="mc-dica">Role a página: o café vai sendo preparado.</p>
  </div>
  <div class="mc-hero-arte revelar">${XICARA}</div>
</section>

<div class="mc-faixa" aria-hidden="true"><div>
  <span>Torra artesanal</span><i>✦</i><span>Grãos especiais</span><i>✦</i><span>Moído na hora</span><i>✦</i><span>Entrega na região</span><i>✦</i><span>Pão de queijo quentinho</span><i>✦</i>
  <span>Torra artesanal</span><i>✦</i><span>Grãos especiais</span><i>✦</i><span>Moído na hora</span><i>✦</i><span>Entrega na região</span><i>✦</i><span>Pão de queijo quentinho</span><i>✦</i>
</div></div>

<section class="mc-secao" id="historia">
  <div class="mc-dentro mc-historia">
    <div class="revelar">
      <p class="mc-chapeu">Nossa história</p>
      <h2>Tudo começou com <em>um coador e uma conversa.</em></h2>
    </div>
    <div class="mc-historia-texto revelar d1">
      <p class="mc-destaque">Conte aqui como o negócio nasceu: quem começou, de onde vêm os grãos e por que o café de vocês é diferente.</p>
      <p>Use dois ou três parágrafos curtos. Fale com o cliente como se ele estivesse no balcão: direto, próximo e sem exagero. Fotos da equipe e do espaço funcionam muito bem aqui.</p>
    </div>
  </div>
  <div class="mc-dentro mc-pilares">
    <article class="revelar"><span>01</span><h3>Da roça</h3><p>De quais produtores e regiões vêm os grãos.</p></article>
    <article class="revelar d1"><span>02</span><h3>Da torra</h3><p>Como é a torra: lotes pequenos, perfil de cada café.</p></article>
    <article class="revelar d2"><span>03</span><h3>Da xícara</h3><p>O jeito da casa de servir e receber as pessoas.</p></article>
  </div>
</section>

<section class="mc-secao mc-escura" id="processo">
  <div class="mc-dentro">
    <p class="mc-chapeu">Do grão à xícara</p>
    <h2>Quatro passos, <em>nenhum atalho.</em></h2>
    <ol class="mc-passos">
      <li class="revelar"><b>1</b><h3>Escolha</h3><p>Grãos selecionados direto com quem planta.</p></li>
      <li class="revelar d1"><b>2</b><h3>Torra</h3><p>Pequenos lotes, toda semana, para manter o frescor.</p></li>
      <li class="revelar d2"><b>3</b><h3>Moagem</h3><p>Na hora, do jeito certo para cada método.</p></li>
      <li class="revelar d3"><b>4</b><h3>Preparo</h3><p>Espresso, coado, prensa francesa: você escolhe.</p></li>
    </ol>
  </div>
</section>

<section class="mc-secao" id="cafes">
  <div class="mc-dentro">
    <div class="mc-cabeca">
      <div><p class="mc-chapeu">Cafés da casa</p><h2>Escolha o seu <em>e peça pelo WhatsApp.</em></h2></div>
      <p class="mc-lead">Troque pelos produtos reais: nome, notas de sabor, tamanhos e o que mais o cliente precisa saber.</p>
    </div>
    <div class="mc-cartoes">
      <article class="mc-cartao revelar"><span class="mc-tag">Mais pedido</span><h3>Blend da Casa</h3><p class="mc-notas">Chocolate · caramelo · corpo médio</p><p>Para o dia a dia, no coado ou no espresso.</p><a href="#" class="mc-btn mc-btn-mini" data-whatsapp="Olá! Quero o Blend da Casa.">Pedir</a></article>
      <article class="mc-cartao revelar d1"><span class="mc-tag">Especial</span><h3>Microlote Serra</h3><p class="mc-notas">Frutas amarelas · mel · acidez delicada</p><p>Edição limitada, torra clara.</p><a href="#" class="mc-btn mc-btn-mini" data-whatsapp="Olá! Quero o Microlote Serra.">Pedir</a></article>
      <article class="mc-cartao revelar d2"><span class="mc-tag">Intenso</span><h3>Torra Escura</h3><p class="mc-notas">Cacau · castanhas · encorpado</p><p>Para quem gosta de café forte e com leite.</p><a href="#" class="mc-btn mc-btn-mini" data-whatsapp="Olá! Quero o Torra Escura.">Pedir</a></article>
      <article class="mc-cartao revelar d3"><span class="mc-tag">Para levar</span><h3>Kit Presente</h3><p class="mc-notas">2 cafés · caneca · coador</p><p>Embalagem pronta para presentear.</p><a href="#" class="mc-btn mc-btn-mini" data-whatsapp="Olá! Quero o Kit Presente.">Pedir</a></article>
    </div>
  </div>
</section>

<section class="mc-numeros">
  <div class="mc-dentro mc-grade-num">
    <div class="revelar"><strong data-contar="4">4</strong><span>cafés na casa (exemplo)</span></div>
    <div class="revelar d1"><strong data-contar="7" data-sufixo=" dias">7 dias</strong><span>por semana abertos (exemplo)</span></div>
    <div class="revelar d2"><strong data-contar="100" data-sufixo="%">100%</strong><span>torra própria (exemplo)</span></div>
  </div>
  <p class="mc-aviso-num">Troque por números reais do negócio. Não use números que não possam ser comprovados.</p>
</section>

<section class="mc-secao" id="depoimentos">
  <div class="mc-dentro">
    <p class="mc-chapeu">Quem prova, volta</p>
    <h2>O que dizem <em>no balcão.</em></h2>
    <div class="mc-depos">
      <blockquote class="revelar"><p>“Espaço para o depoimento de um cliente real, com autorização dele.”</p><cite>Nome do cliente</cite></blockquote>
      <blockquote class="revelar d1"><p>“Espaço para o depoimento de um cliente real, com autorização dele.”</p><cite>Nome do cliente</cite></blockquote>
    </div>
  </div>
</section>

<section class="mc-secao mc-creme" id="visite">
  <div class="mc-dentro mc-visite">
    <div class="revelar">
      <p class="mc-chapeu">Visite a gente</p>
      <h2>Tem lugar <em>no balcão.</em></h2>
      <ul class="mc-info">
        <li><b>Endereço</b>Rua Exemplo, 123 · Bairro · Cidade/UF</li>
        <li><b>Horários</b>Seg a sex 7h–19h · Sáb 8h–14h</li>
        <li><b>Entrega</b>Pelo WhatsApp, na região</li>
      </ul>
      <a href="#" class="mc-btn" data-whatsapp="Olá! Quero saber como chegar.">Chamar no WhatsApp</a>
    </div>
    <div class="mc-mapa revelar d1"><span>Coloque aqui o mapa do Google<br>(bloco “Mapa” no editor)</span></div>
  </div>
</section>

<section class="mc-final">
  <h2>Bateu vontade <em>de um café?</em></h2>
  <a href="#" class="mc-btn mc-btn-claro" data-whatsapp="Olá! Quero fazer um pedido.">Pedir agora pelo WhatsApp</a>
</section>

<footer class="mc-rodape">
  <p><strong>Torra Serrana</strong> · Cafeteria e torrefação artesanal · Cidade/UF</p>
  <p>© <span data-ano>2026</span> · Site feito com BK WebBuilder</p>
</footer>
`;

const CAFE_CSS = `
:root { --mc-cafe: #2A1A12; --mc-cafe2: #3B2519; --mc-creme: #F6EEE2; --mc-creme2: #EADCC6; --mc-terra: #C4592E; --mc-caramelo: #D9A15B; --mc-musgo: #56603F; --mc-tit: "Fraunces", Georgia, serif; }
body { background: var(--mc-creme); color: var(--mc-cafe); font-family: Inter, system-ui, sans-serif; font-size: 17px; }
h1, h2, h3 { font-family: var(--mc-tit); line-height: 1.05; margin: 0; letter-spacing: -.01em; }
h1 em, h2 em { color: var(--mc-terra); font-style: italic; }
.mc-escura h2 em, .mc-final h2 em { color: var(--mc-caramelo); }
h2 { font-size: clamp(32px, 4.4vw, 56px); margin-bottom: 18px; }
p { margin: 0 0 14px; }
.mc-dentro { max-width: 1180px; margin: 0 auto; }
.mc-secao { padding: clamp(64px, 9vw, 120px) max(5vw, 18px); }
.mc-escura { background: var(--mc-cafe); color: var(--mc-creme); }
.mc-creme { background: var(--mc-creme2); }
.mc-chapeu { font-size: 14px; font-weight: 700; letter-spacing: .12em; text-transform: uppercase; color: var(--mc-terra); margin-bottom: 12px; }
.mc-escura .mc-chapeu { color: var(--mc-caramelo); }
.mc-lead { font-size: 19px; max-width: 34em; opacity: .85; }
.mc-btn { display: inline-flex; align-items: center; justify-content: center; min-height: 50px; padding: 0 26px; border-radius: 999px; background: var(--mc-terra); color: #fff; font-weight: 700; text-decoration: none; border: 2px solid var(--mc-terra); transition: transform .2s, background .2s; }
.mc-btn:hover { transform: translateY(-2px); background: #A8461F; border-color: #A8461F; }
.mc-btn-linha { background: transparent; color: var(--mc-cafe); border-color: var(--mc-cafe); }
.mc-btn-linha:hover { background: var(--mc-cafe); color: var(--mc-creme); border-color: var(--mc-cafe); }
.mc-btn-claro { background: var(--mc-caramelo); border-color: var(--mc-caramelo); color: var(--mc-cafe); }
.mc-btn-mini { min-height: 42px; padding: 0 20px; font-size: 15px; margin-top: auto; align-self: flex-start; }
.mc-acoes { display: flex; flex-wrap: wrap; gap: 12px; margin: 26px 0 0; }

/* topo */
.mc-topo { position: sticky; top: 0; z-index: 50; display: flex; align-items: center; gap: 26px; padding: 12px max(5vw, 18px); background: rgba(42, 26, 18, .94); backdrop-filter: blur(8px); color: var(--mc-creme); }
.mc-marca { display: flex; align-items: center; gap: 10px; font: italic 700 22px var(--mc-tit); text-decoration: none; color: var(--mc-creme); }
.mc-selo { width: 40px; height: 40px; border-radius: 50%; display: grid; place-items: center; background: var(--mc-caramelo); color: var(--mc-cafe); font: 800 14px Inter, sans-serif; font-style: normal; }
.mc-menu { display: flex; gap: 24px; margin-left: auto; }
.mc-menu a { text-decoration: none; color: var(--mc-creme2); font-size: 15px; }
.mc-menu a:hover { color: #fff; }
.mc-topo .mc-btn { min-height: 42px; padding: 0 18px; font-size: 15px; }

/* hero */
.mc-hero { min-height: calc(100vh - 66px); display: grid; grid-template-columns: minmax(0, 1.1fr) minmax(0, .9fr); gap: clamp(24px, 4vw, 70px); align-items: center; padding: clamp(40px, 6vw, 80px) max(5vw, 18px); max-width: 1280px; margin: 0 auto; }
.mc-hero h1 { font-size: clamp(44px, 6vw, 84px); margin-bottom: 22px; }
.mc-dica { margin-top: 26px; font-size: 14px; opacity: .7; }
.mc-hero-arte { display: grid; place-items: center; }
.mc-xicara { width: min(100%, 460px); height: auto; }
.mc-vapor { fill: none; stroke: var(--mc-cafe); stroke-width: 6; stroke-linecap: round; opacity: .5; animation: mc-sobe 3.2s ease-in-out infinite; }
.mc-vapor.v2 { animation-delay: .6s; } .mc-vapor.v3 { animation-delay: 1.2s; }
@keyframes mc-sobe { 0% { transform: translateY(10px); opacity: 0; } 40% { opacity: .55; } 100% { transform: translateY(-18px); opacity: 0; } }

/* faixa */
.mc-faixa { background: var(--mc-terra); color: var(--mc-creme); overflow: hidden; white-space: nowrap; }
.mc-faixa > div { display: inline-flex; align-items: center; gap: 28px; padding: 18px 0; font: italic 700 22px var(--mc-tit); animation: mc-corre 40s linear infinite; }
.mc-faixa i { font-style: normal; color: var(--mc-caramelo); }
@keyframes mc-corre { to { transform: translateX(-50%); } }

/* história */
.mc-historia { display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 6fr); gap: clamp(28px, 5vw, 80px); align-items: start; }
.mc-destaque { font: italic 500 26px/1.4 var(--mc-tit); }
.mc-pilares { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 20px; margin-top: 56px; }
.mc-pilares article { background: #fff; border-radius: 24px; padding: 28px 24px; border-top: 6px solid var(--mc-caramelo); }
.mc-pilares span { font: italic 800 40px var(--mc-tit); color: var(--mc-terra); }
.mc-pilares h3 { font-size: 26px; margin: 8px 0; }

/* processo */
.mc-passos { list-style: none; margin: 44px 0 0; padding: 0; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); border-top: 2px solid rgba(246, 238, 226, .3); }
.mc-passos li { padding: 26px 24px 0 0; position: relative; }
.mc-passos li::before { content: ""; position: absolute; top: -9px; left: 0; width: 16px; height: 16px; border-radius: 50%; background: var(--mc-caramelo); }
.mc-passos b { font: italic 800 54px/1 var(--mc-tit); color: var(--mc-caramelo); }
.mc-passos h3 { font-size: 26px; margin: 10px 0 6px; }
.mc-passos p { opacity: .8; }

/* cafés */
.mc-cabeca { display: flex; justify-content: space-between; align-items: end; gap: 24px; flex-wrap: wrap; margin-bottom: 40px; }
.mc-cabeca .mc-lead { max-width: 26em; font-size: 17px; }
.mc-cartoes { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 18px; }
.mc-cartao { background: #fff; border-radius: 24px; padding: 26px 22px; display: flex; flex-direction: column; gap: 8px; box-shadow: 0 20px 40px -32px rgba(42, 26, 18, .6); transition: transform .25s; }
.mc-cartao:hover { transform: translateY(-6px) rotate(-.5deg); }
.mc-tag { align-self: flex-start; background: var(--mc-creme2); color: var(--mc-cafe2); font-size: 12px; font-weight: 700; padding: 4px 12px; border-radius: 999px; }
.mc-cartao h3 { font-size: 26px; }
.mc-notas { color: var(--mc-musgo); font-weight: 600; font-size: 14px; }

/* números */
.mc-numeros { background: var(--mc-terra); color: var(--mc-creme); padding: clamp(48px, 7vw, 90px) max(5vw, 18px) 24px; text-align: center; }
.mc-grade-num { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 24px; }
.mc-grade-num strong { display: block; font: italic 800 clamp(48px, 7vw, 92px)/1 var(--mc-tit); }
.mc-grade-num span { font-size: 16px; opacity: .9; }
.mc-aviso-num { font-size: 12px; opacity: .7; margin: 30px 0 0; }

/* depoimentos */
.mc-depos { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 20px; margin-top: 20px; }
.mc-depos blockquote { margin: 0; background: #fff; border-radius: 24px; padding: 30px; border-left: 6px solid var(--mc-terra); }
.mc-depos p { font: italic 500 22px/1.4 var(--mc-tit); }
.mc-depos cite { font-style: normal; font-weight: 700; color: var(--mc-terra); }

/* visite */
.mc-visite { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: clamp(28px, 5vw, 70px); align-items: center; }
.mc-info { list-style: none; padding: 0; margin: 10px 0 28px; display: grid; gap: 14px; }
.mc-info li { display: grid; grid-template-columns: 7em 1fr; gap: 12px; padding-bottom: 14px; border-bottom: 1px solid rgba(42, 26, 18, .15); }
.mc-info b { color: var(--mc-terra); }
.mc-mapa { min-height: 340px; border-radius: 28px; background: repeating-linear-gradient(45deg, #E2D2B8 0 14px, #EADCC6 14px 28px); display: grid; place-items: center; text-align: center; color: var(--mc-cafe2); font-weight: 600; }
.mc-mapa iframe { width: 100%; height: 100%; min-height: 340px; border: 0; border-radius: 28px; }

/* final e rodapé */
.mc-final { background: var(--mc-cafe); color: var(--mc-creme); text-align: center; padding: clamp(64px, 9vw, 120px) max(5vw, 18px); }
.mc-final h2 { font-size: clamp(36px, 5vw, 66px); margin-bottom: 30px; }
.mc-rodape { background: #1B110B; color: var(--mc-creme2); text-align: center; padding: 30px max(5vw, 18px); font-size: 14px; }
.mc-rodape p { margin: 4px 0; }

@media (max-width: 960px) {
  .mc-menu { display: none; }
  .mc-topo .mc-btn { margin-left: auto; }
  .mc-hero, .mc-historia, .mc-visite { grid-template-columns: 1fr; }
  .mc-hero-arte { order: -1; }
  .mc-xicara { width: min(70%, 320px); }
  .mc-pilares, .mc-cartoes { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .mc-passos { grid-template-columns: repeat(2, minmax(0, 1fr)); row-gap: 30px; }
  .mc-depos { grid-template-columns: 1fr; }
}
@media (max-width: 560px) {
  .mc-topo { gap: 12px; }
  .mc-marca { font-size: 18px; }
  .mc-topo .mc-btn { font-size: 13px; padding: 0 14px; }
  .mc-pilares, .mc-cartoes, .mc-passos, .mc-grade-num { grid-template-columns: 1fr; }
}
`;

export const MODELOS_PADRAO = [
  {
    chave: 'miguel-carlos/cafe-artesanal',
    pseudonimo: 'Miguel Carlos',
    nome: 'Café Artesanal',
    segmento: 'Cafeteria e torrefação',
    descricao: 'Página única que se monta na rolagem: xícara animada no topo, faixa em loop, história, passos do grão à xícara, cardápio em cartões com pedido pelo WhatsApp, números que contam e mapa.',
    html: CAFE_HTML.trim(),
    css: CAFE_CSS.trim(),
    fontes: 'Fraunces:ital,opsz,wght@0,9..144,600;0,9..144,800;1,9..144,500;1,9..144,700;1,9..144,800|Inter:wght@400;600;700',
    vitrine: true,
  },
  ...MODELOS_BERNARDO_LEITE,
  ...MODELOS_ALICIA_DI_MARTINO,
  ...MODELOS_GABRIELA_PATRICIA,
];
