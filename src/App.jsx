import { BrowserRouter, Routes, Route, Link, useLocation } from "react-router-dom";
import Agricultores from "./pages/Agricultores";
import Productos from "./pages/Productos";

function Navbar() {
  const location = useLocation();

  const linkClass = (path) =>
    `text-sm px-3 py-1 rounded-md transition-colors ${
      location.pathname === path
        ? "bg-orange-500 text-white font-medium"
        : "text-[#aaa] hover:text-white"
    }`;

  return (
    <div className="bg-[#1a1a1a] border-b border-[#333] px-6 py-4 flex items-center justify-between">
      <h1 className="text-base font-medium text-orange-500 tracking-wide">
        Sistema Agrícola
      </h1>
      <div className="flex gap-2">
        <Link to="/" className={linkClass("/")}>Agricultores</Link>
        <Link to="/productos" className={linkClass("/productos")}>Productos</Link>
      </div>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <div className="bg-[#111] min-h-screen">
        <Navbar />
        <Routes>
          <Route path="/" element={<Agricultores />} />
          <Route path="/productos" element={<Productos />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;