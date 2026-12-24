import { useId, useState } from "react";

export function ServiceItem({ service }) {
  const [isOpen, setIsOpen] = useState(false);
  const panelId = useId();
  const triggerId = useId();

  return (
    <article className={`service-item${isOpen ? " is-open" : ""}`}>
      <button
        className="service-toggle"
        type="button"
        id={triggerId}
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={() => setIsOpen((open) => !open)}
      >
        {service.title}
        <span aria-hidden="true">+</span>
      </button>
      <div
        className="service-panel"
        id={panelId}
        role="region"
        aria-labelledby={triggerId}
        aria-hidden={!isOpen}
        inert={!isOpen}
      >
        <div className="service-panel-inner">
          <p className="service-description">{service.description}</p>
        </div>
      </div>
    </article>
  );
}
