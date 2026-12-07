import { useState } from "react";
import { config } from "../config";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-[#f4eee7] px-6 py-24 text-[#2c211c] lg:px-16">
      <div className="mx-auto grid max-w-[1180px] gap-14 lg:grid-cols-[0.75fr_1.25fr] lg:items-start">
        <div className="lg:sticky lg:top-32">
          <p className="eyebrow text-[#b97845]">A little more clarity</p>
          <h2 className="display-heading mt-4 max-w-[440px] text-5xl leading-[0.95] text-[#2c211c] md:text-6xl">
            Before you take your seat.
          </h2>
          <p className="mt-6 max-w-[390px] text-base leading-7 text-[#6f625a]">
            Everything you need to know before your visit. If you still have a question, send us a WhatsApp and we’ll help you choose the right service.
          </p>
        </div>

        <div className="divide-y divide-[#2c211c]/15 border-y border-[#2c211c]/15">
          {config.faqItems.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={item.q}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="flex w-full items-center justify-between gap-6 py-6 text-left text-lg font-semibold text-[#2c211c]"
                >
                  <span>{item.q}</span>
                  <span className={`text-2xl font-light transition-transform ${isOpen ? "rotate-45" : ""}`} aria-hidden="true">+</span>
                </button>
                {isOpen && <p className="max-w-2xl pb-6 pr-10 text-base leading-7 text-[#6f625a]">{item.a}</p>}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
