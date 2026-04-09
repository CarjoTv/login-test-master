import { useState, useEffect, useCallback } from "react";

// Hook personalizado para hacer una petición GET a una URL.
// Este hook encapsula la lógica de carga, datos y error en un solo lugar.
export default function useFetch(url) {
    // data guarda la respuesta de la API cuando la petición se completa
    const [data, setData] = useState(null);

    // loading indica si la petición está en curso
    const [loading, setLoading] = useState(true);

    // error guarda el mensaje de error si ocurre un fallo en la petición
    const [error, setError] = useState(null);

    // useCallback memoriza la función fetchData y evita que se vuelva a crear
    // a menos que cambie la URL. Esto previene re-renderizados y re-fetchs innecesarios.
    const fetchData = useCallback(async () => {
        // Iniciamos la carga y reiniciamos el error
        setLoading(true);
        setError(null);

        // Obtenemos el token de autenticación del almacenamiento local
        const token = localStorage.getItem("token");

        try {
            // Hacemos la petición GET a la URL recibida como argumento
            const response = await fetch(url, {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`,
                },
            });

            // Si la respuesta no es correcta (status 4xx o 5xx), lanzamos un error
            if (!response.ok) {
                throw new Error(`Error: ${response.status} - No se pudo obtener la información`);
            }

            // Convertimos la respuesta a JSON
            const result = await response.json();

            // Guardamos los datos en el estado
            setData(result);
        } catch (err) {
            // Si ocurre cualquier error, lo guardamos en el estado error
            setError(err.message);
        } finally {
            // Siempre desactivamos el indicador de carga cuando termina la petición
            setLoading(false);
        }
    }, [url]);

    // useEffect ejecuta fetchData cuando el componente monta y cuando cambia la URL.
    useEffect(() => {
        fetchData();
    }, [fetchData]);

    // Retornamos un objeto con los datos, el estado de carga y el error.
    // El componente que use este hook puede leer estos valores.
    return { data, loading, error };
}