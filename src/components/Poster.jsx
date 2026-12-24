export default function Poster({ filme, className = '' }) {
  return (
    <div
      className={'poster ' + className}
      role="img"
      aria-label={'Capa ilustrativa de ' + filme.titulo}
      style={{ backgroundColor: filme.cor, backgroundPosition: filme.posicao }}
    />
  )
}
