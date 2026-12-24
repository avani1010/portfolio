import About from './components/About/About';
import { AuroraBackdrop, EdgeVignette, SkyBackdrop } from './components/Background/Background';
import Contact from './components/Contact/Contact';
import { LightboxProvider } from './components/Gallery/LightboxProvider';
import Hero from './components/Hero/Hero';
import Journey from './components/Journey/Journey';
import Nav from './components/Nav/Nav';
import ScrollCup from './components/ScrollCup/ScrollCup';
import Skills from './components/Skills/Skills';
import Splash from './components/Splash/Splash';
import Work from './components/Work/Work';
import styles from './App.module.css';

export default function App() {
  return (
    <LightboxProvider>
      <div className="app-shell">
        <SkyBackdrop />
        <AuroraBackdrop />
        <Splash />

        <div className={styles.page}>
          <EdgeVignette />
          <ScrollCup />
          <Nav />

          <Hero />
          <About />
          <Journey />
          <Work />
          <Skills />
          <Contact />
        </div>
      </div>
    </LightboxProvider>
  );
}
