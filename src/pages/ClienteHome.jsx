import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/SideBar';
import { useCart } from '../context/CardContext';
import usePostOrder from '../hooks/usePostOrder';
import ProductosView from '../components/views/ProductosView';
import OrdenesView from '../components/views/OrdenesView';
import CarritoView from '../components/views/CarritoView';

export default function ClienteHome() {
    // Estados locales de la página de cliente
    const [productos, setProductos] = useState([]);
    const [ordenes, setOrdenes] = useState([]);
    const [seccionActiva, setSeccionActiva] = useState("productos");
    
    // Información del carrito compartida por el contexto global
    const { carrito, totalCarrito, vaciarCarrito } = useCart();
    const { postOrder, cargando, error, limpiarError } = usePostOrder();
    const nombre = localStorage.getItem("username");
    const navigate = useNavigate();

    // Efecto que carga productos y órdenes al montar el componente
    useEffect(() => {
        const token = localStorage.getItem("token");
        const fetchAll = async () => {
            const [pRes, oRes] = await Promise.all([
                fetch("https://api-funval-g6.onrender.com/products/", { headers: { "Authorization": `Bearer ${token}` } }),
                fetch("https://api-funval-g6.onrender.com/orders/", { headers: { "Authorization": `Bearer ${token}` } })
            ]);
            const pData = await pRes.json();
            const oData = await oRes.json();
            if (Array.isArray(pData)) setProductos(pData);
            if (Array.isArray(oData)) setOrdenes(oData);
        };
        fetchAll();
    }, []);

    // Función que se encarga de enviar la orden al backend
    const finalizarCompra = async () => {
        const items = carrito.map(item => ({
            product_id: item.id,
            quantity: item.cantidad || 1
        }));

        const onSuccess = async (data) => {
            // Si la orden se grabó bien, vaciamos el carrito
            vaciarCarrito();

            // Recargamos las órdenes para mostrar la orden reciente
            const tokenRefresh = localStorage.getItem("token");
            const ordersRes = await fetch("https://api-funval-g6.onrender.com/orders/", {
                headers: { "Authorization": `Bearer ${tokenRefresh}` }
            });
            const ordersData = await ordersRes.json();
            if (Array.isArray(ordersData)) setOrdenes(ordersData);

            // Cambiamos a la sección de órdenes
            setSeccionActiva("ordenes");
        };

        await postOrder(items, totalCarrito, onSuccess);
    };

    return (
        <div className='flex min-h-screen bg-slate-950 text-white'>
            <Sidebar 
                seccionActiva={seccionActiva} 
                setSeccionActiva={setSeccionActiva} 
                nombre={nombre} 
                salir={() => { localStorage.clear(); navigate("/Login"); }} 
            />

            <main className="flex-1 p-8 overflow-y-auto">
                {seccionActiva === "productos" && (
                    <ProductosView productos={productos} />
                )}

                {seccionActiva === "ordenes" && (
                    <OrdenesView ordenes={ordenes} />
                )}

                {seccionActiva === "carrito" && (
                    <CarritoView
                        carrito={carrito}
                        totalCarrito={totalCarrito}
                        cargando={cargando}
                        error={error}
                        limpiarError={limpiarError}
                        onFinalizarCompra={finalizarCompra}
                    />
                )}
            </main>
        </div>
    );
}