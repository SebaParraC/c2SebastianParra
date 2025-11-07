import React, { useState, useRef } from 'react';
import { Dropdown } from 'primereact/dropdown';
import { SelectButton } from 'primereact/selectbutton';
import { InputNumber } from 'primereact/inputnumber';
import { InputText } from 'primereact/inputtext';
import { ListBox } from 'primereact/listbox';
import { Button } from 'primereact/button';
import { Toast } from 'primereact/toast';
import { Messages } from 'primereact/messages';
import { EntradasService } from '../services/entradasService';

export default function ComprarEntrada() {
  const toast = useRef(null);
  const msgs = useRef(null);

  const [entrada, setEntrada] = useState({
    dia: null,
    pago: null,
    cantidad: 0,
    ciudad: '',
    pelicula: null
  });

  const dias = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes'];
  const tiposPago = ['Efectivo', 'Tarjeta'];
  const peliculas = ['Wifi Ralph', 'Dragon Ball Super Broly', 'Cascanueces', 'El Grinch'];

  const validar = () => {
    msgs.current.clear();
    let errores = [];

    if (!entrada.dia) errores.push('Debe seleccionar un día.');
    if (!entrada.pago) errores.push('Debe seleccionar tipo de pago.');
    if (!entrada.pelicula) errores.push('Debe seleccionar una película.');
    if (entrada.cantidad <= 0) errores.push('La cantidad debe ser mayor a 0.');
    if (!entrada.ciudad.trim()) errores.push('Debe ingresar la ciudad.');

    if (errores.length) {
      errores.forEach(err => msgs.current.show({ severity: 'error', summary: err }));
      return false;
    }
    return true;
  };

  const comprar = () => {
    if (!validar()) return;

    EntradasService.guardarEntrada(entrada);
    toast.current.show({ severity: 'success', summary: 'Compra realizada', detail: 'Entrada registrada correctamente' });

    setEntrada({ dia: null, pago: null, cantidad: 0, ciudad: '', pelicula: null });
  };

  return (
    <div className="p-4">
      <h2>Comprar Entrada</h2>
      <Toast ref={toast} />
      <Messages ref={msgs} />

      <div className="p-fluid">
        <div className="field">
          <label>Día</label>
          <Dropdown value={entrada.dia} options={dias} onChange={(e) => setEntrada({ ...entrada, dia: e.value })} placeholder="Selecciona un día" />
        </div>

        <div className="field">
          <label>Tipo de Pago</label>
          <SelectButton value={entrada.pago} options={tiposPago} onChange={(e) => setEntrada({ ...entrada, pago: e.value })} />
        </div>

        <div className="field">
          <label>Cantidad</label>
          <InputNumber value={entrada.cantidad} onValueChange={(e) => setEntrada({ ...entrada, cantidad: e.value })} min={1} />
        </div>

        <div className="field">
          <label>Ciudad</label>
          <InputText value={entrada.ciudad} onChange={(e) => setEntrada({ ...entrada, ciudad: e.target.value })} />
        </div>

        <div className="field">
          <label>Película</label>
          <ListBox value={entrada.pelicula} options={peliculas} onChange={(e) => setEntrada({ ...entrada, pelicula: e.value })} />
        </div>

        <Button label="Comprar" icon="pi pi-check" className='boton-rojo mr-2' onClick={comprar} />
      </div>
    </div>
  );
}
