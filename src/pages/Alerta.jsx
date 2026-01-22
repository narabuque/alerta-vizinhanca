import Header from "../components/Header";

export default function Alerta() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="w-full max-w-sm bg-white rounded-2xl shadow-xl p-6">

<Header titulo="Alerta" />

        {/* Título */}
        <div className="text-center mb-6">
          <h1 className="text-2xl font-bold text-blue-700">
            Novo Alerta
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Selecione o tipo de ocorrência
          </p>
        </div>

        {/* Tipos de alerta */}
        <div className="grid grid-cols-2 gap-4 mb-4">

          <button className="border rounded-xl p-4 flex flex-col items-center hover:bg-orange-50 hover:border-orange-500 transition">
            <span className="text-3xl">🚨</span>
            <span className="mt-2 text-sm font-medium">Assalto</span>
          </button>

          <button className="border rounded-xl p-4 flex flex-col items-center hover:bg-red-50 hover:border-red-500 transition">
            <span className="text-3xl">🔥</span>
            <span className="mt-2 text-sm font-medium">Incêndio</span>
          </button>

          <button className="border rounded-xl p-4 flex flex-col items-center hover:bg-yellow-50 hover:border-yellow-500 transition">
            <span className="text-3xl">🐶</span>
            <span className="mt-2 text-sm font-medium">
              Animal perdido
            </span>
          </button>

          <button className="border rounded-xl p-4 flex flex-col items-center hover:bg-blue-50 hover:border-blue-500 transition">
            <span className="text-3xl">👤</span>
            <span className="mt-2 text-sm font-medium">
              Pessoa suspeita
            </span>
          </button>
        </div>

        {/* Descrição */}
        <textarea
          placeholder="Descreva o ocorrido..."
          className="w-full border rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 mb-4"
          rows="3"
        />

        {/* Botão */}
        <button className="w-full bg-orange-500 text-white py-2 rounded-lg font-semibold hover:bg-orange-600 transition">
          Enviar alerta
        </button>

      </div>
    </div>
  );
}

