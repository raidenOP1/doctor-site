import Navigation from './components/Navigation';
import Hero from './sections/Hero';
import About from './sections/About';
import Services from './sections/Services';
import Appointment from './sections/Appointment';
import Reviews from './sections/Reviews';
import Location from './sections/Location';
import Contact from './sections/Contact';
import Footer from './sections/Footer';
import './App.css';

function App() {
  return (
    <div className="min-h-screen bg-cream">
      <Navigation />
      <main>
        <Hero />
        <About />
        <Services />
        <Appointment />
        <Reviews />
        <Location />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
