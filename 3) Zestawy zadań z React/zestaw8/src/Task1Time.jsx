import { useState } from 'react'

/** Zadanie 1: Wyświetlanie czasu – H1 "Time", po kliknięciu aktualny czas (HH:MM:SS) */
export default function Task1Time() {
  const [timeString, setTimeString] = useState(null)

  const handleClick = () => {
    const now = new Date()
    const h = String(now.getHours()).padStart(2, '0')
    const m = String(now.getMinutes()).padStart(2, '0')
    const s = String(now.getSeconds()).padStart(2, '0')
    setTimeString(`${h}:${m}:${s}`)
  }

  return (
    <section>
      <h2>Zadanie 1 – Wyświetlanie czasu</h2>
      <h1 onClick={handleClick}>{timeString ?? 'Time'}</h1>
    </section>
  )
}
