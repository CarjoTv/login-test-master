import React from 'react';

export default function CarritoView({
    carrito,
    totalCarrito,
    cargando,
    error,
    limpiarError,
    onFinalizarCompra
}) {
    return (
        <div className="max-w-xl mx-auto bg-slate-900 p-8 rounded-3xl border border-slate-800">
            <h2 className="text-2xl font-bold mb-6">Tu Carrito</h2>

            {/* Mostrar errores */}
            {error && (
                <div className="mb-4 p-3 bg-red-500/10 border border-red-500/30 text-red-400 rounded-lg text-sm">
                    ⚠️ {error}
                    <button
                        onClick={limpiarError}
                        className="ml-2 text-red-300 hover:text-red-200 text-xs underline"
                    >
                        ×
                    </button>
                </div>
            )}

            {carrito.length === 0 ? (
                <p className="text-slate-400 text-center py-8">Tu carrito está vacío</p>
            ) : (
                <>
                    {carrito.map(item => {
                        const precioValido = Number(item.price) || 0;
                        const cantidad = item.cantidad || 1;
                        return (
                            <div key={item.id} className="flex justify-between py-2 border-b border-slate-800">
                                <span>{item.name} (x{cantidad})</span>
                                <span>${(precioValido * cantidad).toFixed(2)}</span>
                            </div>
                        );
                    })}
                    <div className="mt-6 flex justify-between text-xl font-bold">
                        <span>Total:</span>
                        <span>${totalCarrito.toFixed(2)}</span>
                    </div>

                    {/* Botón con estado de carga */}
                    <button
                        onClick={onFinalizarCompra}
                        disabled={cargando}
                        className={`w-full py-3 rounded-xl mt-6 font-bold transition-all ${
                            cargando
                                ? 'bg-gray-600 cursor-not-allowed opacity-70'
                                : 'bg-green-600 hover:bg-green-700 cursor-pointer'
                        }`}
                    >
                        {cargando ? "Procesando compra..." : "Pagar Ahora"}
                    </button>
                </>
            )}
        </div>
    );
}