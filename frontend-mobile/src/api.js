// Endereço da API Java.
// - No navegador do PC (expo start --web): localhost funciona.
// - No celular com Expo Go: troque "localhost" pelo IP do PC na rede (ex.: 192.168.0.15),
//   descoberto com o comando "ipconfig" no Windows.
export const API_URL = 'http://localhost:8080/api/chamados';

// Funções que usam fetch para conversar com a API
export async function listarChamados() {
  const resposta = await fetch(API_URL);
  if (!resposta.ok) throw new Error('Erro ' + resposta.status);
  return resposta.json();
}

export async function buscarChamado(id) {
  const resposta = await fetch(`${API_URL}/${id}`);
  if (!resposta.ok) throw new Error('Erro ' + resposta.status);
  return resposta.json();
}
