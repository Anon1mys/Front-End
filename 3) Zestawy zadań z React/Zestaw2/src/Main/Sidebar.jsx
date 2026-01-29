import Nav from '../Header/Nav.jsx';

function Sidebar() {
  return (
    <aside>
      <ul>
        <li>Strona 1</li>
        <li>Strona 2</li>
        <li>Strona 3</li>
      </ul>
      <Nav nav={[]} />
    </aside>
  );
}

export default Sidebar;
