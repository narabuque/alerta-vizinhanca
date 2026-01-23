import { Routes, Route } from 'react-router-dom'

import Login from './pages/Login'
import Cadastro from './pages/Cadastro'
import Alerta from './pages/Alerta'
import Perfil from './pages/Perfil'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/cadastro" element={<Cadastro />} />
      <Route path="/alerta" element={<Alerta />} />
      <Route path="/perfil" element={<Perfil />} />
    </Routes>
  )
}

export default App
