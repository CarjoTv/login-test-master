import { createContext, useState, useContext } from 'react';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
    // Estado global del carrito: aquí guardamos todos los productos añadidos
    const [carrito, setCarrito] = useState([]);

    const agregarAlCarrito = (producto) => {
        const productoExistente = carrito.find(item => item.id === producto.id);
        
        if (productoExistente) {
            // Si el producto ya existe, aumentar su cantidad en 1
            setCarrito(carrito.map(item =>
                item.id === producto.id
                    ? { ...item, cantidad: (item.cantidad || 1) + 1 }
                    : item
            ));
        } else {
            // Si es un producto nuevo, lo agregamos con cantidad 1
            setCarrito([...carrito, { ...producto, cantidad: 1 }]);
        }
    };

    // Vacía completamente el carrito
    const vaciarCarrito = () => setCarrito([]);

    // Calcula el total del carrito teniendo en cuenta la cantidad de cada producto
    const totalCarrito = carrito.reduce((acc, item) => {
        const precio = Number(item.price) || 0; // Asegura que el precio sea numérico
        const cantidad = item.cantidad || 1;
        return acc + (precio * cantidad);
    }, 0);

    return (
        <CartContext.Provider value={{ carrito, agregarAlCarrito, vaciarCarrito, totalCarrito }}>
            {children}
        </CartContext.Provider>
    );
};

// Hook personalizado para consumir el contexto de carrito
export const useCart = () => useContext(CartContext);