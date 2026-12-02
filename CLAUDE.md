# BK WebBuilder — site publicado (repositório gerado)

Este repositório (`bkservicoss/bkwebbuilder`) serve pelo GitHub Pages a landing page da BK WebBuilder (raiz), o painel da equipe (`/painel/`) e o visualizador dos sites dos clientes (`/s/`). Endereço: `https://bkservicoss.com.br/bkwebbuilder/`.

Projeto da BK Serviços & Sistemas.

## Não edite aqui
- **Todo o conteúdo é copiado automaticamente** da pasta `site/` do repositório privado `bkservicoss/bkwebbuilder-app` pelo workflow `.github/workflows/site.yml`. A cada publicação, tudo que estiver aqui é apagado e recopiado.
- Para mudar qualquer coisa, altere `site/` no `bkwebbuilder-app` e faça push na `main`. As instruções completas estão no `CLAUDE.md` de lá.

## Como o dono trabalha
- Não instala nada no computador: tudo pelo navegador e pela nuvem (GitHub Actions, GitHub Pages, Supabase).
- Fala português do Brasil e prefere passo a passo curto, com o caminho exato dos menus.

## Mapa
- `index.html`, `landing.css`, `landing.js` landing page. `pacotes-padrao.js` pacotes sem preços. `sanitizar.js` limpeza do HTML.
- `img/` logo e ícones.
- `painel/` ERP (Construtor, Modelos, Financeiro, Administrativo), com o GrapesJS em `painel/vendor/`.
- `s/` visualizador dos sites publicados e das prévias de modelos.
- `.nojekyll` faz o Pages servir os arquivos como estão.
- `.github/` (só aqui, não vem do `bkwebbuilder-app`): rotina **Prévia do WhatsApp** (`workflows/divulgacao.yml` + `divulgacao.py`), que a cada 30 min grava no `index.html` a prévia editada na Área da Equipe da BK. A publicação não apaga essa pasta.

## Segurança
- Este repositório é **público**. Aqui só pode existir a chave **pública** do Supabase (em `painel/config.js`). Nunca colocar tokens, chaves de e-mail ou a chave secreta do Supabase.
- Se o dono colar um token no chat: não usar, não repetir, orientar a gerar outro e salvá-lo nos Secrets do `bkwebbuilder-app`.
