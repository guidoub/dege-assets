import { industrial, modulo } from './_industrial.js?v=5d7dc0b4e4';

export default industrial({
  id: 's02', codigo: 'S02', tipo: 'S', nombre: 'Rack de TV', cabecera: 'Rack de TV S02', sust: 'rack', art: 'el',
  tienda: 'https://dege.com.ar/productos/rack-de-tv-s02/', W: 1612, cols: [28, 650, 1272, 1584], mods: [0, 1], uTv: 650, medio: [1], lado: 'derecha',
  S: { ext: 3, comp: 2, fuera: 0, u0: 0, u1: 1295.3, e0: 1255.3, e1: 1612 },   // ext/comp: columnas de los estantes chicos; fuera: caños de 84; u0–u1: tabla de la tele; e0–e1: estantes chicos
  n: { base: 1, larga: 2, tapa: 3, mesa: 4, chico: 5, fondo: 6, lat: 7, puerta: 8, c33: 9, c15: 10, pata: 11, c84: 12, tv: 13, placa: 14, ext: 15 },
  piezas: [
    { k: 1, t: 'TABLAS CON 22 AGUJEROS ×2', w: 1612, n: 2, d2: 'Las 2 tablas con más agujeros: van abajo y arriba de los módulos.' },
    { k: 2, t: 'TABLA LARGA CON 9 AGUJEROS', w: 1612, n: 1, d2: 'La tabla que va arriba de la tele: tiene un agujero en el centro para su caño.' },
    { k: 3, t: 'TABLA LARGA CON 8 AGUJEROS', w: 1612, n: 1, d2: 'La tabla de arriba de todo.' },
    { k: 4, t: 'TABLA DE 130 CM', w: 1295.3, n: 1, d2: 'La tabla de 130 cm, con 7 agujeros: va debajo de la tele.' },
    { k: 5, t: 'ESTANTES CHICOS ×2', w: 356.7, n: 2, d2: 'Los 2 estantes chicos, para el costado derecho.' },
    ...modulo(6, 2),
    { k: 9, t: 'CAÑOS DE 33 CM ×26', l: 325, n: 26, d2: 'Los 26 caños de 33 cm.' },
    { k: 10, t: 'CAÑOS DE 15 CM ×8', l: 151, n: 8, d2: 'Los 8 caños de 15 cm.' },
    { k: 11, t: 'PATAS ×8', l: 60, n: 8, d2: 'Las 8 patas, de 6 cm.' },
    { k: 12, t: 'CAÑOS DE 84 CM ×2', l: 841, n: 2, d2: 'Los 2 caños largos y finos: van al costado de la tele.' },
    { k: 13, t: 'CAÑO DE LA TELE', l: 846, r: 14.5, n: 1, d2: 'El caño de la tele: es el más grueso y trae una chapa soldada.' },
    { k: 14, t: 'PLACA', w: 200, d: 200, n: 1, metal: 1, d2: 'La placa que sostiene la tele.' },
    { k: 15, t: 'EXTENSORES ×4', w: 190, d: 26, n: 4, metal: 1, d2: 'Los 4 extensores: solo se usan si la tele es más grande que la placa.' },
  ],
  tipOrden: 'Para distinguir las tablas largas, contá los agujeros: hay 2 con 22, una con 9 y una con 8.',
  medidas: '162 × 30 × 180', ancho: 162, alto: 180, llenar: .7,
  lado2: 'Dos módulos con puertas, estantes al costado y soporte para la tele. Seguí los pasos y girá el modelo para ver cada unión.',
  fin: 'La tele en su lugar, los estantes a mano y el resto detrás de las puertas.',
});
