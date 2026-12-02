// Login e primeiro acesso (criação do administrador com o código de instalação).
import { sb, esc, texto, chamar, loginParaEmail, aviso, aoEnviar } from '../nucleo.js';

export function mostrar(raiz, modo, aoEntrar) {
  const instalar = modo === 'instalar';
  raiz.innerHTML = `
  <div class="login">
    <main>
      <img src="img/bkw-assinatura-clara.svg" alt="BK WebBuilder" style="width:100%;max-width:340px;height:auto">
      <div style="text-align:center;display:flex;flex-direction:column;gap:6px">
        <h1 style="font-size:22px">${instalar ? 'Primeiro acesso' : esc(texto('login_titulo', 'PAINEL BK WEBBUILDER'))}</h1>
        <p class="sub" style="margin:0">${instalar ? 'Crie o usuário administrador com o código de instalação.' : esc(texto('login_subtitulo', 'Entre com o login liberado pela administração.'))}</p>
      </div>
      <form id="f" autocomplete="on">
        ${instalar ? `
        <label class="campo">Código de instalação<input name="codigo" required autocomplete="off"></label>
        <label class="campo">Seu nome<input name="nome" required maxlength="80"></label>` : ''}
        <label class="campo">Usuário<input name="login" required autocomplete="username" placeholder="seu.usuario" autocapitalize="none"></label>
        <label class="campo">Senha<input name="senha" type="password" required autocomplete="${instalar ? 'new-password' : 'current-password'}" minlength="${instalar ? 8 : 1}"></label>
        <button class="btn principal" type="submit">${instalar ? 'Criar administrador' : 'Entrar'}</button>
        <p class="aviso" style="text-align:center">${instalar ? '<a href="#/login">Voltar ao login</a>' : esc(texto('login_rodape', 'Acesso restrito à equipe da BK Serviços & Sistemas.'))}</p>
        <p class="aviso" style="text-align:center;margin-top:-6px"><a href="../">← Voltar ao site da BK WebBuilder</a></p>
      </form>
    </main>
    <footer class="sub" style="display:flex;gap:18px;flex-wrap:wrap;justify-content:center;color:#B8B0A6">
      <span>${esc(texto('rodape', 'BK WebBuilder · o Construtor da BK Serviços & Sistemas'))}</span>
      <a href="https://bkservicoss.github.io/equipe/" style="color:#B8B0A6">Acesso liberado pela Área da Equipe da BK</a>
    </footer>
  </div>`;

  aoEnviar(raiz.querySelector('#f'), async (dados) => {
    const login = String(dados.get('login') || '').trim().toLowerCase();
    const senha = String(dados.get('senha') || '');
    try {
      if (instalar) {
        await chamar('admin', { acao: 'primeiro_admin', codigo: dados.get('codigo').trim(), nome: dados.get('nome'), login, senha });
        aviso('Administrador criado. Entrando…');
      }
      const { error } = await sb.auth.signInWithPassword({ email: loginParaEmail(login), password: senha });
      if (error) throw new Error(/invalid/i.test(error.message) ? 'Usuário ou senha incorretos.' : error.message);
      await aoEntrar();
    } catch (e) {
      aviso(e.message, true);
    }
  });
  raiz.querySelector('input').focus();
}
