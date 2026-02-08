import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [mensagem, setMensagem] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const resposta = await fetch("http://localhost:3000/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, senha }),
    });

    const dados = await resposta.json();

    if (resposta.ok) {
      navigate("/alerta");
    } else {
      setMensagem(dados.mensagem);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-2xl shadow-md w-full max-w-sm">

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
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-sm text-gray-600">E-mail</label>
            <input
              type="email"
              placeholder="seuemail@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full mt-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="text-sm text-gray-600">Senha</label>
            <input
              type="password"
              placeholder="••••••••"
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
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

        {mensagem && (
          <p className="text-center text-sm mt-4 text-red-600">
            {mensagem}
          </p>
        )}

        <div className="space-y-3 mt-6">
          <hr className="border-t border-gray-200 my-6" />

          {/* Botão Google */}
          <button className="w-full flex items-center justify-center gap-3 bg-blue-700 text-white py-1 rounded-lg font-semibold hover:bg-blue-600 transition">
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

export default Login;
