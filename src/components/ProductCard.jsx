import React from 'react';
import { useCart } from '../context/CardContext';

export default function ProductCard({ prod }) {
    // Obtiene la función de agregar producto desde el contexto global
    const { agregarAlCarrito } = useCart();
    
    // Garantiza que el precio se maneje como número
    const precioValido = Number(prod.price) || 0;

    return (
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl hover:border-slate-600 transition-all">
            {/* Imagen del producto: si existe image_url la muestra, si no entonces muestra un icono */}
            <div className="relative overflow-hidden rounded-xl mb-4 h-44 bg-slate-800">
                {prod.image_url ? (
                    <img
                        src={prod.image_url}
                        alt={prod.name}
                        className="w-full h-full object-cover"
                    />
                ) : (
                    <div className="h-full w-full flex items-center justify-center text-3xl text-slate-400">
                        📦
                    </div>
                )}
            </div>
            <h3 className="font-bold text-lg text-white">{prod.name}</h3>
            <p className="text-slate-500 text-sm mb-4 line-clamp-2">{prod.description}</p>
            <div className="flex justify-between items-center">
                <span className="text-2xl font-black">${precioValido.toFixed(2)}</span>
                <button 
                    onClick={() => agregarAlCarrito(prod)}
                    className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-lg text-xs font-bold"
                >
                    + Agregar
                </button>
            </div>
        </div>
    );
}