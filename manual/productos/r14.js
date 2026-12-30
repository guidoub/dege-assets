import { industrial, modulo } from './_industrial.js?v=5d7dc0b4e4';

export default industrial({
  id: 'r14', codigo: 'R14', tipo: 'rack', nombre: 'Rack de TV', cabecera: 'Rack de TV R14', sust: 'rack', art: 'el',
  tienda: 'https://dege.com.ar/productos/rack-de-tv-r14/', W: 1295.3, cols: [28, 650, 1267.3], mods: [0, 1],
  n: { base: 1, tapa: 2, c33: 3, c15: 4, pata: 5, fondo: 6, lat: 7, puerta: 8 },
  piezas: [
    { k: 1, t: 'TABLAS CON 20 AGUJEROS ×2', w: 1295.3, n: 2, d2: 'Las 2 tablas con más agujeros: van abajo y arriba de los módulos.' },
    { k: 2, t: 'TABLA CON 6 AGUJEROS', w: 1295.3, n: 1, d2: 'La tabla de arriba, donde apoya la tele.' },
    ...modulo(6, 2),
    { k: 3, t: 'CAÑOS DE 33 CM ×6', l: 325, n: 6, d2: 'Los 6 caños de 33 cm: van alrededor de los módulos.' },
    { k: 4, t: 'CAÑOS DE 15 CM ×6', l: 151, n: 6, d2: 'Los 6 caños de 15 cm: sostienen la tabla de arriba.' },
    { k: 5, t: 'PATAS ×6', l: 60, n: 6, d2: 'Las 6 patas, de 6 cm.' },
  ],
  tipOrden: 'Para distinguir las tablas, contá los agujeros: hay 2 con 20 y una con 6.',
  medidas: '130 × 30 × 60', ancho: 130, alto: 60, llenar: .66,
  lado2: 'Dos módulos con puertas y un hueco de 15 cm para el decodificador y la consola. Seguí los pasos y girá el modelo para ver cada unión.',
  fin: 'La tele arriba, el decodificador en el hueco y todo lo demás detrás de las puertas.',
});
