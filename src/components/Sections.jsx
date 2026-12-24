import { useEffect, useRef } from "react";
import { BeforeAfter } from "./BeforeAfter.jsx";
import { ServiceItem } from "./ServiceItem.jsx";

const services = [
  {
    title: "Limpeza Completa",
    description:
      'Uma limpeza técnica e caprichada, reviramos seu carro "de ponta cabeça" até deixá-lo impecável, nada passa despercebido.',
  },
  {
    title: "Higienização Completa",
    description:
      "Seu cachorro fez xixi no banco do carro? Derramou refrigerante e encheu de formiga? Então é disso que você precisa! Nada de ácaros, nada de odores, seu carro como novo novamente.",
  },
  {
    title: "Pequenos reparos",
    description:
      "Bateu o parachoque no meio fio? Amassou a porta? Não tem problema! Aqui com um prazo rápido e qualidade resolvemos o seu problema!",
  },
  {
    title: "Elétrica automotiva",
    description:
      "Problemas na elétrica do seu carro? Aqui temos a solução mais eficiente possível para cada situação.",
  },
  {
    title: "Polimento detalhado",
    description:
      "Tratamento de riscos, arranhões e defeitos na pintura, polimento profissional com mais de 10 anos de experiência acumulada.",
  },
  {
    title: "Polimento de farol",
    description:
      "Seu farol está com aspecto fosco? Isso tem solução e mais simples do que você imagina, o farol do seu carro como novo sem precisar trocá-lo!",
  },
];

const brands = [
  { name: "3M", src: "images/brands/3m.webp", href: "https://www.3m.com.br/" },
  {
    name: "Cadillac",
    src: "images/brands/cadillac.webp",
    href: "https://cadillacauto.com.br/",
  },
  {
    name: "Meguiar’s",
    src: "images/brands/meguiars.webp",
    href: "https://www.meguiars.com/",
  },
  {
    name: "Menzerna",
    src: "images/brands/menzerna.webp",
    href: "https://www.menzerna.com/",
  },
  {
    name: "Vonixx",
    src: "images/brands/vonixx.webp",
    href: "https://vonixx.com.br/",
  },
  {
    name: "Sherwin-Williams",
    src: "images/brands/sherwinwilliams.webp",
    href: "https://www.sherwin-williams.com/",
  },
  { name: "Kers", src: "images/brands/kers.webp", href: "https://kers.com.br/" },
];

export function Header() {
  const headerRef = useRef(null);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const services = document.getElementById("servicos");
      const header = headerRef.current;
      if (!services || !header) return;
      const hide = services.getBoundingClientRect().top <= header.offsetHeight;
      header.classList.toggle("is-hidden", hide);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <header ref={headerRef} id="inicio">
      <a className="brand-logo" href="#inicio" aria-label="Pisca — início">
        <img
          src="images/logo.webp"
          alt="Pisca Estúdio Automotivo"
          width="2380"
          height="909"
        />
      </a>
      <nav aria-label="Navegação principal">
        <a href="#servicos">Serviços</a>
        <a href="#resultados">Resultados</a>
        <a href="#historia">Nossa história</a>
      </nav>
    </header>
  );
}

export function Footer() {
  return (
    <footer>
      <a className="brand-logo" href="#inicio" aria-label="Pisca — início">
        <img
          src="images/logo.webp"
          alt="Pisca Estúdio Automotivo"
          width="2380"
          height="909"
        />
      </a>
      <p>
        Pisca Estúdio Automotivo © 2008–2027.
        <br />
        Todos os direitos reservados.
      </p>
      <a
        href="https://andr100101.github.io/"
        target="_blank"
        rel="noopener noreferrer"
      >
        Feito com &lt;3 por André Reis
      </a>
      <a href="#inicio">Voltar ao início</a>
    </footer>
  );
}

