import { config } from "../config";
import { openWhatsApp } from "../utils";

export default function Hero() {
  return (
    <section id="home" className="relative min-h-[720px] overflow-hidden bg-[#211815] text-white md:min-h-screen">
      <img src={config.heroImage} alt="Inside New Look Salon in Anand" className="absolute inset-0 h-full w-full object-cover object-center" />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(30,21,17,0.96)_0%,rgba(30,21,17,0.78)_42%,rgba(30,21,17,0.16)_100%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(30,21,17,0.75)_0%,transparent_40%)]" />

      <div className="relative z-10 mx-auto flex min-h-[720px] max-w-[1280px] items-end px-6 pb-20 pt-36 md:min-h-screen md:items-center md:px-16 md:pb-24">
        <div className="max-w-[610px]">
          <div className="mb-6 flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#f2c39b]">
            <span>Women’s salon</span><span className="h-1 w-1 rounded-full bg-[#d9945f]" /><span>Anand, Gujarat</span>
          </div>
          <h1 className="display-heading max-w-[680px] text-6xl leading-[0.9] tracking-[-0.04em] md:text-8xl">
            Your look,<br /><span className="text-[#e7a875]">beautifully</span> considered.
          </h1>
          <p className="mt-7 max-w-[470px] text-base leading-7 text-white/75 md:text-lg">
            Hair, skin, makeup and bridal services shaped around you — with the warmth of a salon that knows your name.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <button onClick={() => openWhatsApp()} className="rounded-full bg-[#d9945f] px-7 py-4 text-sm font-bold text-[#211815] transition hover:bg-[#f0b98c]">
              Book an appointment
            </button>
            <a href="#services" className="rounded-full border border-white/45 px-7 py-4 text-sm font-bold text-white transition hover:border-white hover:bg-white/10">
              Explore services
            </a>
          </div>
          <div className="mt-12 flex flex-wrap gap-x-8 gap-y-3 border-t border-white/20 pt-5 text-sm text-white/70">
            <span><strong className="text-white">14+</strong> years of experience</span>
            <span><strong className="text-white">4.9★</strong> Google rating</span>
          </div>
        </div>
      </div>
    </section>
  );
}
