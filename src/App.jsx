import { useEffect, useState } from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Inicio from './pages/Inicio'
import Filmes from './pages/Filmes'
import Generos from './pages/Generos'
import Detalhes from './pages/Detalhes'
import Favoritos from './pages/Favoritos'
import Sobre from './pages/Sobre'
import { buscarFilmes } from './services/filmes'

export default function App() {
  const [filmes, setFilmes] = useState([])
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState('')
  const [tentativa, setTentativa] = useState(0)
  const [favoritos, setFavoritos] = useState(() => {
    try {
      const dados = JSON.parse(localStorage.getItem('cinex-favoritos') || '[]')
      return Array.isArray(dados) ? dados.filter(id => typeof id === 'number') : []
    } catch {
      return []
    }
  })

  useEffect(() => {
    let ativo = true
    async function carregar() {
      setCarregando(true)
      setErro('')
      try {
        const dados = await buscarFilmes()
        if (!Array.isArray(dados)) throw new Error('Formato inválido')
        if (ativo) setFilmes(dados)
      } catch {
        if (ativo) setErro('Não foi possível carregar os filmes. Tente novamente.')
      } finally {
        if (ativo) setCarregando(false)
      }
    }
    carregar()
    return () => { ativo = false }
  }, [tentativa])

  useEffect(() => {
    try {
      localStorage.setItem('cinex-favoritos', JSON.stringify(favoritos))
    } catch {
      // O site continua funcionando quando o armazenamento estiver indisponível.
    }
  }, [favoritos])

  function alternarFavorito(id) {
    setFavoritos(atuais => atuais.includes(id) ? atuais.filter(item => item !== id) : [...atuais, id])
  }

  const props = { filmes, favoritos, alternarFavorito }
  const pagina = (componente) => carregando
    ? <div className="section page empty" role="status"><span className="spinner" /><p>Carregando filmes...</p></div>
    : erro
      ? <div className="section page empty" role="alert"><h2>Não foi possível carregar o catálogo</h2><p>{erro}</p><button className="btn primary" onClick={() => setTentativa(n => n + 1)}>Tentar novamente</button></div>
      : componente

  return (
    <>
      <Header quantidade={favoritos.length} />
      <main>
        <Routes>
          <Route path="/" element={pagina(<Inicio {...props} />)} />
          <Route path="/filmes" element={pagina(<Filmes {...props} />)} />
          <Route path="/generos" element={pagina(<Generos filmes={filmes} />)} />
          <Route path="/filme/:id" element={pagina(<Detalhes {...props} />)} />
          <Route path="/favoritos" element={pagina(<Favoritos {...props} />)} />
          <Route path="/sobre" element={<Sobre />} />
          <Route path="*" element={<div className="section page empty"><h1>Página não encontrada</h1><Link className="btn primary" to="/">Voltar ao início</Link></div>} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}
