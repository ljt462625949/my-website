import { useTheme } from '../hooks/useTheme';

interface HeroProps {
  name: string;
  title: string;
  description: string;
}

export function Hero({ name, title, description }: HeroProps) {
  const { theme, toggleTheme } = useTheme();

  const handleCTAClick = () => {
    const projectsSection = document.getElementById('projects');
    if (projectsSection) {
      projectsSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative w-full min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-[var(--bg)] to-[var(--accent-bg)] dark:from-[var(--bg)] dark:to-[var(--accent-bg)]">
      <button
        type="button"
        onClick={toggleTheme}
        className="absolute top-20 right-6 px-4 py-2 rounded-lg bg-[var(--accent-bg)] border border-[var(--accent-border)] text-[var(--text)] hover:bg-[var(--accent)] transition-colors z-10"
        aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
      >
        {theme === 'light' ? '🌙' : '☀️'}
      </button>

      <div className="text-center px-6">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[var(--text-heading)] mb-4">
          {name}
        </h1>
        <p className="text-xl md:text-2xl text-[var(--text)] mb-6">
          {title}
        </p>
        <p className="text-lg text-[var(--text)] max-w-2xl mx-auto mb-10">
          {description}
        </p>
        <button
          type="button"
          onClick={handleCTAClick}
          className="px-8 py-3 text-lg font-semibold rounded-full bg-[var(--accent)] text-white hover:bg-[var(--accent)]/90 transition-colors"
        >
          查看我的项目
        </button>
      </div>
    </section>
  );
}