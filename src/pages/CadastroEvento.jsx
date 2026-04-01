import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function CadastroEvento({ onAdd }) {
  const navigate = useNavigate();

  const [titulo, setTitulo] = useState("");
  const [data, setData] = useState("");
  const [local, setLocal] = useState("");
  const [descricao, setDescricao] = useState("");
  const [capacidadeTotal, setCapacidadeTotal] = useState("");
  const [mapaUrl, setMapaUrl] = useState("");
  const [fotosTexto, setFotosTexto] = useState("");
  
  function handleSubmit(e) {
    e.preventDefault();

    if (!titulo || !data || !local || !capacidadeTotal) {
      alert("Preencha todos os campos obrigatórios.");
      return;
    }

    // trasformar fotos em listas
    const fotos =fotosTexto
    .split("\n")
    .map((f) => f.trim())
    .filter((f) => f !== "");

    const novoEvento = {
      titulo,
      data,
      local,
      descricao,
      capacidadeTotal: Number(capacidadeTotal),
      vagasRestantes: Number(capacidadeTotal), //começa igual
      mapaUrl,
      fotos,
    };

    onAdd({ titulo, data, local, descricao});
    navigate("/evento");
    onAdd(novoEvento);
    navigate("/evento");
  }

  return (
    <section className="stack">
      <h2>Cadastrar Evento</h2>

      <form className="form" onSubmit={handleSubmit}>
        <label>
          Título
          <input
            value={titulo}
            onChange={(e) => setTitulo(e.target.value)}
            placeholder="Ex: Demo do sistema"
          />
        </label>

        <label>
          Data
          <input
            type="date"
            value={data}
            onChange={(e) => setData(e.target.value)}
          />
        </label>

        <label>
          Local
          <input
            value={local}
            onChange={(e) => setLocal(e.target.value)}
            placeholder="Ex: Laboratório"
          />
        </label>

        <label>
            Descrição
            <input
            value={descricao}
            onChange={(e) => setDescricao(e.target.value)}
            placeholder="Ex: Evento para apresentação final"
            />
        </label>
        
        <label>
          Capacidade Total 
          <input
          type="number"
          value={capacidadeTotal}
          onChange={(e) => setCapacidadeTotal(e.target.value)}
          placeholder="Ex: 50"
          />
        </label>

        <label>
          Link do Mapa (Google Maps)
          <input
          value={mapaUrl}
          onChange={(e) => setMapaUrl(e.target.value)}
          placeholder="https://maps.google.com/..."
          />
        </label>

        <label>
           Fotos (1 URL por linha)
           <textarea
           value={fotosTexto}
           onChange={(e) => setFotosTexto(e.target.value)}
           placeholder={'https://foto1.jpg\nhttps://foto2.jpg'}
           />
        </label>
        <div className="row">
          <button className="btn" type="submit">
            Salvar
          </button>

          <button
            className="btn ghost"
            type="button"
            onClick={() => navigate("/evento")}
          >
            Cancelar
          </button>
        </div>
      </form>

      <p className="muted">
        Macete: input controlado = value vem do state e muda no onChange.
      </p>
    </section>
  );
}
