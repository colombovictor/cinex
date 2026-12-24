import axios from 'axios'

export async function buscarFilmes() {
  const resposta = await axios.get(import.meta.env.BASE_URL + 'data/filmes.json')
  return resposta.data
}
