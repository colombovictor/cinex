import { Link } from 'react-router-dom'
import Poster from '../components/Poster'
import FilmeGrid from '../components/FilmeGrid'

export default function Inicio({ filmes, favoritos, alternarFavorito }) {
  const destaque = filmes[0]
  return (
    <>
      {destaque && <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow"><span className="live-dot" /> EM DESTAQUE</div>
          <h1>{destaque.titulo}</h1>
          <div className="hero-meta"><span className="hero-rating">★ {destaque.nota.toFixed(1)}</span><span>{destaque.ano}</span><span>{destaque.duracao} min</span><span>{destaque.genero}</span></div>
          <p>{destaque.sinopse}</p>
          <div className="actions">
            <Link className="btn primary" to={'/filme/' + destaque.id}>Ver detalhes <span aria-hidden="true">→</span></Link>
            <button className="btn secondary" onClick={() => alternarFavorito(destaque.id)} aria-pressed={favoritos.includes(destaque.id)}>{favoritos.includes(destaque.id) ? '♥ Nos favoritos' : '♡ Favoritar'}</button>
          </div>
        </div>
        <div className="hero-visual"><Poster filme={destaque} /><div className="hero-shade" /></div>
      </section>}
      <section className="section">
        <div className="section-head"><div><h2>Explore o catálogo</h2><p>Encontre a história que combina com você.</p></div><Link className="text-link" to="/filmes">Ver todos →</Link></div>
        <FilmeGrid filmes={filmes} favoritos={favoritos} alternarFavorito={alternarFavorito} />
      </section>
    </>
  )
}
