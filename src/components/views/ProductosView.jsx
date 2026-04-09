import React from 'react';
import ProductCard from '../ProductCard';

export default function ProductosView({ productos }) {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {productos.map(p => (
                <ProductCard key={p.id} prod={p} />
            ))}
        </div>
    );
}