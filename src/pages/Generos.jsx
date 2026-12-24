import { Link } from 'react-router-dom'
import Poster from '../components/Poster'
import { listarGeneros } from '../services/filmes'

export default function Generos({ filmes }) {
  const generos = listarGeneros(filmes)

  return (
    <section className="section page">
      <div className="page-heading">
        <h1>Gêneros</h1>
        <p>Escolha um gênero.</p>
      </div>
      <div className="genre-grid">
        {generos.map(genero => {
          const lista = filmes.filter(filme => filme.genero === genero)
          return (
            <Link to={'/filmes?genero=' + encodeURIComponent(genero)} className="genre-card" key={genero}>
              <Poster filme={lista[0]} />
              <div className="genre-overlay">
                <h2>{genero}</h2>
                <p>Filmes: {lista.length}</p>
              </div>
            </Link>
          )
        })}
      </div>
    </section>
  )
}
