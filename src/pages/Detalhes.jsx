import { Link, useParams } from 'react-router-dom'
import Poster from '../components/Poster'

export default function Detalhes({ filmes, favoritos, alternarFavorito }) {
  const { id } = useParams()
  const filme = filmes.find(f => f.id === Number(id))
  if (!filme) return <section className="section page empty"><h1>Filme não encontrado</h1><Link className="btn primary" to="/filmes">Voltar ao catálogo</Link></section>
  const salvo = favoritos.includes(filme.id)
  return (
    <section className="section page">
      <Link className="text-link back" to="/filmes">← Voltar aos filmes</Link>
      <div className="detail">
        <Poster filme={filme} className="detail-poster" />
        <div className="detail-copy">
          <span className="eyebrow">{filme.genero}</span><h1>{filme.titulo}</h1>
          <div className="hero-meta"><span className="hero-rating">★ {filme.nota.toFixed(1)}</span><span>{filme.ano}</span><span>{filme.duracao} min</span></div>
          <h2>Sinopse</h2><p>{filme.sinopse}</p><dl><dt>Direção</dt><dd>{filme.diretor}</dd><dt>Gênero</dt><dd>{filme.genero}</dd></dl>
          <button className="btn primary" onClick={() => alternarFavorito(filme.id)} aria-pressed={salvo}>{salvo ? '♥ Remover dos favoritos' : '♡ Adicionar aos favoritos'}</button>
        </div>
      </div>
    </section>
  )
}
