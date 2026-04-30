export function AboutSection() {
  return (
    <section id="about" className="py-20 px-6 bg-[var(--bg)]">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-12">
          <div className="flex justify-center lg:justify-start">
            <div className="w-64 h-64 md:w-80 md:h-80 rounded-2xl overflow-hidden bg-[var(--accent-bg)]">
              <img
                src="https://picsum.photos/seed/avatar/400/400"
                alt="惊涛erik"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
          </div>

          <div className="text-center lg:text-left">
            <h2 className="text-3xl md:text-4xl font-bold text-[var(--text-heading)] mb-6">
              关于我
            </h2>
            <p className="text-[var(--text)] mb-4 leading-relaxed">
              你好！我是惊涛erik，一名热爱技术的 Full-Stack 开发者。我热衷于用代码创造优雅的解决方案，将复杂的问题简化成用户友好的产品。
            </p>
            <p className="text-[var(--text)] mb-4 leading-relaxed">
              我专注于现代前端技术栈，包括 React、TypeScript 和 Tailwind CSS。同时也有丰富的后端开发经验，熟悉 Node.js、Python 和各种数据库技术。
            </p>
            <p className="text-[var(--text)] leading-relaxed">
              在工作之余，我喜欢探索新技术、参与开源项目，并通过技术博客分享我的经验和见解。我相信持续学习和分享是技术成长的关键。
            </p>
          </div>
        </div>

        <div className="text-center">
          <span className="inline-block px-6 py-3 rounded-full bg-[var(--accent-bg)] border border-[var(--accent-border)] text-[var(--accent)] font-medium">
            惊涛空间
          </span>
        </div>
      </div>
    </section>
  );
}