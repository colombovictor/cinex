import FilmeCard from './FilmeCard'

export default function FilmeGrid({ filmes, favoritos, alternarFavorito }) {
  return (
    <div className="filme-grid">
      {filmes.map(filme => (
        <FilmeCard
          key={filme.id}
          filme={filme}
          favoritos={favoritos}
          alternarFavorito={alternarFavorito}
        />
      ))}
    </div>
  )
}
