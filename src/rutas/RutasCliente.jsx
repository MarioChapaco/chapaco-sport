import { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import LayoutCliente from '../componentes/cliente/LayoutCliente';
import CargandoPagina from '../componentes/comun/CargandoPagina';

const Inicio = lazy(() => import('../paginas/cliente/Inicio'));
const Catalogo = lazy(() => import('../paginas/cliente/Catalogo'));
const DetalleProducto = lazy(() => import('../paginas/cliente/DetalleProducto'));
const MiCarrito = lazy(() => import('../paginas/cliente/MiCarrito'));

function RutasCliente() {
  return (
    <Routes>
      <Route element={<LayoutCliente />}>
        <Route
          index
          element={
            <Suspense fallback={<CargandoPagina />}>
              <Inicio />
            </Suspense>
          }
        />
        <Route
          path="catalogo"
          element={
            <Suspense fallback={<CargandoPagina />}>
              <Catalogo />
            </Suspense>
          }
        />
        <Route
          path="producto/:idProducto"
          element={
            <Suspense fallback={<CargandoPagina />}>
              <DetalleProducto />
            </Suspense>
          }
        />
        <Route
          path="carrito"
          element={
            <Suspense fallback={<CargandoPagina />}>
              <MiCarrito />
            </Suspense>
          }
        />
      </Route>
    </Routes>
  );
}

export default RutasCliente;