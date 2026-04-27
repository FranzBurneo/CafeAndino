import Image from "next/image";
import { products } from "@/data/menu";

const heroProducts = ["cappuccino", "combo-desayuno", "cheesecake-frutos-rojos"]
  .map((id) => products.find((product) => product.id === id))
  .filter(Boolean)
  .slice(0, 3);

export function HeroSection() {
  return (
    <section
      id="inicio"
      className="relative w-full overflow-hidden px-4 pb-8 pt-24 sm:px-6 lg:px-8 lg:pb-14 lg:pt-28"
    >
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,#ffe4c2_0,#fff8ed_35%,#fff8ed_100%)]" />
      <div className="absolute right-0 top-20 -z-10 h-72 w-72 max-w-full rounded-full bg-[#f97316]/10 blur-3xl" />
      <div className="mx-auto grid w-full max-w-7xl min-w-0 grid-cols-1 items-center gap-8 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)]">
        <div className="w-full max-w-full min-w-0 overflow-hidden rounded-[1.6rem] border border-[#f5d3ad] bg-white/72 p-5 shadow-xl shadow-[#4b2e24]/7 backdrop-blur sm:rounded-[2rem] sm:p-8 lg:p-10">
          <span className="inline-flex max-w-full rounded-full bg-[#2a1710] px-4 py-2 text-xs font-black uppercase tracking-[0.12em] text-[#ffefd5] sm:tracking-[0.16em]">
            Menú QR + pedidos por WhatsApp
          </span>
          <h1 className="mt-5 max-w-2xl text-4xl font-black leading-[0.98] tracking-tight text-[#2a1710] sm:text-5xl lg:text-6xl">
            Escanea, elige y pide por WhatsApp
          </h1>
          <p className="mt-5 max-w-xl text-base leading-7 text-[#735243] sm:text-lg">
            Un menú digital rápido para que tus clientes vean productos, armen su pedido y lo envíen directo al restaurante.
          </p>
          <div className="mt-7 flex min-w-0 flex-col gap-3 sm:flex-row">
            <a
              href="#menu"
              className="focus-ring inline-flex w-full max-w-full items-center justify-center rounded-2xl bg-[#f97316] px-6 py-3.5 text-sm font-black text-white shadow-xl shadow-orange-500/20 transition hover:bg-[#ea580c] sm:w-auto"
            >
              Ver menú
            </a>
            <a
              href="#pedido"
              className="focus-ring inline-flex w-full max-w-full items-center justify-center rounded-2xl border border-[#f5d3ad] bg-[#ffefd5] px-6 py-3.5 text-sm font-black text-[#2a1710] transition hover:bg-white sm:w-auto"
            >
              Armar pedido
            </a>
          </div>

          <div className="mt-7 grid min-w-0 grid-cols-3 gap-2">
            {[
              ["18", "productos"],
              ["QR", "en mesas"],
              ["0%", "comisiones"],
            ].map(([value, label]) => (
              <div key={label} className="min-w-0 rounded-2xl bg-[#fff8ed] p-3">
                <p className="text-xl font-black text-[#2a1710]">{value}</p>
                <p className="mt-1 truncate text-xs font-bold text-[#8a6655]">{label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[430px] min-w-0 lg:max-w-none">
          <div className="absolute -left-6 top-14 hidden rounded-3xl bg-[#4d7c0f] px-5 py-4 text-white shadow-2xl shadow-[#4d7c0f]/20 sm:block">
            <p className="text-xs font-bold uppercase tracking-[0.14em]">Pedido nuevo</p>
            <p className="mt-1 text-2xl font-black">WhatsApp listo</p>
          </div>

          <div className="mx-auto w-full max-w-[390px] overflow-hidden rounded-[2rem] border-[8px] border-[#2a1710] bg-[#fff8ed] p-3 shadow-2xl shadow-[#2a1710]/25 sm:rounded-[2.4rem] sm:border-[10px] sm:p-4">
            <div className="mb-4 flex min-w-0 items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="truncate text-xs font-black uppercase tracking-[0.15em] text-[#f97316]">
                  Café Andino
                </p>
                <p className="truncate text-xl font-black text-[#2a1710]">Menú digital</p>
              </div>
              <span className="shrink-0 rounded-full bg-[#ffefd5] px-3 py-1 text-xs font-black text-[#4b2e24]">
                Abierto
              </span>
            </div>

            <div className="overflow-hidden rounded-[1.6rem] bg-[#2a1710] p-4 text-white">
              <p className="text-xs font-bold text-[#ffb86a]">Promo de hoy</p>
              <div className="mt-3 flex min-w-0 items-center gap-3">
                <Image
                  src={heroProducts[1]?.image ?? products[0].image}
                  alt="Combo desayuno"
                  width={92}
                  height={92}
                  className="size-20 shrink-0 rounded-2xl object-cover"
                  priority
                />
                <div className="min-w-0">
                  <p className="truncate font-black">Combo desayuno</p>
                  <p className="mt-1 truncate text-sm text-[#ffe9c7]">Desayuno + jugo + café</p>
                  <p className="mt-2 text-2xl font-black text-[#ffb86a]">$7.50</p>
                </div>
              </div>
            </div>

            <div className="mt-4 space-y-3">
              {heroProducts.map((product) =>
                product ? (
                  <div
                    key={product.id}
                    className="flex min-w-0 items-center gap-3 rounded-3xl bg-white p-3 shadow-sm"
                  >
                    <Image
                      src={product.image}
                      alt={product.name}
                      width={72}
                      height={72}
                      className="size-16 shrink-0 rounded-2xl object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-black text-[#2a1710]">{product.name}</p>
                      <p className="truncate text-sm text-[#8a6655]">{product.description}</p>
                    </div>
                    <span className="hidden shrink-0 rounded-2xl bg-[#fff0dd] px-3 py-2 text-sm font-black text-[#f97316] min-[380px]:inline-flex">
                      + Agregar
                    </span>
                  </div>
                ) : null,
              )}
            </div>

            <div className="mt-4 rounded-[1.5rem] bg-[#f97316] p-4 text-white">
              <div className="flex min-w-0 items-center justify-between gap-3">
                <span className="truncate font-bold">2 productos</span>
                <span className="shrink-0 text-xl font-black">$10.25</span>
              </div>
              <div className="mt-3 rounded-2xl bg-white px-4 py-3 text-center text-sm font-black text-[#2a1710]">
                Enviar pedido
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
