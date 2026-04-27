const benefits = [
  { step: "01", title: "Escanea", text: "QR en mesas, redes o empaques." },
  { step: "02", title: "Elige", text: "Productos con fotos, precios y categorías." },
  { step: "03", title: "Envía", text: "Pedido listo por WhatsApp." },
  { step: "04", title: "Coordina", text: "Retiro, mesa o entrega propia." },
];

export function BenefitsBar() {
  return (
    <section className="px-4 pb-6 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-3 lg:grid-cols-4">
        {benefits.map((benefit) => (
          <div key={benefit.step} className="rounded-[1.4rem] border border-[#f3ddc3] bg-white p-4 shadow-sm">
            <span className="rounded-xl bg-[#fff0dd] px-2 py-1 text-[11px] font-black text-[#f97316]">
              {benefit.step}
            </span>
            <h3 className="mt-3 text-base font-black text-[#2a1710]">{benefit.title}</h3>
            <p className="mt-1 text-sm leading-5 text-[#735243]">{benefit.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
