// Endereço da API na nuvem (Cloudflare Worker). Vazio = modo local (dados só no aparelho).
window.BH_API = localStorage.getItem('bh-api-teste') || 'https://beerhouse-api.stereohub.workers.dev';
