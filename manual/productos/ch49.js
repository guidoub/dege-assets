import { herrajes, manta, mover, paso as P_, textos, marca, MATS, cil, perfil, circulo, agujero } from './_estimado.js?v=b154db12b7';
import { rigido, Rx } from './_rigido.js?v=b154db12b7';

const TOPE = 2, BASE = 4.75, L = 520, TAPA = 1.6, R_CANO = 14.5, R_BASE = 150, R_BAND = 175;
const ZB = TOPE, ZC = ZB + BASE, ZT = ZC + L, ZBAND = ZT + TAPA + 1.5, BORDE = 22, ALTO = ZBAND + BORDE;
const ASAS = [125, 305];                       // centro de cada asa: adelante a la derecha y atrás a la izquierda
const cerca = (t, a) => Math.abs(Math.atan2(Math.sin((t - a) * Math.PI / 180), Math.cos((t - a) * Math.PI / 180))) * 180 / Math.PI;
const tapaCont = Array.from({ length: 360 }, (_, t) => { const f = Math.min(...ASAS.map((a) => cerca(t, a))); const r = 172 - (f < 24 ? 24 * Math.pow(Math.cos(f / 24 * Math.PI / 2), .6) : 0); return [r * Math.cos(t * Math.PI / 180), r * Math.sin(t * Math.PI / 180)]; });
const arco = (a, medio, r0, r1) => { const p = []; for (let i = 0; i <= 40; i++) { const t = (a - medio + 2 * medio * i / 40) * Math.PI / 180; p.push([r1 * Math.cos(t), r1 * Math.sin(t)]); } for (let i = 40; i >= 0; i--) { const t = (a - medio + 2 * medio * i / 40) * Math.PI / 180; p.push([r0 * Math.cos(t), r0 * Math.sin(t)]); } return p; };
const topes = () => [45, 135, 225, 315].map((a, i) => cil('base.tope.' + i, [115 * Math.cos(a * Math.PI / 180), 115 * Math.sin(a * Math.PI / 180), 0], TOPE, 13, 'negro'));
const base = () => [perfil('base.chapa', circulo(R_BASE), ZB, BASE, 'chapa', { huecos: [agujero(0, 0, 6)] }), ...topes()];
const cano = () => [cil('cano', [0, 0, ZC], L, R_CANO)];
const tapa = () => [perfil('tapa', tapaCont, ZT, TAPA, 'chapa', { huecos: [agujero(0, 0, 6)] })];
const bandeja = () => [
  perfil('bandeja.piso', circulo(R_BAND - 1), ZBAND, TAPA), 
  ...[0, 180].map((a, i) => perfil('bandeja.borde.' + i, arco(a, 90, R_BAND - 1.6, R_BAND), ZBAND, BORDE)),
  ...ASAS.flatMap((a, i) => [[36, -7, 0], [33, -13, -7]].map(([m, z0, z1], j) => perfil(`bandeja.asa.${i}.${j}`, arco(a, m, R_BAND - 1.6, R_BAND), ZBAND + z0, z1 - z0))),
];
const torn = (id, z, s) => [cil(id + '.cana', [0, 0, z], 16, 3, 'zinc', { eje: [0, 0, -s], seg: 14 }), cil(id + '.cabeza', [0, 0, z], .5, 5.5, 'zinc', { eje: [0, 0, s], seg: 20 })];
const pieAbajo = () => [...base(), ...cano(), ...torn('A.1', ZB, -1)];
const conTapa = () => [...pieAbajo(), ...tapa(), ...torn('A.2', ZT + TAPA, 1)];
const mesa = () => [...conTapa(), ...bandeja()];
const ZV = ZC + L;                             // boca abajo: la punta libre del caño apoya en la manta
const voltear = (ps) => rigido(ps, Rx(180), [0, 0, ZV]);

