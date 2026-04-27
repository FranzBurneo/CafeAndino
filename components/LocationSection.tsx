import { restaurant } from "@/data/restaurant";
import { SectionHeader } from "@/components/SectionHeader";

export function LocationSection() {
  return (
    <section id="ubicacion" className="px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <SectionHeader
            align="left"
            eyebrow="Loja, Ecuador"
            title="Visítanos"
            description="Estamos en el centro de Loja, cerca de cafeterías, oficinas y zonas comerciales."
          />
          <div className="mt-8 space-y-4 rounded-[1.5rem] border border-[#eadfce] bg-white p-6 shadow-sm">
            <p className="font-bold text-[#241811]">{restaurant.address}</p>
            <p className="text-[#6c5547]">{restaurant.hours.weekdays}</p>
            <p className="text-[#6c5547]">{restaurant.hours.sunday}</p>
            <a
              href="#ubicacion"
              className="focus-ring inline-flex rounded-full bg-[#bd6848] px-5 py-3 text-sm font-black text-white"
            >
              Ver ubicación
            </a>
          </div>
        </div>
        <div className="min-h-80 overflow-hidden rounded-[2rem] border border-[#eadfce] bg-white shadow-sm">
          <div className="relative h-full min-h-80 bg-[linear-gradient(135deg,#fff2dc_0%,#fffaf2_45%,#dbe0c5_100%)] p-6">
            <div className="absolute left-10 top-12 h-24 w-40 rounded-full border-2 border-[#d7a447]" />
            <div className="absolute right-8 top-20 h-44 w-28 rounded-full border-2 border-[#bd6848]" />
            <div className="absolute bottom-8 left-12 h-32 w-64 rounded-full border-2 border-[#5d6b3e]" />
            <div className="absolute left-1/2 top-1/2 grid size-20 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-[#5b3625] text-center text-xs font-black text-white shadow-xl">
              Café Andino
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
