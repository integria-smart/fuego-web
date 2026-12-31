"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

/**
 * Todo el movimiento del inicio vive aquí: el encendido de la vitrina, vela por
 * vela, el halo del cursor, las chispas y lo que aparece al bajar.
 * El contenido se renderiza en el servidor (page.tsx).
 */
export default function Motion() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const quieto = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const celular = window.matchMedia("(max-width: 860px)").matches;
    const vitrina = document.querySelector<HTMLElement>(".vitrina");
    if (!vitrina) return;

    const limpiar: Array<() => void> = [];
    let encendida = false;

    const ctx = gsap.context(() => {
      // ---------- Sin movimiento: estado final y nada más ----------
      if (quieto) {
        gsap.set(".hero", { "--luz": 1 });
        return;
      }

      // ---------- Scroll suave (solo computador) ----------
      if (!celular) {
        const lenis = new Lenis({ lerp: 0.09 });
        lenis.on("scroll", ScrollTrigger.update);
        const tick = (t: number) => lenis.raf(t * 1000);
        gsap.ticker.add(tick);
        gsap.ticker.lagSmoothing(0);
        limpiar.push(() => {
          gsap.ticker.remove(tick);
          lenis.destroy();
        });
      }

      // ---------- 1. El encendido ----------
      gsap.set(".llama svg", { scale: 0 });
      gsap.set(".llama-luz", { opacity: 0 });
      gsap.set(".h1 .w > span", { yPercent: 115, opacity: 1 });
      gsap.set(".late", { y: 14 });

      const llamas = gsap.utils.toArray<HTMLElement>(".llama").filter((l) => l.offsetParent);

      // Cada llama respira a su propio ritmo.
      const parpadeo = (llama: HTMLElement) => {
        const duration = gsap.utils.random(0.6, 1.3);
        gsap.to(llama.querySelector("svg"), {
          scaleY: gsap.utils.random(0.93, 1.1),
          scaleX: gsap.utils.random(0.95, 1.04),
          skewX: gsap.utils.random(-3.5, 3.5),
          duration,
          ease: "sine.inOut",
          onComplete: () => parpadeo(llama),
        });
        gsap.to(llama.querySelector(".llama-luz"), {
          opacity: gsap.utils.random(0.75, 1),
          duration,
          ease: "sine.inOut",
        });
      };

      // Encendido corto: las velas prenden una tras otra y la penumbra se vuelve beige.
      const encender = gsap.timeline({ delay: 0.35, paused: true });
      llamas.forEach((llama, i) => {
        encender
          .to(llama.querySelector("svg"), { scale: 1, duration: 0.9, ease: "power2.out" }, i * 0.24)
          .to(llama.querySelector(".llama-luz"), { opacity: 1, duration: 1.4, ease: "sine.out" }, "<")
          .add(() => parpadeo(llama), ">");
      });
      encender
        .add(() => {
          encendida = true;
        }, 0.5)
        .to(".hero", { "--luz": 1, duration: 2.6, ease: "sine.inOut" }, 0.5)
        .to(".h1 .w > span", { yPercent: 0, duration: 1.1, stagger: 0.09, ease: "power3.out" }, 0.8)
        .to(".late", { opacity: 1, y: 0, duration: 0.9, stagger: 0.08, ease: "power2.out" }, 1.1);

      // La luz sube cuando la vitrina ya tiene sus fotos (o a los dos segundos, si la red va lenta).
      const fotos = Array.from(vitrina.querySelectorAll("img")).map((f) => f.decode().catch(() => {}));
      const espera = new Promise((listo) => setTimeout(listo, 2000));
      let vivo = true;
      Promise.race([Promise.all(fotos), espera]).then(() => {
        if (vivo) encender.play();
      });
      limpiar.push(() => {
        vivo = false;
      });

      // Al bajar, la vitrina se queda un poco atrás y el texto se apaga.
      gsap.to(".vitrina", {
        yPercent: 5,
        ease: "none",
        scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true },
      });
      if (!celular) {
        gsap.to(".hero-copy", {
          yPercent: -14,
          autoAlpha: 0,
          ease: "none",
          immediateRender: false,
          scrollTrigger: { trigger: ".hero", start: "25% top", end: "85% top", scrub: true },
        });
      }

      // ---------- 1b. Las dos líneas ----------
      gsap.from(".puerta", {
        y: 50,
        opacity: 0,
        duration: 1.1,
        stagger: 0.16,
        ease: "power2.out",
        scrollTrigger: { trigger: ".lineas-puertas", start: "top 84%" },
      });

      // ---------- 2. Halo que sigue el cursor ----------
      if (!celular) {
        const x = gsap.quickTo(".halo", "x", { duration: 0.6, ease: "power3" });
        const y = gsap.quickTo(".halo", "y", { duration: 0.6, ease: "power3" });
        let visto = false;
        const mover = (e: PointerEvent) => {
          x(e.clientX);
          y(e.clientY);
          if (!visto && encendida) {
            visto = true;
            gsap.to(".halo", { opacity: 1, duration: 1.2 });
          }
        };
        window.addEventListener("pointermove", mover, { passive: true });
        limpiar.push(() => window.removeEventListener("pointermove", mover));
      }

      // ---------- 3. Manifiesto: las palabras se encienden con el scroll ----------
      gsap.to(".manifiesto-texto .w", {
        opacity: 1,
        stagger: 0.5,
        ease: "none",
        scrollTrigger: {
          trigger: ".manifiesto-texto",
          start: "top 82%",
          end: "bottom 45%",
          scrub: true,
        },
      });
      gsap.from(".hechos li", {
        y: 40,
        opacity: 0,
        duration: 0.9,
        stagger: 0.14,
        ease: "power2.out",
        scrollTrigger: { trigger: ".hechos", start: "top 86%" },
      });

      gsap.from(".historia-fotos img", {
        y: 60,
        opacity: 0,
        duration: 1.2,
        stagger: 0.18,
        ease: "power2.out",
        scrollTrigger: { trigger: ".historia-fotos", start: "top 84%" },
      });

      // ---------- 3b. Historia: cada párrafo llega despacio ----------
      gsap.utils.toArray<HTMLElement>(".historia-texto > *").forEach((el) => {
        gsap.from(el, {
          y: 34,
          opacity: 0,
          duration: 1.1,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 88%" },
        });
      });

      // ---------- 5. De oscuro a claro ----------
      // El encabezado cambia de tinta al llegar a la zona clara y se esconde al bajar.
      ScrollTrigger.create({
        trigger: ".comprar",
        start: "top 8%",
        onToggle: (s) => document.body.classList.toggle("claro", s.isActive),
        end: "max",
      });
      ScrollTrigger.create({
        start: 200,
        end: "max",
        onUpdate: (s) =>
          gsap.to(".top", { yPercent: s.direction === 1 ? -130 : 0, duration: 0.5, overwrite: "auto" }),
      });
      gsap.from(".pasos li", {
        y: 50,
        opacity: 0,
        duration: 0.9,
        stagger: 0.15,
        ease: "power2.out",
        scrollTrigger: { trigger: ".pasos", start: "top 80%" },
      });
      gsap.from(".cierre > *", {
        y: 50,
        opacity: 0,
        duration: 1,
        stagger: 0.15,
        ease: "power2.out",
        scrollTrigger: { trigger: ".cierre", start: "top 78%" },
      });
    });

    // ---------- Chispas que suben desde la llama ----------
    const lienzo = document.querySelector<HTMLCanvasElement>(".embers");
    const hero = document.querySelector<HTMLElement>(".hero");
    if (lienzo && hero && !quieto) {
      const g = lienzo.getContext("2d");
      const total = celular ? 10 : 24;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      type Chispa = { x: number; y: number; vx: number; vy: number; r: number; vida: number; max: number };
      const chispas: Chispa[] = [];
      let ancho = 0;
      let alto = 0;
      let origenes: Array<{ x: number; y: number }> = [];
      let visible = true;
      let cuadro = 0;

      const medir = () => {
        const h = hero.getBoundingClientRect();
        ancho = h.width;
        alto = h.height;
        lienzo.width = ancho * dpr;
        lienzo.height = alto * dpr;
        origenes = Array.from(vitrina.querySelectorAll<HTMLElement>(".llama"))
          .filter((l) => l.offsetParent)
          .map((l) => {
            const b = l.getBoundingClientRect();
            return { x: b.left - h.left + b.width / 2, y: b.top - h.top };
          });
      };
      const nacer = (c: Partial<Chispa> = {}): Chispa => {
        // Pocas chispas: alguna se desprende de la llama y el resto flota por la escena.
        const origen = origenes[Math.floor(Math.random() * origenes.length)];
        const deLlama = Boolean(origen) && Math.random() < 0.3;
        return {
          x: deLlama ? origen.x + gsap.utils.random(-3, 3) : Math.random() * ancho,
          y: deLlama ? origen.y : alto * gsap.utils.random(0.35, 1.05),
          vx: gsap.utils.random(-0.18, 0.18),
          vy: -gsap.utils.random(0.18, deLlama ? 0.6 : 0.4),
          r: gsap.utils.random(0.4, deLlama ? 1 : 1.2),
          vida: 0,
          max: deLlama ? gsap.utils.random(90, 180) : gsap.utils.random(200, 460),
          ...c,
        };
      };
      const pintar = () => {
        cuadro = requestAnimationFrame(pintar);
        if (!g || !visible || !encendida) return;
        g.setTransform(dpr, 0, 0, dpr, 0, 0);
        g.clearRect(0, 0, ancho, alto);
        if (chispas.length < total && Math.random() < 0.08) chispas.push(nacer());
        chispas.forEach((c, i) => {
          c.vida += 1;
          c.x += c.vx + Math.sin((c.vida + i * 40) / 34) * 0.22;
          c.y += c.vy;
          const t = c.vida / c.max;
          const a = Math.sin(Math.min(t, 1) * Math.PI) * 0.5;
          const rad = c.r * 5;
          const grad = g.createRadialGradient(c.x, c.y, 0, c.x, c.y, rad);
          grad.addColorStop(0, `rgba(236, 150, 70, ${a})`);
          grad.addColorStop(0.3, `rgba(226, 128, 60, ${a * 0.5})`);
          grad.addColorStop(1, "rgba(214, 120, 60, 0)");
          g.fillStyle = grad;
          g.beginPath();
          g.arc(c.x, c.y, rad, 0, Math.PI * 2);
          g.fill();
          if (t >= 1 || c.y < -20) chispas[i] = nacer();
        });
      };
      const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
      io.observe(hero);
      medir();
      window.addEventListener("resize", medir);
      cuadro = requestAnimationFrame(pintar);
      limpiar.push(() => {
        cancelAnimationFrame(cuadro);
        io.disconnect();
        window.removeEventListener("resize", medir);
      });
    }

    return () => {
      limpiar.forEach((f) => f());
      document.body.classList.remove("claro");
      ctx.revert();
    };
  }, []);

  return null;
}
