import Link from "next/link";
import { linkWhatsApp } from "@/lib/catalogo";

/** Lo que comparten todas las páginas: encabezado, botón de WhatsApp y pie. */

const waGeneral = linkWhatsApp("Hola Fuego, quiero hacer un pedido.");

export function Encabezado({
  actual,
  tarde = false,
}: {
  actual?: "velas" | "disenos";
  /** En el inicio el encabezado aparece después del encendido. */
  tarde?: boolean;
}) {
  return (
    <header className={`top${tarde ? " late" : ""}`}>
      <Link href="/" className="logo-mark" aria-label="Fuego by Mónica Ruiz, inicio" />
      <nav aria-label="Principal">
        <Link href="/velas" aria-current={actual === "velas" ? "page" : undefined}>
          Velas
        </Link>
        <Link href="/disenos" aria-current={actual === "disenos" ? "page" : undefined}>
          Diseños
        </Link>
        <Link href="/#historia">Historia</Link>
        <Link href="/#comprar" className="solo-pc">
          Cómo comprar
        </Link>
      </nav>
    </header>
  );
}

export function BotonWhatsApp({ mensaje }: { mensaje?: string }) {
  return (
    <a
      className="wa-brasa"
      href={mensaje ? linkWhatsApp(mensaje) : waGeneral}
      target="_blank"
      rel="noopener"
      aria-label="Escríbenos por WhatsApp"
    >
      <span className="wa-texto">Escríbenos</span>
      <span className="wa-circulo">
        <svg viewBox="0 0 32 32" aria-hidden="true">
          <path
            fill="currentColor"
            d="M16.01 4C9.39 4 4 9.38 4 16c0 2.12.55 4.18 1.6 6L4 28l6.17-1.62A11.94 11.94 0 0 0 16.01 28C22.62 28 28 22.62 28 16S22.62 4 16.01 4Zm0 21.97c-1.8 0-3.56-.48-5.1-1.4l-.37-.21-3.66.96.98-3.57-.24-.37A9.93 9.93 0 0 1 6.03 16c0-5.5 4.48-9.97 9.98-9.97 5.5 0 9.97 4.47 9.97 9.97s-4.47 9.97-9.97 9.97Zm5.47-7.47c-.3-.15-1.77-.87-2.05-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.95 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48a9.02 9.02 0 0 1-1.67-2.07c-.17-.3-.02-.46.13-.61.14-.13.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.49 0 1.47 1.07 2.89 1.22 3.09.15.2 2.1 3.21 5.1 4.5.71.3 1.27.49 1.7.63.72.23 1.37.2 1.88.12.57-.09 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.13-.27-.2-.57-.35Z"
          />
        </svg>
      </span>
    </a>
  );
}

export function Pie() {
  return (
    <footer className="pie">
      <span className="logo-mark" aria-hidden="true" />
      <p>Fuego by Mónica Ruiz · Girón, Santander · @fuego.bga</p>
      <p className="nota">Versión de prueba. Precios del catálogo 2026, por confirmar para 2027.</p>
    </footer>
  );
}