export function Hero() {
  const heroRef = useRef(null);
  const ctaRef = useRef(null);

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    const update = () => {
      raf = 0;
      const rect = hero.getBoundingClientRect();
      const range = Math.max(120, Math.min(240, rect.height * 0.3));
      const progress = Math.min(1, Math.max(0, -rect.top / range));
      if (reduce) {
        hero.style.setProperty("--hero-color", "#f1f1ea");
        return;
      }
      const r = Math.round(241 + (255 - 241) * progress);
      const g = Math.round(241 + (30 - 241) * progress);
      const b = Math.round(234 + (30 - 234) * progress);
      hero.style.setProperty("--hero-color", `rgb(${r}, ${g}, ${b})`);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    const el = ctaRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const radius = 260;
    const clamp = (value, limit) =>
      Math.max(-limit, Math.min(limit, value));
    let raf = 0;
    let hasPointer = false;
    let lastX = 0;
    let lastY = 0;
    const apply = () => {
      raf = 0;
      if (!hasPointer) return;
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = lastX - cx;
      const dy = lastY - cy;
      const dist = Math.hypot(dx, dy);
      const t = Math.max(0, Math.min(1, 1 - dist / radius));
      const ease = t * t * (3 - 2 * t);
      const follow = 0.4 + 0.6 * ease;
      el.style.setProperty(
        "--mx",
        `${clamp(dx * 0.09 * follow, 22).toFixed(1)}px`,
      );
      el.style.setProperty(
        "--my",
        `${clamp(dy * 0.12 * follow, 16).toFixed(1)}px`,
      );
      const r = Math.round(237 + (241 - 237) * ease);
      const g = Math.round(53 + (241 - 53) * ease);
      const b = Math.round(53 + (234 - 53) * ease);
      el.style.background = `rgb(${r}, ${g}, ${b})`;
      el.style.boxShadow = `0 ${Math.round(12 * ease)}px ${Math.round(28 * ease)}px rgba(237, 53, 53, ${(0.32 * ease).toFixed(2)})`;
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(apply);
    };
    const onPointerMove = (event) => {
      lastX = event.clientX;
      lastY = event.clientY;
      hasPointer = true;
      schedule();
    };
    const reset = () => {
      hasPointer = false;
      el.style.setProperty("--mx", "0px");
      el.style.setProperty("--my", "0px");
      el.style.background = "";
      el.style.boxShadow = "";
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    document.addEventListener("mouseleave", reset);
    window.addEventListener("blur", reset);
    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      document.removeEventListener("mouseleave", reset);
      window.removeEventListener("blur", reset);
      if (raf) cancelAnimationFrame(raf);
      reset();
    };
  }, []);

  return (
    <section className="hero" id="hero" ref={heroRef}>
      <img
        className="hero-photo"
        src="images/heroback.webp"
        alt="Estrutura do Pisca Lava Car em Paula Freitas"
        fetchPriority="high"
      />
      <div className="hero-shade"></div>
      <div className="hero-content">
        <h1>
          O TRATAMENTO
          <br />
          <span className="hero-progress-text">
            QUE SEU CARRO
            <br />
            MERECE.
          </span>
        </h1>
        <div className="hero-bottom">
          <div>
            <p>Serviço bem feito aqui é regra.</p>
            <p className="muted">O cuidado de verdade está em cada detalhe.</p>
          </div>
          <a
            ref={ctaRef}
            className="button red magnetic"
            href="https://api.whatsapp.com/send?phone=5542988824775&text=Ol%C3%A1!%20Me%20interessei%20pelos%20seus%20servi%C3%A7os%20de%20est%C3%A9tica%20automotiva%20e%20gostaria%20de%20saber%20mais!"
            target="_blank"
            rel="noopener noreferrer"
          >
            Fale conosco no WhatsApp
          </a>
        </div>
      </div>
      <a
        className="hero-scroll"
        href="#servicos"
        aria-label="Arraste para baixo para conhecer nossos serviços"
      >
        <span>Arraste para baixo</span>
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          aria-hidden="true"
        >
          <path
            d="M12 3v17M5 13l7 7 7-7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </a>
      <div className="hero-meta">
        <span>PAULA FREITAS · PARANÁ</span>
        <a href="#localizacao">Rua Astolfo Macedo de Souza, 460</a>
        <span>DESDE 2008</span>
      </div>
    </section>
  );
}

export function Services() {
  return (
    <section id="servicos" className="services section">
      <div className="section-intro">
        <h2>Nossos principais serviços</h2>
      </div>
      <div className="service-list">
        {services.map((service) => (
          <ServiceItem key={service.title} service={service} />
        ))}
      </div>
      <div className="service-foot">
        <p>Se interessou por algum serviço específico?</p>
        <a className="cta cta-primary" href="#contato">
          Vamos conversar
          <span className="cta-arrow" aria-hidden="true">
            →
          </span>
        </a>
      </div>
    </section>
  );
}

export function Results() {
  return (
    <section className="results section" id="resultados">
      <div className="split-title">
        <h2>
          RESULTADOS QUE
          <br />
          FAZEM <em>DIFERENÇA.</em>
        </h2>
      </div>
      <div className="comparison-grid">
        <BeforeAfter id={1} />
        <BeforeAfter id={2} />
      </div>
      <div className="review">
        <p>
          Gosta dos nossos serviços?
          <br />
          <span className="muted">Sua avaliação ajuda muito.</span>
        </p>
        <a
          className="cta cta-outline"
          href="https://g.page/r/CVyzTUTOyGEdEBM/review"
          target="_blank"
          rel="noopener noreferrer"
        >
          <span className="cta-stars" aria-hidden="true">
            ★★★★★
          </span>
          <span>
            Avalie em 30 segundos no Google
          </span>
          <span className="cta-arrow" aria-hidden="true">
            →
          </span>
        </a>
      </div>
    </section>
  );
}

export function Story() {
  return (
    <section className="story section" id="historia">
      <div className="story-top">
        <h2>
          DESDE
          <br />
          <span>2008.</span>
        </h2>
        <p>
          CUIDANDO DO SEU
          <br />
          AUTOMÓVEL EM
          <br />
          PAULA FREITAS.
        </p>
      </div>
      <div className="story-copy">
        <p>Desde 2008, dedicamos nossa trajetória à estética automotiva.</p>
        <div>
          <p>
            O que começou com lavagens simples e poucos recursos se transformou
            em um trabalho especializado, construído com investimento constante
            em equipamentos, aperfeiçoamento técnico e atenção aos mínimos
            detalhes.
          </p>
          <p>
            Por trás de cada serviço existe a{" "}
            <strong>
              experiência de 19 anos de estudo, prática e amor pelo que fazemos
            </strong>
            , garantindo resultados que valorizam e preservam o seu veículo.
          </p>
        </div>
      </div>
    </section>
  );
}

