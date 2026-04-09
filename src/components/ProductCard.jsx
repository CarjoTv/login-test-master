import React from 'react';
import { useCart } from '../context/CardContext';

export default function ProductCard({ prod }) {
    const { agregarAlCarrito } = useCart();

    return (
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl hover:border-slate-600 transition-all">
            <div className="h-32 bg-slate-800 rounded-xl mb-4 flex items-center justify-center text-3xl">📦</div>
            <h3 className="font-bold text-lg text-white">{prod.name}</h3>
            <p className="text-slate-500 text-sm mb-4 line-clamp-2">{prod.description}</p>
            <div className="flex justify-between items-center">
                <span className="text-2xl font-black">${Number(prod.price).toFixed(2)}</span>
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