// Endereço do Supabase e chave PÚBLICA (publishable). Ela pode ficar no site:
// sem login, o banco só entrega os textos do login, o site da BK WebBuilder, os sites publicados
// e os modelos marcados para a vitrine (regras de RLS).
// Aqui só entra a chave pública. A chave secreta do Supabase e as chaves de e-mail nunca vão para o site.
export const SUPABASE_URL = 'https://nmrxdymgxqlgrgeizgso.supabase.co';
export const SUPABASE_CHAVE_PUBLICA = 'sb_publishable_oomuLRswW7UKZJQoE9Bu-g_ejRtVgZO';
// Banco integrado da BK Serviços & Sistemas (projeto nmrxdymgxqlgrgeizgso, sa-east-1).
// Cada sistema tem a sua área (schema) e só enxerga a dela. As Edge Functions e o bucket de imagens levam o mesmo prefixo.
export const AREA = 'webbuilder';
export const BUCKET = `${AREA}-site`;
