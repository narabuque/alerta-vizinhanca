import { useState, useEffect } from "react";

function Alerta() {
  const [titulo, setTitulo] = useState("");
  const [descricao, setDescricao] = useState("");
  const [alertas, setAlertas] = useState([]);

  // Função para carregar alertas
  const carregarAlertas = async () => {
  const resposta = await fetch("http://localhost:3000/alertas");
  const dados = await resposta.json();
  setAlertas(dados);
};

useEffect(() => {
  async function carregar() {
    try {
      const resposta = await fetch("http://localhost:3000/alertas");
      const dados = await resposta.json();
      setAlertas(dados);
    } catch (erro) {
      console.error("Erro ao carregar alertas:", erro);
    }
  }

  carregar();
}, []);


  // Enviar alerta
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await fetch("http://localhost:3000/alertas", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ titulo, descricao }),
      });

      setTitulo("");
      setDescricao("");
      carregarAlertas();
    } catch (erro) {
      console.error("Erro ao enviar alerta:", erro);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-xl mx-auto">
        <h1 className="text-2xl font-bold mb-6 text-center">
          Criar Alerta
        </h1>

        <form
          onSubmit={handleSubmit}
          className="bg-white p-6 rounded-xl shadow space-y-4"
        >
          <input
            type="text"
            placeholder="Título do alerta"
            value={titulo}
            onChange={(e) => setTitulo(e.target.value)}
            className="w-full p-3 border rounded-lg"
          />

          <textarea
            placeholder="Descreva o ocorrido"
            value={descricao}
            onChange={(e) => setDescricao(e.target.value)}
            className="w-full p-3 border rounded-lg"
          />

          <button
            type="submit"
            className="w-full bg-red-600 text-white p-3 rounded-lg font-semibold"
          >
            Enviar alerta
          </button>
        </form>

        <h2 className="text-xl font-bold mt-8 mb-4">
          Alertas recentes
        </h2>

        <div className="space-y-3">
          {alertas.map((alerta) => (
            <div
              key={alerta.id}
              className="bg-white p-4 rounded-lg shadow"
            >
              <h3 className="font-bold">{alerta.titulo}</h3>
              <p className="text-gray-600">{alerta.descricao}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Alerta;
