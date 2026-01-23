import { Link } from "react-router-dom";


export default function Login() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-blue-900">
      <div className="w-full max-w-sm bg-white rounded-2xl shadow-xl p-6">

      
        
        {/* Logo / Título */}
        <div className="text-center mb-6">
          <h1 className="text-2xl font-bold text-blue-700">
            Alerta Vizinhança
          </h1>
          <p className="text-gray-500 text-sm mt-1">
            Entre para acessar os alertas
          </p>
        </div>

        {/* Formulário */}
        <form className="space-y-4">
          <div>
            <label className="text-sm text-gray-600">E-mail</label>
            <input
              type="email"
              placeholder="seuemail@email.com"
              className="w-full mt-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="text-sm text-gray-600">Senha</label>
            <input
              type="password"
              placeholder="••••••••"
              className="w-full mt-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
          >
            Entrar
          </button>
        </form>


<div className="space-y-3 mt-6">


  <hr className="border-t border-gray-200 my-6" />


  {/* Botão Google */}
  <button className="w-full flex items-center justify-center gap-3 bg-blue-700 text-white py-1 rounded-lg font-semibold hover:bg-blue-600 transition border-0 border-t-20">
    <span className="bg-white text-blue-700 w-7 h-7 flex items-center justify-center rounded-lg font-bold">
      G
    </span>
    ENTRE COM O GOOGLE
  </button>

  {/* Botão Facebook */}
  <button className="w-full flex items-center justify-center gap-3 bg-blue-700 text-white py-1 rounded-lg font-semibold hover:bg-blue-800 transition">
    <span className="bg-white text-blue-700 w-7 h-7 flex items-center justify-center rounded-lg font-bold">
      f
    </span>
    ENTRE COM O FACEBOOK
  </button>

</div>



        {/* Links */}
        <div className="text-center mt-4 space-y-2">
          <p className="text-sm text-blue-600 cursor-pointer hover:underline">
            Esqueci minha senha
          </p>

          <p className="text-sm text-gray-600">
            Não tem conta?{" "}
            <Link
              to="/cadastro"
              className="text-blue-600 font-semibold hover:underline"
            >
              Cadastre-se
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
