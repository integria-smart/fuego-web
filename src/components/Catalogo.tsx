"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { linkWhatsApp, type Pieza } from "@/lib/catalogo";
import { categorias } from "@/lib/categorias";

/**
 * Catálogo de velas: cinco entradas y, dentro de cada una, sus colecciones.
 * Al cambiar, el contenido se apaga y se vuelve a encender en el mismo lugar.
 * La dirección guarda la entrada (/velas#recordatorios-bodas), así cualquier
 * colección se puede compartir o enlazar desde Instagram.
 */

const APAGADO = 340;
const DOCENA = 12;
const CANTIDADES = [12, 20, 30, 40, 50];
const MAXIMO = 2000;

const pesos = (n: number) => `$${String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ".")}`;
const numero = (precio: string) => Number(precio.replace(/\D/g, ""));

/** «#arreglos-mini» → posición de la entrada y de la colección. */
function leerAncla(ancla: string) {
  const id = ancla.replace(/^#/, "");
  const cat = categorias.findIndex((c) => id === c.id || id.startsWith(`${c.id}-`));
  if (cat < 0) return null;
  const grupo = categorias[cat].grupos.findIndex((g) => id === `${categorias[cat].id}-${g.id}`);
  return { cat, grupo: Math.max(grupo, 0) };
}

function Tarjeta({ pieza, orden, cantidad }: { pieza: Pieza; orden: number; cantidad: number }) {
  const [aroma, setAroma] = useState("");
  const unidad = numero(pieza.precio);
  const cadaUna = pieza.docena && cantidad >= DOCENA ? pieza.docena : unidad;
  const total = pesos(cadaUna * cantidad);

  const nombre = `${pieza.nombre} (${pieza.linea})`;
  const conAroma = aroma ? `, aroma ${aroma}` : "";
  const mensaje = pieza.docena
    ? `Hola Fuego, quiero pedir ${cantidad} ${cantidad === 1 ? "unidad" : "unidades"} de ${nombre}. En la web: ${pesos(cadaUna)} cada una, total ${total}.`
    : `Hola Fuego, quiero pedir ${nombre}${conAroma}. En la web: ${pieza.precio}.`;

  return (
    <article className="cat-pieza" style={{ "--i": orden } as React.CSSProperties}>
      <div className="cat-foto">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={pieza.foto} alt={`${pieza.nombre}, ${pieza.linea}`} loading="lazy" />
      </div>
      <p className="vela-linea">{pieza.linea}</p>
      <h3>{pieza.nombre}</h3>
      {pieza.detalle && <p className="vela-detalle">{pieza.detalle}</p>}
      {pieza.aromas && (
        <select
          className="cat-aroma"
          aria-label={`Aroma para ${pieza.nombre}`}
          value={aroma}
          onChange={(e) => setAroma(e.target.value)}
        >
          <option value="">Elige el aroma</option>
          {pieza.aromas.map((a) => (
            <option key={a}>{a}</option>
          ))}
        </select>
      )}
      {pieza.docena && (
        <p className="cat-escala">
          <span className={cantidad < DOCENA ? "activa" : ""}>{pieza.precio} unidad</span>
          <span className={cantidad >= DOCENA ? "activa" : ""}>
            {pesos(pieza.docena)} c/u desde {DOCENA}
          </span>
        </p>
      )}
      <div className="vela-pie">
        <span className="precio">
          {pieza.docena ? total : pieza.precio}
          {pieza.docena && <small>{cantidad === 1 ? "1 unidad" : `${cantidad} unidades`}</small>}
        </span>
        <a
          className="btn btn-line"
          href={linkWhatsApp(mensaje)}
          target="_blank"
          rel="noopener"
          aria-label={`Pedir ${pieza.nombre} por WhatsApp`}
        >
          Pedir
        </a>
      </div>
    </article>
  );
}

export default function Catalogo() {
  const [vista, setVista] = useState({ cat: 0, grupo: 0 });
  const [marcada, setMarcada] = useState({ cat: 0, grupo: 0 });
  const [encendido, setEncendido] = useState(true);
  const [cantidad, setCantidad] = useState(20);
  const pista = useRef<HTMLDivElement>(null);
  const pestanas = useRef<HTMLDivElement>(null);
  const reloj = useRef<ReturnType<typeof setTimeout> | null>(null);

  const cambiar = useCallback((cat: number, grupo: number) => {
    setMarcada({ cat, grupo });
    setEncendido(false);
    if (reloj.current) clearTimeout(reloj.current);
    reloj.current = setTimeout(() => {
      setVista({ cat, grupo });
      setEncendido(true);
      if (pista.current) pista.current.scrollLeft = 0;
    }, APAGADO);
  }, []);

  useEffect(() => {
    const seguirAncla = () => {
      const destino = leerAncla(window.location.hash);
      if (destino) cambiar(destino.cat, destino.grupo);
    };
    // Un cuadro después, para que la dirección ya sea la nueva al llegar desde otra página.
    const cuadro = requestAnimationFrame(seguirAncla);
    window.addEventListener("hashchange", seguirAncla);
    return () => {
      cancelAnimationFrame(cuadro);
      window.removeEventListener("hashchange", seguirAncla);
      if (reloj.current) clearTimeout(reloj.current);
    };
  }, [cambiar]);

  // En celular las entradas se deslizan: la elegida siempre queda a la vista.
  useEffect(() => {
    const fila = pestanas.current;
    const activa = fila?.children[marcada.cat] as HTMLElement | undefined;
    if (fila && activa) fila.scrollTo({ left: activa.offsetLeft - 18, behavior: "smooth" });
  }, [marcada.cat]);

  const elegir = (cat: number, grupo: number) => {
    if (cat === marcada.cat && grupo === marcada.grupo) return;
    const c = categorias[cat];
    const ancla = grupo === 0 ? c.id : `${c.id}-${c.grupos[grupo].id}`;
    window.history.replaceState(window.history.state, "", `#${ancla}`);
    cambiar(cat, grupo);
  };

  const mover = (dir: number) => {
    const el = pista.current;
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.7, behavior: "smooth" });
  };

  const categoria = categorias[vista.cat];
  const grupo = categoria.grupos[vista.grupo];
  const catMarcada = categorias[marcada.cat];
  const porCantidad = grupo.lista.some((p) => p.docena);

  return (
    <section
      className="cat"
      id="catalogo"
      style={{ "--clima": grupo.clima, "--brillo": grupo.brillo } as React.CSSProperties}
    >
      <div className={`cat-luz${encendido ? "" : " off"}`} aria-hidden="true" />

      <div className="cat-top">
        <div className="cat-tabs" ref={pestanas} role="tablist" aria-label="Catálogo de velas">
          {categorias.map((c, i) => (
            <button
              key={c.id}
              type="button"
              role="tab"
              id={`tab-${c.id}`}
              aria-selected={i === marcada.cat}
              aria-controls="cat-panel"
              className={i === marcada.cat ? "activa" : ""}
              onClick={() => elegir(i, 0)}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={c.foto} alt="" className={c.foto.includes("/v-") ? "" : "redonda"} />
              {c.nombre}
            </button>
          ))}
        </div>
        {catMarcada.grupos.length > 1 && (
          <div className="cat-chips" role="group" aria-label={`Colecciones de ${catMarcada.nombre}`}>
            {catMarcada.grupos.map((g, i) => (
              <button
                key={g.id}
                type="button"
                aria-pressed={i === marcada.grupo}
                className={i === marcada.grupo ? "activa" : ""}
                onClick={() => elegir(marcada.cat, i)}
              >
                {g.nombre}
              </button>
            ))}
          </div>
        )}
      </div>

      <div
        className={`cat-panel${encendido ? "" : " off"}`}
        id="cat-panel"
        role="tabpanel"
        aria-labelledby={`tab-${categoria.id}`}
        key={`${categoria.id}-${grupo.id}`}
      >
        <div className="cat-info">
          <h2>
            {grupo.titulo[0]} <em>{grupo.titulo[1]}</em>
          </h2>
          <p>{grupo.nota}</p>
          {porCantidad && (
            <div className="cat-cantidad" role="group" aria-label="Cantidad de recordatorios">
              <label htmlFor="cantidad">¿Cuántos necesitas?</label>
              <div>
                {CANTIDADES.map((n) => (
                  <button
                    key={n}
                    type="button"
                    aria-pressed={n === cantidad}
                    className={n === cantidad ? "activa" : ""}
                    onClick={() => setCantidad(n)}
                  >
                    {n}
                  </button>
                ))}
                <input
                  id="cantidad"
                  type="number"
                  inputMode="numeric"
                  min={1}
                  max={MAXIMO}
                  value={cantidad || ""}
                  onChange={(e) =>
                    setCantidad(Math.min(MAXIMO, Math.max(0, Math.floor(Number(e.target.value)))))
                  }
                  onBlur={() => setCantidad((n) => n || 1)}
                />
              </div>
            </div>
          )}
          {grupo.lista.length > 3 && (
            <p className="cat-resumen">
              {grupo.lista.length} opciones en esta colección. Desliza para verlas todas.
            </p>
          )}
        </div>

        <div className="cat-galeria">
          <div className="cat-pista" ref={pista}>
            {grupo.lista.map((p, i) => (
              <Tarjeta key={p.id} pieza={p} orden={i} cantidad={cantidad || 1} />
            ))}
          </div>
          {grupo.lista.length > 3 && (
            <div className="cat-flechas">
              <button type="button" aria-label="Ver anteriores" onClick={() => mover(-1)}>
                ←
              </button>
              <button type="button" aria-label="Ver siguientes" onClick={() => mover(1)}>
                →
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
