import { useEffect, useState } from "react";

export function WhatsAppWidget() {
  const [showMessage, setShowMessage] = useState(false);
  useEffect(() => {
    const timer = window.setTimeout(() => setShowMessage(true), 7000);
    return () => window.clearTimeout(timer);
  }, []);
  return (
    <aside className="whatsapp-widget" aria-label="Contato pelo WhatsApp">
      {showMessage && (
        <button
          type="button"
          className="whatsapp-message is-visible"
          id="whatsapp-message"
          onClick={() => setShowMessage(false)}
          aria-label="Entre em contato e cuide do seu veículo. Fechar mensagem"
        >
          Entre em contato e cuide do seu veículo
        </button>
      )}
      <a
        className="whatsapp-float"
        href="https://wa.me/5542988824775"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Fale conosco pelo WhatsApp"
      >
        <img src="icons/whatsapp.svg" alt="" width="32" height="32" />
      </a>
    </aside>
  );
}
