import { useState, useEffect, useCallback } from "react";

const apiUrl = "http://localhost:3000";

export function useMedicamentos() {
    const [medicamentos, setMedicamentos] = useState([]);
    const [loading, setLoading] = useState(true);

    const obtenerMedicamentos = useCallback(async () => {
        try {
            setLoading(true);
            const response = await fetch(`${apiUrl}/getMedicamentos`);
            if (!response.ok) {
                throw new Error(`Error HTTP: ${response.status}`);
            }
            const data = await response.json();
            setMedicamentos(Array.isArray(data) ? data : data.data || []);
        } catch (error) {
            console.error("Error al obtener medicamentos:", error);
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
        if (!response.ok) {
            throw new Error(`Error al eliminar: ${response.status}`);
        }
        setMedicamentos((prev) => prev.filter((m) => m.id !== id));
    };

    const crearMedicamento = async (nuevo) => {
        const response = await fetch(`${apiUrl}/addMedicamento`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(nuevo),
        });
        if (!response.ok) {
            throw new Error(`Error al crear: ${response.status}`);
        }
        const creado = await response.json();
        if (creado && creado.id) {
            setMedicamentos((prev) => [...prev, creado]);
        } else {
            await obtenerMedicamentos();
        }
        return creado;
    };

    const actualizarMedicamento = async (id, datos) => {
        const response = await fetch(`${apiUrl}/updateMedicamento/${id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(datos),
        });
        if (!response.ok) {
            throw new Error(`Error al actualizar: ${response.status}`);
        }
        setMedicamentos((prev) =>
            prev.map((m) => (m.id === id ? { ...m, ...datos } : m))
        );
    };

    return {
        medicamentos,
        loading,
        obtenerMedicamentos,
        crearMedicamento,
        actualizarMedicamento,
        eliminarMedicamento,
    };
}