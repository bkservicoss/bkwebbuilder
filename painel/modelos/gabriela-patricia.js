// Modelos do pseudônimo Gabriela Patricia: sites de festas.
// Estrutura de layout inspirada em plataformas brasileiras de festa indicadas pelo dono (organizador de festas,
// convite digital com confirmação de presença e app de organização). Só a estrutura: seções que alternam
// roxo-escuro e claro, jornada passo a passo com celulares de demonstração, recursos em cartões, tipos de festa,
// perguntas em sanfona e chamada final. Nenhum texto, nome, imagem ou marca das referências.
// Marcas de exemplo fictícias ("FestaVila" e "Festa da Lara"). Textos entre colchetes são para o cliente trocar.

// ---------------------------------------------------------------------------------------------
// 1) Plataforma de Festas: landing de serviço ou app de festas (convites, confirmação, organização)
const PLATAFORMA_HTML = `
<header class="gb-topo">
  <a href="#inicio" class="gb-logo"><span class="gb-logo-ic">🎈</span>Festa<b>Vila</b></a>
  <nav class="gb-menu" aria-label="Seções"><a href="#como">Como funciona</a><a href="#recursos">Recursos</a><a href="#tipos">Tipos de festa</a><a href="#duvidas">Dúvidas</a></nav>
  <a class="gb-btn gb-btn-p gb-btn-peq" data-whatsapp="Olá! Quero organizar a minha festa." href="#">Criar minha festa</a>
</header>

<section class="gb-escuro gb-heroi" id="inicio">
  <div class="gb-w gb-heroi-grade">
    <div class="revelar">
      <span class="gb-chapeu">✨ Organização de festa sem complicação</span>
      <h1 class="gb-t">Sua festa organizada, <em>do convite ao parabéns</em></h1>
      <p class="gb-lead">[Uma frase que resume o serviço: o que a pessoa organiza, como os convidados recebem o convite e o que fica mais fácil no dia.]</p>
      <div class="gb-acoes">
        <a class="gb-btn gb-btn-p" data-whatsapp="Olá! Quero organizar a minha festa." href="#">Começar agora</a>
        <a class="gb-btn gb-btn-o" href="#como">Ver como funciona</a>
      </div>
      <div class="gb-selos"><span>Sem baixar aplicativo</span><span>Convite pelo WhatsApp</span><span>Confirmação num toque</span></div>
    </div>
    <div class="gb-heroi-arte revelar" aria-hidden="true">
      <i class="gb-confete c1"></i><i class="gb-confete c2"></i><i class="gb-confete c3"></i><i class="gb-confete c4"></i><i class="gb-confete c5"></i>
      <div class="gb-cel"><div class="gb-tela">
        <small>Aniversário da [Sofia] · 7 anos</small><b>Convidados</b>
        <div class="gb-lin"><span>Confirmados</span><strong class="gb-ok">[32]</strong></div>
        <div class="gb-lin"><span>Pendentes</span><strong class="gb-pend">[8]</strong></div>
        <div class="gb-lin"><span>Não vão</span><strong>[3]</strong></div>
        <div class="gb-bt">Enviar lembrete</div>
      </div></div>
    </div>
  </div>
</section>

<section class="gb-faixa" aria-label="Destaques">
  <div class="gb-w gb-faixa-grade">
    <div><b>[Número]</b><span>festas organizadas</span></div>
    <div><b>[Número]</b><span>convidados confirmados</span></div>
    <div><b>[Nota]</b><span>avaliação dos anfitriões</span></div>
  </div>
</section>

<section class="gb-sec gb-branco" id="como">
  <div class="gb-w">
    <div class="gb-centro revelar">
      <span class="gb-chapeu gb-chapeu-claro">Como funciona</span>
      <h2 class="gb-t">Como a sua festa <em>ganha forma</em></h2>
      <p class="gb-lead">[Explique em uma frase o caminho da festa dentro do serviço.]</p>
    </div>

    <div class="gb-passo revelar">
      <div>
        <div class="gb-rot"><b>01</b>Semanas antes</div>
        <h3>Monte a lista do seu jeito</h3>
        <p>[Como a pessoa monta a lista: link no grupo, convite por família ou lista colada.]</p>
        <div class="gb-chips"><span>Link no grupo</span><span>Por família</span><span>Colar lista</span></div>
      </div>
      <div class="gb-palco"><div class="gb-cel"><div class="gb-tela">
        <small>Minha festa</small><b>Lista de convidados</b>
        <div class="gb-lin"><span>Família [Souza]</span><strong>4</strong></div>
        <div class="gb-lin"><span>Família [Lima]</span><strong>3</strong></div>
        <div class="gb-lin"><span>[Tia Rose]</span><strong>1</strong></div>
        <div class="gb-bt">+ Adicionar família</div>
      </div></div></div>
    </div>

    <div class="gb-passo gb-inv revelar">
      <div>
        <div class="gb-rot"><b>02</b>O convite</div>
        <h3>Convite bonito, direto no celular</h3>
        <p>[Como o convite é enviado e o que o convidado vê ao abrir: tema, data, local e mapa.]</p>
        <div class="gb-chips"><span>Convite digital</span><span>Mapa do local</span><span>Tema da festa</span></div>
      </div>
      <div class="gb-palco"><div class="gb-cel"><div class="gb-tela gb-tela-convite">
        <span class="gb-convite-tag">Você está convidado!</span>
        <b>[Sofia] faz 7 anos</b>
        <small>[Sábado, 00 de mês] · [16h]</small>
        <small>[Nome do salão de festas]</small>
        <div class="gb-bt">Confirmar presença</div>
      </div></div></div>
    </div>

    <div class="gb-passo revelar">
      <div>
        <div class="gb-rot"><b>03</b>Confirmação</div>
        <h3>Quem vem avisa na hora</h3>
        <p>[Como funciona a confirmação de presença e o acompanhamento de quem vai.]</p>
        <div class="gb-chips"><span>Sem cadastro</span><span>Adultos e crianças</span><span>Lembretes</span></div>
      </div>
      <div class="gb-palco"><div class="gb-cel"><div class="gb-tela">
        <small>Família [Souza]</small><b>Quem vai?</b>
        <div class="gb-lin"><span>Adultos</span><strong>2</strong></div>
        <div class="gb-lin"><span>Crianças</span><strong>2</strong></div>
        <div class="gb-duas"><span class="gb-sim">Vamos!</span><span class="gb-nao">Não vamos</span></div>
      </div></div></div>
    </div>

    <div class="gb-passo gb-inv revelar">
      <div>
        <div class="gb-rot"><b>04</b>Depois da festa</div>
        <h3>A lembrança fica com você</h3>
        <p>[Como os convidados mandam fotos e recados e onde eles ficam guardados.]</p>
        <div class="gb-chips"><span>Álbum</span><span>Mural de recados</span><span>QR Code na mesa</span></div>
      </div>
      <div class="gb-palco"><div class="gb-cel"><div class="gb-tela">
        <small>Álbum da festa</small><b>[48] fotos</b>
        <div class="gb-album"><i></i><i></i><i></i><i></i><i></i><i></i></div>
      </div></div></div>
    </div>
  </div>
</section>

<section class="gb-sec gb-escuro">
  <div class="gb-w gb-duas-col">
    <div class="revelar">
      <span class="gb-chapeu">No dia da festa</span>
      <h2 class="gb-t">No grande dia, <em>todo mundo participa</em></h2>
      <p class="gb-lead">[Destaque um recurso marcante do serviço, como fotos na TV, brincadeiras ou mural ao vivo.]</p>
    </div>
    <ul class="gb-lista revelar">
      <li><b>[Recurso 1]</b><span>[Uma frase curta sobre o recurso.]</span></li>
      <li><b>[Recurso 2]</b><span>[Uma frase curta sobre o recurso.]</span></li>
      <li><b>[Recurso 3]</b><span>[Uma frase curta sobre o recurso.]</span></li>
    </ul>
  </div>
</section>

<section class="gb-sec gb-claro" id="recursos">
  <div class="gb-w">
    <div class="gb-centro revelar">
      <span class="gb-chapeu gb-chapeu-claro">Recursos</span>
      <h2 class="gb-t">Do bolo à lembrancinha, <em>tudo organizado</em></h2>
    </div>
    <div class="gb-cartoes">
      <div class="gb-cartao revelar" style="--c:#F6C23A"><span class="gb-ic">⏳</span><b>Contagem regressiva</b><span>[Quanto falta para a festa, sempre à vista.]</span></div>
      <div class="gb-cartao revelar" style="--c:#EF4B2C"><span class="gb-ic">💌</span><b>Convite digital</b><span>[Convite com o tema da festa, enviado pelo WhatsApp.]</span></div>
      <div class="gb-cartao revelar" style="--c:#5DB7E5"><span class="gb-ic">✅</span><b>Confirmação de presença</b><span>[Cada família confirma sem cadastro.]</span></div>
      <div class="gb-cartao revelar" style="--c:#9CC23A"><span class="gb-ic">📝</span><b>Lista de tarefas</b><span>[Do bolo à lembrancinha, nada fica para trás.]</span></div>
      <div class="gb-cartao revelar" style="--c:#7B3FB0"><span class="gb-ic">🧾</span><b>Gastos e orçamento</b><span>[Quanto já foi gasto e quanto custa cada convidado.]</span></div>
      <div class="gb-cartao revelar" style="--c:#E47800"><span class="gb-ic">🎁</span><b>Lista de presentes</b><span>[Sugestões de presente para os convidados escolherem.]</span></div>
    </div>
  </div>
</section>

<section class="gb-sec gb-branco" id="tipos">
  <div class="gb-w">
    <div class="gb-centro revelar">
      <span class="gb-chapeu gb-chapeu-claro">Tipos de festa</span>
      <h2 class="gb-t">Para todo tipo de <em>comemoração</em></h2>
    </div>
    <div class="gb-tipos revelar">
      <div style="--c:#FFD8E4"><span>🎂</span><b>Aniversário infantil</b><small>O mais procurado</small></div>
      <div style="--c:#FFE9C7"><span>🥳</span><b>Aniversário adulto</b></div>
      <div style="--c:#E6D9FF"><span>👑</span><b>15 anos</b></div>
      <div style="--c:#D9F1FF"><span>🍼</span><b>Chá de bebê</b></div>
      <div style="--c:#E3F5D3"><span>🎓</span><b>Formatura</b></div>
      <div style="--c:#FFE1DA"><span>💍</span><b>Casamento</b></div>
    </div>
  </div>
</section>

<section class="gb-sec gb-claro">
  <div class="gb-w">
    <div class="gb-centro revelar">
      <span class="gb-chapeu gb-chapeu-claro">Quem já festejou</span>
      <h2 class="gb-t">O que dizem <em>os anfitriões</em></h2>
    </div>
    <div class="gb-depos">
      <blockquote class="revelar"><p>“[Depoimento real de um cliente, com a autorização dele.]”</p><cite>[Nome] · [Cidade]</cite></blockquote>
      <blockquote class="revelar"><p>“[Depoimento real de um cliente, com a autorização dele.]”</p><cite>[Nome] · [Cidade]</cite></blockquote>
      <blockquote class="revelar"><p>“[Depoimento real de um cliente, com a autorização dele.]”</p><cite>[Nome] · [Cidade]</cite></blockquote>
    </div>
  </div>
</section>

<section class="gb-sec gb-branco" id="duvidas">
  <div class="gb-w">
    <div class="gb-centro revelar"><span class="gb-chapeu gb-chapeu-claro">Dúvidas</span><h2 class="gb-t">Perguntas <em>frequentes</em></h2></div>
    <div class="gb-faq">
      <details><summary>[Pergunta frequente 1]</summary><p>[Resposta curta e direta.]</p></details>
      <details><summary>[Pergunta frequente 2]</summary><p>[Resposta curta e direta.]</p></details>
      <details><summary>[Pergunta frequente 3]</summary><p>[Resposta curta e direta.]</p></details>
      <details><summary>[Pergunta frequente 4]</summary><p>[Resposta curta e direta.]</p></details>
    </div>
  </div>
</section>

<section class="gb-sec gb-escuro gb-centro">
  <div class="gb-w revelar">
    <h2 class="gb-t">Bora tirar a festa <em>do papel?</em></h2>
    <p class="gb-lead">[Chamada final curta convidando a começar.]</p>
    <div class="gb-acoes gb-acoes-centro"><a class="gb-btn gb-btn-p" data-whatsapp="Olá! Quero organizar a minha festa." href="#">Criar minha festa</a></div>
  </div>
</section>

<footer class="gb-rodape">
  <a href="#inicio" class="gb-logo"><span class="gb-logo-ic">🎈</span>Festa<b>Vila</b></a>
  <nav><a href="#como">Como funciona</a><a href="#recursos">Recursos</a><a href="#duvidas">Dúvidas</a><a href="#">Termos</a><a href="#">Privacidade</a></nav>
  <p>© <span data-ano></span> [Nome da empresa] · [contato@empresa.com.br]</p>
</footer>
`;

