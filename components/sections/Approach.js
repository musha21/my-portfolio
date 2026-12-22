import { site } from '../../data/site';
import Reveal from '../ui/Reveal';

export default function Approach() {
  const { approach } = site;

  return (
    <section
      id="approach"
      className="section-pad scroll-mt-20 relative border-t border-white/10 bg-black"
      aria-labelledby="approach-heading"
    >
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <p className="section-eyebrow">My Approach</p>
          <h2 id="approach-heading" className="section-title mb-6 sm:mb-8 max-w-2xl">
            {approach.headline}
          </h2>
          <p className="max-w-3xl text-sm sm:text-base text-white/70 leading-relaxed mb-8 sm:mb-10">
            {approach.body}
          </p>
        </Reveal>

        <ol className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 mb-8 sm:mb-10">
          {approach.steps.map((step, index) => (
            <Reveal
              as="li"
              key={step}
              delay={(index % 3) * 80}
              className="h-full"
            >
              <div className="card-hover h-full flex items-start gap-3 border border-white/10 bg-zinc-950/60 p-4 sm:p-5">
                <span className="step-num text-xs tracking-[0.2em] text-red-400/90 pt-0.5 shrink-0">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="text-sm text-white/80 leading-snug">{step}</span>
              </div>
            </Reveal>
          ))}
        </ol>

        <Reveal as="p" className="max-w-3xl text-sm sm:text-base text-white/70 leading-relaxed">
          {approach.values}
        </Reveal>
      </div>
    </section>
  );
}