export function Brands() {
  return (
    <section className="brands section" id="marcas">
      <div className="brands-copy">
        <p>
          Além de cuidado,
          <br />
          <strong>material de qualidade.</strong>
        </p>
        <p className="muted">
          Usamos as melhores marcas porque o material também faz toda a
          diferença no resultado.
        </p>
      </div>
      <div className="brand-grid">
        {brands.map((brand) => (
          <a
            key={brand.name}
            href={brand.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${brand.name} — site oficial`}
            title={`${brand.name} — site oficial`}
          >
            <img src={brand.src} alt={brand.name} loading="lazy" />
          </a>
        ))}
      </div>
    </section>
  );
}

export function Location() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            section.classList.add("is-revealed");
            observer.disconnect();
          }
        });
      },
      { threshold: 0.18 },
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="location section" id="localizacao" ref={sectionRef}>
      <div className="location-copy">
        <h2>
          <span className="reveal" style={{ "--reveal-delay": "0ms" }}>
            AQUI EM
          </span>
          <span className="reveal" style={{ "--reveal-delay": "220ms" }}>
            PAULA
          </span>
          <span
            className="reveal line-accent"
            style={{ "--reveal-delay": "440ms" }}
          >
            FREITAS.
          </span>
        </h2>
        <address>
          <span className="reveal" style={{ "--reveal-delay": "660ms" }}>
            Rua Astolfo Macedo de Souza, 460
          </span>
          <span className="reveal" style={{ "--reveal-delay": "800ms" }}>
            Paula Freitas — Paraná
          </span>
        </address>
        <a
          className="cta cta-primary reveal"
          style={{ "--reveal-delay": "900ms" }}
          href="https://www.google.com/maps/place/Pisca+Lava+Car+e+Est%C3%BAdio+automotivo/@-26.20904,-50.9361377,17z/data=!3m1!4b1!4m6!3m5!1s0x94e6f54b162914a9:0x1d61c8ce444db35c!8m2!3d-26.2090448!4d-50.9335628!16s%2Fg%2F11f54rgwjv?hl=pt-BR&entry=ttu&g_ep=EgoyMDI2MDQwOC4wIKXMDSoASAFQAw%3D%3D"
          target="_blank"
          rel="noopener noreferrer"
        >
          Abrir no Google Maps
          <span className="cta-arrow" aria-hidden="true">
            →
          </span>
        </a>
      </div>
      <iframe
        className="reveal"
        style={{ "--reveal-delay": "200ms" }}
        title="Localização do Pisca Lava Car e Estúdio Automotivo"
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1789.8099334245221!2d-50.93484326032715!3d-26.20904130158851!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94e6f54b162914a9%3A0x1d61c8ce444db35c!2sPisca%20Lava%20Car%20e%20Est%C3%BAdio%20automotivo!5e0!3m2!1spt-BR!2sus!4v1775480207361!5m2!1spt-BR!2sus"
        loading="lazy"
        allowFullScreen
        referrerPolicy="no-referrer-when-downgrade"
      ></iframe>
    </section>
  );
}

export function Instagram() {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const title = titleRef.current;
    if (!section || !title) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight;
      const raw = (vh - rect.top) / (vh * 0.88);
      const progress = Math.min(1, Math.max(0, raw));
      const sectionLeft = rect.left - title.offsetLeft;
      const sectionWidth = rect.width;
      const titleLeft = sectionLeft + title.offsetLeft;
      const centerShift = window.innerWidth / 2 - (titleLeft + title.offsetWidth / 2);
      const maxShift = Math.max(0, ((sectionWidth - title.offsetWidth) / 2) * 0.68);
      const shift = Math.max(0, Math.min(centerShift, maxShift));
      title.style.transform = `translate3d(${(shift * progress).toFixed(2)}px, 0, 0)`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section className="instagram section" id="instagram" ref={sectionRef}>
      <div className="instagram-title" ref={titleRef}>
        <h2>
          SIGA A GENTE
          <br />
          NO INSTAGRAM.
        </h2>
      </div>
      <a
        className="social-account group"
        href="https://www.instagram.com/piscaestudioautomotivo"
        target="_blank"
        rel="noopener noreferrer"
      >
        <img
          src="icons/insta-pfp.webp"
          alt="Pisca Estúdio Automotivo"
          loading="lazy"
        />
        <span>
          @piscaestudioautomotivo<small>Pisca Estúdio Automotivo</small>
          <span className="instagram-follow inline-flex min-h-9 items-center justify-center rounded-lg border-0 bg-instagram px-5 py-[7px] font-body text-sm font-semibold leading-[1.3] text-white transition-colors group-hover:bg-[#1877f2]">
            Seguir
          </span>
        </span>
      </a>
    </section>
  );
}
