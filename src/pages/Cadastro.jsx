import { Link } from "react-router-dom";
import Header from "../components/Header";

export default function Cadastro() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="w-full max-w-sm bg-white rounded-2x1 shadow-xl p-6">

        <Header titulo="Cadastro"/>

        {/*Cabeçalho */}

        <div className="text-center mb-6">
          <h1 className="text-2xl font-bold">Cadastro</h1>
          <p className="text-gray-500 text-sm mt-1">Crie sua conta para enviar alertas</p>
        </div>

        {/* Formulário */}

        <form className="space-y-4">
          <div>
            <label className="text-sm text-gray-00">Nome</label>
            <input type="text" 
            placeholder="Seu nome" 
            className="w-full mt-1 px-4 py-2 border rounded-lg focus:outline" />
          </div>


          <div>
            <label className="text-sm text-gray-600">Endereço</label>
            <input type="text" 
            placeholder="Rua, bairro" 
            className="w-full mt-1 px-4 py-2 border rounded-lg focus:outline-noe focus:ring-blue-500"/>
          </div>

          <div>
            <label className="text-sm text-gray-600">Telefone</label>
            <input type="tel" 
            placeholder="(99) 99999-9999" 
            className="w-full mt-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-blue-500"/>
          </div>

          {/* Tipo de usuário */}

          <div className="flex gap-3">
            <button type="button"
            className="flex-1 border rounded-lg py-2 text-sm hover:bg-blue-50 hover:border-blue-600">
              Morador</button>

              <button type="button" 
              className="flex-1 border rounded-lg py-2 text-sm hover:bg-blue-50 hover:border-blue-600">
                Comerciante</button>
          </div>

          <button type="submit"
          className="w-full bg-orange-500 text-white py-2 rounded-lg font-semibold hover:bg-orange-600 transition">
            Finalizar cadastro
            </button>
        </form>

          {/* Voltar */}
        <div className="text-center mt-4">
          <Link
            to="/login"
            className="text-sm text-blue-600 hover:underline"
          >
            Voltar para o login
          </Link>
        </div>
      
      
      </div>
    </div>
  );
}
