import { restaurant } from "@/data/restaurant";
import { generateWhatsAppUrl } from "@/lib/whatsapp";

export function DeveloperPromoSection() {
  const serviceUrl = generateWhatsAppUrl(
    restaurant.developerWhatsappPhone,
    "Hola, me interesa un menú digital como este para mi restaurante o negocio.",
  );

  return (
    <section className="w-full px-4 pb-16 pt-6 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-7xl overflow-hidden rounded-[1.6rem] border border-[#f3ddc3] bg-white shadow-xl shadow-[#4b2e24]/7 sm:rounded-[2rem]">
        <div className="grid min-w-0 grid-cols-1 gap-0 lg:grid-cols-[minmax(0,1fr)_360px]">
          <div className="min-w-0 p-6 sm:p-10">
            <p className="text-xs font-black uppercase tracking-[0.18em] text-[#f97316]">
              Servicio para negocios de comida
            </p>
            <h2 className="mt-4 max-w-3xl text-3xl font-black tracking-tight text-[#2a1710] sm:text-4xl">
              ¿Tienes un restaurante y necesitas un menú digital como este?
            </h2>
            <p className="mt-4 max-w-3xl text-base leading-8 text-[#735243]">
              Desarrollo menús digitales, páginas web y soluciones simples para negocios que quieren mostrar productos, recibir pedidos por WhatsApp y vender sin depender únicamente de redes sociales.
            </p>
            <div className="mt-6 flex min-w-0 flex-col gap-3 sm:flex-row">
              <a
                href={serviceUrl}
                target="_blank"
                rel="noreferrer"
                className="focus-ring inline-flex w-full max-w-full items-center justify-center rounded-2xl bg-[#f97316] px-6 py-3.5 text-center text-sm font-black text-white sm:w-auto"
              >
                Solicitar menú digital
              </a>
              <a
                href={serviceUrl}
                target="_blank"
                rel="noreferrer"
                className="focus-ring inline-flex w-full max-w-full items-center justify-center rounded-2xl border border-[#f5d3ad] bg-[#fff8ed] px-6 py-3.5 text-center text-sm font-black text-[#2a1710] sm:w-auto"
              >
                Escribir por WhatsApp
              </a>
            </div>
          </div>
          <div className="min-w-0 bg-[#ffefd5] p-6 sm:p-10">
            <div className="w-full max-w-full rounded-[1.6rem] bg-[#2a1710] p-5 text-white">
              <p className="text-sm font-bold text-[#ffb86a]">Contacto</p>
              <p className="mt-4 text-lg font-black">{restaurant.developerWhatsappPhone}</p>
              <p className="mt-2 break-words text-sm text-[#ffe9c7]">{restaurant.email}</p>
              <div className="mt-6 rounded-2xl bg-white/10 p-4 text-sm leading-6 text-[#ffe9c7]">
                Ideal para cafeterías, panaderías, heladerías, restaurantes y negocios con delivery propio.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
