
import './App.css'
import { About } from './components/About';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Learning } from './components/Learning';
import { Navbar } from "./components/Navbar";
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';

function App() {
  return (
    <>
    <div className="blur blur1"></div>
<div className="blur blur2"></div>
      <Navbar />
      <Hero/>
      <About/>
      <Skills/>
      <Projects/>
      <Learning/>
      <Contact/>
      <Footer/>
    </>
  );
}

export default App;



