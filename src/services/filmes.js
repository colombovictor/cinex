import axios from 'axios'

export async function buscarFilmes() {
  const resposta = await axios.get(import.meta.env.BASE_URL + 'data/filmes.json')
  return resposta.data
}

export function listarGeneros(filmes) {
  const generos = []
  for (const filme of filmes) {
    if (!generos.includes(filme.genero)) {
      generos.push(filme.genero)
    }
  }
  return generos.sort()
}
