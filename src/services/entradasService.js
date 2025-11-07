export const EntradasService = {
  obtenerEntradas: () => {
    const data = localStorage.getItem('entradas');
    return data ? JSON.parse(data) : [];
  },

  guardarEntrada: (entrada) => {
    const entradas = EntradasService.obtenerEntradas();
    entradas.push(entrada);
    localStorage.setItem('entradas', JSON.stringify(entradas));
  }
};
