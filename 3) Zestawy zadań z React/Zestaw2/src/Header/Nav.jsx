function Nav({ nav }) {
  return (
    <nav>
      <ul className="main-navigation">
        {nav && nav.map((item, index) => (
          <li key={index}>
            <a href={item.link}>{item.text}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default Nav;
