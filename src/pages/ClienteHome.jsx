import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/SideBar';
import ProductCard from '../components/ProductCard';
import { useCart } from '../context/CardContext';

export default function ClienteHome() {
    const [productos, setProductos] = useState([]);
    const [ordenes, setOrdenes] = useState([]);
    const [seccionActiva, setSeccionActiva] = useState("productos");
    
    const { carrito, totalCarrito, vaciarCarrito } = useCart();
    const nombre = localStorage.getItem("username");
    const navigate = useNavigate();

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

    const finalizarCompra = async () => {
        const token = localStorage.getItem("token");
        const items = carrito.map(item => ({ product_id: item.id, quantity: item.cantidad }));
        const res = await fetch("https://api-funval-g6.onrender.com/orders/", {
            method: "POST",
            headers: { "Content-Type": "application/json", "Authorization": `Bearer ${token}` },
            body: JSON.stringify({ items })
        });
        if (res.ok) {
            alert("¡Compra exitosa!");
            vaciarCarrito();
            setSeccionActiva("ordenes");
        }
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
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {productos.map(p => <ProductCard key={p.id} prod={p} />)}
                    </div>
                )}

                {seccionActiva === "ordenes" && (
                    <div className="space-y-4">
                        <h2 className="text-2xl font-bold mb-6">Mis Pedidos</h2>
                        {ordenes.map(o => (
                            <div key={o.id} className="bg-slate-900 p-4 rounded-xl border border-slate-800 flex justify-between">
                                <span>Orden #{o.id} - {o.status}</span>
                                <span className="font-bold">${o.total}</span>
                            </div>
                        ))}
                    </div>
                )}

                {seccionActiva === "carrito" && (
                    <div className="max-w-xl mx-auto bg-slate-900 p-8 rounded-3xl border border-slate-800">
                        <h2 className="text-2xl font-bold mb-6">Tu Carrito</h2>
                        {carrito.map(item => (
                            <div key={item.id} className="flex justify-between py-2 border-b border-slate-800">
                                <span>{item.name} (x{item.cantidad})</span>
                                <span>${(item.price * item.cantidad).toFixed(2)}</span>
                            </div>
                        ))}
                        <div className="mt-6 flex justify-between text-xl font-bold">
                            <span>Total:</span>
                            <span>${totalCarrito.toFixed(2)}</span>
                        </div>
                        <button onClick={finalizarCompra} className="w-full bg-green-600 py-3 rounded-xl mt-6 font-bold">Pagar Ahora</button>
                    </div>
                )}
            </main>
        </div>
    );
}