import { useState, useEffect } from 'react'
import './modal.css'

function ModalEditarM({ isOpen, modo, medicamento, guardando, onClose, onGuardar }) {
    const [form, setForm] = useState({
        nombre_comercial: "",
        stock: "",
        precio_unitario: "",
        via_administracion: "",
        en_venta: true,
        id_laboratorio: "",
        requiere_receta: false,
        fecha_caducidad: "",
        unidades_empaque: "",
    });

    useEffect(() => {
        if (!isOpen) return;

        if (modo === "editar" && medicamento) {
            setForm({
                nombre_comercial: medicamento.nombre_comercial ?? "",
                stock: medicamento.stock ?? "",
                precio_unitario: medicamento.precio_unitario ?? "",
                via_administracion: medicamento.via_administracion ?? "",
                en_venta: medicamento.en_venta ?? true,
                id_laboratorio: medicamento.id_laboratorio ?? "",
                requiere_receta: medicamento.requiere_receta ?? false,
                fecha_caducidad: medicamento.fecha_caducidad ? String(medicamento.fecha_caducidad).slice(0, 10) : "",
                unidades_empaque: medicamento.unidades_empaque ?? "",
            });
        }

        if (modo === "crear") {
            setForm({
                nombre_comercial: "",
                stock: "",
                precio_unitario: "",
                via_administracion: "",
                en_venta: true,
                id_laboratorio: "",
                requiere_receta: false,
                fecha_caducidad: "",
                unidades_empaque: "",
            });
        }
    }, [isOpen, modo, medicamento]);

    if (!isOpen) return null;

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        // Para los checkbox de Sí/No
        if (type === "checkbox") {
            setForm((prev) => ({ ...prev, [name]: checked }));
            return;
        }
        // Validación para campos numéricos
        const camposNumericos = ["stock", "precio_unitario", "id_laboratorio", "unidades_empaque"];
        if (camposNumericos.includes(name)) {
            if (value !== "" && Number(value) < 0) {
                window.alert("No se permiten números menores a 0");
                return; 
            }
        }

        setForm((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (Number(form.stock) < 0) {
            window.alert("El Stock no puede ser menor a 0");
            return;
        }
        if (Number(form.precio_unitario) < 0) {
            window.alert("El Precio Unitario no puede ser menor a 0");
            return;
        }
        if (Number(form.id_laboratorio) < 0) {
            window.alert("El ID Laboratorio no puede ser menor a 0");
            return;
        }
        if (Number(form.unidades_empaque) < 0) {
            window.alert("La Unidad Empaque no puede ser menor a 0");
            return;
        }

        onGuardar({
            ...form,
            stock: Number(form.stock),
            precio_unitario: Number(form.precio_unitario),
            id_laboratorio: Number(form.id_laboratorio),
            unidades_empaque: Number(form.unidades_empaque),
        });
    };

    return (
    <>
    <div className="Modal">
        <div className='modalContenido'>
            <div className='modalEncabezado'>
                <h2 className='modalTitulo'>{modo === "crear" ? "Añadir Medicamento" : "Editar Medicamento"}</h2>
                <button className='btnCerrar' onClick={onClose}>X</button>
            </div>

            <div className="cuerpoModal">
                <form onSubmit={handleSubmit}>
                    <div className="columnas">
                        <div className="col1">
                            <h4 className='campos'>Nombre Comercial</h4>
                            <input className='int-m' type="text" name="nombre_comercial" placeholder="Nombre Comercial" value={form.nombre_comercial} onChange={handleChange} />
                            <h4 className='campos'>Stock</h4>
                            <input className='int-m' type="number" min="0" name="stock" placeholder="Stock" value={form.stock} onChange={handleChange} />
                            <h4 className='campos'>Precio Unitario</h4>
                            <input className='int-m' type="number" min="0" step="0.01" name="precio_unitario" placeholder="Precio Unitario" value={form.precio_unitario} onChange={handleChange} />
                            <h4 className='campos'>Vía administracion</h4>
                            <input className='int-m' type="text" name="via_administracion" placeholder="Vía administracion" value={form.via_administracion} onChange={handleChange} />
                            <h4 className='campos'>En venta</h4>
                            <label style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                                <input type="checkbox" name="en_venta" checked={form.en_venta} onChange={handleChange} />
                                {form.en_venta ? "Sí" : "No"}
                            </label>
                            <h4 className='campos'>ID Laboratorio</h4>
                            <input className='int-m' type="number" min="0" name="id_laboratorio" placeholder="ID Laboratorio" value={form.id_laboratorio} onChange={handleChange} />
                        </div>

                        <div className="col2">
                            <h4 className='campos'>Requiere Receta</h4>
                            <label style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                                <input type="checkbox" name="requiere_receta" checked={form.requiere_receta} onChange={handleChange} />
                                {form.requiere_receta ? "Sí" : "No"}
                            </label>
                            <h4 className='campos'>Fecha Caducidad</h4>
                            <input className='int-m' type="date" name="fecha_caducidad" placeholder="Fecha Caducidad" value={form.fecha_caducidad} onChange={handleChange} />
                            <h4 className='campos'>Unidad Empaque</h4>
                            <input className='int-m' type="number" min="0" name="unidades_empaque" placeholder="Unidad Empaque" value={form.unidades_empaque} onChange={handleChange} />
                        </div>
                    </div>

                    <div className="Btn-Guardar">
                        <button type='submit' className='buttonGuardar' disabled={guardando}>
                            {guardando ? "Guardando..." : "Guardar"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    </div>
    </>
)}

export default ModalEditarM