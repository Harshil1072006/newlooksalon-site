import { config } from "../config";
import { openWhatsApp, openCall } from "../utils";

export default function CTA() {
  return (
    <section className="relative overflow-hidden bg-[#d9945f] px-6 py-24 text-[#211815] lg:px-16">
      <div className="absolute -right-16 -top-24 h-72 w-72 rounded-full border-[42px] border-white/15" />
      <div className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full border-[50px] border-white/10" />
      <div className="relative z-10 mx-auto max-w-[760px] text-center">
        <p className="eyebrow text-[#211815]/65">Your next good hair day</p>
        <h2 className="display-heading mx-auto mt-4 max-w-[680px] text-5xl leading-[0.92] md:text-7xl">
          Make some time for yourself.
        </h2>
        <p className="mx-auto mt-6 max-w-[520px] text-base leading-7 text-[#211815]/70">
          Tell us what you’re looking for and we’ll help you find the right service, timing and finish.
        </p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <button
            onClick={() => openWhatsApp()}
            className="rounded-full bg-[#211815] px-7 py-4 text-sm font-bold text-white transition hover:bg-[#4b3429]"
          >
            Start on WhatsApp
          </button>
          {config.phone && (
            <button
              onClick={() => openCall()}
              className="rounded-full border border-[#211815]/40 px-7 py-4 text-sm font-bold text-[#211815] transition hover:border-[#211815] hover:bg-white/15"
            >
              Call {config.phone}
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
