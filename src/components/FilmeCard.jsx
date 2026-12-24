import { Link } from 'react-router-dom'
import Poster from './Poster'

export default function FilmeCard({ filme, favoritos, alternarFavorito }) {
  const salvo = favoritos.includes(filme.id)
  return (
    <article className="filme-card">
      <Link to={'/filme/' + filme.id} aria-label={'Detalhes de ' + filme.titulo}>
        <Poster filme={filme} />
      </Link>
      <div className="card-info">
        <h3><Link to={'/filme/' + filme.id}>{filme.titulo}</Link></h3>
        <p>{filme.genero} | {filme.ano}</p>
        <p>Nota: {filme.nota.toFixed(1)}</p>
        <div className="card-actions">
          <Link className="btn primary" to={'/filme/' + filme.id}>Detalhes</Link>
          <button className={'btn secondary ' + (salvo ? 'saved' : '')}
            aria-label={(salvo ? 'Remover ' : 'Adicionar ') + filme.titulo + (salvo ? ' dos favoritos' : ' aos favoritos')}
            aria-pressed={salvo} onClick={() => alternarFavorito(filme.id)}>
            {salvo ? '♥ Salvo' : '♡ Favorito'}
          </button>
        </div>
      </div>
    </article>
  )
}
