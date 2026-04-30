import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { ParticleBg } from './components/ParticleBg';
import { ProjectSection } from './components/ProjectSection';
import { AboutSection } from './components/AboutSection';

function App() {
  return (
    <>
      <ParticleBg />
      <Navbar />
      <main>
        <Hero
          name="惊涛erik"
          title="Full-Stack Developer"
          description="热爱技术，专注于构建优雅的用户体验"
        />
        <ProjectSection />
        <AboutSection />
        <section id="contact" className="min-h-screen bg-[var(--bg)]">
          <h2 className="text-3xl font-bold text-[var(--text-heading)] p-8">
            联系我
          </h2>
        </section>
      </main>
      <footer className="py-8 bg-[var(--bg)] border-t border-[var(--border)]">
        <p className="text-center text-[var(--text)]">
          © 2026 惊涛空间. All rights reserved.
        </p>
      </footer>
    </>
  );
}

export default App;