import { Hero } from './components/Hero';
import { Experience } from './components/Experience';
import { Projects } from './components/Projects';
import { Education } from './components/Education';
import { Footer } from './components/Footer';
import { AnimatedBackground } from './components/AnimatedBackground';
import { ScrollProgress } from './components/ScrollProgress';
import { Feedback } from './components/Feedback';
import { CloudLearning } from './components/CloudLearning';

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0e27] via-[#1e3a8a] to-[#0f172a] text-slate-50 relative overflow-x-hidden">
      <ScrollProgress />
      <AnimatedBackground />
      
      <main className="relative z-10">
        <div className="max-w-6xl mx-auto px-6 md:px-12 py-12 md:py-24">
          <Hero />
          <Experience />
          <Projects />
          <CloudLearning />
          <Education />
        </div>
        <Footer />
      </main>
      <Feedback />
    </div>
  );
}
