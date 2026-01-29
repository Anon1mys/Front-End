import React, { Component, Fragment } from 'react';

/**
 * Zadanie 6 – analiza zachowania s1 i s2:
 * - s1 jest w state: przy każdej aktualizacji przez setState() React odświeża komponent (wywołuje render).
 *   Dlatego zmiana s1 jest od razu widoczna w UI.
 * - s2 to zwykła właściwość instancji (nie state): zmiana this.s2 nie wywołuje ponownego renderu.
 *   W ButtonHandler po zmianie s2 wywołujemy setState dla s1, więc komponent i tak się odświeża
 *   i wtedy w renderze widać już zaktualizowane s2. Gdybyśmy tylko zmienili s2 bez setState,
 *   wartość na ekranie by się nie zaktualizowała.
 */
class Homework1 extends Component {
  constructor(props) {
    super(props);
    // Zadanie 2: wyświetlenie wszystkich props w konsoli, przypisanie p1 do stanu s1
    console.log('Przekazane props:', props);
    this.state = {
      s1: props.p1,
    };
    // Zadanie 2: właściwość s2 (nie state) o wartości 201
    this.s2 = 201;
    this.ButtonHandler = this.ButtonHandler.bind(this);
  }

  componentDidMount() {
    // Zadanie 4: zwiększenie s2 i s1 o 5
    this.s2 += 5;
    this.setState((prevState) => ({ s1: prevState.s1 + 5 }));
  }

  ButtonHandler() {
    // Zadanie 5: zwiększenie s1 i s2 o 50 przy każdym kliknięciu
    this.s2 += 50;
    this.setState((prevState) => ({ s1: prevState.s1 + 50 }));
  }

  render() {
    return (
      <Fragment>
        <div>s1 (state): {this.state.s1}</div>
        <div>s2 (właściwość): {this.s2}</div>
        <button onClick={this.ButtonHandler}>Zwiększ s1 i s2 o 50</button>
      </Fragment>
    );
  }
}

export default Homework1;
