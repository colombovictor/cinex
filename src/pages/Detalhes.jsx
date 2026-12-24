import { Link, useParams } from 'react-router-dom'
import Poster from '../components/Poster'

export default function Detalhes({ filmes, favoritos, alternarFavorito }) {
  const { id } = useParams()
  const filme = filmes.find(item => item.id === Number(id))

  if (!filme) {
    return (
      <section className="section page empty">
        <h1>Filme não encontrado</h1>
        <Link className="btn primary" to="/filmes">Voltar ao catálogo</Link>
      </section>
    )
  }

  const salvo = favoritos.includes(filme.id)

  return (
    <section className="section page">
      <Link className="text-link back" to="/filmes">Voltar aos filmes</Link>
      <div className="detail">
        <Poster filme={filme} className="detail-poster" />
        <div className="detail-copy">
          <h1>{filme.titulo}</h1>
          <p>Nota: {filme.nota.toFixed(1)}</p>
          <p>Ano: {filme.ano} | Duração: {filme.duracao} min</p>
          <h2>Sinopse</h2>
          <p>{filme.sinopse}</p>
          <p>Direção: {filme.diretor}</p>
          <p>Gênero: {filme.genero}</p>
          <button className="btn primary" onClick={() => alternarFavorito(filme.id)} aria-pressed={salvo}>
            {salvo ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}
          </button>
        </div>
      </div>
    </section>
  )
}
