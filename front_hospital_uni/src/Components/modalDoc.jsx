import { useState, useEffect } from 'react'
import './modal.css'

function ModalEditarD({ isOpen, modo, doctor, guardando, onClose, onGuardar }) {
  const [form, setForm] = useState({
    cedula: "",
    nombre: "",
    apellido_paterno: "",
    apellido_materno: "",
    telefono: "",
    correo: "",
    codigo_postal: "",
    pais_origen: "",
    estado: "",
  });

  // obtenemos los datos del doctor seleccionado para editar
  useEffect(() => {
    if (!isOpen) return;

    if (modo === "editar" && doctor) {
      setForm({
        cedula: doctor.cedula ?? "",
        nombre: doctor.nombre ?? "",
        apellido_paterno: doctor.apellido_paterno ?? "",
        apellido_materno: doctor.apellido_materno ?? "",
        telefono: doctor.telefono ?? "",
        correo: doctor.correo ?? "",
        codigo_postal: doctor.codigo_postal ?? "",
        pais_origen: doctor.pais_origen ?? "",
        estado: doctor.estado ?? "",
      });
    }

    if (modo === "crear") {
      setForm({
        cedula: "",
        nombre: "",
        apellido_paterno: "",
        apellido_materno: "",
        telefono: "",
        correo: "",
        codigo_postal: "",
        pais_origen: "",
        estado: "",
      });
    }
  }, [isOpen, modo, doctor]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onGuardar(form);
  };

  return (
    <>
    <div className="Modal">
      <div className='modalContenido'>
        <div className='modalEncabezado'>
          <h2 className='modalTitulo'>{modo === "crear" ? "Añadir Doctor" : "Editar Doctor"}</h2>
          <button className='btnCerrar' onClick={onClose}>X</button>
        </div>

        <div className="cuerpoModal">
          <form onSubmit={handleSubmit}>
            <div className="columnas">
              <div className="col1">
                <h4 className='campos'>Cedula</h4>
                <input className='int-m' type="text" name="cedula" placeholder="Cedula" value={form.cedula} onChange={handleChange} />
                <h4 className='campos'>Nombre</h4>
                <input className='int-m' type="text" name="nombre" placeholder="Nombre" value={form.nombre} onChange={handleChange} />
                <h4 className='campos'>Apellido Paterno</h4>
                <input className='int-m' type="text" name="apellido_paterno" placeholder="Apellido Paterno" value={form.apellido_paterno} onChange={handleChange} />
                <h4 className='campos'>Apellido Materno</h4>
                <input className='int-m' type="text" name="apellido_materno" placeholder="Apellido Materno" value={form.apellido_materno} onChange={handleChange} />
                <h4 className='campos'>Telefono</h4>
                <input className='int-m' type="tel" name="telefono" placeholder="Telefono" value={form.telefono} onChange={handleChange} />
                <h4 className='campos'>Correo</h4>
                <input className='int-m' type="email" name="correo" placeholder="Correo" value={form.correo} onChange={handleChange} />
              </div>

              <div className="col2">
                <h4 className='campos'>Codigo Postal</h4>
                <input className='int-m' type="text" name="codigo_postal" placeholder="Codigo Postal" value={form.codigo_postal} onChange={handleChange} />
                <h4 className='campos'>País de Origen</h4>
                <input className='int-m' type="text" name="pais_origen" placeholder="País de Origen" value={form.pais_origen} onChange={handleChange} />
                <h4 className='campos'>Estado</h4>
                <input className='int-m' type="text" name="estado" placeholder="Estado" value={form.estado} onChange={handleChange} />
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
  )
}

export default ModalEditarD