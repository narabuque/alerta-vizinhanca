import Header from "../components/Header";



export default function Perfil() {
  return (

    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="w-full max-w-sm bg-white rounded-2xl shadow-xl p-6">
       
<Header titulo="Perfil" />

        {/* Cabeçalho */}
        <div className="text-center">
          <img
            src="https://i.pravatar.cc/150"
            alt="Foto do perfil"
            className="w-24 h-24 rounded-full mx-auto mb-3"
          />

          <h2 className="text-xl font-bold text-blue-700">
            Luiza
          </h2>

          <p className="text-sm text-gray-500">
            Rua X, Bairro Y
          </p>
        </div>

        {/* Estatísticas */}
        <div className="grid grid-cols-2 gap-4 my-6">
          <div className="border rounded-xl p-4 text-center">
            <p className="text-2xl font-bold text-blue-700">5</p>
            <p className="text-sm text-gray-500">
              alertas enviados
            </p>
          </div>

          <div className="border rounded-xl p-4 text-center">
            <p className="text-2xl font-bold text-blue-700">10</p>
            <p className="text-sm text-gray-500">
              confirmados
            </p>
          </div>
        </div>

        {/* Botões */}
        <button className="w-full bg-orange-500 text-white py-3 rounded-lg font-semibold hover:bg-orange-600 transition mb-3">
          Editar perfil
        </button>

        <button className="w-full border border-blue-600 text-blue-600 py-3 rounded-lg font-semibold hover:bg-blue-50 transition mb-4">
          Configurações de notificações
        </button>


      </div>
    </div>
  );
}