const NA = 4, paso = P_(NA, { yaw: -28, pitch: 24 });
const ordenPiezas = () => [
  manta(1240, 860),
  ...base().map((p) => ({ ...p, id: 'pz.1.' + p.id, pos: [p.pos[0] + 380, p.pos[1] + 190, p.pos[2]] })), { id: 'rotulo.1', tipo: 'texto', txt: '1 · BASE', pos: [380, 375, .3], alto: 34 },
  cil('pz.2', [-240, 210, R_CANO], L, R_CANO, 'chapa', { eje: [-1, 0, 0], pos: [120, 210, R_CANO] }), { id: 'rotulo.2', tipo: 'texto', txt: '2 · CAÑO', pos: [-140, 270, .3], alto: 34 },
  ...tapa().map((p) => ({ ...p, id: 'pz.3', pos: [330, -190, 0] })), { id: 'rotulo.3', tipo: 'texto', txt: '3 · TAPA', pos: [330, 20, .3], alto: 34 },
  ...bandeja().map((p) => ({ ...p, id: 'pz.4.' + p.id, pos: [-160, -170, p.pos[2] - ZBAND + 13] })), { id: 'rotulo.4', tipo: 'texto', txt: '4 · BANDEJA', pos: [-160, 40, .3], alto: 34 },
  ...[0, 1].flatMap((i) => [cil(`h.A.${i}.cana`, [-450 + i * 40, -60, 0], 16, 3, 'zinc'), cil(`h.A.${i}.cabeza`, [-450 + i * 40, -60, 16], 1.5, 5.5, 'zinc')]),
  { id: 'rotulo.A', tipo: 'texto', txt: 'A · TORNILLOS ×2', pos: [-440, 10, .3], alto: 28 },
];

