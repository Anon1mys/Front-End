import { useState, useEffect } from 'react'

/** Zadanie 6: Komponent Clock – aktualny czas aktualizowany co sekundę */
function formatTime(date) {
  const h = String(date.getHours()).padStart(2, '0')
  const m = String(date.getMinutes()).padStart(2, '0')
  const s = String(date.getSeconds()).padStart(2, '0')
  return `${h}:${m}:${s}`
}

export default function Task6Clock() {
  const [time, setTime] = useState(() => formatTime(new Date()))

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(formatTime(new Date()))
    }, 1000)
    return () => clearInterval(interval)
  }, [])

  return (
    <section>
      <h2>Zadanie 6 – Dynamiczna zmiana danych (Clock)</h2>
      <p style={{ fontSize: '1.5rem', fontFamily: 'monospace' }}>{time}</p>
    </section>
  )
}
