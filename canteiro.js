// Canteiro de obras da landing: operários (desenhados aqui, em SVG, nas cores da logo) montam um site peça por peça
// enquanto a pessoa rola a página. A seção #inicio fica presa na tela (sticky) e o avanço da rolagem dentro dela
// (0 a 1) comanda cada etapa: planta → moldura → cabeçalho no guindaste → cartões → pintura → botão → "NO AR".
// Com "reduzir movimento" ligado, a obra aparece pronta e a seção não prende a rolagem.

const C = { laranja: '#E47800', prof: '#A85400', ambar: '#F0A83C', grafite: '#1A1A1A', grafite2: '#262626', grafite3: '#3A3A3A', areia: '#F5F1EB', areia2: '#E6DCCD', branco: '#FFFFFF' };

const lim = (v) => Math.max(0, Math.min(1, v));
const trecho = (p, a, b) => lim((p - a) / (b - a));
const suave = (t) => t * t * (3 - 2 * t);
const mola = (t) => (t <= 0 ? 0 : t >= 1 ? 1 : 1 - Math.cos(t * Math.PI * 2.5) * Math.exp(-5 * t));
const mix = (a, b, t) => a + (b - a) * t;

// ---------- personagem ----------
// Origem nos pés; mais ou menos 112 de altura. Pernas e braços giram pelo quadril e pelo ombro.
function pessoa(id, { camisa, calca, pele, capacete, colete = true }) {
  return `<g id="${id}" class="pessoa"><g transform="translate(0 -50)">
    <g class="corpo">
      <g class="braco tras"><rect x="-5" y="0" width="10" height="38" rx="5" fill="${camisa}" style="filter:brightness(.8)"/><circle cx="0" cy="40" r="6" fill="${pele}"/></g>
      <g class="perna e"><rect x="-6" y="0" width="12" height="44" rx="5" fill="${calca}"/><ellipse cx="3" cy="45" rx="10" ry="5" fill="${C.grafite}"/></g>
      <g class="perna d"><rect x="-6" y="0" width="12" height="44" rx="5" fill="${calca}" style="filter:brightness(1.15)"/><ellipse cx="3" cy="45" rx="10" ry="5" fill="${C.grafite}"/></g>
      <rect x="-17" y="-44" width="34" height="48" rx="12" fill="${camisa}"/>
      ${colete ? `<path d="M-17 -30 h34 M-17 -18 h34" stroke="${C.ambar}" stroke-width="4" opacity=".9"/>` : ''}
      <rect x="-5" y="-50" width="10" height="8" fill="${pele}"/>
      <circle cx="0" cy="-62" r="14" fill="${pele}"/>
      <path d="M-15 -64 a15 15 0 0 1 30 0 z" fill="${capacete}"/><rect x="-18" y="-66" width="36" height="5" rx="2.5" fill="${capacete}"/>
      <circle cx="6" cy="-60" r="1.8" fill="${C.grafite}"/>
      <g class="braco frente"><rect x="-5" y="0" width="10" height="38" rx="5" fill="${camisa}"/><circle cx="0" cy="40" r="6" fill="${pele}"/></g>
    </g>
  </g></g>`;
}

