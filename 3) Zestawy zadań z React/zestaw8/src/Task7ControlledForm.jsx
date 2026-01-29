import { useState } from 'react'

/** Zadanie 7: Kontrolowany komponent – input i H1, dane w nagłówku na żywo z pola */
export default function Task7ControlledForm() {
  const [inputValue, setInputValue] = useState('')

  const handleChange = (e) => {
    setInputValue(e.target.value)
  }

  return (
    <section>
      <h2>Zadanie 7 – Dane dynamiczne z formularza (kontrolowany komponent)</h2>
      <form onSubmit={(e) => e.preventDefault()}>
        <input
          type="text"
          value={inputValue}
          onChange={handleChange}
          placeholder="Wpisz coś – pojawi się w nagłówku"
        />
      </form>
      <h1>{inputValue || '(puste)'}</h1>
    </section>
  )
}
