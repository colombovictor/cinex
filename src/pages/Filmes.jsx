import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import FilmeGrid from '../components/FilmeGrid'
import { listarGeneros } from '../services/filmes'

export default function Filmes({ filmes, favoritos, alternarFavorito }) {
  const [busca, setBusca] = useState('')
  const [ordem, setOrdem] = useState('titulo')
  const [params, setParams] = useSearchParams()
  const genero = params.get('genero') || ''
  const generos = listarGeneros(filmes)

  const filtrados = filmes.filter(filme => {
    const temTitulo = filme.titulo.toLowerCase().includes(busca.trim().toLowerCase())
    const temGenero = genero === '' || filme.genero === genero
    return temTitulo && temGenero
  })

  if (ordem === 'nota') {
    filtrados.sort((a, b) => b.nota - a.nota)
  } else if (ordem === 'ano') {
    filtrados.sort((a, b) => b.ano - a.ano)
  } else {
    filtrados.sort((a, b) => a.titulo.localeCompare(b.titulo, 'pt-BR'))
  }

  function mudarGenero(evento) {
    const valor = evento.target.value
    if (valor === '') {
      setParams({})
    } else {
      setParams({ genero: valor })
    }
  }

  function limparFiltros() {
    setBusca('')
    setParams({})
  }

  return (
    <section className="section page">
      <div className="page-heading">
        <h1>Filmes</h1>
        <p>Busque filmes pelo título ou gênero.</p>
      </div>

      <div className="filters">
        <div className="field">
          <label htmlFor="busca">Buscar por título</label>
          <input id="busca" placeholder="Ex.: Eclipse de Marte" value={busca}
            onChange={evento => setBusca(evento.target.value)} />
        </div>
        <div className="field">
          <label htmlFor="genero">Gênero</label>
          <select id="genero" value={genero} onChange={mudarGenero}>
            <option value="">Todos os gêneros</option>
            {generos.map(item => (
              <option key={item} value={item}>{item}</option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="ordem">Ordenar por</label>
          <select id="ordem" value={ordem} onChange={evento => setOrdem(evento.target.value)}>
            <option value="titulo">Título (A–Z)</option>
            <option value="nota">Melhor avaliação</option>
            <option value="ano">Mais recentes</option>
          </select>
        </div>
      </div>

      <p className="result-count">Filmes encontrados: {filtrados.length}</p>
      {filtrados.length > 0 ? (
        <FilmeGrid filmes={filtrados} favoritos={favoritos} alternarFavorito={alternarFavorito} />
      ) : (
        <div className="empty">
          <h2>Nenhum filme encontrado</h2>
          <p>Tente outro título ou gênero.</p>
          <button className="btn secondary" onClick={limparFiltros}>Limpar filtros</button>
        </div>
      )}
    </section>
  )
}
