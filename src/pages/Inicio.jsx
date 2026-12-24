import { Link } from 'react-router-dom'
import FilmeGrid from '../components/FilmeGrid'

export default function Inicio({ filmes, favoritos, alternarFavorito }) {
  return (
    <section className="section page">
      <div className="page-heading">
        <h1>Catálogo de filmes</h1>
        <p>Confira os filmes cadastrados, veja as informações e salve seus favoritos.</p>
      </div>
      <div className="section-head">
        <h2>Filmes disponíveis</h2>
        <Link className="text-link" to="/filmes">Ver todos os filmes</Link>
      </div>
      <FilmeGrid filmes={filmes} favoritos={favoritos} alternarFavorito={alternarFavorito} />
    </section>
  )
}
