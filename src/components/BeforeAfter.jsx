import { useState } from "react";

export function BeforeAfter({ id }) {
  const [position, setPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  return (
    <figure>
      <div
        className={`compare${isDragging ? " is-dragging" : ""}`}
        style={{ "--pos": `${position}%` }}
      >
        <img
          src={`images/comparison/${id}/2.webp`}
          alt={`Resultado depois do serviço ${id}`}
          loading="lazy"
        />
        <img
          className="before"
          src={`images/comparison/${id}/1.webp`}
          alt={`Veículo antes do serviço ${id}`}
          loading="lazy"
        />
        <div className="compare-line">
          <span aria-hidden="true">↔</span>
        </div>
        <span className="tag before-tag">Antes</span>
        <span className="tag after-tag">Depois</span>
        <input
          type="range"
          onPointerDown={() => setIsDragging(true)}
          onPointerUp={() => setIsDragging(false)}
          onPointerCancel={() => setIsDragging(false)}
          onLostPointerCapture={() => setIsDragging(false)}
          onBlur={() => setIsDragging(false)}
          min="0"
          max="100"
          value={position}
          onChange={(event) => setPosition(Number(event.target.value))}
          aria-label={`Comparar antes e depois do serviço ${id}`}
        />
      </div>
      <figcaption>Arraste para ver a transformação</figcaption>
    </figure>
  );
}
