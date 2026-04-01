import React from "react";

export default function CardEvento({ evento, onRemover }) {
  return (
    <article className="card">
      <div>
        <h3>{evento.titulo}</h3>

        <p className="muted">
          {evento.data} • {evento.local}
        </p>

        {evento.descricao && (
          <p className="muted">{evento.descricao}</p>
        )}

        {/* 🔹 Capacidade */}
        {evento.capacidadeTotal && (
          <p className="muted">
            Capacidade: {evento.capacidadeTotal}
          </p>
        )}

        {/* 🔹 Vagas */}
        {evento.vagasRestantes !== undefined && (
          <p className="muted">
            Vagas restantes: {evento.vagasRestantes}
          </p>
        )}

        {/* 🔹 Status */}
        {evento.vagasRestantes !== undefined && (
          <p>
            Status:{" "}
            <strong>
              {evento.vagasRestantes > 0 ? "Aberto" : "Lotado"}
            </strong>
          </p>
        )}

        {/* 🔹 Mapa */}
        {evento.mapaUrl && (
          <p>
            <a href={evento.mapaUrl} target="_blank" rel="noreferrer">
              📍 Ver localização
            </a>
          </p>
        )}

        {/* 🔹 Fotos */}
        {evento.fotos && evento.fotos.length > 0 && (
          <div style={{ display: "flex", gap: "8px", marginTop: "8px" }}>
            {evento.fotos.map((foto, index) => (
              <img
                key={index}
                src={foto}
                alt="evento"
                width="80"
                style={{ borderRadius: "8px" }}
              />
            ))}
          </div>
        )}
      </div>

      <button
        className="btn danger"
        onClick={() => onRemover(evento.id)}
      >
        Remover
      </button>
    </article>
  );
}