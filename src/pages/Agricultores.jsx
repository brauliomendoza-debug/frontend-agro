import { useEffect, useState } from "react";
import api from "../services/api";

function Agricultores() {

  const [datos, setDatos] = useState([]);

  const [form, setForm] = useState({
    nombre: "",
    zona: "",
    telefono: "",
    imagen: null,
  });

  const [editando, setEditando] = useState(null);

  const listar = async () => {
    try {
      const res = await api.get("agricultores/");
      setDatos(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    listar();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleImage = (e) => {
    setForm({ ...form, imagen: e.target.files[0] });
  };

  const guardar = async (e) => {

    e.preventDefault();

    try {

      const data = new FormData();

      data.append("nombre", form.nombre);
      data.append("zona", form.zona);
      data.append("telefono", form.telefono);

      if (form.imagen) {
        data.append("imagen", form.imagen);
      }

      if (editando) {
        await api.patch(`agricultores/${editando}/`, data, {
          headers: { "Content-Type": "multipart/form-data" },
        });
      } else {
        await api.post("agricultores/", data, {
          headers: { "Content-Type": "multipart/form-data" },
        });
      }

      limpiar();
      listar();

    } catch (error) {
      console.error(error);
      alert("Error al guardar");
    }
  };

  const eliminar = async (id) => {

    if (!window.confirm("¿Eliminar agricultor?")) return;

    try {
      await api.delete(`agricultores/${id}/`);
      listar();
    } catch (error) {
      console.error(error);
    }
  };

  const editar = (item) => {
    setEditando(item.id);
    setForm({ nombre: item.nombre, zona: item.zona, telefono: item.telefono, imagen: null });
  };

  const limpiar = () => {
    setEditando(null);
    setForm({ nombre: "", zona: "", telefono: "", imagen: null });
  };

  return (
    <div className="p-6 bg-[#111] min-h-screen text-white">

      {/* Título */}
      <h2 className="text-xl font-medium text-orange-500 mb-6">
        Agricultores
      </h2>

      {/* Formulario */}
      <div className="bg-[#1a1a1a] border border-[#333] rounded-xl p-5 mb-6">
        <form onSubmit={guardar}>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">

            <div>
              <label className="text-[11px] uppercase tracking-wide text-[#666] mb-1 block">Nombre</label>
              <input
                type="text"
                name="nombre"
                placeholder="Ej. Juan Quispe"
                value={form.nombre}
                onChange={handleChange}
                required
                className="w-full bg-[#111] border border-[#444] focus:border-orange-500 rounded-md px-3 py-2 text-white placeholder-[#555] text-sm outline-none transition-colors"
              />
            </div>

            <div>
              <label className="text-[11px] uppercase tracking-wide text-[#666] mb-1 block">Zona</label>
              <input
                type="text"
                name="zona"
                placeholder="Ej. Cusco Norte"
                value={form.zona}
                onChange={handleChange}
                required
                className="w-full bg-[#111] border border-[#444] focus:border-orange-500 rounded-md px-3 py-2 text-white placeholder-[#555] text-sm outline-none transition-colors"
              />
            </div>

            <div>
              <label className="text-[11px] uppercase tracking-wide text-[#666] mb-1 block">Teléfono</label>
              <input
                type="text"
                name="telefono"
                placeholder="Ej. 987 654 321"
                value={form.telefono}
                onChange={handleChange}
                required
                className="w-full bg-[#111] border border-[#444] focus:border-orange-500 rounded-md px-3 py-2 text-white placeholder-[#555] text-sm outline-none transition-colors"
              />
            </div>

            <div>
              <label className="text-[11px] uppercase tracking-wide text-[#666] mb-1 block">Foto</label>
              <input
                type="file"
                onChange={handleImage}
                className="w-full bg-[#111] border border-dashed border-orange-500 rounded-md px-3 py-2 text-[#888] text-sm cursor-pointer"
              />
            </div>

          </div>

          <div className="flex gap-3">
            <button
              type="submit"
              className="bg-orange-500 hover:bg-orange-600 text-white px-5 py-2 rounded-md text-sm font-medium transition-colors"
            >
              {editando ? "Actualizar" : "Guardar"}
            </button>

            {editando && (
              <button
                type="button"
                onClick={limpiar}
                className="border border-[#444] hover:border-[#777] text-[#aaa] hover:text-white px-5 py-2 rounded-md text-sm transition-all"
              >
                Cancelar
              </button>
            )}
          </div>
        </form>
      </div>

      {/* Tabla */}
      <div className="bg-[#1a1a1a] border border-[#333] rounded-xl overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-orange-500">
              <th className="px-3 py-2.5 text-left text-xs font-medium uppercase tracking-wide text-white">ID</th>
              <th className="px-3 py-2.5 text-left text-xs font-medium uppercase tracking-wide text-white">Nombre</th>
              <th className="px-3 py-2.5 text-left text-xs font-medium uppercase tracking-wide text-white">Zona</th>
              <th className="px-3 py-2.5 text-left text-xs font-medium uppercase tracking-wide text-white">Teléfono</th>
              <th className="px-3 py-2.5 text-left text-xs font-medium uppercase tracking-wide text-white">Imagen</th>
              <th className="px-3 py-2.5 text-left text-xs font-medium uppercase tracking-wide text-white">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {datos.map((a) => (
              <tr key={a.id} className="border-b border-[#222] hover:bg-[#1f1f1f] transition-colors">

                <td className="px-3 py-2.5">
                  <span className="bg-orange-500/10 text-orange-500 rounded px-2 py-0.5 text-xs font-medium">
                    #{a.id}
                  </span>
                </td>

                <td className="px-3 py-2.5 text-white font-medium">{a.nombre}</td>

                <td className="px-3 py-2.5">
                  <span className="bg-white/5 text-[#aaa] rounded px-2 py-0.5 text-xs">{a.zona}</span>
                </td>

                <td className="px-3 py-2.5 text-[#aaa]">{a.telefono}</td>

                <td className="px-3 py-2.5">
                  {a.imagen && (
                    <img
                      src={a.imagen}
                      alt={a.nombre}
                      className="w-10 h-10 rounded-full object-cover border-2 border-orange-500"
                    />
                  )}
                </td>

                <td className="px-3 py-2.5">
                  <button
                    onClick={() => editar(a)}
                    className="border border-orange-500 text-orange-500 hover:bg-orange-500/10 px-2.5 py-1 rounded text-xs transition-all"
                  >
                    Editar
                  </button>
                  <button
                    onClick={() => eliminar(a.id)}
                    className="border border-red-500/50 text-red-400 hover:bg-red-500/10 px-2.5 py-1 rounded text-xs ml-2 transition-all"
                  >
                    Eliminar
                  </button>
                </td>

              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  );
}

export default Agricultores;
