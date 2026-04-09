import React from 'react';
import { useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom'
import Login from './pages/Login'
import Home from './pages/Home'
import ClienteHome from './pages/ClienteHome'
import { CartProvider } from './context/CardContext';

export default function App() {
  // Componente principal que define las rutas y el proveedor global de carrito

  function PrivateRouteCliente({ children }) {
    const token = localStorage.getItem("token")
    const rol = localStorage.getItem("user_rol")

    // Si no hay token, fuerza al usuario a ir a la pantalla de login
    if (!token) {
      return <Navigate to="/Login"></Navigate>
    }

    // Si el rol es admin no puede ver la ruta de cliente
    return rol === "admin" ? <Navigate to="/"></Navigate> : children
  }

  function PrivateRouteAdministrador({ children }) {
    const token = localStorage.getItem("token")
    const rol = localStorage.getItem("user_rol")

    if (!token) {
      return <Navigate to="/Login"></Navigate>
    }

    // Si el rol es cliente no puede ver la ruta de administrador
    return rol === "cliente" ? <Navigate to="/cliente"></Navigate> : children
  }

  return (
    <>
      {/* CartProvider envuelve toda la aplicación para compartir estado de carrito */}
      <CartProvider>
        <Routes>
          <Route path='/' element={<PrivateRouteAdministrador><Home /></PrivateRouteAdministrador>}></Route>
          <Route path='/cliente' element={<PrivateRouteCliente><ClienteHome /></PrivateRouteCliente>}></Route>
          <Route path='/Login' element={<Login />}></Route>
        </Routes>
      </CartProvider>
    </>
  )
}
