import { useState, useEffect, useCallback } from "react";

const apiUrl = "http://localhost:3000/api";

// Para que funcione aunque el backend lo mande como id o id_medicamento
const getId = (m) => {
    if (!m) return null;
    return m.id ?? m.id_medicamento ?? m.idMedicamento ?? null;
};

// Lee la respuesta aunque venga como texto "Medicamento creado..." o como JSON
const leerRespuesta = async (response) => {
    const texto = await response.text();
    if (!texto) return null;
    try {
        return JSON.parse(texto);
    } catch {
        return { mensaje: texto };
    }
};

export function useMedicamentos() {
    const [medicamentos, setMedicamentos] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const obtenerMedicamentos = useCallback(async () => {
        try {
            setLoading(true);
            setError(null);
            const response = await fetch(`${apiUrl}/getMedicamentos`);
            if (!response.ok) {
                throw new Error(`Error HTTP: ${response.status}`);
            }
            const data = await leerRespuesta(response);
            const lista = Array.isArray(data)
                ? data
                : data?.data || data?.medicamentos || data?.rows || [];
            setMedicamentos(lista);
        } catch (err) {
            console.error("Error al obtener medicamentos:", err);
            setError(err.message);
            setMedicamentos([]);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        obtenerMedicamentos();
    }, [obtenerMedicamentos]);

    const eliminarMedicamento = async (id) => {
        const response = await fetch(`${apiUrl}/deleteMedicamento/${id}`, {
            method: "DELETE",
        });
        // Leemos aunque venga texto, para no dejar la respuesta sin leer
        await leerRespuesta(response);
        if (!response.ok) {
            throw new Error(`Error al eliminar: ${response.status}`);
        }
        setMedicamentos((prev) => prev.filter((m) => getId(m) !== id));
    };

    const crearMedicamento = async (nuevo) => {
        const response = await fetch(`${apiUrl}/addMedicamento`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(nuevo),
        });
        const data = await leerRespuesta(response);
        if (!response.ok) {
            throw new Error(data?.mensaje || data?.error || `Error al crear: ${response.status}`);
        }

        // Si el backend regresó el registro creado en JSON
        const registroCreado = data?.data || data;
        const idCreado = getId(registroCreado);

        if (registroCreado && idCreado != null && !registroCreado.mensaje) {
            setMedicamentos((prev) => [...prev, registroCreado]);
            return registroCreado;
        }

        // Si el backend solo regresó texto "Medicamento creado...", recargamos la lista
        await obtenerMedicamentos();
        return { ...nuevo, mensaje: data?.mensaje };
    };

    const actualizarMedicamento = async (id, datos) => {
        const response = await fetch(`${apiUrl}/updateMedicamento/${id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(datos),
        });
        const actualizado = await leerRespuesta(response);
        if (!response.ok) {
            throw new Error(actualizado?.mensaje || `Error al actualizar: ${response.status}`);
        }
        const registroActualizado = actualizado?.data || actualizado;
        if (registroActualizado && getId(registroActualizado) != null && !registroActualizado.mensaje) {
            setMedicamentos((prev) =>
                prev.map((m) => (getId(m) === id ? registroActualizado : m))
            );
        } else {
            // Si solo vino texto, actualizamos a mano con los datos del form
            setMedicamentos((prev) =>
                prev.map((m) => (getId(m) === id ? { ...m, ...datos } : m))
            );
        }
    };

    return {
        medicamentos,
        loading,
        error,
        obtenerMedicamentos,
        crearMedicamento,
        actualizarMedicamento,
        eliminarMedicamento,
    };
}