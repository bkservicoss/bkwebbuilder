// Efeitos dos sites feitos na BK WebBuilder. Roda no visualizador (/s/) e vai embutido no HTML baixado.
// A função `ativar` não pode depender de nada de fora: ela é copiada como texto para o arquivo baixado.
//  - .revelar         ganha a classe .visivel quando entra na tela (animações de montagem na rolagem)
//  - [data-contar]    conta de 0 até o número (opcionais: data-sufixo=" dias", data-prefixo="+",
//                     data-sem-milhar para anos, que não levam ponto: 2009 e não 2.009)
//  - [data-whatsapp]  vira link do WhatsApp com o número das configurações do site e a mensagem do atributo
//  - [data-ano]       recebe o ano atual
//  - botão flutuante do WhatsApp, quando há número configurado
export function ativar(doc, cfg) {
  cfg = cfg || {};
  var reduzido = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var numero = String(cfg.whatsapp || '').replace(/\D/g, '');
  var zap = function (msg) { return 'https://wa.me/' + numero + (msg ? '?text=' + encodeURIComponent(msg) : ''); };

  doc.querySelectorAll('[data-whatsapp]').forEach(function (a) {
    if (!numero) return;
    a.setAttribute('href', zap(a.getAttribute('data-whatsapp') || cfg.mensagem || ''));
    a.setAttribute('target', '_blank');
    a.setAttribute('rel', 'noopener');
  });
  doc.querySelectorAll('[data-ano]').forEach(function (el) { el.textContent = new Date().getFullYear(); });

  function contar(el) {
    var alvo = Number(el.getAttribute('data-contar'));
    var suf = el.getAttribute('data-sufixo') || '';
    var pre = el.getAttribute('data-prefixo') || '';
    var cru = el.hasAttribute('data-sem-milhar');
    if (!isFinite(alvo)) return;
    var fmt = function (n) { return pre + (cru ? String(n) : n.toLocaleString('pt-BR')) + suf; };
    if (reduzido) { el.textContent = fmt(alvo); return; }
    var t0 = performance.now(), dur = 1400;
    (function passo(t) {
      var p = Math.min(1, (t - t0) / dur);
      el.textContent = fmt(Math.round(alvo * (1 - Math.pow(1 - p, 3))));
      if (p < 1) requestAnimationFrame(passo);
    })(t0);
  }

  var alvos = doc.querySelectorAll('.revelar, [data-contar]');
  if (!('IntersectionObserver' in window) || reduzido) {
    alvos.forEach(function (el) { el.classList.add('visivel'); if (el.hasAttribute('data-contar')) contar(el); });
  } else {
    var obs = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.add('visivel');
        if (e.target.hasAttribute('data-contar')) contar(e.target);
        e.target.querySelectorAll('[data-contar]').forEach(contar);
        obs.unobserve(e.target);
      });
    }, { threshold: 0.15 });
    alvos.forEach(function (el) { obs.observe(el); });
  }

  if (numero && !doc.getElementById('wb-zap-flutuante')) {
    var b = doc.createElement('a');
    b.id = 'wb-zap-flutuante';
    b.href = zap(cfg.mensagem || '');
    b.target = '_blank';
    b.rel = 'noopener';
    b.setAttribute('aria-label', 'Conversar pelo WhatsApp');
    b.innerHTML = '<svg viewBox="0 0 32 32" width="30" height="30" aria-hidden="true"><path fill="#fff" d="M16 3a13 13 0 0 0-11.1 19.7L3 29l6.5-1.8A13 13 0 1 0 16 3zm0 23.6c-2 0-4-.6-5.7-1.6l-.4-.2-3.9 1 1-3.8-.2-.4A10.6 10.6 0 1 1 16 26.6zm5.8-7.9c-.3-.2-1.9-.9-2.2-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7 0a8.7 8.7 0 0 1-4.3-3.8c-.3-.6.3-.5.9-1.7.1-.2 0-.4 0-.5l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6a1.2 1.2 0 0 0-.9.4 3.6 3.6 0 0 0-1.1 2.7 6.3 6.3 0 0 0 1.3 3.3 14.4 14.4 0 0 0 5.5 4.9c2 .9 2.9 1 3.9.8a3.3 3.3 0 0 0 2.2-1.5 2.7 2.7 0 0 0 .2-1.5c-.1-.1-.3-.2-.6-.3z"/></svg>';
    b.style.cssText = 'position:fixed;right:18px;bottom:18px;z-index:9999;width:58px;height:58px;border-radius:50%;background:#25D366;display:grid;place-items:center;box-shadow:0 10px 26px rgba(0,0,0,.3)';
    doc.body.appendChild(b);
  }
}

/** Endereço do Google Fonts para "Familia:eixos|Outra:eixos". Só letras, números e sinais do formato. */
export function urlFontes(fontes) {
  const familias = String(fontes || '').split('|').map((f) => f.trim()).filter((f) => /^[A-Za-z0-9 +]+(:[A-Za-z0-9@;,.]+)?$/.test(f));
  if (!familias.length) return '';
  return 'https://fonts.googleapis.com/css2?' + familias.map((f) => 'family=' + f.replace(/ /g, '+')).join('&') + '&display=swap';
}

/** Monta um arquivo HTML completo e independente (para baixar e hospedar em qualquer lugar). */
export function montarDocumento({ html, css, config, blocosCSS }) {
  const c = config || {};
  const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (x) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[x]));
  const fontes = urlFontes(c.fontes);
  const cfg = JSON.stringify({ whatsapp: c.whatsapp || '', mensagem: c.mensagem || '' }).replace(/</g, '\\u003c');
  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(c.titulo || 'Site')}</title>
${c.descricao ? `<meta name="description" content="${esc(c.descricao)}">` : ''}
${fontes ? `<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="${fontes}" rel="stylesheet">` : ''}
<style>${blocosCSS || ''}</style>
<style>${css || ''}</style>
<!-- Feito com BK WebBuilder · BK Serviços & Sistemas -->
</head>
<body>
${html || ''}
<script>(${ativar.toString()})(document, ${cfg});</script>
</body>
</html>
`;
}
