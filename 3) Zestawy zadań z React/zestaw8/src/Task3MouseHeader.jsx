/** Zadanie 3: Nagłówek H1 – po najechaniu "mouse enter", po zjechaniu "mouse leave" w konsoli */
export default function Task3MouseHeader() {
  const handleMouseEnter = () => {
    console.log('mouse enter')
  }

  const handleMouseLeave = () => {
    console.log('mouse leave')
  }

  return (
    <section>
      <h2>Zadanie 3 – Fokus na nagłówku</h2>
      <h1 onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
        Najedź myszką na ten nagłówek
      </h1>
    </section>
  )
}
