import { Link } from 'react-router-dom'
import FilmeGrid from '../components/FilmeGrid'

export default function Favoritos({ filmes, favoritos, alternarFavorito }) {
  const lista = filmes.filter(f => favoritos.includes(f.id))
  return (
    <section className="section page">
      <div className="page-heading"><h1>Meus favoritos</h1><p>Seus filmes salvos ficam disponíveis neste navegador.</p></div>
      {lista.length ? <><p className="result-count">{lista.length} {lista.length === 1 ? 'filme salvo' : 'filmes salvos'}</p><FilmeGrid filmes={lista} favoritos={favoritos} alternarFavorito={alternarFavorito} /></> : <div className="empty"><span className="empty-icon">♡</span><h2>Sua lista está vazia</h2><p>Salve os filmes de que mais gosta para encontrá-los aqui.</p><Link className="btn primary" to="/filmes">Explorar filmes</Link></div>}
    </section>
  )
}
