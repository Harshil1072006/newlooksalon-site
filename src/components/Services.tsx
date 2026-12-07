import { useState } from "react";
import { config, Service } from "../config";
import { openWhatsApp } from "../utils";

const categoryIcons: Record<string, string> = {
  "Hair": "✂",
  "Treatments": "⌘",
  "Skin & Facials": "✨",
  "Makeup": "💄",
  "Bridal": "💍",
};

export default function Services() {
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <section id="services" className="bg-[#f4eee7] px-6 py-24 text-[#2c211c] lg:px-16">
      <div className="mx-auto max-w-[1180px]">
        {/* Section header */}
        <div className="mb-16">
          <p className="eyebrow text-[#b97845]">
            What We Offer
          </p>
          <div className="mt-4 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <h2 className="display-heading max-w-[530px] text-5xl leading-[0.95] md:text-6xl">
              A considered menu of services.
            </h2>
            <button
              onClick={() => openWhatsApp()}
              className="self-start rounded-full bg-[#2c211c] px-7 py-4 text-sm font-bold text-white transition hover:bg-[#b97845] md:self-auto"
            >
              Ask about a service
            </button>
          </div>
        </div>

        {/* Services grid */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {config.services.map((service: Service) => (
            <div
              key={service.id}
              onClick={() => openWhatsApp(service.whatsappMsg)}
              onMouseEnter={() => setHovered(service.id)}
              onMouseLeave={() => setHovered(null)}
              role="button"
              tabIndex={0}
              onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") openWhatsApp(service.whatsappMsg); }}
              className={`group relative overflow-hidden rounded-[1.35rem] bg-white shadow-[0_14px_40px_rgba(65,40,20,0.07)] transition duration-300 hover:-translate-y-1 ${
                hovered === service.id ? "shadow-[0_20px_45px_rgba(65,40,20,0.14)]" : ""
              }`}
            >
              <div className="relative h-56 overflow-hidden">
                <img src={service.image} alt={`${service.name} at New Look Salon`} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2c211c]/65 via-transparent to-transparent" />
                <span className="absolute bottom-4 left-5 rounded-full bg-white/90 px-3 py-1 text-xs font-bold uppercase tracking-[0.16em] text-[#2c211c]">{service.category}</span>
              </div>
              <div className="p-6">
                <div className="mb-3 flex items-start justify-between gap-4">
                  <h3 className="text-xl font-bold text-[#2c211c]">{service.name}</h3>
                  <span className="text-xl text-[#b97845]" aria-hidden="true">{categoryIcons[service.category] || "◈"}</span>
                </div>
                <p className="min-h-[72px] text-sm leading-6 text-[#6f625a]">{service.description}</p>
                <div className="mt-5 flex items-center justify-between border-t border-[#2c211c]/10 pt-4">
                  <span className="text-sm font-bold text-[#b97845]">{service.startingPrice ? `From ${service.startingPrice}` : "Enquire for pricing"}</span>
                  <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#8f8177]">Book ↗</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
