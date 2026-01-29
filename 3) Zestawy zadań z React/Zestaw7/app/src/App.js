import React, { useState, useRef } from 'react';
import './App.css';

function App() {
  const [listItems, setListItems] = useState([]);
  const inputRef = useRef(null);

  const handleAddItem = () => {
    const value = inputRef.current ? inputRef.current.value : '';
    if (value.trim() !== '') {
      setListItems((prev) => [...prev, value.trim()]);
      if (inputRef.current) inputRef.current.value = '';
    }
  };

  // Zadanie 2: h1 z tekstem "unit_00"
  const h1 = React.createElement('h1', {}, 'unit_00');

  // Zadanie 3: h2 z tekstem "header 2", klasa text-orange
  const h2 = React.createElement('h2', { className: 'text-orange' }, 'header 2');

  // Zadanie 4: akapit "this is p", style color:red
  const p = React.createElement('p', { style: { color: 'red' } }, 'this is p');

  // Zadanie 5: input z value = 55
  const input = React.createElement('input', { defaultValue: 55 });

  // Zadanie 6: p1, p2, div z klasą text-grey
  const p1 = React.createElement('p', {}, 'hi');
  const p2 = React.createElement('p', {}, 'world');
  const div = React.createElement('div', { className: 'text-grey' }, p1, p2);

  // Zadanie 7: input do wpisywania, przycisk, ul z li
  const listInput = React.createElement('input', { ref: inputRef, type: 'text', placeholder: 'Wpisz tekst' });
  const button = React.createElement('button', { onClick: handleAddItem }, 'Dodaj do listy');
  const ul = React.createElement(
    'ul',
    {},
    ...listItems.map((text, index) => React.createElement('li', { key: index }, text))
  );

  // Zadanie 1: return z fragmentem, kolejność: h1, h2, p, input, div, listInput, button, ul
  return React.createElement(
    React.Fragment,
    {},
    h1,
    h2,
    p,
    input,
    div,
    listInput,
    button,
    ul
  );
}

export default App;
