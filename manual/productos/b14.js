import { industrial, modulo } from './_industrial.js?v=5d7dc0b4e4';

export default industrial({
  id: 'b14', codigo: 'B14', tipo: 'biblioteca', nombre: 'Biblioteca', cabecera: 'Biblioteca B14', sust: 'biblioteca', art: 'la',
  tienda: 'https://dege.com.ar/productos/biblioteca-b14/', W: 667.7, cols: [28, 639.7], mods: [0],
  n: { base: 1, tapa: 2, c33: 3, pata: 4, fondo: 5, lat: 6, puerta: 7 },
  piezas: [
    { k: 1, t: 'TABLAS CON 11 AGUJEROS ×2', w: 667.7, n: 2, d2: 'Las 2 tablas con más agujeros: van abajo, una sobre las patas y otra sobre el módulo.' },
    { k: 2, t: 'TABLAS CON 4 AGUJEROS ×4', w: 667.7, n: 4, d2: 'Las 4 tablas con 4 agujeros: 3 estantes y la de arriba de todo.' },
    ...modulo(5, 1),
    { k: 3, t: 'CAÑOS DE 33 CM ×20', l: 325, n: 20, d2: 'Los 20 caños de 33 cm, todos iguales.' },
    { k: 4, t: 'PATAS ×4', l: 60, n: 4, d2: 'Las 4 patas, de 6 cm.' },
  ],
  tipOrden: 'Para distinguir las tablas, contá los agujeros: hay 2 con 11 y 4 con 4.',
  medidas: '67 × 30 × 180', ancho: 67, alto: 180, llenar: 0.78,
  lado2: 'Cinco niveles de caño y tablas, con un módulo con puertas abajo. Seguí los pasos y girá el modelo para ver cada unión.',
  fin: 'Libros y objetos a la vista; lo que no querés ver, detrás de las puertas.',
});
