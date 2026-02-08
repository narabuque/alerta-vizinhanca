import { Routes, Route } from "react-router-dom";

import Alerta from "./pages/Alerta";
import Cadastro from "./pages/Cadastro";
import Login from "./pages/Login";
import Perfil from "./pages/Perfil";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/alerta" element={<Alerta />} />
      <Route path="/cadastro" element={<Cadastro />} />
      <Route path="/perfil" element={<Perfil />} />
    </Routes>
  );
}

export default App;
