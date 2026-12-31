import Motion from "@/components/Motion";
import Link from "next/link";
import Vitrina from "@/components/Vitrina";
import { BotonWhatsApp, Encabezado, Pie } from "@/components/Marco";
import { linkWhatsApp } from "@/lib/catalogo";
import { categorias } from "@/lib/categorias";

const Palabras = ({ texto }: { texto: string }) => (
  <>
    {texto.split(" ").map((p, i) => (
      <span key={i}>
        <span className="w">
          <span>{p}</span>
        </span>{" "}
      </span>
    ))}
  </>
);

const waGeneral = linkWhatsApp("Hola Fuego, quiero hacer un pedido.");

export default function Home() {
  return (
    <>
      <Motion />

      <BotonWhatsApp />
      <div className="halo" aria-hidden="true" />

      <Encabezado tarde />

      <main>
        <section className="hero" id="inicio">
          <canvas className="embers" aria-hidden="true" />

          <div className="hero-copy">
            <p className="eyebrow late">Velas artesanales · Santander, Colombia</p>
            <h1 className="h1">
              <Palabras texto="Que tu intención se haga luz" />
            </h1>
            <p className="hero-texto late">
              Entra despacio. Cada vela y cada flor de esta vitrina nació a mano, con un aroma y un
              deseo por cumplir.
            </p>
            <div className="hero-actions late">
              <Link className="btn btn-fire" href="/velas">
                Fuego Velas
              </Link>
              <Link className="btn btn-line" href="/disenos">
                Diseños Fuego
              </Link>
            </div>
          </div>
          <Vitrina />
        </section>

        <section className="lineas" id="lineas" aria-labelledby="lineas-titulo">
          <p className="eyebrow">Dos líneas, un mismo fuego</p>
          <h2 id="lineas-titulo">
            ¿Qué quieres <em>encender</em> hoy?
          </h2>
          <div className="lineas-puertas">
            <article className="puerta puerta-velas">
              <h3>
                <Link href="/velas">Fuego Velas</Link>
              </h3>
              <p>Velas, aromas y flores que se encienden, para la calma de cada día.</p>
              <ul>
                {categorias.map((c) => (
                  <li key={c.id}>
                    <Link href={`/velas#${c.id}`}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={c.foto} alt="" loading="lazy" />
                      <span>{c.nombre}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </article>
            <Link className="puerta puerta-disenos" href="/disenos">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/img/disenos-fuego.webp"
                alt="Diseños Fuego by Mónica Ruiz"
                width={479}
                height={479}
                loading="lazy"
              />
              <p>Sublimación, impresión 3D y detalles personalizados con tu idea.</p>
              <span className="puerta-ir">Conocer Diseños</span>
            </Link>
          </div>
        </section>

        <section className="manifiesto">
          <p className="eyebrow">Hechas a mano, sin prisa</p>
          <h2 className="manifiesto-texto">
            <Palabras texto="Una llama pequeña basta para aquietar el día entero." />
          </h2>
          <ul className="hechos">
            <li>
              <strong>Cera de soja</strong>
              <span>en todas las velas aromáticas</span>
            </li>
            <li>
              <strong>Hechas a mano</strong>
              <span>una por una, en Girón</span>
            </li>
            <li>
              <strong>A tu medida</strong>
              <span>aroma, color y tarjeta personalizada</span>
            </li>
          </ul>
        </section>

        <section className="historia" id="historia">
          <div className="historia-titulo">
            <p className="eyebrow">Nuestra historia</p>
            <h2>
              Hay luces que uno enciende <em>para no perderse</em>
            </h2>
            <p className="historia-firma">Mónica Ruiz</p>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className="historia-foto"
              src="/img/monica-historia.webp"
              alt="Mónica Ruiz, de chaqueta blanca, sonríe sentada en su estudio"
              width={851}
              height={1280}
              loading="lazy"
            />
          </div>
          <div className="historia-texto">
            <p>
              Hubo un tiempo en que los días se me hicieron grises. No sabía bien hacia dónde
              caminar, y lo único que tenía claro era un ritual pequeño: llegar a casa, encender
              una vela y sentarme junto a Luna, mi fiel compañera de cuatro patas. Aquella llamita
              no cambiaba el mundo. Pero mientras su luz bailaba frente a mí, todo se aquietaba y
              yo volvía a respirar despacio.
            </p>
            <p>
              De esa calma nació una pregunta, suave como un susurro: ¿cómo nace una vela? Y de esa
              pregunta, un camino. Mis primeras velas fueron tímidas y no quisieron tomar forma.
              Las siguientes las entregué con más ilusión que ganancia. Dije que sí a mi primer
              encargo cuando apenas estaba aprendiendo, y fue ese sí el que me enseñó. Así llegan
              casi todas las cosas bonitas: antes de que uno se sienta listo.
            </p>
            <p>
              Después vinieron las noches largas. Tres moldes elegidos con más fe que certezas, y
              un encargo de mil velas que parecía demasiado grande para una sola semana. Aun así,
              floreció. Mientras la ciudad dormía, yo las iba haciendo una por una, con las manos
              cansadas y el corazón despierto. Fue entonces cuando descubrí que la duda y la
              ilusión caminan muy cerca, y que uno elige a cuál darle la mano.
            </p>
            <p className="historia-destacado">
              La llamé Fuego porque eso fue lo que me abrigó: una luz pequeñita que nunca quiso
              apagarse.
            </p>
            <p>
              Y porque creo que todos guardamos una adentro, esperando que alguien se acerque a
              encenderla. Por eso mis velas nacen para acompañar momentos: el baño tibio al final
              de un día largo, la mesa donde se celebra, el silencio que por fin te regalas. Cada
              una sale de mis manos con una intención, y la primera es siempre la misma: que
              encuentres tu calma.
            </p>
            <p>Si hoy tu cielo está nublado, enciende una. A veces, volver a empezar se parece a eso.</p>
            <Link className="btn btn-fire" href="/velas">
              Enciende la tuya
            </Link>
          </div>
          <div className="historia-fotos">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/img/monica-calma.webp"
              alt="Mónica Ruiz mira con calma una vela encendida entre sus manos"
              width={851}
              height={1280}
              loading="lazy"
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/img/monica-detalle.webp"
              alt="Mónica Ruiz sonríe y ofrece una vela Fuego con tapa de madera"
              width={851}
              height={1280}
              loading="lazy"
            />
          </div>
        </section>

        <section className="comprar" id="comprar">
          <p className="eyebrow">Cómo comprar</p>
          <ol className="pasos">
            <li>
              <span className="num">1</span>
              <h3>Elige y toca «Pedir»</h3>
              <p>WhatsApp se abre con la vela que te hizo suspirar ya escrita en el mensaje.</p>
            </li>
            <li>
              <span className="num">2</span>
              <h3>Abona el 50%</h3>
              <p>Con el abono guardamos tu lugar y tu vela empieza a nacer.</p>
            </li>
            <li>
              <span className="num">3</span>
              <h3>Recíbela lista para encender</h3>
              <p>Llega con tu aroma, tu color y unas palabras escritas para ti.</p>
            </li>
          </ol>

          <div className="cierre">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className="cierre-foto"
              src="/img/monica-ofrenda.webp"
              alt="Mónica Ruiz ofrece hacia ti una vela Fuego encendida"
              width={851}
              height={1280}
              loading="lazy"
            />
            <h2>
              Enciende una, y deja que la calma <em>te encuentre</em>
            </h2>
            <a className="btn btn-dark" href={waGeneral} target="_blank" rel="noopener">
              Pedir por WhatsApp
            </a>
          </div>
        </section>
      </main>

      <Pie />
    </>
  );
}
