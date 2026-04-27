import { SectionHeader } from "@/components/SectionHeader";

const steps = [
  "Escanea el QR",
  "Explora el menú",
  "Agrega productos",
  "Envía por WhatsApp",
  "Coordina entrega o retiro",
];

export function HowItWorksSection() {
  return (
    <section id="como-funciona" className="bg-white px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Flujo de pedido"
          title="Una experiencia simple, como una app"
          description="El cliente entiende qué hacer desde el primer toque: ver, agregar y enviar."
        />
        <div className="no-scrollbar mt-9 flex gap-4 overflow-x-auto pb-2 lg:grid lg:grid-cols-5 lg:overflow-visible">
          {steps.map((step, index) => (
            <div
              key={step}
              className="min-w-[210px] rounded-[1.6rem] border border-[#f3ddc3] bg-[#fff8ed] p-5 shadow-sm"
            >
              <span className="text-5xl font-black leading-none text-[#f97316]">
                {index + 1}
              </span>
              <p className="mt-5 text-lg font-black leading-6 text-[#2a1710]">{step}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
