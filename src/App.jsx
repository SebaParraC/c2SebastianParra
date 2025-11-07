import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import ToolbarHeader from './components/ToolbarHeader';
import ComprarEntrada from './components/ComprarEntrada';
import EntradasCompradas from './components/EntradasCompradas';
import { Button } from 'primereact/button';


export default function App() {
  return (
    <BrowserRouter>
      <ToolbarHeader />
      <div className="p-3">
        <Link to="/comprar">
          <Button label="Comprar Entrada" className="boton-rojo mr-2"/>
        </Link>
        <Link to="/entradas">
          <Button label="Ver Entradas" className='boton-rojo mr2' />
        </Link>
      </div>

      <Routes>
        <Route path="/comprar" element={<ComprarEntrada />} />
        <Route path="/entradas" element={<EntradasCompradas />} />
      </Routes>
    </BrowserRouter>
  );
}