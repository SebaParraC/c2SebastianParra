import React, { useEffect, useState } from 'react';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { Dropdown } from 'primereact/dropdown';
import { EntradasService } from '../services/entradasService';

export default function EntradasCompradas() {
  const [entradas, setEntradas] = useState([]);
  const [peliculaFiltro, setPeliculaFiltro] = useState(null);
  const peliculas = ['Wifi Ralph', 'Dragon Ball Super Broly', 'Cascanueces', 'El Grinch'];

  useEffect(() => {
    setEntradas(EntradasService.obtenerEntradas());
  }, []);

  const filtradas = peliculaFiltro
    ? entradas.filter((e) => e.pelicula === peliculaFiltro)
    : entradas;

  const valorTemplate = (rowData) => rowData.cantidad * 5000;

  return (
    <div className="p-4">
      <h2>Entradas Compradas</h2>
      <Dropdown
        value={peliculaFiltro}
        options={peliculas}
        onChange={(e) => setPeliculaFiltro(e.value)}
        placeholder="Filtrar por película"
        className="mb-3"
      />

      <DataTable value={filtradas}>
        <Column field="dia" header="Día" />
        <Column field="pelicula" header="Película" />
        <Column field="cantidad" header="Cantidad" />
        <Column header="Valor a Pagar" body={valorTemplate} />
      </DataTable>
    </div>
  );
}
