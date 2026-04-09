import React, { createContext, useState, useContext } from 'react';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
    const [carrito, setCarrito] = useState([]);

    const agregarAlCarrito = (producto) => {
        setCarrito([...carrito, producto]);
    };

    const vaciarCarrito = () => setCarrito([]);

    const totalCarrito = carrito.reduce((acc, item) => acc + Number(item.price), 0);

    return (
        <CartContext.Provider value={{ carrito, agregarAlCarrito, vaciarCarrito, totalCarrito }}>
            {children}
        </CartContext.Provider>
    );
};

// Hook personalizado para usar el contexto fácilmente
export const useCart = () => useContext(CartContext);