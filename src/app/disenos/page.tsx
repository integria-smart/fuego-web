import type { Metadata } from "next";
import Link from "next/link";
import { BotonWhatsApp, Encabezado, Pie } from "@/components/Marco";
import { linkWhatsApp } from "@/lib/catalogo";

const title = "Diseños Fuego by Mónica Ruiz";
const description =
  "Sublimación, impresión 3D y detalles personalizados con tu idea. La línea de diseño que nace de Fuego.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, url: "/disenos", locale: "es_CO", type: "website", images: "/opengraph-image.jpg" },
};

const servicios = [
  {
    nombre: "Sublimación",
    texto: "Tus imágenes y tus palabras sobre vasos, gorras y detalles que se usan cada día.",
  },
  {
    nombre: "Impresión 3D",
    texto: "La forma que imaginas toma cuerpo, también como molde para una vela que solo sea tuya.",
  },
  {
    nombre: "Personalizados",
    texto: "Regalos con nombre propio para tu familia, tu evento o tu empresa.",
  },
];

const saludo = "Hola Mónica, quiero contarte una idea para Diseños Fuego.";

export default function Disenos() {
  return (
    <>
      <Encabezado actual="disenos" />
      <BotonWhatsApp mensaje={saludo} />
      <main className="disenos">
        <section className="disenos-inicio">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/img/disenos-fuego.webp" alt="Diseños Fuego by Mónica Ruiz" width={479} height={479} />
          <div>
            <p className="eyebrow">Nace de Fuego</p>
            <h1>
              Tu idea también <em>puede tomar forma</em>
            </h1>
            <p>
              Con las mismas manos y el mismo cariño que encienden las velas, Mónica le da forma a
              lo que imaginas. Cuéntale tu idea y ella te acompaña desde el primer boceto.
            </p>
            <a className="btn btn-fire" href={linkWhatsApp(saludo)} target="_blank" rel="noopener">
              Contarle mi idea a Mónica
            </a>
          </div>
        </section>

        <ul className="disenos-servicios">
          {servicios.map((s) => (
            <li key={s.nombre}>
              <h2>{s.nombre}</h2>
              <p>{s.texto}</p>
              <a
                href={linkWhatsApp(`Hola Mónica, quiero saber más sobre ${s.nombre.toLowerCase().replace("3d", "3D")} en Diseños Fuego.`)}
                target="_blank"
                rel="noopener"
                aria-label={`Preguntar por ${s.nombre}`}
              >
                Preguntar
              </a>
            </li>
          ))}
        </ul>

        <section className="disenos-velas">
          <div className="disenos-velas-fotos" aria-hidden="true">
            {["lana", "bouquet-crema", "lavanda"].map((f) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={f} src={`/img/v-${f}.webp`} alt="" loading="lazy" />
            ))}
          </div>
          <h2>
            Y si buscas calma, <em>aquí están las velas</em>
          </h2>
          <Link className="btn btn-line" href="/velas">
            Ir a Fuego Velas
          </Link>
        </section>
      </main>
      <Pie />
    </>
  );
}
