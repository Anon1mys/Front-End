import Header from './Header/Header.jsx';
import Main from './Main/Main.jsx';
import Sidebar from './Main/Sidebar.jsx';
import Footer from './Footer/Footer.jsx';

const site = {
  site_name: "react test",
  site_title: "my first site with react",
  nav: [
    { "link": "nav1", "text": "my link" },
    { "link": "nav2", "text": "my link 2" },
    { "link": "nav3", "text": "my link 3" },
  ]
};

function App() {
  return (
    <>
      <Header site={site} />
      <Main />
      <Sidebar />
      <Footer site={site} />
    </>
  );
}

export default App;
