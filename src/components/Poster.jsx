export default function Poster({ filme, className = '' }) {
  const x = (filme.arte % 3) * 50
  const y = Math.floor(filme.arte / 3) * 100
  return (
    <div className={'poster ' + className} role="img"
      aria-label={'Capa ilustrativa de ' + filme.titulo}
      style={{ backgroundColor: filme.cor, backgroundPosition: x + '% ' + y + '%' }}
    />
  )
}
