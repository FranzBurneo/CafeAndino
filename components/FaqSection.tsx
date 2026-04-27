import { SectionHeader } from "@/components/SectionHeader";

const customerFaqs = [
  {
    q: "¿Cómo hago un pedido?",
    a: "Agrega productos al resumen y toca Enviar pedido por WhatsApp para coordinar con el restaurante.",
  },
  {
    q: "¿El pedido se confirma automáticamente?",
    a: "No. El restaurante confirma disponibilidad, tiempo de preparación y detalles por WhatsApp.",
  },
  {
    q: "¿Puedo pedir para retirar?",
    a: "Sí. Puedes indicar en WhatsApp si deseas retirar o consultar entrega.",
  },
  {
    q: "¿Tienen servicio a domicilio?",
    a: "Puedes consultarlo al enviar el pedido. El restaurante coordina la cobertura directamente.",
  },
  {
    q: "¿Los precios pueden cambiar?",
    a: "Sí. Los precios del menú son referenciales y pueden actualizarse por temporada o disponibilidad.",
  },
  {
    q: "¿Cómo consulto promociones?",
    a: "Revisa la sección de promociones o pregunta por WhatsApp al momento de pedir.",
  },
];

const businessFaqs = [
  {
    q: "¿Este menú puede tener el logo de mi negocio?",
    a: "Sí. Se adapta con colores, logo, fotos, categorías y estilo de tu marca.",
  },
  {
    q: "¿Puedo actualizar precios y productos?",
    a: "Sí. Esta demo usa datos centralizados y puede evolucionar a panel administrativo.",
  },
  {
    q: "¿Se puede generar un QR?",
    a: "Sí. El enlace del menú puede convertirse en QR para mesas, empaques y redes.",
  },
  {
    q: "¿Puedo recibir pedidos por WhatsApp?",
    a: "Sí. El pedido se arma en la web y se envía como mensaje listo a tu WhatsApp.",
  },
  {
    q: "¿Se puede agregar delivery o pagos después?",
    a: "Sí. La versión inicial puede crecer con delivery, pagos, base de datos o panel.",
  },
];

function FaqGroup({ title, items }: { title: string; items: typeof customerFaqs }) {
  return (
    <div>
      <h3 className="text-xl font-black text-[#241811]">{title}</h3>
      <div className="mt-5 grid gap-3">
        {items.map((item) => (
          <details
            key={item.q}
            className="group rounded-2xl border border-[#eadfce] bg-white p-5 shadow-sm"
          >
            <summary className="cursor-pointer list-none font-bold text-[#241811]">
              <span className="flex items-center justify-between gap-4">
                {item.q}
                <span className="text-[#bd6848] group-open:rotate-45">+</span>
              </span>
            </summary>
            <p className="mt-3 text-sm leading-6 text-[#6c5547]">{item.a}</p>
          </details>
        ))}
      </div>
    </div>
  );
}

export function FaqSection() {
  return (
    <section id="preguntas" className="px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Preguntas frecuentes"
          title="Todo claro antes de ordenar o solicitar una demo"
          description="Respuestas breves para clientes del restaurante y para negocios que quieren una carta digital propia."
        />
        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          <FaqGroup title="Preguntas de clientes" items={customerFaqs} />
          <FaqGroup title="Preguntas para negocios" items={businessFaqs} />
        </div>
      </div>
    </section>
  );
}
