import type { Metadata } from "next";
import Link from "next/link";
import Catalogo from "@/components/Catalogo";
import { BotonWhatsApp, Encabezado, Pie } from "@/components/Marco";
import { linkWhatsApp } from "@/lib/catalogo";

const title = "Fuego Velas · Catálogo de velas y arreglos florales";
const description =
  "Velas aromáticas, decorativas, corporales, recordatorios y arreglos florales hechos a mano por Mónica Ruiz. Elige la tuya y pídela por WhatsApp.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, url: "/velas", locale: "es_CO", type: "website", images: "/opengraph-image.jpg" },
};

export default function Velas() {
  return (
    <>
      <Encabezado actual="velas" />
      <BotonWhatsApp />
      <main>
        <h1 className="oculto">Fuego Velas</h1>
        <Catalogo />
        <section className="tambien" aria-label="También en Fuego">
          <Link className="tambien-item" href="/disenos">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/img/disenos-fuego.webp" alt="" width={479} height={479} loading="lazy" />
            <span>
              <strong>Diseños Fuego</strong>
              Sublimación, impresión 3D y personalizados, de la misma mano.
            </span>
          </Link>
          <a
            className="tambien-item"
            href={linkWhatsApp("Hola Fuego, quiero saber más sobre la Academia.")}
            target="_blank"
            rel="noopener"
          >
            <span>
              <strong>Academia</strong>
              Escríbenos y te contamos cuándo abre el próximo encuentro para aprender a hacer velas.
            </span>
          </a>
        </section>
      </main>
      <Pie />
    </>
  );
}
