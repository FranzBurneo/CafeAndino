import { restaurant } from "@/data/restaurant";
import { generateWhatsAppUrl } from "@/lib/whatsapp";

export function Footer() {
  const orderUrl = generateWhatsAppUrl(
    restaurant.whatsappPhone,
    "Hola, quiero hacer un pedido en Café Andino.",
  );

  return (
    <footer className="border-t border-[#eadfce] bg-white px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-4">
        <div>
          <p className="text-xl font-black text-[#241811]">{restaurant.name}</p>
          <p className="mt-2 text-sm leading-6 text-[#6c5547]">Menú digital demo</p>
          <p className="mt-4 text-sm leading-6 text-[#6c5547]">
            Demo desarrollada como muestra comercial para restaurantes y negocios locales.
          </p>
        </div>
        <div>
          <p className="font-bold text-[#241811]">Links rápidos</p>
          <div className="mt-3 grid gap-2 text-sm text-[#6c5547]">
            <a href="#menu">Menú</a>
            <a href="#promociones">Promociones</a>
            <a href="#como-funciona">Cómo funciona</a>
            <a href="#preguntas">Preguntas</a>
          </div>
        </div>
        <div>
          <p className="font-bold text-[#241811]">Contacto</p>
          <div className="mt-3 grid gap-2 text-sm text-[#6c5547]">
            <a href={orderUrl} target="_blank" rel="noreferrer">
              WhatsApp: {restaurant.phone}
            </a>
            <span>{restaurant.address}</span>
          </div>
        </div>
        <div>
          <p className="font-bold text-[#241811]">Horario</p>
          <div className="mt-3 grid gap-2 text-sm text-[#6c5547]">
            <span>{restaurant.hours.weekdays}</span>
            <span>{restaurant.hours.sunday}</span>
            <span>Desarrollado por Franz Burneo.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
