import axios from 'axios'

export async function buscarFilmes() {
  const resposta = await axios.get('/data/filmes.json')
  return resposta.data
}
