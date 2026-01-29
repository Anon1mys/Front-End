import React, { useState, useRef } from 'react';
import './App.css';

function App() {
  // Zadanie 4 - licznik kliknięć
  const [count4, setCount4] = useState(0);

  // Zadanie 6 - wartość checkbox (ref i state)
  const [checkboxValue, setCheckboxValue] = useState('');
  const checkboxRef = useRef(null);

  // Zadanie 7 - kolor tła bloku (ref i state)
  const [blockColor, setBlockColor] = useState('rgb(200, 200, 200)');
  const block7Ref = useRef(null);

  // Zadanie 8 - ciąg 0/1 (ref i state)
  const [out8, setOut8] = useState('');
  const input8Ref = useRef(null);

  // Zadanie 9 - wartość range
  const [out9, setOut9] = useState('0');
  const rangeRef = useRef(null);

  // Zadanie 10 - tablica ar10 i input i-10
  const [ar10, setAr10] = useState([]);
  const input10Ref = useRef(null);

  // Zadanie 1: klik na button.task-1 -> task1() -> konsola "task2"
  const task1 = () => {
    console.log('task2');
  };

  // Zadanie 2: onMouseEnter na .task2 -> task2() -> dodaje klasę .active
  const task2 = () => {
    const el = document.querySelector('.task2');
    if (el) el.classList.add('active');
  };

  // Zadanie 3: oninput na input.task-3 -> task3(event) -> tekst z event na konsolę
  const task3 = (event) => {
    console.log(event.target.value);
  };

  // Zadanie 4: click na task-4 -> task4() -> liczba kliknięć (count4) w konsoli
  const task4 = () => {
    const newCount = count4 + 1;
    setCount4(newCount);
    console.log(newCount);
  };

  // Zadanie 5: onchange checkbox task-5 -> task5() -> out-5: value lub 0
  const task5 = (event) => {
    const out5El = document.querySelector('.out-5');
    if (out5El) {
      out5El.textContent = event.target.checked ? event.target.value : '0';
    }
  };

  // Zadanie 6: onchange checkbox task-5 -> task6() -> out-6 (ref i state)
  const task6 = () => {
    const val = checkboxRef.current?.checked ? checkboxRef.current?.value : '';
    setCheckboxValue(val);
  };
  const task5and6 = (event) => {
    task5(event);
    task6();
  };

  // Zadanie 7: randomInt(a, b) - losowa liczba całkowita od a do b włącznie
  const randomInt = (a, b) => {
    return Math.floor(Math.random() * (b - a + 1)) + a;
  };
  const task7 = () => {
    const r = randomInt(0, 255);
    const g = randomInt(0, 255);
    const b = randomInt(0, 255);
    const color = `rgb(${r},${g},${b})`;
    setBlockColor(color);
    if (block7Ref.current) block7Ref.current.style.backgroundColor = color;
  };

  // Zadanie 8: keypress task-8 -> 1 jeśli cyfra, 0 jeśli symbol; out-8 ref+state
  const task8 = (event) => {
    const char = event.key;
    const isDigit = /^[0-9]$/.test(char);
    setOut8((prev) => prev + (isDigit ? '1' : '0'));
  };

  // Zadanie 9: oninput task-9 (range) -> wartość do out-9
  const task9 = (event) => {
    setOut9(event.target.value);
  };

  // Zadanie 10: click task-10 -> push z i-10 do ar10, konsola tablica
  const task10 = () => {
    const val = input10Ref.current?.value ?? '';
    setAr10((prev) => {
      const next = [...prev, val];
      console.log(next);
      return next;
    });
  };

  return (
    <div className="App">
      <h1>Zestaw 3</h1>

      {/* Zadanie 1 */}
      <section>
        <h2>Zadanie 1</h2>
        <button type="button" className="task-1" onClick={task1}>
          Task 1
        </button>
      </section>

      {/* Zadanie 2 */}
      <section>
        <h2>Zadanie 2</h2>
        <div className="task2" onMouseEnter={task2}>
          Najedź myszką (task2)
        </div>
      </section>

      {/* Zadanie 3 */}
      <section>
        <h2>Zadanie 3</h2>
        <input type="text" className="task-3" onInput={task3} placeholder="Wpisz tekst" />
      </section>

      {/* Zadanie 4 */}
      <section>
        <h2>Zadanie 4</h2>
        <button type="button" className="task-4" onClick={task4}>
          Task 4 (kliknięcia: {count4})
        </button>
      </section>

      {/* Zadanie 5 i 6 */}
      <section>
        <h2>Zadanie 5 i 6</h2>
        <label>
          <input
            type="checkbox"
            className="task-5"
            value="zaznaczono"
            ref={checkboxRef}
            onChange={task5and6}
          />
          Checkbox task-5
        </label>
        <div className="out-5">0</div>
        <div className="out-6">{checkboxValue || '—'}</div>
      </section>

      {/* Zadanie 7 */}
      <section>
        <h2>Zadanie 7</h2>
        <button type="button" className="task-7" onClick={task7}>
          Losowy kolor
        </button>
        <div ref={block7Ref} className="blok-7" style={{ backgroundColor: blockColor }}>
          blok-7
        </div>
      </section>

      {/* Zadanie 8 */}
      <section>
        <h2>Zadanie 8</h2>
        <input
          type="text"
          className="task-8"
          ref={input8Ref}
          onKeyPress={task8}
          placeholder="Wpisz cyfry/znaki"
        />
        <div className="out-8">{out8 || '—'}</div>
      </section>

      {/* Zadanie 9 */}
      <section>
        <h2>Zadanie 9</h2>
        <input
          type="range"
          className="task-9"
          ref={rangeRef}
          min="0"
          max="100"
          defaultValue="0"
          onInput={task9}
        />
        <div className="out-9">{out9}</div>
      </section>

      {/* Zadanie 10 */}
      <section>
        <h2>Zadanie 10</h2>
        <input type="text" className="i-10" ref={input10Ref} placeholder="Wartość do dodania" />
        <button type="button" className="task-10" onClick={task10}>
          Dodaj do tablicy
        </button>
        <p>Tablica: [{ar10.join(', ')}]</p>
      </section>
    </div>
  );
}

export default App;
