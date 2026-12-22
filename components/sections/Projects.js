import { ExternalLink, Github } from 'lucide-react';
import { projects } from '../../data/projects';
import Reveal from '../ui/Reveal';

const isExternal = (url) => typeof url === 'string' && /^https?:\/\//.test(url);

const featuredProjects = projects.filter((project) => project.featured);
const moreProjects = projects.filter((project) => !project.featured);

function ProjectLinks({ project, className = '' }) {
  const hasGithub = isExternal(project.github);
  const hasLive = isExternal(project.live);

  if (!hasGithub && !hasLive) return null;

  return (
    <div className={`flex flex-col sm:flex-row items-stretch sm:items-center gap-2 sm:gap-3 ${className}`}>
      {hasGithub ? (
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="press icon-nudge inline-flex items-center justify-center gap-1.5 text-xs text-white/70 hover:text-white hover:border-white/40 border border-white/15 px-3 py-2.5 sm:py-2 w-full sm:w-auto"
        >
          <Github size={14} />
          GitHub
        </a>
      ) : null}
      {hasLive ? (
        <a
          href={project.live}
          target="_blank"
          rel="noopener noreferrer"
          className="press icon-nudge inline-flex items-center justify-center gap-1.5 text-xs text-gray-900 bg-white hover:bg-gray-100 px-3 py-2.5 sm:py-2 w-full sm:w-auto"
        >
          <ExternalLink size={14} className="icon-nudge-target" />
          Live Demo
        </a>
      ) : null}
    </div>
  );
}

function TechList({ technologies }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {technologies.map((tech) => (
        <li
          key={tech}
          className="chip text-[11px] sm:text-xs text-white/70 border border-white/15 px-2.5 py-1"
        >
          {tech}
        </li>
      ))}
    </ul>
  );
}

function FeaturedProject({ project }) {
  return (
    <article className="card-hover border border-white/10 bg-zinc-950/60 p-4 sm:p-8 md:p-10">
      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-5">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <p className="text-xs tracking-[0.2em] text-red-400/90">{project.id}</p>
            {project.badge ? (
              <span className="text-[10px] uppercase tracking-[0.14em] text-white/70 border border-white/20 px-2 py-0.5">
                {project.badge}
              </span>
            ) : null}
          </div>
          <h3 className="text-xl sm:text-3xl tracking-tight text-white mb-1 break-words">
            {project.title}
          </h3>
          <p className="text-sm text-white/60">{project.subtitle}</p>
        </div>
        <ProjectLinks project={project} className="shrink-0 w-full md:w-auto" />
      </div>

      <p className="text-sm text-white/70 leading-relaxed mb-6 max-w-3xl">
        {project.description}
      </p>

      <div className="grid sm:grid-cols-2 gap-6">
        <div>
          <h4 className="text-[11px] uppercase tracking-[0.16em] text-white/50 mb-3">
            Key Features
          </h4>
          <ul className="space-y-2">
            {project.features.map((feature) => (
              <li
                key={feature}
                className="feature-item text-sm text-white/75 pl-3 border-l border-red-500/50"
              >
                {feature}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="text-[11px] uppercase tracking-[0.16em] text-white/50 mb-3">
            Technologies
          </h4>
          <TechList technologies={project.technologies} />
        </div>
      </div>
    </article>
  );
}

function CompactProject({ project }) {
  return (
    <article className="card-hover h-full flex flex-col border border-white/10 bg-zinc-950/60 p-4 sm:p-6">
      <p className="text-xs tracking-[0.2em] text-red-400/90 mb-2">{project.id}</p>
      <h4 className="text-lg sm:text-xl tracking-tight text-white mb-1 break-words">
        {project.title}
      </h4>
      <p className="text-xs text-white/60 mb-4">{project.subtitle}</p>
      <p className="text-sm text-white/70 leading-relaxed mb-5">{project.description}</p>
      <div className="mb-5">
        <TechList technologies={project.technologies} />
      </div>
      <ProjectLinks project={project} className="mt-auto" />
    </article>
  );
}

export default function Projects() {
  return (
    <section
      id="projects"
      className="section-pad scroll-mt-20 relative border-t border-white/10 bg-black"
      aria-labelledby="projects-heading"
    >
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <p className="section-eyebrow">Featured Projects</p>
          <h2 id="projects-heading" className="section-title mb-10 sm:mb-12">
            Products that solve real problems
          </h2>
        </Reveal>

        <div className="flex flex-col gap-10 sm:gap-14">
          {featuredProjects.map((project) => (
            <Reveal key={project.id}>
              <FeaturedProject project={project} />
            </Reveal>
          ))}
        </div>

        {moreProjects.length > 0 ? (
          <div className="mt-14 sm:mt-20">
            <Reveal as="h3" className="text-[11px] uppercase tracking-[0.2em] text-white/50 mb-6">
              More Projects
            </Reveal>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {moreProjects.map((project, index) => (
                <Reveal key={project.id} delay={(index % 3) * 90} className="h-full">
                  <CompactProject project={project} />
                </Reveal>
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
