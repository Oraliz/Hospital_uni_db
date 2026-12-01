import { useState } from "react";
import { FaEdit, FaPlus, FaSearch, FaTrash } from "react-icons/fa";
import { useDoctores, getDoctorId } from "./Metodos-Doc.jsx";
import ModalEditarD from "./modalDoc.jsx";
import "./tabla.css";

function TablaDoc() {
    const {
        doctores,
        loading,
        error,
        crearDoctor,
        actualizarDoctor,
        eliminarDoctor,
    } = useDoctores();

    const [idsSeleccionados, setIdsSeleccionados] = useState([]);
    const [busquedaId, setBusquedaId] = useState("");
    const [modoModal, setModoModal] = useState(null);
    const [guardando, setGuardando] = useState(false);
    const [mensajeError, setMensajeError] = useState(null);

    const doctorSeleccionado =
        doctores.find((d) => idsSeleccionados.includes(getDoctorId(d))) || null;

    const doctoresFiltrados = busquedaId.trim()
        ? doctores.filter((d) =>
              String(getDoctorId(d) ?? "")
                  .toLowerCase()
                  .includes(busquedaId.trim().toLowerCase())
          )
        : doctores;

    const toggleSeleccion = (doctor) => {
        const id = getDoctorId(doctor);
        setMensajeError(null);
        setIdsSeleccionados((prev) =>
            prev.includes(id)
                ? prev.filter((x) => x !== id)
                : [...prev, id]
        );
    };

    const seleccionarDoctor = (doctor) => {
        toggleSeleccion(doctor);
    };

    const abrirCrear = () => {
        setMensajeError(null);
        setModoModal("crear");
    };

    const abrirEditar = () => {
        if (idsSeleccionados.length === 0) {
            window.alert("Primero selecciona un doctor para editar.");
            return;
        }
        if (idsSeleccionados.length > 1) {
            window.alert("Selecciona solo un doctor para editar.");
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
                const creado = await crearDoctor(datosFormulario);
                if (creado && getDoctorId(creado)) {
                    setIdsSeleccionados([getDoctorId(creado)]);
                }
            } else if (modoModal === "editar" && doctorSeleccionado) {
                const id = getDoctorId(doctorSeleccionado);
                await actualizarDoctor(id, datosFormulario);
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
            window.alert("Primero selecciona un doctor para eliminar.");
            return;
        }

        const confirmacion = window.confirm(
            `¿Estás seguro de que deseas eliminar ${idsSeleccionados.length} doctor(es)?`
        );
        if (!confirmacion) return;

        try {
            setMensajeError(null);
            for (const id of idsSeleccionados) {
                await eliminarDoctor(id);
            }
            setIdsSeleccionados([]);
        } catch (err) {
            window.alert(err.message || "Error al eliminar al doctor");
        }
    };

    return (
        <div className="container">
            <h1 className="Encabezado">REGISTROS DE DOCTORES</h1>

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

                <button
                    className="btn"
                    disabled={loading}
                    onClick={abrirEditar}
                >
                    <FaEdit /> Editar
                </button>

                <button
                    className="btn"
                    disabled={loading}
                    onClick={handleEliminar}
                >
                    <FaTrash /> Eliminar
                </button>
            </div>

            {loading ? (
                <p>Cargando doctores...</p>
            ) : (
                <div className="scroll">
                    <table className="table">
                        <thead>
                            <tr>
                                <th></th>
                                <th>ID</th>
                                <th>Cédula</th>
                                <th>Nombre</th>
                                <th>Apellido Paterno</th>
                                <th>Apellido Materno</th>
                                <th>Teléfono</th>
                                <th>Correo</th>
                                <th>Código Postal</th>
                                <th>País Origen</th>
                                <th>Estado</th>
                            </tr>
                        </thead>
                        <tbody>
                            {doctoresFiltrados.length === 0 ? (
                                <tr>
                                    <td colSpan="11">No hay doctores para mostrar.</td>
                                </tr>
                            ) : (
                                doctoresFiltrados.map((doctor) => {
                                    const id = getDoctorId(doctor);
                                    const estaSeleccionado =
                                        idsSeleccionados.includes(id);

                                    return (
                                        <tr
                                            key={id}
                                            onClick={() => seleccionarDoctor(doctor)}
                                            style={{
                                                cursor: "pointer",
                                                backgroundColor: estaSeleccionado
                                                    ? "#d4edda"
                                                    : "",
                                            }}
                                        >
                                            <td onClick={(e) => e.stopPropagation()}>
                                                <input
                                                    type="checkbox"
                                                    checked={estaSeleccionado}
                                                    onChange={() => toggleSeleccion(doctor)}
                                                />
                                            </td>
                                            <td>{id}</td>
                                            <td>{doctor.cedula}</td>
                                            <td>{doctor.nombre}</td>
                                            <td>{doctor.apellido_paterno}</td>
                                            <td>{doctor.apellido_materno}</td>
                                            <td>{doctor.telefono}</td>
                                            <td>{doctor.correo}</td>
                                            <td>{doctor.codigo_postal}</td>
                                            <td>{doctor.pais_origen}</td>
                                            <td>{doctor.estado}</td>
                                        </tr>
                                    );
                                })
                            )}
                        </tbody>
                    </table>
                </div>
            )}

            <ModalEditarD
                isOpen={modoModal !== null}
                modo={modoModal}
                doctor={modoModal === "editar" ? doctorSeleccionado : null}
                guardando={guardando}
                onClose={cerrarModal}
                onGuardar={handleGuardar}
            />
        </div>
    );
}

export default TablaDoc;