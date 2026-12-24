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

function lerFavoritos() {
  try {
    const dados = JSON.parse(localStorage.getItem('cinex-favoritos'))
    if (Array.isArray(dados)) {
      return dados
    }
  } catch {
    return []
  }
  return []
}

export default function App() {
  const [filmes, setFilmes] = useState([])
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState('')
  const [favoritos, setFavoritos] = useState(lerFavoritos)

  async function carregarFilmes() {
    setCarregando(true)
    setErro('')
    try {
      const dados = await buscarFilmes()
      if (!Array.isArray(dados)) {
        throw new Error('Formato inválido')
      }
      setFilmes(dados)
    } catch {
      setErro('Não foi possível carregar os filmes. Tente novamente.')
    } finally {
      setCarregando(false)
    }
  }

  useEffect(() => {
    carregarFilmes()
  }, [])

  useEffect(() => {
    try {
      localStorage.setItem('cinex-favoritos', JSON.stringify(favoritos))
    } catch {
      // Se o armazenamento falhar, os favoritos ainda funcionam nesta sessão.
    }
  }, [favoritos])

  function alternarFavorito(id) {
    if (favoritos.includes(id)) {
      const novaLista = favoritos.filter(item => item !== id)
      setFavoritos(novaLista)
    } else {
      setFavoritos([...favoritos, id])
    }
  }

  function mostrarPagina(pagina) {
    if (carregando) {
      return <div className="section page empty" role="status">Carregando filmes...</div>
    }
    if (erro) {
      return (
        <div className="section page empty" role="alert">
          <h2>Não foi possível carregar o catálogo</h2>
          <p>{erro}</p>
          <button className="btn primary" onClick={carregarFilmes}>Tentar novamente</button>
        </div>
      )
    }
    return pagina
  }

  return (
    <>
      <Header quantidade={favoritos.length} />
      <main>
        <Routes>
          <Route path="/" element={mostrarPagina(
            <Inicio filmes={filmes} favoritos={favoritos} alternarFavorito={alternarFavorito} />
          )} />
          <Route path="/filmes" element={mostrarPagina(
            <Filmes filmes={filmes} favoritos={favoritos} alternarFavorito={alternarFavorito} />
          )} />
          <Route path="/generos" element={mostrarPagina(<Generos filmes={filmes} />)} />
          <Route path="/filme/:id" element={mostrarPagina(
            <Detalhes filmes={filmes} favoritos={favoritos} alternarFavorito={alternarFavorito} />
          )} />
          <Route path="/favoritos" element={mostrarPagina(
            <Favoritos filmes={filmes} favoritos={favoritos} alternarFavorito={alternarFavorito} />
          )} />
          <Route path="/sobre" element={<Sobre />} />
          <Route path="*" element={
            <div className="section page empty">
              <h1>Página não encontrada</h1>
              <Link className="btn primary" to="/">Voltar ao início</Link>
            </div>
          } />
        </Routes>
      </main>
      <Footer />
    </>
  )
}
