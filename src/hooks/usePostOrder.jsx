import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function usePostOrder() {
    // Estado local del hook: carga y mensaje de error
    const [cargando, setCargando] = useState(false);
    const [error, setError] = useState("");
    const navigate = useNavigate();

    const postOrder = async (items, totalCarrito, onSuccess) => {
        // Validación: no se puede enviar una orden sin artículos
        if (!items || items.length === 0) {
            setError("No hay items para procesar");
            return false;
        }

        // Confirmación del usuario con el total calculado
        if (!window.confirm(`¿Confirmas tu compra por $${totalCarrito.toFixed(2)}?`)) {
            return false;
        }

        setCargando(true);
        setError("");

        try {
            const token = localStorage.getItem("token");

            // Si no hay token, la sesión ya no es válida
            if (!token) {
                setError("Sesión expirada. Por favor, inicia sesión nuevamente.");
                navigate("/Login");
                return false;
            }

            console.log("Enviando pedido:", { items, total: totalCarrito });

            // Petición POST al backend para crear la orden
            const res = await fetch("https://api-funval-g6.onrender.com/orders/", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`
                },
                body: JSON.stringify({ items })
            });

            const data = await res.json();

            // Si el servidor responde con error, lanzamos excepción
            if (!res.ok) {
                throw new Error(data.detail || `Error ${res.status}: No se pudo procesar la compra`);
            }

            // Compra correcta
            console.log("Compra exitosa:", data);
            alert("¡Compra exitosa! Tu orden ha sido procesada.");

            // Ejecutar callback si el componente quiere realizar acciones adicionales
            if (onSuccess && typeof onSuccess === 'function') {
                onSuccess(data);
            }

            return true;
        } catch (err) {
            console.error("Error en la compra:", err);
            setError(err.message || "Error al procesar la compra. Intenta nuevamente.");
            return false;
        } finally {
            setCargando(false);
        }
    };

    return {
        postOrder,
        cargando,
        error,
        limpiarError: () => setError("")
    };
}