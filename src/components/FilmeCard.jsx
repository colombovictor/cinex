import { Link } from 'react-router-dom'
import Poster from './Poster'

export default function FilmeCard({ filme, favoritos, alternarFavorito }) {
  const salvo = favoritos.includes(filme.id)
  return (
    <article className="filme-card">
      <div className="card-image">
        <Link to={'/filme/' + filme.id} aria-label={'Detalhes de ' + filme.titulo}>
          <Poster filme={filme} />
        </Link>
        <span className="rating"><span aria-hidden="true">★</span> {filme.nota.toFixed(1)}</span>
        <button className={'heart ' + (salvo ? 'saved' : '')}
          aria-label={(salvo ? 'Remover ' : 'Adicionar ') + filme.titulo + (salvo ? ' dos favoritos' : ' aos favoritos')}
          aria-pressed={salvo} onClick={() => alternarFavorito(filme.id)}>{salvo ? '♥' : '♡'}</button>
      </div>
      <div className="card-info">
        <Link to={'/filme/' + filme.id}><h3>{filme.titulo}</h3></Link>
        <p>{filme.genero}<span>·</span>{filme.ano}</p>
      </div>
    </article>
  )
}
