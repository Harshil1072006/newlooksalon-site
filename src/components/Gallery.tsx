import { config } from "../config";

export default function Gallery() {
  const galleryItems = [
    { label: "Hair artistry", image: config.services.find((service) => service.id === "hair-colour")?.image },
    { label: "Skin rituals", image: config.services.find((service) => service.id === "facial")?.image },
    { label: "Makeup moments", image: config.services.find((service) => service.id === "party-makeup")?.image },
    { label: "Bridal beauty", image: config.services.find((service) => service.id === "bridal-makeup")?.image },
  ].filter((item): item is { label: string; image: string } => Boolean(item.image));

  return (
    <section id="gallery" className="bg-[#2c211c] px-6 py-24 text-white lg:px-16">
      <div className="mx-auto max-w-[1180px]">
        <div className="mb-12 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow text-[#e7a875]">The New Look feeling</p>
            <h2 className="display-heading mt-4 max-w-[560px] text-5xl leading-[0.95] md:text-6xl">
              Beauty, with room to breathe.
            </h2>
          </div>
          <p className="max-w-[330px] text-sm leading-6 text-white/60">
            A warm, considered space for the rituals that help you feel your best.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {galleryItems.map((image, i) => (
            <div
              key={image.label}
              className={`group relative overflow-hidden rounded-[1.2rem] bg-[#3b2a22] ${i === 0 ? "aspect-square md:col-span-2 md:row-span-2" : "aspect-[3/4]"}`}
            >
              <img src={image.image} alt={image.label} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#211815]/80 via-transparent to-transparent" />
              <span className="absolute bottom-4 left-4 text-sm font-semibold text-white md:bottom-6 md:left-6">{image.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
