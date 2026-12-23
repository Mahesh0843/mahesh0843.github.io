import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ScrollingSpider from './components/ScrollingSpider';
import WebShooter from './components/WebShooter';
import FloatingDockDemo from './components/FloatingDockDemo';

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <main className="min-h-screen">
        <Navbar />
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
        <Footer />
        <ScrollingSpider />
        <FloatingDockDemo />
        <WebShooter />
      </main>
    </MotionConfig>
  );
}

export default App;
