import { industrial, modulo } from './_industrial.js?v=5d7dc0b4e4';

export default industrial({
  id: 'b02', codigo: 'B02', tipo: 'biblioteca', nombre: 'Biblioteca', cabecera: 'Biblioteca B02', sust: 'biblioteca', art: 'la',
  tienda: 'https://dege.com.ar/productos/biblioteca-b02/', W: 1295.3, cols: [28, 650, 1267.3], mods: [0, 1],
  n: { base: 1, tapa: 2, c33: 3, pata: 4, fondo: 5, lat: 6, puerta: 7 },
  piezas: [
    { k: 1, t: 'TABLAS CON 20 AGUJEROS ×2', w: 1295.3, n: 2, d2: 'Las 2 tablas con más agujeros: van abajo, una sobre las patas y otra sobre los módulos.' },
    { k: 2, t: 'TABLAS CON 6 AGUJEROS ×4', w: 1295.3, n: 4, d2: 'Las 4 tablas con 6 agujeros: 3 estantes y la de arriba de todo.' },
    ...modulo(5, 2),
    { k: 3, t: 'CAÑOS DE 33 CM ×30', l: 325, n: 30, d2: 'Los 30 caños de 33 cm, todos iguales.' },
    { k: 4, t: 'PATAS ×6', l: 60, n: 6, d2: 'Las 6 patas, de 6 cm.' },
  ],
  tipOrden: 'Para distinguir las tablas, contá los agujeros: hay 2 con 20 y 4 con 6.',
  medidas: '130 × 30 × 180', ancho: 130, alto: 180, llenar: 0.74,
  lado2: 'Cinco niveles de caño y tablas, con dos módulos con puertas abajo. Seguí los pasos y girá el modelo para ver cada unión.',
  fin: 'Libros y objetos a la vista; lo que no querés ver, detrás de las puertas.',
});
