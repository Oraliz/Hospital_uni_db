import { useState, useEffect, useCallback } from "react";

const apiUrl = "http://localhost:3000";

export default function useMedicamentos() {
    const [medicamentos, setMedicamentos] = useState([]);
    const [loading, setLoading] = useState(true);

    const obtenerMedicamentos = useCallback(async () => {
        try {
            setLoading(true);
            const response = await fetch(`${apiUrl}/getMedicamentos`);
            const data = await response.json();
            setMedicamentos(Array.isArray(data) ? data : data.data || []);
        } catch (error) {
            console.error("error al obtener medicamentos", error);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        obtenerMedicamentos();
    }, [obtenerMedicamentos]);

    const eliminarMedicamento = async (id) => {
        await fetch(`${apiUrl}/deleteMedicamento/${id}`, { method: "DELETE" });
        setMedicamentos((prev) => prev.filter((m) => m.id !== id));
    };

    const crearMedicamento = async (nuevo) => {
        const response = await fetch(`${apiUrl}/addMedicamento`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(nuevo),
        });
        const creado = await response.json();
        if (creado && creado.id) {
            setMedicamentos((prev) => [...prev, creado]);
        } else {
            await obtenerMedicamentos();
        }
        return creado;
    };

    const actualizarMedicamento = async (id, datos) => {
        await fetch(`${apiUrl}/updateMedicamento/${id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(datos),
        });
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