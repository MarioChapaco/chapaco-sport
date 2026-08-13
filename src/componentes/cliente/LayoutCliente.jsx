import { Outlet } from 'react-router-dom';
import BarraAnuncios from './BarraAnuncios';
import Cabecera from './Cabecera';
import PieDePagina from './PieDePagina';

function LayoutCliente() {
  return (
    <>
      <BarraAnuncios />
      <Cabecera />
      <main className="contenidoPrincipal">
        <Outlet />
      </main>
      <PieDePagina />
    </>
  );
}

export default LayoutCliente;