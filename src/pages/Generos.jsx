import { Link } from 'react-router-dom'
import Poster from '../components/Poster'

export default function Generos({ filmes }) {
  const generos = [...new Set(filmes.map(f => f.genero))].sort()
  return (
    <section className="section page">
      <div className="page-heading"><h1>Gêneros</h1><p>Escolha um gênero e descubra filmes do seu estilo.</p></div>
      <div className="genre-grid">{generos.map(genero => {
        const lista = filmes.filter(f => f.genero === genero)
        return <Link to={'/filmes?genero=' + encodeURIComponent(genero)} className="genre-card" key={genero}>
          <Poster filme={lista[0]} /><div className="genre-overlay"><h2>{genero}</h2><p>{lista.length} {lista.length === 1 ? 'filme' : 'filmes'} →</p></div>
        </Link>
      })}</div>
    </section>
  )
}
