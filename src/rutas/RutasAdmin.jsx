import { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import CargandoPagina from '../componentes/comun/CargandoPagina';

const IniciarSesion = lazy(() => import('../paginas/admin/IniciarSesion'));
const PanelPrincipal = lazy(() => import('../paginas/admin/PanelPrincipal'));

function RutasAdmin() {
  return (
    <Routes>
      <Route
        index
        element={
          <Suspense fallback={<CargandoPagina />}>
            <IniciarSesion />
          </Suspense>
        }
      />
      <Route
        path="panel"
        element={
          <Suspense fallback={<CargandoPagina />}>
            <PanelPrincipal />
          </Suspense>
        }
      />
      {/* Adriancho: agregar aquí productos, marcas, categorías, usuarios, y envolver estas rutas con RutaPrivada cuando exista el login reall */}
    </Routes>
  );
}

export default RutasAdmin;