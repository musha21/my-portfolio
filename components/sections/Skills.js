import { skillGroups } from '../../data/skills';
import Reveal from '../ui/Reveal';

export default function Skills() {
  return (
    <section
      id="skills"
      className="section-pad scroll-mt-20 relative border-t border-white/10 bg-zinc-950"
      aria-labelledby="skills-heading"
    >
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <p className="section-eyebrow">Technical Skills</p>
          <h2 id="skills-heading" className="section-title mb-10 sm:mb-12">
            Tools I use to build
          </h2>
        </Reveal>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {skillGroups.map((group, index) => (
            <Reveal key={group.title} delay={(index % 3) * 90} className="h-full">
              <div className="card-hover h-full border border-white/10 bg-black/40 p-5 sm:p-6">
                <h3 className="text-sm font-semibold tracking-wide text-white mb-4">
                  {group.title}
                </h3>
                <ul className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="chip text-[11px] sm:text-xs tracking-wide text-white/70 border border-white/15 px-2.5 py-1"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
