import { Link } from 'react-router-dom'
import FilmeGrid from '../components/FilmeGrid'

export default function Favoritos({ filmes, favoritos, alternarFavorito }) {
  const lista = filmes.filter(filme => favoritos.includes(filme.id))

  return (
    <section className="section page">
      <div className="page-heading">
        <h1>Meus favoritos</h1>
        <p>Os filmes salvos ficam neste navegador.</p>
      </div>
      {lista.length > 0 ? (
        <>
          <p className="result-count">Filmes salvos: {lista.length}</p>
          <FilmeGrid filmes={lista} favoritos={favoritos} alternarFavorito={alternarFavorito} />
        </>
      ) : (
        <div className="empty">
          <h2>Sua lista está vazia</h2>
          <p>Adicione filmes aos favoritos.</p>
          <Link className="btn primary" to="/filmes">Explorar filmes</Link>
        </div>
      )}
    </section>
  )
}
