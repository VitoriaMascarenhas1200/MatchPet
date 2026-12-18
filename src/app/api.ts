// Depois de publicar a API, troque SOMENTE o endereço abaixo.
const API_PRODUCAO = 'https://SUA-API.onrender.com';

const local = ['localhost', '127.0.0.1'].includes(location.hostname);
export const API_URL = `${local ? 'http://localhost:5024' : API_PRODUCAO}/api`;