import './App.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Dashboard from './components/Dashboard';
import Features from './components/Features';
import Stats from './components/Stats';
import Pricing from './components/Pricing';
import About from './components/About';
import Blog from './components/Blog';
import Careers from './components/Careers';
import Contact from './components/Contact';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Blog />
      <Dashboard />
      <Features />
      <Stats />
      <Pricing />
      <Careers />
      <Testimonials />
      <Contact />
      <Footer />
    </>
  );
}

export default App;
