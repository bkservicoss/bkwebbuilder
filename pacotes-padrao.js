// Pacotes padrão da landing da BK WebBuilder (sem valores: tudo é sob orçamento).
// Usados quando nada foi publicado em Painel → Construtor → Site da BK WebBuilder → Pacotes.
export const PACOTES = [
  { id: 'sites', nome: 'Sites', itens: [
    { nome: 'Landing page', tag: 'Para começar', det: ['página única', 'botão de WhatsApp', 'pronta para celular'], desc: 'Uma página direta ao ponto para apresentar o seu negócio e levar o cliente até a conversa.' },
    { nome: 'Site institucional', tag: 'Mais pedido', destaque: true, det: ['várias seções', 'mapa e contato', 'domínio próprio'], desc: 'Quem você é, o que faz, onde fica e como falar com você, com a cara da sua marca.' },
    { nome: 'Cardápio ou catálogo digital', tag: 'Comércios', det: ['produtos em cartões', 'pedido pelo WhatsApp'], desc: 'Seus produtos organizados, cada um com o botão de pedir direto no WhatsApp.' },
  ] },
  { id: 'sistemas', nome: 'Sites dinâmicos e sistemas', itens: [
    { nome: 'Site dinâmico', tag: 'Conteúdo que muda', det: ['painel para atualizar', 'banco de dados'], desc: 'Para quem precisa trocar conteúdo com frequência: novidades, agenda, vitrine de produtos.' },
    { nome: 'Chatbot de WhatsApp', tag: 'Atendimento', det: ['respostas automáticas', 'encaminha para humano'], desc: 'Atendimento automático para as perguntas de sempre, sem deixar o cliente esperando.' },
    { nome: 'Aplicativo de celular', tag: 'Sob medida', det: ['Android e iOS', 'escopo a combinar'], desc: 'Quando o negócio pede um aplicativo próprio, a gente desenha e constrói junto com você.' },
  ] },
  { id: 'cuidado', nome: 'Cuidado contínuo', itens: [
    { nome: 'Hospedagem e manutenção', tag: 'Mensal', det: ['site no ar', 'ajustes de conteúdo'], desc: 'A gente cuida do site no ar e faz os ajustes de texto e foto quando você precisar.' },
    { nome: 'Redesenho de site', tag: 'Repaginada', det: ['novo visual', 'mesmo endereço'], desc: 'Seu site atual ganha cara nova, fica rápido e funciona bem no celular.' },
  ] },
];

export const ADICIONAIS = ['Registro de domínio próprio', 'Textos escritos pela BK', 'Fotos e vídeo do negócio', 'E-mail profissional', 'Integração com Instagram'];
