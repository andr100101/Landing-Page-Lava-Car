import { useEffect, useRef, useState } from "react";

const services = [
  "Limpeza Externa",
  "Limpeza Completa",
  "Higienização",
  "Pintura Automotiva",
  "Elétrica Automotiva",
  "Polimento Detalhado",
  "Polimento de Farol",
  "Pequenos Reparos",
  "Outros Serviços",
];

export function ContactForm() {
  const [name, setName] = useState("");
  const [service, setService] = useState("");
  const sectionRef = useRef(null);
  const wordRef = useRef(null);
  const questionRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const word = wordRef.current;
    const question = questionRef.current;
    if (!section || !word || !question) return;
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const maxGrow = 0.2;
    if (reduce) {
      word.style.transform = `scale(${(1 + maxGrow).toFixed(3)})`;
      question.style.opacity = "1";
      question.style.transform = `translateX(${(word.offsetWidth * maxGrow).toFixed(2)}px)`;
      return;
    }
    let raf = 0;
    const update = () => {
      raf = 0;
      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight;
      const raw = (vh - rect.top) / (vh * 0.85);
      const progress = Math.min(1, Math.max(0, raw));
      const scale = 1 + maxGrow * progress;
      word.style.transform = `scale(${scale.toFixed(3)})`;
      const q = Math.min(1, Math.max(0, (progress - 0.45) / 0.55));
      const push = word.offsetWidth * maxGrow * progress;
      question.style.opacity = q.toFixed(3);
      question.style.transform = `translateX(${push.toFixed(2)}px) translateY(${((1 - q) * 6).toFixed(1)}px)`;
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

  function handleSubmit(event) {
    event.preventDefault();
    if (!name.trim()) {
      const input = event.currentTarget.elements.nome;
      input.setCustomValidity("Informe seu nome.");
      input.reportValidity();
      return;
    }
    if (!event.currentTarget.reportValidity()) return;
    const message = `Olá! Meu nome é ${name.trim()}. Tenho interesse em ${service} e gostaria de saber mais!`;
    window.open(
      `https://wa.me/5542988824775?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer",
    );
  }
  return (
    <section className="contact section" id="contato" ref={sectionRef}>
      <div>
        <h2>
          VAMOS
          <br />
          <span className="balloon-word" ref={wordRef}>
            CONVERSAR
          </span>
          <span className="balloon-question" ref={questionRef} aria-hidden="true">
            ?
          </span>
        </h2>
        <a href="tel:+5542988824775" className="phone">
          (42) 9 8882-4775
        </a>
      </div>
      <form id="contact-form" onSubmit={handleSubmit}>
        <p>Conte o que seu carro precisa.</p>
        <label htmlFor="nome">Seu nome</label>
        <input
          id="nome"
          name="nome"
          autoComplete="given-name"
          placeholder="Como podemos chamar você?"
          required
          maxLength={100}
          value={name}
          onChange={(event) => {
            setName(event.target.value);
            event.target.setCustomValidity("");
          }}
          onBlur={(event) =>
            event.target.setCustomValidity(
              name.trim() ? "" : "Informe seu nome.",
            )
          }
        />
        <label htmlFor="servico">Serviço de interesse</label>
        <div className="select-wrap">
          <select
            id="servico"
            name="servico"
            required
            value={service}
            onChange={(event) => setService(event.target.value)}
          >
            <option value="" disabled>
              Selecione um serviço
            </option>
            {services.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>
        <button className="cta cta-outline cta-on-light" type="submit">
          Enviar mensagem pelo WhatsApp
          <span className="cta-arrow" aria-hidden="true">
            →
          </span>
        </button>
        <p className="form-note">
          Você será direcionado ao WhatsApp para enviar a mensagem.
        </p>
      </form>
    </section>
  );
}