// Monta o cenário dentro de #canteiro.
function cenario() {
  return `<svg viewBox="0 0 800 600" class="canteiro-svg" aria-hidden="true" focusable="false">
  <defs>
    <linearGradient id="cg-lar" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${C.ambar}"/><stop offset="1" stop-color="${C.laranja}"/></linearGradient>
    <clipPath id="cg-pintura"><rect id="cg-pintura-r" x="190" y="200" width="0" height="110"/></clipPath>
    <pattern id="cg-fita" width="24" height="24" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="12" height="24" fill="${C.laranja}"/><rect x="12" width="12" height="24" fill="${C.grafite}"/></pattern>
  </defs>

  <!-- grade de planta, como no ícone da marca -->
  <g stroke="${C.branco}" stroke-opacity=".05" stroke-width="1">${Array.from({ length: 13 }, (_, i) => `<path d="M${i * 64} 0V548"/>`).join('')}${Array.from({ length: 9 }, (_, i) => `<path d="M0 ${i * 64}H800"/>`).join('')}</g>

  <!-- guindaste -->
  <g id="cg-guindaste">
    <path d="M700 548V40M724 548V40" stroke="${C.ambar}" stroke-width="5"/>
    <path d="${Array.from({ length: 13 }, (_, i) => `M700 ${548 - i * 40}L724 ${508 - i * 40}M724 ${548 - i * 40}L700 ${508 - i * 40}`).join('')}" stroke="${C.ambar}" stroke-width="2.5"/>
    <path d="M250 40H790M250 54H790" stroke="${C.ambar}" stroke-width="4"/>
    <path d="${Array.from({ length: 27 }, (_, i) => `M${250 + i * 20} 40L${270 + i * 20} 54`).join('')}" stroke="${C.ambar}" stroke-width="2"/>
    <path d="M712 40L712 8L250 40M712 8L790 40" fill="none" stroke="${C.ambar}" stroke-width="2"/>
    <rect x="744" y="56" width="44" height="34" rx="4" fill="${C.grafite3}"/>
    <rect x="676" y="58" width="44" height="34" rx="6" fill="${C.laranja}"/><rect x="684" y="64" width="18" height="14" rx="3" fill="${C.areia}" opacity=".8"/>
    <g id="cg-carrinho"><rect x="-14" y="52" width="28" height="10" rx="3" fill="${C.grafite3}"/>
      <line id="cg-cabo" x1="0" y1="62" x2="0" y2="120" stroke="${C.areia}" stroke-width="2"/>
      <g id="cg-gancho"><path d="M-8 0h16l-4 10h-8z" fill="${C.grafite3}"/><path d="M0 10v6a6 6 0 1 0 6 6" fill="none" stroke="${C.areia2}" stroke-width="3"/></g></g>
  </g>

  <!-- chão e materiais -->
  <rect x="0" y="548" width="800" height="52" fill="${C.grafite2}"/>
  <rect x="0" y="546" width="800" height="5" fill="url(#cg-fita)"/>
  <g transform="translate(46 548)"><path d="M-14 0L-4 -40h8L14 0z" fill="${C.laranja}"/><path d="M-9 -16h18M-6 -28h12" stroke="${C.branco}" stroke-width="5"/><rect x="-18" y="-4" width="36" height="6" rx="2" fill="${C.grafite}"/></g>
  <g transform="translate(760 548)"><path d="M-14 0L-4 -40h8L14 0z" fill="${C.laranja}"/><path d="M-9 -16h18M-6 -28h12" stroke="${C.branco}" stroke-width="5"/><rect x="-18" y="-4" width="36" height="6" rx="2" fill="${C.grafite}"/></g>
  <g fill="${C.prof}" stroke="${C.grafite}" stroke-width="2"><rect x="90" y="530" width="30" height="16" rx="2"/><rect x="122" y="530" width="30" height="16" rx="2"/><rect x="106" y="514" width="30" height="16" rx="2"/></g>
  <g transform="translate(650 548)"><path d="M-16 -30h32l-4 30h-24z" fill="${C.areia2}"/><path d="M-12 -30a12 8 0 0 1 24 0" fill="none" stroke="${C.grafite3}" stroke-width="3"/><rect x="-16" y="-36" width="32" height="7" rx="3" fill="${C.ambar}"/></g>

  <!-- o site sendo construído -->
  <rect id="cg-fundo" x="170" y="140" width="460" height="360" rx="16" fill="${C.areia}" opacity="0"/>
  <rect id="cg-moldura" x="170" y="140" width="460" height="360" rx="16" fill="none" stroke="${C.branco}" stroke-width="5" stroke-dasharray="1640" stroke-dashoffset="1640"/>

  <g id="cg-destaque" clip-path="url(#cg-pintura)">
    <rect x="190" y="200" width="420" height="110" rx="12" fill="url(#cg-lar)"/>
    <rect x="214" y="226" width="210" height="18" rx="9" fill="${C.grafite}"/>
    <rect x="214" y="254" width="150" height="10" rx="5" fill="${C.grafite}" opacity=".55"/>
    <rect x="214" y="272" width="120" height="10" rx="5" fill="${C.grafite}" opacity=".55"/>
    <circle cx="540" cy="255" r="34" fill="${C.areia}" opacity=".9"/><path d="M522 268l12-18 10 12 8-8 12 14z" fill="${C.prof}"/>
  </g>
  <path id="cg-tinta" d="M190 200h0" stroke="${C.laranja}" stroke-width="0"/>

  ${[0, 1, 2].map((i) => `<g id="cg-cartao${i}" opacity="0">
    <rect x="0" y="0" width="128" height="100" rx="12" fill="${C.branco}" stroke="${C.areia2}" stroke-width="3"/>
    <rect x="14" y="14" width="34" height="34" rx="9" fill="${[C.laranja, C.ambar, C.prof][i]}"/>
    <rect x="14" y="58" width="96" height="9" rx="4.5" fill="${C.grafite}"/><rect x="14" y="74" width="70" height="7" rx="3.5" fill="${C.grafite}" opacity=".4"/></g>`).join('')}

  <g id="cg-botao" opacity="0">
    <rect x="-100" y="-18" width="200" height="36" rx="18" fill="${C.laranja}"/>
    <text x="0" y="5" text-anchor="middle" font-family="Montserrat, sans-serif" font-style="italic" font-weight="800" font-size="13" fill="${C.grafite}">SOLICITAR ORÇAMENTO</text>
  </g>
  <g id="cg-faiscas" opacity="0" stroke="${C.ambar}" stroke-width="3" stroke-linecap="round"><path d="M0 0l-14 -10M0 0l-16 4M0 0l-10 14M0 0l4 -16"/></g>

  <!-- cabeçalho que o guindaste traz -->
  <g id="cg-barra">
    <rect x="0" y="0" width="460" height="46" rx="14" fill="${C.grafite}"/><rect x="0" y="24" width="460" height="22" fill="${C.grafite}"/>
    <circle cx="26" cy="23" r="7" fill="${C.laranja}"/><circle cx="48" cy="23" r="7" fill="${C.ambar}"/><circle cx="70" cy="23" r="7" fill="${C.areia}"/>
    <rect x="100" y="13" width="220" height="20" rx="10" fill="${C.grafite3}"/>
    <text x="114" y="27" font-family="Inter, sans-serif" font-size="11" fill="${C.areia2}">seunegocio.com.br</text>
    <path d="M230 0V-6" stroke="${C.areia}" stroke-width="2"/>
  </g>

  <!-- bandeira -->
  <g id="cg-mastro" opacity="0"><path d="M612 140V58" stroke="${C.areia}" stroke-width="4"/>
    <g id="cg-bandeira"><path d="M614 0h70l-12 14 12 14h-70z" fill="${C.laranja}"/><text x="620" y="19" font-family="Montserrat, sans-serif" font-style="italic" font-weight="800" font-size="12" fill="${C.grafite}">NO AR!</text></g></g>
  <g id="cg-confete" opacity="0">${Array.from({ length: 18 }, (_, i) => `<rect class="confete" x="${180 + (i * 53) % 440}" y="${120 + (i * 37) % 60}" width="8" height="12" rx="2" fill="${[C.laranja, C.ambar, C.areia, C.prof][i % 4]}" style="--d:${(i % 6) * 0.12}s;--x:${((i % 5) - 2) * 18}px"/>`).join('')}</g>

  <!-- equipe -->
  ${pessoa('cg-mestre', { camisa: C.grafite3, calca: C.grafite, pele: '#8D5A3B', capacete: C.areia, colete: true })}
  <g id="cg-prancheta"><rect x="0" y="0" width="34" height="26" rx="3" fill="${C.areia}" stroke="${C.prof}" stroke-width="2"/><path d="M6 8h22M6 14h16M6 20h20" stroke="${C.prof}" stroke-width="2"/></g>
  <line id="cg-cabo-rolo" x1="0" y1="0" x2="0" y2="0" stroke="${C.areia2}" stroke-width="4" stroke-linecap="round"/>
  <g id="cg-rolo"><rect x="-10" y="-56" width="20" height="112" rx="9" fill="${C.ambar}" stroke="${C.prof}" stroke-width="3"/></g>
  ${pessoa('cg-pintora', { camisa: C.laranja, calca: C.grafite, pele: '#E0AC86', capacete: C.ambar })}
  ${pessoa('cg-carregador', { camisa: C.prof, calca: C.grafite3, pele: '#C68642', capacete: C.laranja })}
  ${pessoa('cg-montador', { camisa: C.ambar, calca: C.grafite, pele: '#5C3A21', capacete: C.laranja })}
  <g id="cg-furadeira"><rect x="0" y="-6" width="24" height="12" rx="3" fill="${C.grafite3}"/><rect x="24" y="-2" width="12" height="4" fill="${C.areia2}"/><rect x="4" y="4" width="8" height="14" rx="2" fill="${C.laranja}"/></g>
</svg>`;
}

