import { useState } from 'react'

/** Zadanie 4: Przycisk + H1 – nagłówek zmienia się na nowy tekst po każdym kliknięciu (wartość state) */
export default function Task4StateHeader() {
  const [headerText, setHeaderText] = useState('Początkowy tekst nagłówka')

  const handleClick = () => {
    setHeaderText(`Kliknięto o ${new Date().toLocaleTimeString('pl-PL')}`)
  }

  return (
    <section>
      <h2>Zadanie 4 – Aktualizacja state</h2>
      <h1>{headerText}</h1>
      <button type="button" onClick={handleClick}>
        Zmień nagłówek
      </button>
    </section>
  )
}
