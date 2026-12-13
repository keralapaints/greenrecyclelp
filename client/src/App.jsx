import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Ribbon from './components/Ribbon.jsx';
import Footer from './components/Footer.jsx';
import useReveal from './hooks/useReveal.js';

export default function App() {
  useReveal();

  return (
    <>
      <Header />
      <main>
        <Hero />
        <Ribbon />
      </main>
      <Footer />
    </>
  );
}
