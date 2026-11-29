import { useState } from "react";
import { FaEdit, FaPlus, FaSearch, FaTrash } from "react-icons/fa";
import ModalEditarD from "./modalDoc";
import '../tabla.css'

function TablaDoc() {
    const [isOpen, setIsOpen] = useState(false);
    const [doctores] = useState([
        {
            id: 1,
            cedula : "MED123456",
            nombre: "Juan",
            apellidoP: "Pérez",
            apellidoM: "García",
            telefono: "5512345678",
            correo: "juan.perez@hospital.com",
            codigoPostal: "06000",
            paisOrigen: "México",
            estado: 1
        },
        {
            id: 2,
            cedula : "MED234567",
            nombre: "María",
            apellidoP: "López",
            apellidoM: "Martínez",
            telefono: "5587654321",
            correo: "maria.lopez@hospital.com",
            codigoPostal: "44100",
            paisOrigen: "México",
            estado: 1
        }
    ]);

    const [DoctorSeleccionado, setDoctorSeleccionado] = useState(null);

    const seleccionarDoctor = (doctor) => {
        setDoctorSeleccionado(doctor);
    };

    const editarDoctor = () => {
        if (DoctorSeleccionado) {
            console.log("Editar:", DoctorSeleccionado);
        }
    };

    const eliminarDoctor = () => {
        if (DoctorSeleccionado) {
            console.log("Eliminar:", DoctorSeleccionado);
        }
    };
    return (
        <div className="container">
            <h1 className="Encabezado"> REGISTROS DE DOCTORES</h1>

            <div className="container-botones">
                <div className="container-search">
                    <span className="icon"><FaSearch/></span>
                    <input className="input-search" placeholder="Buscar por id"/>
                </div>
                <button
                    className="btn"
                >
                    <FaPlus /> Añadir
                </button>

                <button 
                    className="btn"
                    /*disabled={!medicamentoSeleccionado}*/
                    onClick={() => setIsOpen(true)} > 
                    <FaEdit /> Editar
                    </button>
                <ModalEditarD isOpen={isOpen} onClose={() => {setIsOpen(false); }} />

                <button
                    className="btn"
                    disabled={!DoctorSeleccionado}
                    onClick={eliminarDoctor}
                >
                    <FaTrash /> Eliminar
                </button>
            </div>
            
            <div className="scroll">
                <table className="table">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Cédula</th>
                            <th>Nombre</th>
                            <th>Apellido Paterno</th>
                            <th>Apellido Materno</th>
                            <th>Telefono</th>
                            <th>Correo</th>
                            <th>Codigo Postal</th>
                            <th>País Origen</th>
                            <th>Estado</th>
                        </tr>
                    </thead>
                    <tbody>
                        {doctores.map((doctor) => (
                            <tr
                                key={doctor.id}
                                onClick={() => seleccionaDoctor(doctor)}
                                style={{
                                    cursor: "pointer",
                                    backgroundColor:
                                        DoctorSeleccionado?.id === doctor.id
                                            ? "#d4edda"
                                            : ""
                                }}
                            >
                                <td>{doctor.id}</td>
                                <td>{doctor.cedula}</td>
                                <td>{doctor.nombre}</td>
                                <td>{doctor.apellidoP}</td>
                                <td>{doctor.apellidoM}</td>
                                <td>{doctor.telefono}</td>
                                <td>{doctor.correo}</td>
                                <td>{doctor.codigoPostal}</td>
                                <td>{doctor.paisOrigen}</td>
                                <td>{doctor.estado}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default TablaDoc;