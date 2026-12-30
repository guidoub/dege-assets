import { manta, mover, herrajes, paso as P_, textos, marca, MATS, cil } from './_estimado.js?v=a878e7cd8f';
import { COLOR, ALTO, sillon, chapitas, chapaSuelta, pataSuelta, pasosSillon } from './_exterior.js?v=a878e7cd8f';

const NA = 7, paso = P_(NA, { yaw: -28, pitch: 20 }), M = () => manta(1060, 1000);
const ordenPiezas = () => [
  manta(1900, 1500),
  ...chapaSuelta('pz.1', 560, 330, 2), { id: 'rotulo.1', tipo: 'texto', txt: '1 · CHAPAS ×2', pos: [560, 600, .3], alto: 46 },
  ...pataSuelta('pz.2', '2', -820, 310), { id: 'rotulo.2', tipo: 'texto', txt: '2 · PATA A', pos: [-440, 420, .3], alto: 46 },
  ...pataSuelta('pz.3', '3', -820, -390), { id: 'rotulo.3', tipo: 'texto', txt: '3 · PATA B', pos: [-440, -280, .3], alto: 46 },
  ...[0, 1, 2, 3].map((i) => cil('pz.4.' + i, [380 + i * 90, -330, 0], 2, 28, 'zinc')), { id: 'rotulo.4', tipo: 'texto', txt: '4 · CHAPITAS ×4', pos: [515, -230, .3], alto: 40 },
];
export default {
  id: 'ch50', version: 1, pasosManual: NA,
  marca: marca('https://dege.com.ar/productos/sillon-de-exterior/', ['#7e1f2a', '#77773F', '#ffffff', '#e9e4d6']),
  materiales: MATS(COLOR),
  inventario: [{ id: 'A', n: 4, label: 'A · Regatones' }, { id: 'B', n: 1, label: 'B · Tornillo largo' }, { id: 'C', n: 1, label: 'C · Tuerca' }, { id: 'D', n: 8, label: 'D · Tornillos' }, { id: 'E', n: 8, label: 'E · Tuercas' }, { id: 'F', n: 4, label: 'F · Tornillos Allen' }],
  textos: textos({
    nombre: 'Sillón de exterior', codigo: 'CH50', cabecera: 'Sillón de exterior CH50', sust: 'sillón', art: 'el',
    ladoCuerpo: 'Dos patas que se cruzan en X y dos chapas que forman el asiento y el respaldo. Seguí los 7 pasos del manual de fábrica y girá el modelo.',
    datos: [['layers', '4 piezas', '+ 4 chapitas para pasto'], ['steps', '7 pasos', 'llaves incluidas'], ['box', '60 × 64 × 69', 'cm · asiento a 35']],
    momTitulo: 'Tu sillón,<br><em>de abajo hacia arriba</em>', momCuerpo: 'Primero las patas, después las chapas. Tené a mano un destornillador Phillips.',
    tips: [['space', 'Hacé lugar', 'Trabajá sobre una manta o el cartón de la caja'], ['kids', 'Buscá el destornillador', 'Phillips (cruz): no viene incluido'], ['time', 'Sin apuro', 'No ajustes del todo hasta el final'], ['music', 'Y poné música', 'La que te acompañe mientras armás']],
    finCuerpo: 'Al patio, al balcón o a la galería: ya tenés dónde sentarte.',
    finTip: 'Guardá las llaves: cada tanto, repasá los tornillos. ¡Mandanos una foto cuando lo tengas armado!',
  }),
  cotas: { w: 60, d: 64, h: 69, unidad: 'cm', caja: [-300, 300, -320, 320, 0, ALTO], lineas: [
    [[300, 320, 0], [-300, 320, 0], [0, 90, 0], 60], [[-300, 320, 0], [-300, -314, 0], [-90, 0, 0], 64], [[300, -314, 0], [300, -314, ALTO], [90, 0, 0], 69],
  ] },
  escenas: [
    { id: 'portada', grupo: 'Portada', vista: { yaw: -28, pitch: 16 }, piezas: sillon(), mueven: [] },
    { id: 'orden', grupo: 'Antes de empezar', titulo: 'Ordená las piezas', titular: 'Revisá que estén todas',
      subs: { a: ['Sacá todo de la caja: 2 chapas, la pata A, la pata B y 4 chapitas.', 'El número es el que vas a ver en cada paso.'], b: [], tip: 'Las chapitas 4 son opcionales: evitan que se hunda en el pasto.' },
      usa: ['1 · Chapas ×2', '2 · Pata A', '3 · Pata B', '4 · Chapitas ×4'],
      elegir: [{ m: ['pz.1'], t: 'Las 2 chapas, iguales: una es el asiento y la otra el respaldo.' }, { m: ['pz.2'], t: 'La pata A: tiene la muesca hacia arriba.' }, { m: ['pz.3'], t: 'La pata B: tiene la muesca hacia abajo.' }, { m: ['pz.4'], t: 'Las 4 chapitas para pasto, opcionales.' }],
      cuenta: { fijo: '4 piezas · 4 chapitas' }, encuadrarTodo: true, vista: { yaw: -6, pitch: 62 }, piezas: ordenPiezas(), resaltar: ['pz.2'], mueven: [mover('pz.2', 60)] },
    { id: 'herrajes', grupo: 'Antes de empezar', titulo: 'Contá los herrajes', titular: 'Contá antes de armar',
      subs: { a: ['Son 26 herrajes y dos llaves: la fija G y la Allen H.', 'Tocá cada grupo a medida que lo contás.'], b: [], tip: 'El manual de papel no trae las cantidades: estas son las que usan los pasos.' },
      usa: ['G y H · Llaves incluidas', 'Destornillador Phillips'], check: [[4, 'A · Regatones'], [1, 'B · Tornillo largo'], [1, 'C · Tuerca'], [8, 'D · Tornillos'], [8, 'E · Tuercas'], [4, 'F · Tornillos Allen'], [1, 'G · Llave fija'], [1, 'H · Llave Allen']],
      cuenta: { fijo: '26 herrajes · 2 llaves' }, encuadrarTodo: true, vista: { yaw: -6, pitch: 56 },
      piezas: herrajes([{ letra: 'A', n: 4, tipo: 'regaton' }, { letra: 'B', n: 1, tipo: 'allen' }, { letra: 'C', n: 1, tipo: 'tuerca' }, { letra: 'D', n: 8, tipo: 'tornillo' }, { letra: 'E', n: 8, tipo: 'tuerca' }, { letra: 'F', n: 4, tipo: 'allen' }], true, { fija: 'G', rotuloLlave: 'H' }), resaltar: ['llave', 'fija'], mueven: [mover(['llave', 'fija'], 90)] },
    ...pasosSillon(paso, M),
    paso(7, 'revisar', 'Revisá que esté firme', ['Verificá que todo esté bien ajustado.', 'Girá los regatones hasta que quede nivelado.'], [M(), ...sillon(), ...chapitas()], {
      usa: ['G y H · Llaves', '4 · Chapitas (opcionales)'], titular: 'Firme y nivelado', sinFantasma: true, resaltar: ['F', 'A', '4'], vista: { yaw: -34, pitch: 14 },
      subs: { a: ['Verificá que todo esté bien ajustado.', 'Girá los regatones hasta que quede nivelado.'], b: [], tip: 'En pasto, las chapitas 4 van entre el caño y el regatón.' } }),
    { id: 'fin', grupo: 'Listo', vista: { yaw: -28, pitch: 16 }, piezas: sillon(), mueven: [] },
  ],
};
