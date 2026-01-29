import React from 'react';
import './App.css';

let text = 'test variable';

// inline style – obiekt przekazany do atrybutu style w JSX
const style = {
  fontSize: '24px',
  fontStyle: 'italic',
  color: 'red',
  fontWeight: 'normal', // żeby italic był wyraźnie widoczny (h1 domyślnie bold)
};

function App() {
  let text2 = '222';

  return (
    <>
      <div className="container">
        <h1 style={style}>app_1</h1>
        <img src="/images/test.webp" alt="test" />
        <ul>
          <li>Hello</li>
          <li>{text + text2}</li>
        </ul>
      </div>
    </>
  );
}

export default App;

