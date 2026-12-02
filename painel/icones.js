// Ícones de traço (ferramentas de obra e de web) dentro de um bloco arredondado, como o ícone da marca.
export const ICONES = {
  tijolo: '<path d="M9 13h22v6H9zM9 19h10v6H9zM19 19h12v6H19zM9 25h22v6H9z" stroke-linejoin="round"/><path d="M15 13v6M25 25v6"/>',
  molde: '<rect x="9" y="10" width="22" height="20" rx="2"/><path d="M9 15h22M14 20h12M14 25h7"/>',
  moeda: '<circle cx="20" cy="20" r="10"/><path d="M23.5 15.5c-1-1-2.2-1.4-3.5-1.4-2 0-3.5 1-3.5 2.7 0 3.8 7.3 1.8 7.3 5.8 0 1.8-1.6 2.9-3.8 2.9-1.5 0-2.9-.6-3.9-1.6M20 12v2.2M20 25.8V28"/>',
  chave: '<circle cx="15" cy="17" r="5"/><path d="M19 20l11 11M26 27l3-3M28.5 29.5l2-2" stroke-linecap="round"/>',
  colher: '<path d="M12 12l10 4 2 8-8-2z" stroke-linejoin="round"/><path d="M22 24l7 7" stroke-width="3" stroke-linecap="round"/>',
  martelo: '<path d="M12 13h12l3 3-3 2H12z" stroke-linejoin="round"/><path d="M18 18v13" stroke-width="3" stroke-linecap="round"/>',
  navegador: '<rect x="8" y="10" width="24" height="20" rx="3"/><path d="M8 15h24"/><circle cx="11.5" cy="12.5" r=".8"/><circle cx="14.5" cy="12.5" r=".8"/>',
  codigo: '<path d="M15 14l-6 6 6 6M25 14l6 6-6 6M22 11l-4 18" stroke-linecap="round" stroke-linejoin="round"/>',
  pincel: '<path d="M29 10L19 22" stroke-width="3" stroke-linecap="round"/><path d="M19 22c-4 0-6 2-6 7 4 0 7-2 7-6z" stroke-linejoin="round"/>',
  pessoas: '<circle cx="16" cy="16" r="4"/><circle cx="26" cy="17" r="3"/><path d="M9 30c0-4 3-7 7-7s7 3 7 7M23 30c0-3 1.5-5 4-5s4 2 4 5"/>',
  grafico: '<path d="M9 30h22M13 26v-6M19 26V14M25 26v-9" stroke-linecap="round"/>',
  foguete: '<path d="M20 9c5 3 7 9 5 15h-10c-2-6 0-12 5-15z" stroke-linejoin="round"/><circle cx="20" cy="17" r="2"/><path d="M15 24l-3 5 5-1M25 24l3 5-5-1"/>',
  xicara: '<path d="M11 17h16v6a8 8 0 0 1-16 0z" stroke-linejoin="round"/><path d="M27 19h2a3 3 0 0 1 0 6h-2M16 10c-1 2 1 3 0 5M21 10c-1 2 1 3 0 5"/>',
  loja: '<path d="M9 16l2-6h18l2 6M9 16h22v14H9zM9 16c0 2 2 3 3.5 3S16 18 16 16c0 2 2 3 4 3s4-1 4-3c0 2 2 3 3.5 3S31 18 31 16M17 30v-6h6v6" stroke-linejoin="round"/>',
  estrela: '<path d="M20 9l3.2 6.6 7.3 1-5.3 5.1 1.3 7.2L20 25.5 13.5 29l1.3-7.2-5.3-5.1 7.3-1z" stroke-linejoin="round"/>',
  whatsapp: '<path d="M11 29l1.6-4.6A9.5 9.5 0 1 1 16 27.6z" stroke-linejoin="round"/><path d="M16.5 16.5c.5 3 3 5.5 6 6.5l1.5-1.5 2 1-1 2c-4 0-9-5-9-9l2-1 1 2z" stroke-linejoin="round"/>',
};

export const CORES = ['#E47800', '#A85400', '#F0A83C', '#1A1A1A', '#4F7C8A', '#5C5650', '#B09060', '#2F6B45'];

export function bloco(icone = 'tijolo', cor = '#E47800', largura = 72) {
  const desenho = ICONES[icone] || ICONES.tijolo;
  const c = /^#[0-9a-f]{6}$/i.test(cor) ? cor : '#E47800';
  return `<svg width="${largura}" height="${largura}" viewBox="0 0 40 40" aria-hidden="true">` +
    `<rect x="1" y="1" width="38" height="38" rx="9" fill="${c}"/>` +
    `<rect x="1" y="1" width="38" height="19" rx="9" fill="#fff" opacity=".12"/>` +
    `<g fill="none" stroke="#fff" stroke-width="1.8">${desenho}</g></svg>`;
}
