import React, { useState, useRef } from 'react';
import './App.css';

function App() {
  // Zadanie 1 – tekst z input
  const [st1, setSt1] = useState('');

  // Zadanie 2 – licznik onmouseenter
  const [st2, setSt2] = useState(0);

  // Zadanie 3 – tekst z input (oninput)
  const [st3, setSt3] = useState('');

  // Zadanie 4 – licznik kliknięć
  const [st4, setSt4] = useState(0);

  // Zadanie 5 – value checkbox lub 0
  const [st5, setSt5] = useState('');

  // Zadanie 6 – value wybranego option w select
  const [st6, setSt6] = useState('');

  // Zadanie 7 – kolor tła blok-7
  const [st7, setSt7] = useState('rgb(200, 200, 200)');

  // Zadanie 8 – ciąg 1/0 (cyfra/symbol)
  const [st8, setSt8] = useState('');

  // Zadanie 9 – wartość range
  const [st9, setSt9] = useState('0');

  // Zadanie 10 – tablica z i-10
  const [st10, setSt10] = useState([]);

  const input1Ref = useRef(null);
  const input10Ref = useRef(null);

  // Zadanie 1: klik na button.task-1 -> task1 -> zapisuje tekst z input do st1
  const task1 = () => {
    const text = input1Ref.current?.value ?? '';
    setSt1(text);
  };

  // Zadanie 2: onMouseEnter na .task2 -> task2 -> st2 +1
  const task2 = () => {
    setSt2((prev) => prev + 1);
  };

  // Zadanie 3: onInput na input.task-3 -> task3 -> st3 = tekst z event
  const task3 = (event) => {
    setSt3(event.target.value);
  };

  // Zadanie 4: click na task-4 -> task4 -> st4 +1
  const task4 = () => {
    setSt4((prev) => prev + 1);
  };

  // Zadanie 5: onChange checkbox task-5 -> task5 -> st5 = value lub 0
  const task5 = (event) => {
    setSt5(event.target.checked ? event.target.value : '0');
  };

  // Zadanie 6: onChange select task-6 -> task6 -> st6 = value wybranego
  const task6 = (event) => {
    setSt6(event.target.value);
  };

  // Zadanie 7: randomInt(a,b), task7 -> rgb -> st7, tło blok-7
  const randomInt = (a, b) => {
    return Math.floor(Math.random() * (b - a + 1)) + a;
  };
  const task7 = () => {
    const r = randomInt(0, 255);
    const g = randomInt(0, 255);
    const b = randomInt(0, 255);
    const color = `rgb(${r},${g},${b})`;
    setSt7(color);
  };

  // Zadanie 8: keypress na input.task-8 -> task8 -> 1 cyfra, 0 symbol -> st8
  const task8 = (event) => {
    const char = event.key;
    const isDigit = /^[0-9]$/.test(char);
    setSt8((prev) => prev + (isDigit ? '1' : '0'));
  };

  // Zadanie 9: onInput na range task-9 -> task9 -> st9 = wartość
  const task9 = (event) => {
    setSt9(event.target.value);
  };

  // Zadanie 10: click task-10 -> push z i-10 do st10, wyświetl pod przyciskiem
  const task10 = () => {
    const val = input10Ref.current?.value ?? '';
    setSt10((prev) => [...prev, val]);
  };

  return (
    <div className="App">
      <h1>Zestaw 4</h1>

      {/* Zadanie 1 */}
      <section>
        <h2>Zadanie 1</h2>
        <input type="text" ref={input1Ref} placeholder="Wpisz tekst" />
        <button type="button" className="task-1" onClick={task1}>
          Task 1
        </button>
        <div className="out-1">{st1 || '—'}</div>
      </section>

      {/* Zadanie 2 */}
      <section>
        <h2>Zadanie 2</h2>
        <div className="task2" onMouseEnter={task2}>
          Najedź myszką (task2)
        </div>
        <div className="out-2">{st2}</div>
      </section>

      {/* Zadanie 3 */}
      <section>
        <h2>Zadanie 3</h2>
        <input
          type="text"
          className="task-3"
          onInput={task3}
          placeholder="Wpisz tekst"
        />
        <div className="out-3">{st3 || '—'}</div>
      </section>

      {/* Zadanie 4 */}
      <section>
        <h2>Zadanie 4</h2>
        <button type="button" className="task-4" onClick={task4}>
          Task 4
        </button>
        <div className="out-4">{st4}</div>
      </section>

      {/* Zadanie 5 */}
      <section>
        <h2>Zadanie 5</h2>
        <label>
          <input
            type="checkbox"
            className="task-5"
            value="zaznaczono"
            onChange={task5}
          />
          Checkbox task-5
        </label>
        <div className="out-5">{st5 || '—'}</div>
      </section>

      {/* Zadanie 6 */}
      <section>
        <h2>Zadanie 6</h2>
        <select className="task-6" onChange={task6}>
          <option value="">— wybierz —</option>
          <option value="a">Opcja A</option>
          <option value="b">Opcja B</option>
          <option value="c">Opcja C</option>
        </select>
        <div className="out-6">{st6 || '—'}</div>
      </section>

      {/* Zadanie 7 */}
      <section>
        <h2>Zadanie 7</h2>
        <button type="button" className="task-7" onClick={task7}>
          Losowy kolor
        </button>
        <div className="blok-7" style={{ backgroundColor: st7 }}>
          blok-7
        </div>
      </section>

      {/* Zadanie 8 */}
      <section>
        <h2>Zadanie 8</h2>
        <input
          type="text"
          className="task-8"
          onKeyPress={task8}
          placeholder="Wpisz cyfry/znaki"
        />
        <div className="out-8">{st8 || '—'}</div>
      </section>

      {/* Zadanie 9 */}
      <section>
        <h2>Zadanie 9</h2>
        <input
          type="range"
          className="task-9"
          min="0"
          max="100"
          defaultValue="0"
          onInput={task9}
        />
        <div className="out-9">{st9}</div>
      </section>

      {/* Zadanie 10 */}
      <section>
        <h2>Zadanie 10</h2>
        <input
          type="text"
          className="i-10"
          ref={input10Ref}
          placeholder="Wartość do dodania"
        />
        <button type="button" className="task-10" onClick={task10}>
          Dodaj do tablicy
        </button>
        <div className="out-10">
          {st10.length > 0 ? st10.join(', ') : '—'}
        </div>
      </section>
    </div>
  );
}

export default App;