const BASE_CSS = `
:root {
  --gb-roxo: #5B2E83; --gb-noite: #2A1240; --gb-tinta: #2B1840; --gb-texto: #4E3F5E;
  --gb-coral: #EF4B2C; --gb-coral2: #B8341C; --gb-amarelo: #F6C23A; --gb-azul: #5DB7E5; --gb-verde: #9CC23A;
  --gb-lilas: #F3EAFE; --gb-creme: #FFF8EE;
  --gb-tit: 'Montserrat', system-ui, sans-serif; --gb-txt: 'Inter', system-ui, sans-serif;
}
body { margin: 0; font: 16px/1.55 var(--gb-txt); color: var(--gb-tinta); background: #fff; }
.gb-w { max-width: 1120px; margin: 0 auto; padding: 0 20px; }
.gb-centro { text-align: center; }
.gb-centro .gb-lead { margin-left: auto; margin-right: auto; }

/* topo */
.gb-topo { position: sticky; top: 0; z-index: 10; display: flex; align-items: center; gap: 24px; padding: 12px max(4vw, 18px); background: rgba(255, 255, 255, .94); backdrop-filter: blur(8px); border-bottom: 1px solid #EFE6F5; }
.gb-logo { display: inline-flex; align-items: center; gap: 8px; font: 800 22px var(--gb-tit); color: var(--gb-tinta); text-decoration: none; }
.gb-logo b { color: var(--gb-coral); font-style: italic; }
.gb-logo-ic { width: 36px; height: 36px; border-radius: 12px; background: var(--gb-lilas); display: grid; place-items: center; font-size: 20px; }
.gb-menu { display: flex; gap: 22px; margin-left: auto; }
.gb-menu a { color: var(--gb-texto); text-decoration: none; font-weight: 500; }
.gb-menu a:hover { color: var(--gb-roxo); }

/* botões */
.gb-btn { display: inline-flex; align-items: center; justify-content: center; min-height: 52px; padding: 0 24px; border-radius: 16px; font: 700 16px var(--gb-txt); text-decoration: none; border: 2px solid transparent; }
.gb-btn-p { background: var(--gb-coral); color: #fff; box-shadow: 0 6px 0 var(--gb-coral2); }
.gb-btn-p:hover { transform: translateY(-1px); }
.gb-btn-o { border-color: rgba(255, 255, 255, .5); color: #fff; }
.gb-btn-peq { min-height: 42px; padding: 0 16px; font-size: 14px; box-shadow: 0 4px 0 var(--gb-coral2); }

/* faixas de cor */
.gb-escuro { background: var(--gb-noite); color: #fff; position: relative; overflow: hidden; }
.gb-escuro::before { content: ""; position: absolute; inset: 0; pointer-events: none; background: radial-gradient(600px 320px at 88% 8%, rgba(239, 75, 44, .28), transparent 70%), radial-gradient(520px 320px at 0% 100%, rgba(93, 183, 229, .18), transparent 70%); }
.gb-escuro > * { position: relative; }
.gb-branco { background: #fff; }
.gb-claro { background: linear-gradient(#F7F0FF, #fff); }
.gb-sec { padding: clamp(56px, 8vw, 96px) 0; }

/* títulos */
.gb-chapeu { display: inline-flex; gap: 6px; align-items: center; font-size: 13px; font-weight: 600; padding: 6px 14px; border-radius: 999px; background: rgba(255, 255, 255, .1); border: 1px solid rgba(255, 255, 255, .2); }
.gb-chapeu-claro { background: var(--gb-lilas); border-color: #E6D6FB; color: var(--gb-roxo); }
.gb-t { font-family: var(--gb-tit); font-weight: 800; line-height: 1.08; letter-spacing: -.01em; margin: 14px 0 0; }
.gb-t em { font-style: italic; color: var(--gb-coral); }
.gb-escuro .gb-t em { color: var(--gb-amarelo); }
h1.gb-t { font-size: clamp(38px, 6.4vw, 66px); }
h2.gb-t { font-size: clamp(30px, 4.6vw, 46px); }
.gb-lead { font-size: 18px; margin: 16px 0 0; max-width: 36em; opacity: .92; }
.gb-acoes { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 26px; }
.gb-acoes-centro { justify-content: center; }
.gb-selos { display: flex; flex-wrap: wrap; gap: 8px 18px; margin-top: 22px; font-size: 14px; opacity: .85; }
.gb-selos span::before { content: "✓ "; color: var(--gb-verde); font-weight: 700; }

/* herói */
.gb-heroi { padding: clamp(48px, 8vw, 96px) 0; }
.gb-heroi-grade { display: grid; grid-template-columns: 1.1fr .9fr; gap: 40px; align-items: center; }
.gb-heroi-arte { position: relative; display: grid; place-items: center; min-height: 400px; }
.gb-confete { position: absolute; width: 16px; height: 16px; border-radius: 3px; transform: rotate(25deg); }
.gb-confete.c1 { background: var(--gb-amarelo); top: 8%; left: 12%; }
.gb-confete.c2 { background: var(--gb-coral); top: 22%; right: 8%; width: 12px; height: 26px; }
.gb-confete.c3 { background: var(--gb-azul); bottom: 14%; left: 6%; border-radius: 50%; }
.gb-confete.c4 { background: var(--gb-verde); bottom: 6%; right: 18%; }
.gb-confete.c5 { background: #fff; top: 48%; left: 2%; width: 10px; height: 10px; border-radius: 50%; }

/* celular de demonstração */
.gb-cel { width: 230px; border-radius: 36px; background: #17101F; padding: 10px; box-shadow: 0 30px 60px rgba(0, 0, 0, .3); }
.gb-cel::before { content: ""; display: block; width: 70px; height: 6px; border-radius: 9px; background: #3A2E46; margin: 2px auto 8px; }
.gb-tela { background: #FFF9FC; border-radius: 26px; padding: 14px; color: var(--gb-tinta); min-height: 330px; font-size: 13px; }
.gb-tela small { display: block; color: #7B6A8C; font-size: 11.5px; }
.gb-tela b { display: block; font-size: 16px; color: var(--gb-roxo); margin-bottom: 4px; }
.gb-lin { display: flex; justify-content: space-between; align-items: center; background: #fff; border: 1px solid #F1E2EA; border-radius: 12px; padding: 9px 10px; margin-top: 8px; }
.gb-ok { color: #2B9A4B; } .gb-pend { color: var(--gb-coral); }
.gb-bt { background: var(--gb-coral); color: #fff; border-radius: 12px; padding: 10px; text-align: center; font-weight: 700; margin-top: 12px; }
.gb-duas { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-top: 12px; }
.gb-duas span { border-radius: 12px; padding: 12px 0; text-align: center; font-weight: 700; }
.gb-sim { background: #2FBF63; color: #fff; } .gb-nao { background: #F1E6EC; color: var(--gb-texto); }
.gb-tela-convite { background: linear-gradient(160deg, #FFE1EC, #FFF4D6); text-align: center; padding-top: 40px; }
.gb-convite-tag { display: inline-block; background: #fff; color: var(--gb-coral); font-weight: 700; border-radius: 999px; padding: 4px 12px; font-size: 12px; margin-bottom: 14px; }
.gb-tela-convite b { font: 800 24px/1.1 var(--gb-tit); margin: 0 0 8px; }
.gb-album { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; margin-top: 10px; }
.gb-album i { aspect-ratio: 1; border-radius: 10px; background: linear-gradient(135deg, #FFD8E4, #D9F1FF); }
.gb-album i:nth-child(2n) { background: linear-gradient(135deg, #FFE9C7, #E6D9FF); }

/* faixa de destaques */
.gb-faixa { background: var(--gb-amarelo); padding: 22px 0; }
.gb-faixa-grade { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; text-align: center; }
.gb-faixa b { display: block; font: 800 28px var(--gb-tit); color: var(--gb-tinta); }
.gb-faixa span { font-size: 14px; color: #5A4520; }

/* jornada */
.gb-passo { display: grid; grid-template-columns: 1fr 1fr; gap: 40px; align-items: center; margin-top: 64px; }
.gb-inv .gb-palco { order: -1; }
.gb-rot { font-size: 13px; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; color: var(--gb-coral); }
.gb-rot b { color: var(--gb-roxo); margin-right: 6px; }
.gb-passo h3 { font: 800 clamp(26px, 3.4vw, 36px)/1.12 var(--gb-tit); margin: 8px 0 0; }
.gb-passo p { font-size: 17px; color: var(--gb-texto); margin: 10px 0 0; }
.gb-chips { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 14px; }
.gb-chips span { font-size: 13px; font-weight: 600; padding: 6px 12px; border-radius: 999px; background: var(--gb-lilas); color: var(--gb-roxo); }
.gb-palco { border-radius: 32px; background: linear-gradient(135deg, #F3EAFE, #FFE9E4); display: grid; place-items: center; padding: 36px 0; }

/* lista no escuro */
.gb-duas-col { display: grid; grid-template-columns: 1fr 1fr; gap: 40px; align-items: center; }
.gb-lista { list-style: none; padding: 0; margin: 0; display: grid; gap: 12px; }
.gb-lista li { padding: 16px 18px; border-radius: 18px; background: rgba(255, 255, 255, .07); border: 1px solid rgba(255, 255, 255, .14); }
.gb-lista b { display: block; font-size: 17px; }
.gb-lista span { opacity: .85; }

/* recursos */
.gb-cartoes { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; margin-top: 36px; }
.gb-cartao { background: #fff; border-radius: 22px; padding: 22px; border: 1px solid #EFE3F7; border-top: 6px solid var(--c); box-shadow: 0 8px 24px rgba(91, 46, 131, .07); }
.gb-ic { font-size: 32px; display: block; }
.gb-cartao b { display: block; font: 800 19px var(--gb-tit); margin-top: 10px; }
.gb-cartao span { display: block; color: var(--gb-texto); margin-top: 4px; }

/* tipos de festa */
.gb-tipos { display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; margin-top: 34px; }
.gb-tipos div { background: var(--c); border-radius: 22px; padding: 22px; text-align: center; }
.gb-tipos span { font-size: 38px; display: block; }
.gb-tipos b { display: block; font: 800 18px var(--gb-tit); margin-top: 6px; }
.gb-tipos small { display: inline-block; margin-top: 6px; background: var(--gb-roxo); color: #fff; border-radius: 999px; padding: 3px 10px; font-size: 12px; font-weight: 600; }

/* depoimentos */
.gb-depos { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; margin-top: 34px; }
.gb-depos blockquote { margin: 0; background: #fff; border-radius: 22px; padding: 22px; border: 1px solid #EFE3F7; }
.gb-depos p { margin: 0; font-size: 16px; }
.gb-depos cite { display: block; margin-top: 12px; font-style: normal; font-weight: 700; color: var(--gb-roxo); }

/* perguntas */
.gb-faq { max-width: 760px; margin: 28px auto 0; }
.gb-faq details { background: #fff; border: 1px solid #EFE3F7; border-radius: 18px; padding: 4px 20px; margin-top: 10px; }
.gb-faq summary { cursor: pointer; font-weight: 600; font-size: 17px; padding: 15px 0; list-style: none; display: flex; justify-content: space-between; gap: 12px; }
.gb-faq summary::after { content: "+"; color: var(--gb-coral); font-weight: 700; font-size: 22px; line-height: 1; }
.gb-faq details[open] summary::after { content: "–"; }
.gb-faq p { margin: 0 0 16px; color: var(--gb-texto); }

/* rodapé */
.gb-rodape { background: #1C0C2C; color: #CDBFDC; text-align: center; padding: 40px max(5vw, 18px); display: flex; flex-direction: column; gap: 16px; align-items: center; }
.gb-rodape .gb-logo { color: #fff; }
.gb-rodape .gb-logo-ic { background: rgba(255, 255, 255, .1); }
.gb-rodape nav { display: flex; gap: 18px; flex-wrap: wrap; justify-content: center; }
.gb-rodape a { color: #fff; text-decoration: none; }
.gb-rodape p { margin: 0; font-size: 14px; }

/* montagem na rolagem */
.revelar { opacity: 0; transform: translateY(24px); transition: opacity .6s ease, transform .6s ease; }
.revelar.visivel { opacity: 1; transform: none; }
@media (prefers-reduced-motion: reduce) { .revelar { opacity: 1; transform: none; transition: none; } }

@media (max-width: 900px) {
  .gb-menu { display: none; }
  .gb-topo .gb-btn { margin-left: auto; }
  .gb-heroi-grade, .gb-passo, .gb-duas-col { grid-template-columns: 1fr; }
  .gb-inv .gb-palco { order: 0; }
  .gb-cartoes, .gb-tipos, .gb-depos { grid-template-columns: repeat(2, 1fr); }
  .gb-heroi-arte { min-height: 0; }
}
@media (max-width: 560px) {
  .gb-cartoes, .gb-tipos, .gb-depos { grid-template-columns: 1fr; }
  .gb-faixa-grade { grid-template-columns: 1fr; }
  .gb-logo { font-size: 19px; }
}
`;

