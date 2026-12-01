import { useState, useEffect, useCallback } from "react";

const apiUrl = "http://localhost:3000/api";

export const getDoctorId = (doctor) => doctor?.id_doctor ?? doctor?.id;

const leerRespuesta = async (response) => {
    const texto = await response.text();
    if (!texto) return null;
    try {
        return JSON.parse(texto);
    } catch {
        return { mensaje: texto };
    }
};

export function useDoctores() {
    const [doctores, setDoctores] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const obtenerDoctores = useCallback(async () => {
        try {
            setLoading(true);
            setError(null);
            const response = await fetch(`${apiUrl}/getDoctores`);
            if (!response.ok) {
                throw new Error(`Error HTTP: ${response.status}`);
            }
            const data = await leerRespuesta(response);
            const lista = Array.isArray(data)
                ? data
                : data?.data || data?.doctores || data?.rows || [];
            setDoctores(lista);
        } catch (err) {
            console.error("Error al obtener doctores:", err);
            setError(err.message);
            setDoctores([]);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        obtenerDoctores();
    }, [obtenerDoctores]);

    const eliminarDoctor = async (id) => {
        const response = await fetch(`${apiUrl}/deleteDoctor/${id}`, {
            method: "DELETE",
        });
        await leerRespuesta(response);
        if (!response.ok) {
            throw new Error(`Error al eliminar: ${response.status}`);
        }
        setDoctores((prev) => prev.filter((d) => getDoctorId(d) !== id));
    };

    const crearDoctor = async (nuevo) => {
        const response = await fetch(`${apiUrl}/addDoctor`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(nuevo),
        });
        const data = await leerRespuesta(response);
        if (!response.ok) {
            throw new Error(data?.mensaje || data?.error || `Error al crear: ${response.status}`);
        }

        const registroCreado = data?.data || data;
        const idCreado = getDoctorId(registroCreado);

        if (registroCreado && idCreado != null && !registroCreado.mensaje) {
            setDoctores((prev) => [...prev, registroCreado]);
            return registroCreado;
        }

        await obtenerDoctores();
        return { ...nuevo, mensaje: data?.mensaje };
    };

    const actualizarDoctor = async (id, datos) => {
        const response = await fetch(`${apiUrl}/updateDoctor/${id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(datos),
        });
        const actualizado = await leerRespuesta(response);
        if (!response.ok) {
            throw new Error(actualizado?.mensaje || `Error al actualizar: ${response.status}`);
        }
        const registroActualizado = actualizado?.data || actualizado;
        if (registroActualizado && getDoctorId(registroActualizado) != null && !registroActualizado.mensaje) {
            setDoctores((prev) =>
                prev.map((d) => (getDoctorId(d) === id ? registroActualizado : d))
            );
        } else {
            setDoctores((prev) =>
                prev.map((d) => (getDoctorId(d) === id ? { ...d, ...datos } : d))
            );
        }
    };

    return {
        doctores,
        loading,
        error,
        obtenerDoctores,
        crearDoctor,
        actualizarDoctor,
        eliminarDoctor,
    };
}