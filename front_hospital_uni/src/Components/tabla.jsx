import { useState } from "react";
import { FaEdit, FaTrash } from "react-icons/fa";
import { useMedicamentos } from "./metodos.jsx";

export default function Tabla() {
    const [medicamentoSeleccionado, setMedicamentoSeleccionado] = useState(null);
    const { medicamentos, loading, eliminarMedicamento } = useMedicamentos();

    const editarMedicamento = () => {
        if (medicamentoSeleccionado) {
            console.log("Editar:", medicamentoSeleccionado);
            // Aquí abres tu modal de editar
        }
    };

    const handleEliminar = () => {
        if (medicamentoSeleccionado) {
            eliminarMedicamento(medicamentoSeleccionado.id);
            setMedicamentoSeleccionado(null);
        }
    };

    if (loading) return <p>Cargando medicamentos...</p>;

    return (
        <div className="container">
            <h1 className="mb-4">Tabla de Medicamentos</h1>

            <div className="mb-3">
                <button
                    className="btn btn-warning me-2"
                    disabled={!medicamentoSeleccionado}
                    onClick={editarMedicamento}
                >
                    <FaEdit /> Editar
                </button>
                <button
                    className="btn btn-danger"
                    disabled={!medicamentoSeleccionado}
                    onClick={handleEliminar}
                >
                    <FaTrash /> Eliminar
                </button>
            </div>

            <table className="table">
                <thead>
                    <tr>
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
                    {medicamentos.map((medicamento) => (
                        <tr
                            key={medicamento.id}
                            onClick={() => setMedicamentoSeleccionado(medicamento)}
                            style={{
                                cursor: "pointer",
                                backgroundColor:
                                    medicamentoSeleccionado?.id === medicamento.id
                                        ? "#d4edda"
                                        : "",
                            }}
                        >
                            <td>{medicamento.id}</td>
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
                    ))}
                </tbody>
            </table>

            {medicamentos.length === 0 && <p>No hay medicamentos registrados</p>}
        </div>
    );
}