// ---------------------------------------------------------------------------------------------
// 2) Site da Festa: convite digital e página do evento (data, local, confirmação pelo WhatsApp, presentes)
const FESTA_HTML = `
<header class="gb-topo gb-topo-festa">
  <a href="#convite" class="gb-logo"><span class="gb-logo-ic">🎂</span>Festa da <b>Lara</b></a>
  <nav class="gb-menu" aria-label="Seções"><a href="#quando">Quando e onde</a><a href="#programacao">Programação</a><a href="#presentes">Presentes</a></nav>
  <a class="gb-btn gb-btn-p gb-btn-peq" data-whatsapp="Oi! Confirmo presença na festa da Lara." href="#">Confirmar presença</a>
</header>

<section class="gb-capa" id="convite">
  <i class="gb-confete c1"></i><i class="gb-confete c2"></i><i class="gb-confete c3"></i><i class="gb-confete c4"></i><i class="gb-confete c5"></i>
  <div class="gb-w gb-centro revelar">
    <div class="gb-baloes" aria-hidden="true"><i></i><i></i><i></i></div>
    <span class="gb-chapeu gb-chapeu-claro">Você está convidado!</span>
    <h1 class="gb-t">A <em>Lara</em> faz 6 anos</h1>
    <p class="gb-lead">[Uma frase carinhosa convidando para a festa e contando o tema.]</p>
    <div class="gb-data-grande"><span>[Sábado]</span><b>[00]</b><span>[de mês]</span></div>
    <div class="gb-acoes gb-acoes-centro">
      <a class="gb-btn gb-btn-p" data-whatsapp="Oi! Confirmo presença na festa da Lara." href="#">Confirmar presença</a>
      <a class="gb-btn gb-btn-claro" href="#quando">Ver o local</a>
    </div>
  </div>
</section>

<section class="gb-sec gb-branco" id="quando">
  <div class="gb-w">
    <div class="gb-centro revelar"><span class="gb-chapeu gb-chapeu-claro">Quando e onde</span><h2 class="gb-t">Anote na <em>agenda</em></h2></div>
    <div class="gb-infos">
      <div class="revelar" style="--c:#FFD8E4"><span>📅</span><b>Data</b><p>[Sábado, 00 de mês de 0000]</p></div>
      <div class="revelar" style="--c:#FFE9C7"><span>⏰</span><b>Horário</b><p>[Das 16h às 20h]</p></div>
      <div class="revelar" style="--c:#D9F1FF"><span>📍</span><b>Local</b><p>[Nome do salão] · [Rua, número, bairro, cidade]</p><a href="https://maps.google.com/" target="_blank" rel="noopener">Abrir no mapa →</a></div>
      <div class="revelar" style="--c:#E3F5D3"><span>👗</span><b>Traje</b><p>[Esporte fino, fantasia do tema ou à vontade]</p></div>
    </div>
  </div>
</section>

<section class="gb-sec gb-escuro gb-centro">
  <div class="gb-w revelar">
    <span class="gb-chapeu">Confirmação de presença</span>
    <h2 class="gb-t">Você vem? <em>Conta pra gente!</em></h2>
    <p class="gb-lead">[Peça para confirmar até uma data e informar quantos adultos e crianças vão.]</p>
    <div class="gb-acoes gb-acoes-centro"><a class="gb-btn gb-btn-p" data-whatsapp="Oi! Confirmo presença na festa da Lara. Vamos [0] adultos e [0] crianças." href="#">Confirmar pelo WhatsApp</a></div>
    <p class="gb-nota">Confirme até [00 de mês].</p>
  </div>
</section>

<section class="gb-sec gb-claro" id="programacao">
  <div class="gb-w">
    <div class="gb-centro revelar"><span class="gb-chapeu gb-chapeu-claro">Programação</span><h2 class="gb-t">Como vai ser <em>a festa</em></h2></div>
    <ol class="gb-linha">
      <li class="revelar"><b>[16h]</b><span>[Chegada e recepção]</span></li>
      <li class="revelar"><b>[17h]</b><span>[Brincadeiras e recreação]</span></li>
      <li class="revelar"><b>[18h30]</b><span>[Parabéns e bolo]</span></li>
      <li class="revelar"><b>[19h]</b><span>[Lembrancinhas e despedida]</span></li>
    </ol>
  </div>
</section>

<section class="gb-sec gb-branco" id="presentes">
  <div class="gb-w">
    <div class="gb-centro revelar"><span class="gb-chapeu gb-chapeu-claro">Lista de presentes</span><h2 class="gb-t">Ideias de <em>presente</em></h2><p class="gb-lead">[Sugestões para quem quiser presentear. Sua presença já é o melhor presente!]</p></div>
    <div class="gb-presentes">
      <div class="revelar"><span>🧸</span><b>[Sugestão de presente]</b><small>[Tamanho, cor ou loja]</small></div>
      <div class="revelar"><span>📚</span><b>[Sugestão de presente]</b><small>[Tamanho, cor ou loja]</small></div>
      <div class="revelar"><span>🎨</span><b>[Sugestão de presente]</b><small>[Tamanho, cor ou loja]</small></div>
      <div class="revelar"><span>👟</span><b>[Sugestão de presente]</b><small>[Tamanho, cor ou loja]</small></div>
    </div>
  </div>
</section>

<section class="gb-sec gb-claro">
  <div class="gb-w">
    <div class="gb-centro revelar"><span class="gb-chapeu gb-chapeu-claro">Galeria</span><h2 class="gb-t">Fotos <em>da Lara</em></h2></div>
    <div class="gb-galeria revelar"><i></i><i></i><i></i><i></i><i></i><i></i></div>
    <p class="gb-nota gb-centro">[Troque os quadros por fotos no editor.]</p>
  </div>
</section>

<section class="gb-sec gb-escuro gb-centro">
  <div class="gb-w revelar">
    <h2 class="gb-t">Deixe um <em>recado</em> para a Lara</h2>
    <p class="gb-lead">[Convide os convidados a mandarem um recado ou um áudio de parabéns.]</p>
    <div class="gb-acoes gb-acoes-centro"><a class="gb-btn gb-btn-p" data-whatsapp="Recado para a Lara: " href="#">Mandar recado</a></div>
  </div>
</section>

<footer class="gb-rodape">
  <p>Com carinho, [nomes da família] · <span data-ano></span></p>
</footer>
`;

