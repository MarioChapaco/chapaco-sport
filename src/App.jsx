import { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

// Rutas Layout
import RutasCliente from './rutas/RutasCliente';
import RutasAdmin from './rutas/RutasAdmin';
import RutaPrivada from './rutas/RutaPrivada';

// PANTALLAS CLIENTES
const Inicio = lazy(() => import('./paginas/cliente/Inicio'));
const Catalogo = lazy(() => import('./paginas/cliente/Catalogo'));

// PANTALAS QUE CORRESPONDEN A ADMINNNN ADRIII!!
const IniciarSesion = lazy(() => import('./paginas/admin/IniciarSesion'));
const PanelPrincipal = lazy(() => import('./paginas/admin/PanelPrincipal'));




const Cargando = () => (
  <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', color: '#fff' }}>
    <p>Cargando Chapaco Sport...</p>
  </div>
);

function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<Cargando />}>
        <Routes>
          {/* CLIENTEEE */}
          <Route path="/" element={<RutasCliente />}>
            <Route index element={<Inicio />} />
            <Route path="catalogo" element={<Catalogo />} />
          </Route>

          {/* ADMINNNN*/}
          <Route path="/admin/login" element={<IniciarSesion />} />
          <Route path="/admin" element={<RutaPrivada />}>
            <Route element={<RutasAdmin />}>
              <Route index element={<Navigate to="panel" replace />} />
              <Route path="panel" element={<PanelPrincipal />} />
            </Route>
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

export default App;