import React from "react";

export default function Home({ total }) {
  return (
    <section className="stack">
      <h2>Bem-vindo ao sistema 👋</h2>
      <p>
        Hoje vamos montar um mini sistema real usando componentes, rotas e estado.
      </p>
      <p>Gerencie seus eventos de forma simples e rápida.</p>
      
      <div className="box">
        Total de eventos cadastrados: <strong>{total}</strong>
      </div>
    </section>
  );
}
