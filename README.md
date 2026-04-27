# Café Andino - Menú digital demo

Demo comercial de menú digital para restaurantes, cafeterías y negocios de comida en Ecuador. Incluye catálogo por categorías, carrito local y pedido directo por WhatsApp.

## Ejecutar localmente

```bash
npm install
npm run dev
```

Abre `http://localhost:3000`.

Si el puerto 3000 ya está ocupado:

```bash
npm run dev -- --port 3001
```

## Validar producción

```bash
npm run build
npm run start
```

## Desplegar en Vercel

1. Sube el repositorio a GitHub.
2. En Vercel, importa el proyecto.
3. Framework preset: `Next.js`.
4. Build command: `npm run build`.
5. Output directory: automática para Next.js.
6. Deploy.

## Próximos pasos para producto real

- Panel administrativo para editar productos, precios, horarios y fotos.
- QR real apuntando al dominio del restaurante.
- Formularios para tipo de pedido: retiro, domicilio o mesa.
- Base de datos para persistir menús por negocio.
- Módulo opcional de promociones, delivery, pagos o analítica.
