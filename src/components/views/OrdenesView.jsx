import React from 'react';

export default function OrdenesView({ ordenes }) {
    return (
        <div className="space-y-4">
            <h2 className="text-2xl font-bold mb-6">Mis Pedidos</h2>
            {ordenes.length === 0 ? (
                <p className="text-slate-400 text-center py-8">No tienes pedidos aún</p>
            ) : (
                ordenes.map(o => (
                    <div key={o.id} className="bg-slate-900 p-4 rounded-xl border border-slate-800 flex justify-between items-center">
                        <div>
                            <span className="font-semibold">Orden #{o.id}</span>
                            <span className={`ml-3 px-2 py-1 rounded-full text-xs font-medium ${
                                o.status === 'completed' ? 'bg-green-500/20 text-green-400' :
                                o.status === 'pending' ? 'bg-yellow-500/20 text-yellow-400' :
                                'bg-blue-500/20 text-blue-400'
                            }`}>
                                {o.status}
                            </span>
                        </div>
                        <span className="font-bold text-lg">${o.total}</span>
                    </div>
                ))
            )}
        </div>
    );
}