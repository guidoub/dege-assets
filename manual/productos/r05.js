import { industrial, modulo } from './_industrial.js?v=5d7dc0b4e4';

export default industrial({
  id: 'r05', codigo: 'R05', tipo: 'R05', nombre: 'Rack de TV', cabecera: 'Rack de TV R05', sust: 'rack', art: 'el',
  tienda: 'https://dege.com.ar/productos/rack-de-tv-r05/', W: 1923, cols: [28, 650, 1273, 1895], mods: [0, 1, 2], uTv: 961.5, medio: [1, 2], inn: 198,
  n: { base: 1, mesa: 2, larga: 2, tapa: 3, chico: 4, fondo: 5, lat: 6, puerta: 7, c33: 8, c15: 9, pata: 10, tv: 11, placa: 12, ext: 13 },
  piezas: [
    { k: 1, t: 'TABLAS CON 29 AGUJEROS ×2', w: 1923, n: 2, d2: 'Las 2 tablas con más agujeros: van abajo y arriba de los módulos.' },
    { k: 2, t: 'TABLAS CON 13 AGUJEROS ×2', w: 1923, n: 2, d2: 'Las 2 tablas con 13 agujeros: van debajo y arriba de la tele.' },
    { k: 3, t: 'TABLA CON 8 AGUJEROS', w: 1923, n: 1, d2: 'La tabla de arriba de todo.' },
    { k: 4, t: 'ESTANTES CHICOS ×4', w: 230, n: 4, d2: 'Los 4 estantes chicos: 2 para cada costado.' },
    ...modulo(5, 3),
    { k: 8, t: 'CAÑOS DE 33 CM ×40', l: 325, n: 40, d2: 'Los 40 caños de 33 cm.' },
    { k: 9, t: 'CAÑOS DE 15 CM ×8', l: 151, n: 8, d2: 'Los 8 caños de 15 cm.' },
    { k: 10, t: 'PATAS ×8', l: 60, n: 8, d2: 'Las 8 patas, de 6 cm.' },
    { k: 11, t: 'CAÑO DE LA TELE', l: 1016, r: 14.5, n: 1, d2: 'El caño de la tele: es el más grueso y trae una chapa soldada.' },
    { k: 12, t: 'PLACA', w: 200, d: 200, n: 1, metal: 1, d2: 'La placa que sostiene la tele.' },
    { k: 13, t: 'EXTENSORES ×4', w: 190, d: 26, n: 4, metal: 1, d2: 'Los 4 extensores: solo se usan si la tele es más grande que la placa.' },
  ],
  tipOrden: 'Para distinguir las tablas largas, contá los agujeros: hay 2 con 29, 2 con 13 y una con 8.',
  medidas: '192 × 30 × 198', ancho: 192, alto: 198, llenar: .72,
  lado2: 'Tres módulos con puertas, estantes a los dos costados y soporte para la tele. Seguí los pasos y girá el modelo para ver cada unión.',
  fin: 'La tele en el centro, los estantes a los costados y el resto detrás de las puertas.',
});
