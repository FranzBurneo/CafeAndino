import { restaurant } from "@/data/restaurant";
import { generateWhatsAppUrl } from "@/lib/whatsapp";

const values = [
  "Menú compartible por QR",
  "Pedidos directos por WhatsApp",
  "Sin comisiones por cada pedido",
  "Ideal para redes sociales",
  "Promociones visibles",
  "Fácil de actualizar",
];

export function BusinessValueSection() {
  const serviceUrl = generateWhatsAppUrl(
    restaurant.developerWhatsappPhone,
    "Hola, me interesa un menú digital como este para mi restaurante o negocio.",
  );

  return (
    <section className="bg-[#2a1710] px-4 py-16 text-white sm:px-6 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="grid items-end gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.18em] text-[#ffb86a]">
              Para restaurantes
            </p>
            <h2 className="mt-4 text-3xl font-black tracking-tight sm:text-5xl">
              Vende directo, sin depender solo de apps externas
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-8 text-[#ffe9c7]">
              Una carta digital convierte tu menú en un canal de venta: fácil de compartir, visual y conectado al WhatsApp del negocio.
            </p>
            <a
              href={serviceUrl}
              target="_blank"
              rel="noreferrer"
              className="focus-ring mt-8 inline-flex rounded-2xl bg-[#f97316] px-6 py-3.5 text-sm font-black text-white transition hover:bg-[#ea580c]"
            >
              Quiero un menú como este
            </a>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {values.map((value) => (
              <div key={value} className="rounded-[1.4rem] border border-white/10 bg-white/8 p-5">
                <span className="mb-4 grid size-10 place-items-center rounded-2xl bg-[#4d7c0f] text-sm font-black text-white">
                  OK
                </span>
                <p className="font-black leading-6">{value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
