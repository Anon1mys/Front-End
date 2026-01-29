import { useState } from 'react'

/** Zadanie 2: 3 przyciski i 3 teksty – wyświetlanie wybranego tekstu po kliknięciu */
const TEXTS = {
  btn1: 'Informacja nr 1: React to biblioteka do budowy interfejsów.',
  btn2: 'Informacja nr 2: Komponenty to podstawowe bloki aplikacji.',
  btn3: 'Informacja nr 3: State pozwala na reaktywne aktualizacje UI.',
}

export default function Task2Buttons() {
  const [visibleText, setVisibleText] = useState(null)

  return (
    <section>
      <h2>Zadanie 2 – Wyświetlanie informacji za przyciskiem</h2>
      <div>
        <button type="button" onClick={() => setVisibleText('btn1')}>
          Przycisk 1
        </button>
        <button type="button" onClick={() => setVisibleText('btn2')}>
          Przycisk 2
        </button>
        <button type="button" onClick={() => setVisibleText('btn3')}>
          Przycisk 3
        </button>
      </div>
      {visibleText && <p>{TEXTS[visibleText]}</p>}
    </section>
  )
}
