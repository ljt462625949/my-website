import { ProjectCard } from './ProjectCard';

const projects = [
  {
    id: '1',
    name: 'AI Chat Platform',
    description: '基于 GPT-4 的智能对话平台，支持多轮对话、上下文记忆和自定义角色设定。',
    imageUrl: 'https://picsum.photos/seed/project1/600/400',
    githubUrl: 'https://github.com',
  },
  {
    id: '2',
    name: 'E-Commerce Dashboard',
    description: '现代化的电商后台管理系统，实时数据可视化，支持多店铺管理和智能分析报表。',
    imageUrl: 'https://picsum.photos/seed/project2/600/400',
    githubUrl: 'https://github.com',
  },
  {
    id: '3',
    name: 'Real-Time Collaboration',
    description: '支持多人实时协作的在线文档编辑工具，集成视频通话和任务管理功能。',
    imageUrl: 'https://picsum.photos/seed/project3/600/400',
    githubUrl: 'https://github.com',
  },
  {
    id: '4',
    name: 'Personal Finance Tracker',
    description: '个人财务追踪应用，智能分类支出，自动生成预算建议和投资组合分析。',
    imageUrl: 'https://picsum.photos/seed/project4/600/400',
    githubUrl: 'https://github.com',
  },
];

export function ProjectSection() {
  return (
    <section id="projects" className="py-20 px-6 bg-[var(--bg)]">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-[var(--text-heading)] mb-12 text-center">
          我的项目
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}