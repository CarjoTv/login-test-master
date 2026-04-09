import React from 'react';
import { useCart } from '../context/CardContext';

export default function Sidebar({ seccionActiva, setSeccionActiva, salir, nombre }) {
    // Obtiene el carrito para mostrar un badge con el número de productos
    const { carrito } = useCart();

    const menuItems = [
        { id: 'productos', label: 'Productos', icon: '🛍️' },
        { id: 'ordenes', label: 'Mis Órdenes', icon: '📜' },
        { id: 'carrito', label: 'Carrito', icon: '🛒', badge: carrito.length }
    ];

    return (
        <aside className="w-64 bg-slate-900 border-r border-slate-800 flex flex-col">
            <div className="p-6 border-b border-slate-800">
                <h1 className="text-xl font-bold text-blue-500">Funval Store</h1>
            </div>
            <nav className="flex-1 p-4 space-y-2">
                {/* Renderiza los botones de navegación del menú */}
                {menuItems.map(item => (
                    <button
                        key={item.id}
                        onClick={() => setSeccionActiva(item.id)}
                        className={`w-full flex items-center justify-between px-4 py-3 rounded-xl transition-all ${
                            seccionActiva === item.id ? 'bg-blue-600 text-white' : 'text-slate-400 hover:bg-slate-800'
                        }`}
                    >
                        <span>{item.icon} {item.label}</span>
                        {item.badge > 0 && <span className="bg-red-500 text-[10px] px-2 py-0.5 rounded-full">{item.badge}</span>}
                    </button>
                ))}
            </nav>
            <div className="p-4 border-t border-slate-800">
                <p className="text-xs text-slate-500 mb-4 px-4">Hola, {nombre}</p>
                <button onClick={salir} className="w-full bg-red-500/10 text-red-500 py-2 rounded-lg text-sm border border-red-500/20">
                    Cerrar Sesión
                </button>
            </div>
        </aside>
    );
}