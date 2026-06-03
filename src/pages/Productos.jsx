import { useEffect, useState } from "react";
import api from "../services/api";

function Productos() {
  const [productos, setProductos] = useState([]);
  const [agricultores, setAgricultores] = useState([]);
  const [editando, setEditando] = useState(null);

  const [form, setForm] = useState({
    nombre: "",
    precio: "",
    unidad: "",
    agricultor: "",
    imagen: null,
  });

  const cargarDatos = async () => {
    try {
      const resProductos = await api.get("productos/");
      const resAgricultores = await api.get("agricultores/");
      setProductos(resProductos.data);
      setAgricultores(resAgricultores.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    cargarDatos();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleImagen = (e) => {
    setForm({ ...form, imagen: e.target.files[0] });
  };

  const guardarProducto = async (e) => {
    e.preventDefault();
    try {
      const data = new FormData();
      data.append("nombre", form.nombre);
      data.append("precio", form.precio);
      data.append("unidad", form.unidad);
      data.append("agricultor", form.agricultor);
      if (form.imagen) data.append("imagen", form.imagen);

      if (editando) {
        await api.patch(`productos/${editando}/`, data, {
          headers: { "Content-Type": "multipart/form-data" },
        });
      } else {
        await api.post("productos/", data, {
          headers: { "Content-Type": "multipart/form-data" },
        });
      }

      setEditando(null);
      setForm({ nombre: "", precio: "", unidad: "", agricultor: "", imagen: null });
      cargarDatos();
    } catch (error) {
      console.error(error);
      alert("Error al guardar");
    }
  };

  const editarProducto = (producto) => {
    setEditando(producto.id);
    setForm({
      nombre: producto.nombre,
      precio: producto.precio,
      unidad: producto.unidad,
      agricultor: producto.agricultor,
      imagen: null,
    });
  };

  const eliminarProducto = async (id) => {
    if (!window.confirm("¿Eliminar producto?")) return;
    try {
      await api.delete(`productos/${id}/`);
      cargarDatos();
    } catch (error) {
      console.error(error);
    }
  };

  const limpiar = () => {
    setEditando(null);
    setForm({ nombre: "", precio: "", unidad: "", agricultor: "", imagen: null });
  };

  return (
    <div className="p-6 bg-[#111] min-h-screen text-white">

      {/* Título */}
      <h2 className="text-xl font-medium text-orange-500 mb-6">
        Productos Agrícolas
      </h2>

      {/* Formulario */}
      <div className="bg-[#1a1a1a] border border-[#333] rounded-xl p-5 mb-6">
        <form onSubmit={guardarProducto}>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">

            <div>
              <label className="text-[11px] uppercase tracking-wide text-[#666] mb-1 block">Nombre</label>
              <input
                type="text"
                name="nombre"
                placeholder="Ej. Papa Nativa"
                value={form.nombre}
                onChange={handleChange}
                required
                className="w-full bg-[#111] border border-[#444] focus:border-orange-500 rounded-md px-3 py-2 text-white placeholder-[#555] text-sm outline-none transition-colors"
              />
            </div>

            <div>
              <label className="text-[11px] uppercase tracking-wide text-[#666] mb-1 block">Precio</label>
              <input
                type="number"
                step="0.01"
                name="precio"
                placeholder="Ej. 3.50"
                value={form.precio}
                onChange={handleChange}
                required
                className="w-full bg-[#111] border border-[#444] focus:border-orange-500 rounded-md px-3 py-2 text-white placeholder-[#555] text-sm outline-none transition-colors"
              />
            </div>

            <div>
              <label className="text-[11px] uppercase tracking-wide text-[#666] mb-1 block">Unidad</label>
              <input
                type="text"
                name="unidad"
                placeholder="Ej. kg"
                value={form.unidad}
                onChange={handleChange}
                required
                className="w-full bg-[#111] border border-[#444] focus:border-orange-500 rounded-md px-3 py-2 text-white placeholder-[#555] text-sm outline-none transition-colors"
              />
            </div>

            <div>
              <label className="text-[11px] uppercase tracking-wide text-[#666] mb-1 block">Agricultor</label>
              <select
                name="agricultor"
                value={form.agricultor}
                onChange={handleChange}
                required
                className="w-full bg-[#111] border border-[#444] focus:border-orange-500 rounded-md px-3 py-2 text-white text-sm outline-none transition-colors"
              >
                <option value="">Seleccione agricultor</option>
                {agricultores.map((a) => (
                  <option key={a.id} value={a.id}>{a.nombre}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-[11px] uppercase tracking-wide text-[#666] mb-1 block">Imagen</label>
              <input
                type="file"
                onChange={handleImagen}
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
              <th className="px-3 py-2.5 text-left text-xs font-medium uppercase tracking-wide text-white">Precio</th>
              <th className="px-3 py-2.5 text-left text-xs font-medium uppercase tracking-wide text-white">Unidad</th>
              <th className="px-3 py-2.5 text-left text-xs font-medium uppercase tracking-wide text-white">Imagen</th>
              <th className="px-3 py-2.5 text-left text-xs font-medium uppercase tracking-wide text-white">Agricultor</th>
              <th className="px-3 py-2.5 text-left text-xs font-medium uppercase tracking-wide text-white">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {productos.map((producto) => (
              <tr key={producto.id} className="border-b border-[#222] hover:bg-[#1f1f1f] transition-colors">

                <td className="px-3 py-2.5">
                  <span className="bg-orange-500/10 text-orange-500 rounded px-2 py-0.5 text-xs font-medium">
                    #{producto.id}
                  </span>
                </td>

                <td className="px-3 py-2.5 text-white font-medium">{producto.nombre}</td>

                <td className="px-3 py-2.5">
                  <span className="bg-orange-500/10 text-orange-400 rounded px-2 py-0.5 text-xs font-medium">
                    S/ {producto.precio}
                  </span>
                </td>

                <td className="px-3 py-2.5">
                  <span className="bg-white/5 text-[#aaa] rounded px-2 py-0.5 text-xs">{producto.unidad}</span>
                </td>

                <td className="px-3 py-2.5">
                  {producto.imagen && (
                    <img
                      src={producto.imagen}
                      alt={producto.nombre}
                      className="w-10 h-10 rounded-full object-cover border-2 border-orange-500"
                    />
                  )}
                </td>

                <td className="px-3 py-2.5 text-[#aaa]">{producto.agricultor}</td>

                <td className="px-3 py-2.5">
                  <button
                    onClick={() => editarProducto(producto)}
                    className="border border-orange-500 text-orange-500 hover:bg-orange-500/10 px-2.5 py-1 rounded text-xs transition-all"
                  >
                    Editar
                  </button>
                  <button
                    onClick={() => eliminarProducto(producto.id)}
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

export default Productos;