const FESTA_CSS = BASE_CSS + `
/* site da festa */
.gb-topo-festa { background: rgba(255, 248, 238, .94); }
.gb-capa { position: relative; overflow: hidden; padding: clamp(60px, 10vw, 120px) 0; background: radial-gradient(circle at 20% 20%, #FFE1EC, transparent 45%), radial-gradient(circle at 85% 30%, #E6D9FF, transparent 45%), radial-gradient(circle at 50% 100%, #FFF1C9, transparent 55%), var(--gb-creme); }
.gb-capa h1.gb-t { font-size: clamp(44px, 9vw, 86px); color: var(--gb-roxo); }
.gb-baloes { display: flex; justify-content: center; gap: 6px; margin-bottom: 44px; }
.gb-baloes i { width: 42px; height: 52px; border-radius: 50% 50% 46% 46%; background: var(--gb-coral); position: relative; }
.gb-baloes i:nth-child(2) { background: var(--gb-amarelo); transform: translateY(-14px); }
.gb-baloes i:nth-child(3) { background: var(--gb-azul); }
.gb-baloes i::after { content: ""; position: absolute; left: 50%; top: 100%; width: 1.5px; height: 30px; background: var(--gb-roxo); }
.gb-data-grande { display: inline-flex; align-items: center; gap: 14px; margin-top: 26px; padding: 14px 26px; border-radius: 22px; background: #fff; box-shadow: 0 12px 30px rgba(91, 46, 131, .12); font-weight: 600; color: var(--gb-texto); }
.gb-data-grande b { font: 800 46px/1 var(--gb-tit); color: var(--gb-coral); }
.gb-btn-claro { background: #fff; color: var(--gb-roxo); border-color: #E6D6FB; }
.gb-infos { display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px; margin-top: 34px; }
.gb-infos div { background: var(--c); border-radius: 22px; padding: 22px; }
.gb-infos span { font-size: 30px; }
.gb-infos b { display: block; font: 800 18px var(--gb-tit); margin-top: 6px; }
.gb-infos p { margin: 4px 0 0; color: var(--gb-texto); }
.gb-infos a { display: inline-block; margin-top: 8px; color: var(--gb-roxo); font-weight: 700; }
.gb-nota { font-size: 14px; opacity: .8; margin-top: 14px; }
.gb-linha { list-style: none; padding: 0; margin: 34px auto 0; max-width: 620px; position: relative; }
.gb-linha::before { content: ""; position: absolute; left: 58px; top: 8px; bottom: 8px; width: 3px; background: #E6D6FB; border-radius: 3px; }
.gb-linha li { display: grid; grid-template-columns: 90px 1fr; gap: 20px; align-items: center; padding: 12px 0; position: relative; }
.gb-linha li::before { content: ""; position: absolute; left: 52px; width: 15px; height: 15px; border-radius: 50%; background: var(--gb-coral); border: 3px solid #fff; box-shadow: 0 0 0 2px var(--gb-coral); }
.gb-linha b { font: 800 18px var(--gb-tit); color: var(--gb-roxo); }
.gb-linha span { background: #fff; border: 1px solid #EFE3F7; border-radius: 16px; padding: 12px 16px; }
.gb-presentes { display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px; margin-top: 34px; }
.gb-presentes div { background: #fff; border: 1px solid #EFE3F7; border-radius: 22px; padding: 22px; text-align: center; box-shadow: 0 8px 24px rgba(91, 46, 131, .06); }
.gb-presentes span { font-size: 38px; display: block; }
.gb-presentes b { display: block; margin-top: 8px; }
.gb-presentes small { color: var(--gb-texto); }
.gb-galeria { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; margin-top: 30px; }
.gb-galeria i { aspect-ratio: 4 / 3; border-radius: 20px; background: linear-gradient(135deg, #FFD8E4, #D9F1FF); }
.gb-galeria i:nth-child(2n) { background: linear-gradient(135deg, #FFE9C7, #E6D9FF); }
@media (max-width: 900px) { .gb-infos, .gb-presentes { grid-template-columns: repeat(2, 1fr); } }
@media (max-width: 560px) { .gb-infos, .gb-presentes, .gb-galeria { grid-template-columns: 1fr; } .gb-data-grande b { font-size: 38px; } }
`;

