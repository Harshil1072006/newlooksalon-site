import { config } from "../config";

export default function About() {
  return (
    <section id="about" className="overflow-hidden bg-[#211815] px-6 py-24 text-white lg:px-16">
      <div className="mx-auto max-w-[1180px]">
        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-[0.9fr_1.1fr]">
          {/* Image side */}
          <div className="relative mx-auto w-full max-w-[480px]">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[1.4rem] bg-[#33241d]">
              <img
                src={config.heroImage}
                alt="New Look Salon interior"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#211815]/50 to-transparent" />
            </div>

            {config.stats.length > 0 && (
              <div className="absolute -bottom-5 -left-5 rounded-2xl bg-[#e7a875] px-6 py-5 text-[#211815] shadow-xl sm:-left-8">
                <p className="text-4xl font-bold leading-none">{config.stats[0].value}</p>
                <p className="mt-1 text-xs font-semibold uppercase tracking-[0.14em]">{config.stats[0].label}</p>
              </div>
            )}
          </div>

          {/* Content side */}
          <div>
            <p className="eyebrow text-[#e7a875]">
              About {config.name}
            </p>
            <h2 className="display-heading mt-4 max-w-[540px] text-5xl leading-[0.95] md:text-6xl">
              A slower, more personal kind of beauty appointment.
            </h2>
            <p className="mt-7 max-w-[590px] text-base leading-7 text-white/65">
              {config.description}
            </p>
            <p className="mt-5 max-w-[590px] text-base leading-7 text-white/65">
              From a restorative hair ritual to the final touches of a bridal look, every service is shaped around what makes you feel most like yourself.
            </p>

            <div className="mt-10 grid grid-cols-2 gap-7 border-y border-white/15 py-7 sm:grid-cols-4">
              {config.stats.map((stat) => (
                <div key={stat.label}>
                  <p className="text-3xl font-bold leading-none text-[#e7a875]">
                    {stat.value}
                  </p>
                  <p className="mt-2 text-xs leading-4 text-white/50">{stat.label}</p>
                </div>
              ))}
            </div>

            <a
              href="#services"
              className="mt-9 inline-flex rounded-full border border-[#e7a875] px-7 py-3.5 text-sm font-bold text-[#e7a875] transition hover:bg-[#e7a875] hover:text-[#211815]"
            >
              Our Services
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
