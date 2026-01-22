import { useNavigate } from "react-router-dom";

export default function Header({ titulo }) {
  const navigate = useNavigate();

  return (
    <div className="flex items-center gap-3 mb-6">
      <button
        onClick={() => navigate(-1)}
        className="text-blue-700 text-xl"
      >
        ←
      </button>

      <h1 className="text-xl font-bold text-blue-700">
        {titulo}
      </h1>
    </div>
  );
}
