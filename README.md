# Fuego · web

Sitio de Fuego by Mónica Ruiz (velas artesanales, Girón, Santander). Hecho por Integria.

- Next.js (App Router) + TypeScript, GSAP y Lenis para el movimiento.
- Páginas: `/` (vitrina, dos líneas, historia y compra), `/velas` (catálogo) y `/disenos` (Diseños Fuego).
- Cada colección tiene su enlace, por ejemplo `/velas#recordatorios-bodas` o `/velas#arreglos`.
- `src/components/Vitrina.tsx` es la vitrina del inicio y `src/components/Motion.tsx` su movimiento.
- Los productos están en `src/lib/catalogo.ts` y `catalogo-completo.ts`; las cinco entradas, en `categorias.ts`.
- Venta por WhatsApp con mensaje prellenado.

```bash
npm install
npm run dev
```
