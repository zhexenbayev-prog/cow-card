import { Header } from './components/Header/Header';
import { Hero } from './components/Hero/Hero';
import { Stats } from './components/Stats/Stats';
import { About } from './components/About/About';
import { Gallery } from './components/Gallery/Gallery';
import { Contact } from './components/Contact/Contact';
import { Footer } from './components/Footer/Footer';
import './styles/tokens.css';
import './styles/global.css';

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Stats />
        <About />
        <Gallery />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
