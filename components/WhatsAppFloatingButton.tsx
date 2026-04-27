"use client";

type WhatsAppFloatingButtonProps = {
  hasItems: boolean;
  url: string;
};

export function WhatsAppFloatingButton({ hasItems, url }: WhatsAppFloatingButtonProps) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noreferrer"
      className="focus-ring fixed bottom-5 right-5 z-40 hidden items-center gap-2 rounded-2xl bg-[#4d7c0f] px-5 py-3 text-sm font-black text-white shadow-2xl shadow-[#4d7c0f]/25 transition hover:bg-[#3f650c] lg:inline-flex"
    >
      <span className="grid size-6 place-items-center rounded-full bg-white/18 text-xs">WA</span>
      {hasItems ? "Enviar pedido" : "WhatsApp"}
    </a>
  );
}
