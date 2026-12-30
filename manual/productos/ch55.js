import { manta, mover, herrajes, paso as P_, textos, marca, MATS, cil, perfil } from './_estimado.js?v=a878e7cd8f';
import { COLOR, ALTO, sillon, mReg, mCanos, mChapa, mTorn, mesita, IDS_MB, POS_MB, chapaSuelta, pataSuelta, pasosSillon, situar } from './_exterior.js?v=a878e7cd8f';

const NA = 10, paso = P_(NA, { yaw: -28, pitch: 20 }), M = () => manta(1060, 1000), MM = () => manta(900, 760);
const S1 = () => situar(sillon(), 's1.', -38, [840, 60, 0]), S2 = () => situar(sillon(), 's2.', 38, [-840, 60, 0]);
const conjunto = () => [...S1(), ...S2(), ...situar(mesita(), 'ms.', 0, [0, 40, 0])];
const ordenPiezas = () => [
  manta(2700, 1500),
  ...chapaSuelta('pz.1', 940, 330, 4), { id: 'rotulo.1', tipo: 'texto', txt: '1 · CHAPAS ×4', pos: [940, 610, .3], alto: 56 },
  ...pataSuelta('pz.2', '2', -430, 310), { id: 'rotulo.2', tipo: 'texto', txt: '2 · PATA A ×2', pos: [-50, 430, .3], alto: 56 },
  ...pataSuelta('pz.3', '3', -430, -390), { id: 'rotulo.3', tipo: 'texto', txt: '3 · PATA B ×2', pos: [-50, -270, .3], alto: 56 },
  ...mChapa().filter((p) => p.id === 'm1.plano').map((p) => ({ ...p, id: 'pz.m1', pos: [-900, 330, 0] })), { id: 'rotulo.m1', tipo: 'texto', txt: 'MESITA · CHAPA', pos: [-900, 610, .3], alto: 56 },
  ...[0, 1, 2, 3].map((i) => cil('pz.m2.' + i, [-1060, -190 - i * 60, 11], 325, 11, 'chapa', { eje: [1, 0, 0] })), { id: 'rotulo.m2', tipo: 'texto', txt: 'MESITA · CAÑOS ×4', pos: [-900, -90, .3], alto: 56 },
  ...Array.from({ length: 8 }, (_, i) => cil('pz.4.' + i, [800 + (i % 4) * 90, -300 - Math.floor(i / 4) * 90, 0], 2, 28, 'zinc')), { id: 'rotulo.4', tipo: 'texto', txt: '4 · CHAPITAS ×8', pos: [935, -200, .3], alto: 50 },
];
export default {
  id: 'ch55', version: 1, pasosManual: NA,
  marca: marca('https://dege.com.ar/productos/set-de-exterior/', ['#262626', '#77773F', '#ffffff', '#e9e4d6']),
  materiales: MATS(COLOR),
  inventario: [{ id: 'A', n: 12, label: 'A · Regatones' }, { id: 'B', n: 2, label: 'B · Tornillos largos' }, { id: 'C', n: 2, label: 'C · Tuercas grandes' }, { id: 'D', n: 16, label: 'D · Tornillos' }, { id: 'E', n: 16, label: 'E · Tuercas' }, { id: 'F', n: 12, label: 'F · Tornillos Allen' }],
  textos: textos({
    nombre: 'Set de exterior', codigo: 'CH55', cabecera: 'Set de exterior CH55', sust: 'set', art: 'el',
    ladoCuerpo: 'Dos sillones iguales y una mesita. Primero armás un sillón, repetís con el otro y terminás con la mesita. El combo de 4 sillones se arma igual.',
    datos: [['layers', '2 sillones', 'y una mesita'], ['steps', '10 pasos', 'llaves incluidas'], ['box', '69 cm de alto', 'asiento a 35 · mesita 57 × 45 × 34']],
    momTitulo: 'Tu set,<br><em>de a un mueble por vez</em>', momCuerpo: 'Separá las piezas de cada sillón y de la mesita. Tené a mano un destornillador Phillips.',
    tips: [['space', 'Hacé lugar', 'Trabajá sobre una manta o el cartón de la caja'], ['kids', 'Buscá el destornillador', 'Phillips (cruz): no viene incluido'], ['time', 'Sin apuro', 'No ajustes del todo hasta el final'], ['music', 'Y poné música', 'La que te acompañe mientras armás']],
    finCuerpo: 'Patio, balcón o galería: poné el mate en la mesita y estrenalo.',
    finTip: 'Guardá las llaves: cada tanto, repasá los tornillos. ¡Mandanos una foto cuando lo tengas armado!',
  }),
  cotas: { w: 60, d: 64, h: 69, unidad: 'cm', caja: [-1260, 1260, -420, 480, 0, ALTO], lineas: [] },
  escenas: [
    { id: 'portada', grupo: 'Portada', vista: { yaw: -8, pitch: 16 }, piezas: conjunto(), mueven: [] },
    { id: 'orden', grupo: 'Antes de empezar', titulo: 'Ordená las piezas', titular: 'Separá los muebles',
      subs: { a: ['Cada sillón lleva 2 chapas, una pata A y una pata B.', 'La mesita lleva una chapa con los bordes plegados y 4 caños.'], b: [], tip: 'Las chapitas 4 son opcionales: evitan que los sillones se hundan en el pasto.' },
      usa: ['1 · Chapas ×4', '2 · Pata A ×2', '3 · Pata B ×2', '4 · Chapitas ×8', 'Mesita: chapa y 4 caños'],
      elegir: [{ m: ['pz.1'], t: 'Las 4 chapas de los sillones, iguales.' }, { m: ['pz.2'], t: 'Las 2 patas A (en el dibujo, una): muesca hacia arriba.' }, { m: ['pz.3'], t: 'Las 2 patas B (en el dibujo, una): muesca hacia abajo.' }, { m: ['pz.m1', 'pz.m2'], t: 'La mesita: su chapa y los 4 caños.' }, { m: ['pz.4'], t: 'Las 8 chapitas para pasto, opcionales.' }],
      cuenta: { fijo: '13 piezas · 8 chapitas' }, encuadrarTodo: true, vista: { yaw: -6, pitch: 62 }, piezas: ordenPiezas(), resaltar: ['pz.m1', 'pz.m2'], mueven: [mover(['pz.m1', 'pz.m2'], 60)] },
    { id: 'herrajes', grupo: 'Antes de empezar', titulo: 'Contá los herrajes', titular: 'Contá antes de armar',
      subs: { a: ['Son 60 herrajes y dos llaves: la fija G y la Allen H.', 'Para cada sillón: 4 A, 1 B, 1 C, 8 D, 8 E y 4 F. Para la mesita: 4 A y 4 F.'], b: [], tip: 'En el manual de papel, los tornillos de la mesita figuran como «B» y su llave como «C»: son los F y la H.' },
      usa: ['G y H · Llaves incluidas', 'Destornillador Phillips'], check: [[12, 'A · Regatones'], [2, 'B · Tornillos largos'], [2, 'C · Tuercas grandes'], [16, 'D · Tornillos'], [16, 'E · Tuercas'], [12, 'F · Tornillos Allen'], [1, 'G · Llave fija'], [1, 'H · Llave Allen']],
      cuenta: { fijo: '60 herrajes · 2 llaves' }, encuadrarTodo: true, vista: { yaw: -6, pitch: 56 },
      piezas: herrajes([{ letra: 'A', n: 12, tipo: 'regaton' }, { letra: 'B', n: 2, tipo: 'allen' }, { letra: 'C', n: 2, tipo: 'tuerca' }, { letra: 'D', n: 16, tipo: 'tornillo' }, { letra: 'E', n: 16, tipo: 'tuerca' }, { letra: 'F', n: 12, tipo: 'allen' }], true, { fija: 'G', rotuloLlave: 'H' }), resaltar: ['llave', 'fija'], mueven: [mover(['llave', 'fija'], 90)] },
    ...pasosSillon(paso, M),
    paso(7, 'segundo', 'El otro sillón', ['Verificá que el primer sillón esté firme y nivelalo con los regatones.', 'Repetí los pasos 1 a 6 con el segundo.'], [...S1(), ...S2()], {
      usa: ['1 · Chapas ×2', '2 y 3 · Patas', 'A ×4 · B · C · D ×8 · E ×8 · F ×4'], hw: { A: 4, B: 1, C: 1, D: 8, E: 8, F: 4 }, titular: 'Los mismos 6 pasos', resaltar: ['s2'], unir: ['s1'], encuadrarTodo: true, mueven: [mover('s2', 160)], vista: { yaw: -10, pitch: 16 } }),
    paso(8, 'mesita-reg', 'Mesita: los regatones', ['Enroscá un regatón A en una punta de cada caño de la mesita.'], [MM(), ...mCanos(), ...mReg()], {
      usa: ['Mesita · Caños ×4', 'A · Regatones ×4'], hw: { A: 4 }, titular: 'Uno en cada caño', resaltar: ['mA'], unir: ['m2'], mueven: [mover('mA', 60, [0, 0, -1])], vista: { yaw: -26, pitch: 12 } }),
    paso(9, 'mesita-chapa', 'Mesita: la chapa', ['Apoyá la chapa sobre los 4 caños: cada agujero, sobre un caño.', 'Los pliegues apuntan hacia abajo.'], [MM(), ...mesita()], {
      usa: ['Mesita · Chapa', 'F · Tornillos Allen ×4', 'H · Llave Allen'], hw: { F: 4 }, titular: 'Los pliegues, hacia abajo', resaltar: ['m1', 'mB'], unir: ['m2'],
      subs: { a: ['Apoyá la chapa sobre los 4 caños: cada agujero, sobre un caño.', 'Los pliegues apuntan hacia abajo.'], b: ['Poné un tornillo F en cada esquina y ajustalo con la llave Allen H.'], tip: 'Si te resulta más cómodo, armala boca abajo y después dala vuelta.' },
      mueven: [mover('m1', 130), mover('mB', 70, [0, 0, 1], .6)],
      fases: { pieza: ['m1'], hw: IDS_MB, retener: ['mB'], ocultarEnA: IDS_MB, ref: 'mB.a', vistaB: { yaw: -26, pitch: 46 }, titularB: 'Un tornillo en cada esquina', herramienta: { tipo: 'allen', pos: POS_MB } }, vista: { yaw: -26, pitch: 24 } }),
    paso(10, 'revisar', 'Revisá todo el set', ['Verificá que los tres muebles estén bien ajustados.', 'Girá los regatones hasta que queden nivelados.'], conjunto(), {
      usa: ['G y H · Llaves'], titular: 'Firmes y nivelados', sinFantasma: true, encuadrarTodo: true, resaltar: ['ms'], vista: { yaw: -8, pitch: 18 } }),
    { id: 'fin', grupo: 'Listo', vista: { yaw: -8, pitch: 16 }, piezas: conjunto(), mueven: [] },
  ],
};
