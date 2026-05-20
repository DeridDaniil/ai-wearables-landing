import { risks } from '../../data/risks';
import { SectionTitle } from '../ui/SectionTitle';
import { ScrollReveal } from '../ui/ScrollReveal';

export function RisksEthics() {
  return (
    <section
      id="ethics"
      className="relative overflow-hidden bg-[#070407] py-20 md:py-32"
    >
      {/* Restrained warning atmosphere */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute left-1/2 top-0 h-72 w-[60rem] -translate-x-1/2 rounded-full bg-[#ff6b3d]/10 blur-[140px]" />
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              'repeating-linear-gradient(0deg,rgba(255,140,90,0.5) 0px,rgba(255,140,90,0.5) 1px,transparent 1px,transparent 4px)',
          }}
        />
      </div>

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionTitle
          eyebrow="Risks & Ethics"
          title="The closer technology gets, the more responsible it must become."
        />

        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {risks.map((risk, i) => (
            <ScrollReveal key={risk.id} delay={(i % 3) * 0.1}>
              <div className="h-full rounded-3xl border border-white/8 bg-white/[0.02] p-7 transition-colors duration-500 hover:border-[#ff8c5a]/25">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-[#ff8c5a]/20 bg-[#ff8c5a]/[0.06] text-[#ffae87]">
                  <risk.icon size={22} />
                </span>
                <h3 className="mt-6 font-display text-lg font-semibold text-white">
                  {risk.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-white/55">
                  {risk.description}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
