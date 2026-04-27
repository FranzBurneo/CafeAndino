import { restaurant } from "@/data/restaurant";
import { generateWhatsAppUrl } from "@/lib/whatsapp";

export function QrSection() {
  const demoUrl = generateWhatsAppUrl(
    restaurant.developerWhatsappPhone,
    "Hola, me interesa un menú digital como este para mi restaurante o negocio.",
  );

  return (
    <section className="w-full px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-8 overflow-hidden rounded-[1.6rem] bg-[#ffefd5] p-5 sm:rounded-[2rem] sm:p-8 lg:grid-cols-[minmax(0,1fr)_0.9fr] lg:p-10">
        <div className="min-w-0">
          <p className="text-xs font-black uppercase tracking-[0.18em] text-[#f97316]">
            QR para mesas y redes
          </p>
          <h2 className="mt-4 max-w-2xl text-3xl font-black tracking-tight text-[#2a1710] sm:text-4xl">
            Comparte este menú en mesas, redes y empaques.
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-7 text-[#735243]">
            Tus clientes abren la carta desde un código QR, revisan productos con fotos y envían el pedido directo por WhatsApp.
          </p>
          <a
            href={demoUrl}
            target="_blank"
            rel="noreferrer"
            className="focus-ring mt-7 inline-flex max-w-full items-center justify-center rounded-2xl bg-[#2a1710] px-6 py-3.5 text-center text-sm font-black text-white transition hover:bg-[#4b2e24]"
          >
            Solicitar demo
          </a>
        </div>

        <div className="relative mx-auto w-full max-w-sm min-w-0">
          <div className="w-full max-w-full rounded-[2rem] bg-[#4b2e24] p-4 shadow-2xl shadow-[#4b2e24]/20 sm:p-5">
            <div className="rounded-[1.6rem] bg-white p-4 text-center sm:p-5">
              <p className="text-sm font-black text-[#2a1710]">Mesa 08</p>
              <div className="qr-grid mx-auto mt-4 aspect-square w-full rounded-[1.25rem] border-[10px] border-[#fff8ed] sm:border-[12px]" />
              <p className="mt-4 text-xl font-black text-[#2a1710]">Escanea y pide</p>
              <p className="mt-1 text-sm font-semibold text-[#735243]">Café Andino · Menú QR</p>
            </div>
          </div>
          <div className="absolute bottom-2 left-2 rounded-2xl bg-[#4d7c0f] px-4 py-2.5 text-sm font-black text-white shadow-xl sm:-bottom-4 sm:-left-4 sm:px-5 sm:py-3">
            Sin apps externas
          </div>
        </div>
      </div>
    </section>
  );
}
