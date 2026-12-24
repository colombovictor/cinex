import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import FilmeGrid from '../components/FilmeGrid'

export default function Filmes({ filmes, favoritos, alternarFavorito }) {
  const [busca, setBusca] = useState('')
  const [params, setParams] = useSearchParams()
  const genero = params.get('genero') || ''
  const [ordem, setOrdem] = useState('titulo')
  const generos = [...new Set(filmes.map(f => f.genero))].sort()
  const filtrados = filmes.filter(f =>
    f.titulo.toLowerCase().includes(busca.trim().toLowerCase()) &&
    (!genero || f.genero === genero)
  ).sort((a, b) => ordem === 'nota' ? b.nota - a.nota : ordem === 'ano' ? b.ano - a.ano : a.titulo.localeCompare(b.titulo, 'pt-BR'))

  return (
    <section className="section page">
      <div className="page-heading"><h1>Filmes</h1><p>Busque títulos e encontre algo novo para assistir.</p></div>
      <div className="filters">
        <div className="field"><label htmlFor="busca">Buscar por título</label><input id="busca" placeholder="Ex.: Eclipse de Marte" value={busca} onChange={e => setBusca(e.target.value)} /></div>
        <div className="field"><label htmlFor="genero">Gênero</label><select id="genero" value={genero} onChange={e => setParams(e.target.value ? { genero: e.target.value } : {})}><option value="">Todos os gêneros</option>{generos.map(g => <option key={g}>{g}</option>)}</select></div>
        <div className="field"><label htmlFor="ordem">Ordenar por</label><select id="ordem" value={ordem} onChange={e => setOrdem(e.target.value)}><option value="titulo">Título (A–Z)</option><option value="nota">Melhor avaliação</option><option value="ano">Mais recentes</option></select></div>
      </div>
      <p className="result-count">{filtrados.length} {filtrados.length === 1 ? 'filme encontrado' : 'filmes encontrados'}</p>
      {filtrados.length ? <FilmeGrid filmes={filtrados} favoritos={favoritos} alternarFavorito={alternarFavorito} /> : <div className="empty"><h2>Nenhum filme encontrado</h2><p>Tente outro título ou gênero.</p><button className="btn secondary" onClick={() => { setBusca(''); setParams({}) }}>Limpar filtros</button></div>}
    </section>
  )
}