export default {
  id: 'ch49', version: 1, pasosManual: NA,
  marca: marca('https://dege.com.ar/productos/mesa-de-arrime-con-bandeja/', ['#7e1f2a', '#77773F', '#ffffff', '#e9e4d6']),
  materiales: MATS('#7e1f2a'),
  inventario: [{ id: 'A', n: 2, label: 'A · Tornillos Phillips' }],
  textos: textos({
    nombre: 'Mesa auxiliar con bandeja', codigo: 'CH49', cabecera: 'Mesa con bandeja CH49', sust: 'mesa', art: 'la',
    ladoCuerpo: 'Una base, un caño, la tapa y la bandeja que se levanta. Seguí los 4 pasos y girá el modelo.',
    datos: [['layers', '4 piezas', '+ 2 tornillos'], ['steps', '4 pasos', 'con destornillador Phillips'], ['box', '35 × 35 × 55', 'cm · bandeja y alto']],
    momTitulo: 'Tu mesa,<br><em>con dos tornillos</em>', momCuerpo: 'Tené a mano un destornillador Phillips: no viene en la caja.',
    tips: [['space', 'Hacé lugar', 'Una manta o el cartón de la caja en el piso'], ['kids', 'Buscá el destornillador', 'Phillips (cruz): no viene incluido'], ['time', 'Sin apuro', 'Seguí los pasos en orden'], ['music', 'Y poné música', 'La que te acompañe mientras armás']],
    finCuerpo: 'La bandeja se levanta y vuelve a su lugar: servís en la cocina y la apoyás al lado del sillón.',
    finTip: 'Cada tanto, repasá los dos tornillos. ¡Mandanos una foto cuando la tengas armada!',
  }),
  cotas: { w: 35, d: 35, h: 55, unidad: 'cm', caja: [-R_BAND, R_BAND, -R_BAND, R_BAND, 0, ALTO], lineas: [
    [[R_BAND, 0, 0], [-R_BAND, 0, 0], [0, 250, 0], 35], [[R_BAND, 0, 0], [R_BAND, 0, ALTO], [60, 0, 0], 55],
  ] },
  escenas: [
    { id: 'portada', grupo: 'Portada', vista: { yaw: -18, pitch: 22 }, piezas: mesa(), mueven: [] },
    { id: 'orden', grupo: 'Antes de empezar', titulo: 'Ordená las piezas', titular: 'Revisá que estén todas',
      subs: { a: ['Sacá todo de la caja: base, caño, tapa, bandeja y 2 tornillos A.', 'El número es el que vas a ver en cada paso.'], b: [], tip: 'Necesitás un destornillador Phillips: no viene en la caja.' },
      usa: ['1 · Base', '2 · Caño', '3 · Tapa', '4 · Bandeja', 'A · Tornillos ×2'],
      elegir: [{ m: ['pz.1'], t: 'La base: la chapa más pesada, con 4 topetinas de goma.' }, { m: ['pz.2'], t: 'El caño, de 52 cm: las dos puntas son iguales.' }, { m: ['pz.3'], t: 'La tapa: tiene dos escotaduras en el borde.' }, { m: ['pz.4'], t: 'La bandeja, con borde y dos asas.' }],
      cuenta: { fijo: '4 piezas · 2 tornillos' }, encuadrarTodo: true, vista: { yaw: -6, pitch: 58 }, piezas: ordenPiezas(), resaltar: ['pz.1'], mueven: [mover('pz.1', 60)] },
    { id: 'herrajes', grupo: 'Antes de empezar', titulo: 'Contá los herrajes', titular: 'Contá antes de armar',
      subs: { a: ['Son 2 tornillos A iguales: uno fija la base y el otro, la tapa.', 'Tocá cada grupo a medida que lo contás.'], b: [], tip: 'El destornillador es el de punta en cruz. Buscalo antes de empezar: no viene en la caja.' },
      usa: ['Destornillador Phillips (no incluido)'], check: [[2, 'A · Tornillos'], [1, 'Phillips']],
      cuenta: { fijo: '2 tornillos' }, encuadrarTodo: true, vista: { yaw: -6, pitch: 56 }, piezas: herrajes([{ letra: 'A', n: 2, tipo: 'fresado' }], false, { destornillador: 'PHILLIPS' }), resaltar: ['h'], mueven: [mover('h', 60)] },
    paso(1, 'base', 'La base', ['Con el caño parado, apoyá la base 1 en la punta: el agujero va justo sobre el del caño.'], [manta(700, 620), ...voltear(pieAbajo())], {
      usa: ['1 · Base', '2 · Caño', 'A · Tornillo', 'Destornillador Phillips'], hw: { A: 1 }, titular: 'Las topetinas, hacia arriba', resaltar: ['base', 'A.1'], unir: ['cano'],
      subs: { a: ['Con el caño parado, apoyá la base 1 en la punta: el agujero va justo sobre el del caño.', 'Las 4 topetinas quedan mirando hacia arriba.'], b: ['Poné un tornillo A y ajustalo con el destornillador.'], tip: 'Se arma boca abajo. Que alguien sostenga la base mientras ajustás.' },
      mueven: [mover('base', 130), mover('A.1', 70, [0, 0, 1], .6)],
      fases: { pieza: ['base'], hw: ['A.1.cana', 'A.1.cabeza'], retener: ['A.1'], ocultarEnA: ['A.1.cana', 'A.1.cabeza'], ref: 'A.1', vistaB: { yaw: -28, pitch: 46 }, titularB: 'Con el destornillador', herramienta: { tipo: 'phillips', pos: [0, 0, ZV - ZB + .6], eje: [0, 0, 1] } },
      vista: { yaw: -28, pitch: 28 } }),
    paso(2, 'tapa', 'La tapa', ['Dá vuelta la mesa: ahora la base va en el piso.', 'Apoyá la tapa 3 con el agujero sobre el del caño.'], [manta(700, 620), ...conTapa()], {
      usa: ['3 · Tapa', 'A · Tornillo', 'Destornillador Phillips'], hw: { A: 1 }, titular: 'Ahora sí, del derecho', resaltar: ['tapa', 'A.2'], unir: ['cano'],
      subs: { a: ['Dá vuelta la mesa: ahora la base va en el piso.', 'Apoyá la tapa 3 con el agujero sobre el del caño.'], b: ['Poné el otro tornillo A y ajustalo.'], tip: '' },
      mueven: [mover('tapa', 120), mover('A.2', 70, [0, 0, 1], .6)],
      fases: { pieza: ['tapa'], hw: ['A.2.cana', 'A.2.cabeza'], retener: ['A.2'], ocultarEnA: ['A.2.cana', 'A.2.cabeza'], ref: 'A.2', vistaB: { yaw: -28, pitch: 46 }, titularB: 'El segundo tornillo', herramienta: { tipo: 'phillips', pos: [0, 0, ZT + TAPA + .6], eje: [0, 0, 1] } } }),
    paso(3, 'bandeja', 'La bandeja', ['Apoyá la bandeja 4 sobre la tapa.', 'Las dos asas van en las dos escotaduras.'], [manta(700, 620), ...mesa()], {
      usa: ['4 · Bandeja'], titular: 'Cada asa, en su escotadura', resaltar: ['bandeja'], unir: ['tapa'],
      subs: { a: ['Apoyá la bandeja 4 sobre la tapa.', 'Las dos asas van en las dos escotaduras.'], b: [], tip: 'No lleva tornillos: se levanta cuando quieras.' }, mueven: [mover('bandeja', 130)], vista: { yaw: -28, pitch: 20 } }),
    paso(4, 'revisar', 'Revisá que esté firme', ['Verificá que los dos tornillos estén bien ajustados.'], [manta(700, 620), ...mesa()], {
      usa: ['Destornillador Phillips'], titular: 'Que no se mueva nada', sinFantasma: true, resaltar: ['base', 'cano', 'tapa'], vista: { yaw: -34, pitch: 16 } }),
    { id: 'fin', grupo: 'Listo', vista: { yaw: -18, pitch: 22 }, piezas: mesa(), mueven: [] },
  ],
};