const FONTES = 'Montserrat:ital,wght@0,800;1,800|Inter:wght@400;500;600;700';

export const MODELOS_GABRIELA_PATRICIA = [
  {
    chave: 'gabriela-patricia/plataforma-de-festas',
    pseudonimo: 'Gabriela Patricia',
    nome: 'Plataforma de Festas',
    segmento: 'Festas e eventos',
    descricao: 'Landing de serviço ou app de festas: herói roxo-escuro com celular de demonstração, faixa de destaques, jornada em 4 passos com celulares (lista, convite, confirmação, álbum), recurso do dia da festa, recursos em cartões, tipos de festa, depoimentos, perguntas em sanfona e chamada final para o WhatsApp.',
    html: PLATAFORMA_HTML.trim(),
    css: BASE_CSS.trim(),
    fontes: FONTES,
    vitrine: true,
  },
  {
    chave: 'gabriela-patricia/site-da-festa',
    pseudonimo: 'Gabriela Patricia',
    nome: 'Site da Festa',
    segmento: 'Convite e página do evento',
    descricao: 'Convite digital da festa: capa com balões e confete, data em destaque, quando e onde com mapa, confirmação de presença pelo WhatsApp, programação em linha do tempo, lista de presentes, galeria de fotos e mural de recados.',
    html: FESTA_HTML.trim(),
    css: FESTA_CSS.trim(),
    fontes: FONTES,
    vitrine: true,
  },
];
