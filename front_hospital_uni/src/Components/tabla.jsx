import { useState } from "react";
import { FaEdit, FaPlus, FaSearch, FaTrash } from "react-icons/fa";
import { useMedicamentos } from "./metodos.jsx";
import ModalEditarM from "./modalMed.jsx";
import "./tabla.css";

const getMedicamentoId = (m) => {
    if (!m) return null;
    return m.id ?? m.id_medicamento ?? m.idMedicamento ?? m.ID ?? null;
};

function Tabla() {
    const {
        medicamentos,
        loading,
        error,
        crearMedicamento,
        actualizarMedicamento,
        eliminarMedicamento,
    } = useMedicamentos();

    const [idsSeleccionados, setIdsSeleccionados] = useState([]);
    const [busquedaId, setBusquedaId] = useState("");
    const [modoModal, setModoModal] = useState(null);
    const [guardando, setGuardando] = useState(false);
    const [mensajeError, setMensajeError] = useState(null);

    const medicamentoSeleccionado =
        medicamentos.find((m) => idsSeleccionados.includes(getMedicamentoId(m))) || null;

    const medicamentosFiltrados = busquedaId.trim()
        ? medicamentos.filter((m) =>
              String(getMedicamentoId(m) ?? "")
                  .toLowerCase()
                  .includes(busquedaId.trim().toLowerCase())
          )
        : medicamentos;

    const toggleSeleccion = (medicamento) => {
        const id = getMedicamentoId(medicamento);
        if (id === null || id === undefined) return;
        setMensajeError(null);
        setIdsSeleccionados((prev) =>
            prev.includes(id)
                ? prev.filter((x) => x !== id)
                : [...prev, id]
        );
    };

    const seleccionarMedicamento = (medicamento) => {
        toggleSeleccion(medicamento);
    };

    const abrirCrear = () => {
        setMensajeError(null);
        setModoModal("crear");
    };

    const abrirEditar = () => {
        if (idsSeleccionados.length === 0) {
            window.alert("Primero selecciona un medicamento para editar.");
            return;
        }
        if (idsSeleccionados.length > 1) {
            window.alert("Selecciona solo un medicamento para editar.");
            return;
        }
        setMensajeError(null);
        setModoModal("editar");
    };

    const cerrarModal = () => {
        if (guardando) return;
        setModoModal(null);
    };

    const handleGuardar = async (datosFormulario) => {
        try {
            setGuardando(true);
            setMensajeError(null);

            if (modoModal === "crear") {
                const creado = await crearMedicamento(datosFormulario);
                const nuevoId = getMedicamentoId(creado);
                if (nuevoId != null) {
                    setIdsSeleccionados([nuevoId]);
                }
            } else if (modoModal === "editar" && medicamentoSeleccionado) {
                await actualizarMedicamento(getMedicamentoId(medicamentoSeleccionado), datosFormulario);
            }

            setIdsSeleccionados([]);
            setModoModal(null);
        } catch (err) {
            window.alert(err.message || "Error al guardar los cambios");
        } finally {
            setGuardando(false);
        }
    };

    const handleEliminar = async () => {
        if (idsSeleccionados.length === 0) {
            window.alert("Primero selecciona un medicamento para eliminar.");
            return;
        }

        const confirmacion = window.confirm(
            `¿Estás seguro de que deseas eliminar ${idsSeleccionados.length} medicamento(s)?`
        );
        if (!confirmacion) return;

        try {
            setMensajeError(null);
            for (const id of idsSeleccionados) {
                await eliminarMedicamento(id);
            }
            setIdsSeleccionados([]);
        } catch (err) {
            window.alert(err.message || "Error al eliminar el medicamento");
        }
    };

    return (
        <div className="container">
            <h1 className="Encabezado">REGISTROS DE MEDICAMENTOS</h1>

            {error && <p className="error-msg">{error}</p>}

            <div className="container-botones">
                <div className="container-search">
                    <span className="icon"><FaSearch /></span>
                    <input
                        className="input-search"
                        placeholder="Buscar por id"
                        value={busquedaId}
                        onChange={(e) => setBusquedaId(e.target.value)}
                    />
                </div>

                <button className="btn" onClick={abrirCrear}>
                    <FaPlus /> Añadir
                </button>

                <button className="btn" disabled={loading} onClick={abrirEditar}>
                    <FaEdit /> Editar
                </button>

                <button className="btn" disabled={loading} onClick={handleEliminar}>
                    <FaTrash /> Eliminar
                </button>
            </div>

            {loading ? (
                <p>Cargando medicamentos...</p>
            ) : (
                <div className="scroll">
                    <table className="table">
                        <thead>
                            <tr>
                                <th></th>
                                <th>ID</th>
                                <th>Nombre Comercial</th>
                                <th>Stock</th>
                                <th>Precio</th>
                                <th>Vía Administración</th>
                                <th>En Venta</th>
                                <th>Laboratorio</th>
                                <th>Requiere Receta</th>
                                <th>Fecha Caducidad</th>
                                <th>Unidades Empaque</th>
                            </tr>
                        </thead>
                        <tbody>
                            {medicamentosFiltrados.length === 0 ? (
                                <tr>
                                    <td colSpan="11">No hay medicamentos para mostrar.</td>
                                </tr>
                            ) : (
                                medicamentosFiltrados.map((medicamento) => {
                                    const id = getMedicamentoId(medicamento);
                                    const estaSeleccionado = idsSeleccionados.includes(id);
                                    return (
                                        <tr
                                            key={id}
                                            onClick={() => seleccionarMedicamento(medicamento)}
                                            style={{
                                                cursor: "pointer",
                                                backgroundColor: estaSeleccionado ? "#d4edda" : "",
                                            }}
                                        >
                                            <td onClick={(e) => e.stopPropagation()}>
                                                <input
                                                    type="checkbox"
                                                    checked={estaSeleccionado}
                                                    onChange={() => toggleSeleccion(medicamento)}
                                                />
                                            </td>
                                            <td>{id}</td>
                                            <td>{medicamento.nombre_comercial}</td>
                                            <td>{medicamento.stock}</td>
                                            <td>${medicamento.precio_unitario}</td>
                                            <td>{medicamento.via_administracion}</td>
                                            <td>{medicamento.en_venta ? "Sí" : "No"}</td>
                                            <td>{medicamento.id_laboratorio}</td>
                                            <td>{medicamento.requiere_receta ? "Sí" : "No"}</td>
                                            <td>{medicamento.fecha_caducidad}</td>
                                            <td>{medicamento.unidades_empaque}</td>
                                        </tr>
                                    );
                                })
                            )}
                        </tbody>
                    </table>
                </div>
            )}

            <ModalEditarM
                isOpen={modoModal !== null}
                modo={modoModal}
                medicamento={modoModal === "editar" ? medicamentoSeleccionado : null}
                guardando={guardando}
                onClose={cerrarModal}
                onGuardar={handleGuardar}
            />
        </div>
    );
}

export default Tabla;