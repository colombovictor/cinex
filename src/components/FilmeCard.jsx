import { Link } from 'react-router-dom'
import Poster from './Poster'

export default function FilmeCard({ filme, favoritos, alternarFavorito }) {
  const salvo = favoritos.includes(filme.id)
  let nomeBotao = 'Adicionar ' + filme.titulo + ' aos favoritos'
  if (salvo) {
    nomeBotao = 'Remover ' + filme.titulo + ' dos favoritos'
  }

  return (
    <article className="filme-card">
      <Link to={'/filme/' + filme.id} aria-label={'Detalhes de ' + filme.titulo}>
        <Poster filme={filme} />
      </Link>
      <div className="card-info">
        <h3>{filme.titulo}</h3>
        <p>{filme.genero} | {filme.ano}</p>
        <p>Nota: {filme.nota.toFixed(1)}</p>
        <div className="card-actions">
          <Link className="btn primary" to={'/filme/' + filme.id}>Detalhes</Link>
          <button className="btn secondary" aria-label={nomeBotao} aria-pressed={salvo}
            onClick={() => alternarFavorito(filme.id)}>
            {salvo ? 'Salvo' : 'Favorito'}
          </button>
        </div>
      </div>
    </article>
  )
}
