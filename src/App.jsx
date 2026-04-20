import './index.css';
import { ThemeProvider } from './ThemeContext';
import Navbar      from './components/Navbar';
import Hero        from './components/Hero';
import TrustBar    from './components/TrustBar';
import About       from './components/About';
import Services    from './components/Services';
import HowItWorks  from './components/HowItWorks';
import Features    from './components/Features';
import Download    from './components/Download';
import Footer      from './components/Footer';

export default function App() {
  return (
    <ThemeProvider>
      <Navbar />
      <Hero />
      <TrustBar />
      <About />
      <Services />
      <HowItWorks />
      <Features />
      <Download />
      <Footer />
    </ThemeProvider>
  );
}