const ETAPAS = [[0, 0.2], [0.2, 0.58], [0.58, 0.78], [0.78, 1.01]];

export function iniciarCanteiro({ reduzido = false } = {}) {
  const secao = document.getElementById('inicio');
  const caixa = document.getElementById('canteiro');
  if (!secao || !caixa) return;
  caixa.innerHTML = cenario();
  const $ = (id) => caixa.querySelector(`#${id}`);
  const el = Object.fromEntries(['moldura', 'fundo', 'carrinho', 'cabo', 'gancho', 'barra', 'pintura-r', 'cabo-rolo', 'rolo', 'botao', 'faiscas', 'mastro', 'bandeira', 'confete',
    'mestre', 'prancheta', 'pintora', 'carregador', 'montador', 'furadeira', 'cartao0', 'cartao1', 'cartao2'].map((k) => [k, $(`cg-${k}`)]));
  const etapas = [...document.querySelectorAll('#obra-etapas li')];
  const dica = document.getElementById('obra-dica');
  if (reduzido) secao.classList.add('obra-pronta');

  // posiciona um personagem: x, olhando para a direita (1) ou esquerda (-1), andando ou parado, braços
  const pose = (g, x, dir, andando, bracoFrente = 0, bracoTras = 0, y = 548) => {
    g.setAttribute('transform', `translate(${x.toFixed(1)} ${y}) scale(${dir} 1)`);
    g.classList.toggle('andando', andando);
    const f = g.querySelector('.braco.frente'), t = g.querySelector('.braco.tras');
    f.style.transform = `translate(0px, -40px) rotate(${bracoFrente}deg)`;
    t.style.transform = `translate(0px, -40px) rotate(${bracoTras}deg)`;
  };
  const mostrar = (g, v) => (g.style.opacity = v);

  function desenhar(p) {
    // 1 · Fundação: o mestre confere a planta e a moldura é riscada
    const mestreSai = trecho(p, 0.16, 0.26);
    pose(el.mestre, mix(110, -60, mestreSai), mestreSai > 0 && mestreSai < 1 ? -1 : 1, mestreSai > 0 && mestreSai < 1, -70 + Math.sin(p * 40) * 6, 10);
    el.prancheta.setAttribute('transform', `translate(${mix(110, -60, mestreSai) + 22} 478)`);
    const risca = suave(trecho(p, 0.02, 0.16));
    el.moldura.setAttribute('stroke-dashoffset', String(1640 * (1 - risca)));
    el.fundo.setAttribute('opacity', String(suave(trecho(p, 0.1, 0.2))));

    // 2 · Estrutura: o guindaste desce o cabeçalho…
    const vem = suave(trecho(p, 0.04, 0.16)), desce = suave(trecho(p, 0.16, 0.28)), sobe = suave(trecho(p, 0.28, 0.36));
    const carrinhoX = sobe > 0 ? mix(400, 640, sobe) : mix(700, 400, vem);
    const ganchoY = sobe > 0 ? mix(126, 70, sobe) : mix(64, 126, desce);
    el.carrinho.setAttribute('transform', `translate(${carrinhoX} 0)`);
    el.cabo.setAttribute('y2', String(ganchoY));
    el.gancho.setAttribute('transform', `translate(0 ${ganchoY})`);
    const barraX = sobe > 0 ? 170 : carrinhoX - 230, barraY = sobe > 0 ? 140 : ganchoY + 20 - 6;
    el.barra.setAttribute('transform', `translate(${barraX} ${Math.min(barraY, 140)})`);

    // …e o carregador traz os três cartões
    const slots = [190, 336, 482];
    let cx = 880, cdir = -1, candando = false, bracos = [20, -20];
    slots.forEach((sx, i) => {
      const a = 0.3 + i * 0.09, ida = trecho(p, a, a + 0.05), poe = trecho(p, a + 0.05, a + 0.065), volta = trecho(p, a + 0.065, a + 0.09);
      const card = el[`cartao${i}`];
      const alvoX = sx + 64;
      if (p >= a && p < a + 0.09) {
        if (ida < 1) { cx = mix(880, alvoX, suave(ida)); cdir = -1; candando = true; bracos = [-165, -165]; }
        else if (poe < 1) { cx = alvoX; candando = false; bracos = [-165 + poe * 20, -165 + poe * 20]; }
        else { cx = mix(alvoX, 880, suave(volta)); cdir = 1; candando = volta < 1; bracos = [15, -15]; }
      }
      if (p < a) { mostrar(card, 0); return; }
      mostrar(card, 1);
      const levando = ida < 1;
      const xCard = levando ? cx - 64 : sx;
      const yCard = levando ? 344 : mix(344, 326, mola(poe));
      card.setAttribute('transform', `translate(${xCard.toFixed(1)} ${yCard.toFixed(1)})`);
    });
    pose(el.carregador, cx, cdir, candando, bracos[0], bracos[1]);

    // 3 · Acabamento: a pintora passa o rolo no destaque
    const pinta = trecho(p, 0.6, 0.76), chega = trecho(p, 0.56, 0.6), vai = trecho(p, 0.77, 0.82);
    const roloX = 190 + 420 * suave(pinta);
    el['pintura-r'].setAttribute('width', String(420 * suave(pinta)));
    let px = mix(-60, 150, suave(chega));
    if (pinta > 0) px = roloX - 40;
    if (vai > 0) px = mix(570, 880, suave(vai));
    const pintando = p >= 0.56 && p < 0.82;
    pose(el.pintora, px, 1, pintando && !(pinta > 0.999 && vai === 0), -150, -140);
    const mostraRolo = p >= 0.56 && vai < 1;
    const maoX = px + 16, maoY = 548 - 82;
    const rx = pinta > 0 && vai === 0 ? roloX : px + 60, ry = pinta > 0 && vai === 0 ? 255 : 330;
    el.rolo.setAttribute('transform', `translate(${rx} ${ry})`);
    el['cabo-rolo'].setAttribute('x1', maoX); el['cabo-rolo'].setAttribute('y1', maoY);
    el['cabo-rolo'].setAttribute('x2', rx); el['cabo-rolo'].setAttribute('y2', ry + 56);
    mostrar(el.rolo, mostraRolo ? 1 : 0); mostrar(el['cabo-rolo'], mostraRolo ? 1 : 0);

    // 4 · Entrega: o montador instala o botão e sobe a bandeira
    const entra = trecho(p, 0.78, 0.84), fura = trecho(p, 0.84, 0.9);
    const mx = p < 0.78 ? -60 : mix(-60, 262, suave(entra));
    pose(el.montador, mx, 1, entra > 0 && entra < 1, fura > 0 && fura < 1 ? -80 + Math.sin(p * 400) * 8 : -20, 20);
    el.furadeira.setAttribute('transform', `translate(${mx + 18} ${548 - 82})`);
    mostrar(el.furadeira, p >= 0.78 ? 1 : 0);
    const b = mola(trecho(p, 0.86, 0.92));
    el.botao.setAttribute('transform', `translate(430 462) scale(${b.toFixed(3)})`);
    mostrar(el.botao, p >= 0.86 ? 1 : 0);
    el.faiscas.setAttribute('transform', `translate(${mx + 40} ${548 - 82})`);
    mostrar(el.faiscas, fura > 0 && fura < 1 ? (Math.sin(p * 600) > 0 ? 1 : 0.3) : 0);
    const iça = suave(trecho(p, 0.9, 0.98));
    mostrar(el.mastro, p >= 0.9 ? 1 : 0);
    el.bandeira.setAttribute('transform', `translate(0 ${mix(112, 58, iça)})`);
    el.confete.classList.toggle('solta', p >= 0.97);
    el.confete.style.opacity = p >= 0.97 ? 1 : 0;

    // etapas no texto
    const atual = ETAPAS.findIndex(([a, z]) => p >= a && p < z);
    etapas.forEach((li, i) => { li.classList.toggle('ativa', i === atual); li.classList.toggle('feita', i < atual || p >= 0.99); });
    if (dica) dica.classList.toggle('some', p > 0.04);
  }

  if (reduzido) { desenhar(1); return; }
  let pendente = false;
  const medir = () => {
    pendente = false;
    const r = secao.getBoundingClientRect();
    const total = secao.offsetHeight - innerHeight;
    desenhar(total > 0 ? lim(-r.top / total) : 1);
  };
  const agendar = () => { if (!pendente) { pendente = true; requestAnimationFrame(medir); } };
  addEventListener('scroll', agendar, { passive: true });
  addEventListener('resize', agendar);
  medir();
}

// Operário com carrinho de mão que anda pela barra de progresso do cabeçalho.
export function operarioDaBarra() {
  return `<svg class="operario-barra" viewBox="0 0 60 40" aria-hidden="true">
    <g transform="translate(14 39) scale(.3)">${pessoa('ob', { camisa: C.laranja, calca: C.grafite3, pele: '#C68642', capacete: C.ambar }).replace('class="pessoa"', 'class="pessoa andando"')}</g>
    <path d="M22 26h26l-4 8H26z" fill="${C.ambar}"/><circle cx="44" cy="36" r="3.5" fill="${C.grafite}"/><path d="M22 26l-4 -4" stroke="${C.areia2}" stroke-width="2"/>
    <rect x="28" y="20" width="7" height="6" rx="1" fill="${C.prof}"/><rect x="36" y="21" width="7" height="5" rx="1" fill="${C.prof}"/>
  </svg>`;
}
