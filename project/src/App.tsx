import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Academics } from './components/Academics';
import { Faculty } from './components/Faculty';
import { Events } from './components/Events';
import { Gallery } from './components/Gallery';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <Hero />
        <Academics />
        <Faculty />
        <Events />
        <Gallery />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
