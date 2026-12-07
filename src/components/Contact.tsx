import { useState } from "react";
import { config } from "../config";
import { openWhatsApp } from "../utils";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    date: "",
    time: "",
    message: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const serviceName = config.services.find(s => s.id === form.service)?.name || form.service;
    
    const msg = `Hi New Look Salon,
I would like to book an appointment.

Service: ${serviceName || 'General'}
Preferred Date: ${form.date || 'Flexible'}
Preferred Time: ${form.time || 'Flexible'}

Name: ${form.name}
Phone: ${form.phone}
Email: ${form.email}

Notes: ${form.message}

Please confirm availability.`;

    openWhatsApp(msg);
  };

  const openHours = config.openingHours.filter(h => h.open);

  return (
    <section id="contact" className="bg-[#211815] px-6 py-24 text-white lg:px-16">
      <div className="mx-auto max-w-[1180px]">
        <div className="mb-14">
          <p className="eyebrow text-[#e7a875]">Get in touch</p>
          <h2 className="display-heading mt-4 max-w-[560px] text-5xl leading-[0.95] md:text-6xl">
            Let’s plan your next visit.
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-16 lg:grid-cols-[1.1fr_0.9fr]">
          {/* Form */}
          <div>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <input
                  type="text"
                  name="name"
                  placeholder="Full Name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  className="rounded-xl border border-white/15 bg-white/5 px-5 py-4 text-sm text-white outline-none transition-colors duration-200 placeholder:text-white/35 focus:border-[#e7a875]"
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Email Address"
                  value={form.email}
                  onChange={handleChange}
                  className="rounded-xl border border-white/15 bg-white/5 px-5 py-4 text-sm text-white outline-none transition-colors duration-200 placeholder:text-white/35 focus:border-[#e7a875]"
                />
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <input
                  type="tel"
                  name="phone"
                  placeholder="Phone Number"
                  value={form.phone}
                  onChange={handleChange}
                  required
                  className="rounded-xl border border-white/15 bg-white/5 px-5 py-4 text-sm text-white outline-none transition-colors duration-200 placeholder:text-white/35 focus:border-[#e7a875]"
                />
                <select
                  name="service"
                  value={form.service}
                  onChange={handleChange}
                  required
                  className="cursor-pointer appearance-none rounded-xl border border-white/15 bg-white/5 px-5 py-4 text-sm text-white outline-none transition-colors duration-200 placeholder:text-white/35 focus:border-[#e7a875]"
                  style={{ color: form.service ? "#fff" : "rgba(255,255,255,0.3)" }}
                >
                  <option value="" disabled>Select a Service</option>
                  {config.services.map(s => (
                    <option key={s.id} value={s.id} className="text-white bg-black">{s.name}</option>
                  ))}
                </select>
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <input
                  type="date"
                  name="date"
                  value={form.date}
                  onChange={handleChange}
                  required
                  className="rounded-xl border border-white/15 bg-white/5 px-5 py-4 text-sm text-white outline-none transition-colors duration-200 placeholder:text-white/35 focus:border-[#e7a875]"
                  style={{ color: form.date ? "#fff" : "rgba(255,255,255,0.3)" }}
                />
                <input
                  type="time"
                  name="time"
                  value={form.time}
                  onChange={handleChange}
                  required
                  className="rounded-xl border border-white/15 bg-white/5 px-5 py-4 text-sm text-white outline-none transition-colors duration-200 placeholder:text-white/35 focus:border-[#e7a875]"
                  style={{ color: form.time ? "#fff" : "rgba(255,255,255,0.3)" }}
                />
              </div>
              <textarea
                name="message"
                placeholder="Additional Notes (optional)"
                rows={4}
                value={form.message}
                onChange={handleChange}
                className="resize-none rounded-xl border border-white/15 bg-white/5 px-5 py-4 text-sm text-white outline-none transition-colors duration-200 placeholder:text-white/35 focus:border-[#e7a875]"
              />
              <button
                type="submit"
                className="self-start rounded-full bg-[#d9945f] px-7 py-4 text-sm font-bold text-[#211815] transition hover:bg-[#f0b98c]"
              >
                Send Request via WhatsApp
              </button>
            </form>
          </div>

          {/* Info */}
          <div className="flex flex-col gap-10">
            {(config.address || config.city) && (
              <div>
                <h3 className="mb-4 border-b border-white/10 pb-3 text-lg font-bold">
                  Location
                </h3>
                <p className="text-base leading-7 text-white/55">
                  {config.address && <>{config.address}<br /></>}
                  {config.city}, {config.state} {config.pincode || ''}
                </p>
                {config.googleMapsUrl && (
                  <a href={config.googleMapsUrl} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block text-sm font-semibold text-[#e7a875] hover:underline">
                    Open in Maps ↗
                  </a>
                )}
              </div>
            )}

            {openHours.length > 0 && (
              <div>
                <h3 className="mb-4 border-b border-white/10 pb-3 text-lg font-bold">
                  Opening Hours
                </h3>
                <div className="flex flex-col gap-3">
                  {openHours.map((h) => (
                    <div key={h.day} className="flex justify-between">
                      <span className="text-sm text-white/55">{h.label}</span>
                      <span className="text-sm font-bold text-white">{h.open} – {h.close}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {(config.phone || config.email) && (
              <div>
                <h3 className="mb-4 border-b border-white/10 pb-3 text-lg font-bold">
                  Contact
                </h3>
                <div className="flex flex-col gap-2">
                  {config.phone && (
                    <a href={`tel:${config.phone.replace(/\s/g, '')}`} className="text-base text-white/55 transition-colors duration-200 hover:text-[#e7a875]">
                      {config.phone}
                    </a>
                  )}
                  {config.email && (
                    <a href={`mailto:${config.email}`} className="text-base text-white/55 transition-colors duration-200 hover:text-[#e7a875]">
                      {config.email}
                    </a>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
