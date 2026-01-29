import { useRef } from 'react'

/** Zadanie 5: Formularz z input + ref – po submit wyświetl wartość input w konsoli */
export default function Task5FormRef() {
  const inputRef = useRef(null)

  const showInputValue = (e) => {
    e.preventDefault()
    const value = inputRef.current?.value
    console.log('Wartość input:', value)
  }

  return (
    <section>
      <h2>Zadanie 5 – Przetwarzanie formularza z tekstem</h2>
      <form onSubmit={showInputValue}>
        <input ref={inputRef} type="text" placeholder="Wpisz tekst" />
        <button type="submit">Wyślij</button>
      </form>
    </section>
  )
}
