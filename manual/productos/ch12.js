import { manta, mover, herrajes, paso as P_, textos, marca, MATS, cil, agujero, regaton, esparrago, allen, idsAllen, REG, R_CANO } from './_estimado.js?v=a878e7cd8f';

const CHAPA = 2, L_CORTO = 60, L_LARGO = 361, RB = 169, RP = 167, RE = 13;   // disco de 36 cm con sus orejas
const Z1 = REG + L_CORTO, Z2 = Z1 + CHAPA + L_LARGO, Z3 = Z2 + CHAPA + L_CORTO, ALTO = Z3 + CHAPA + 3;
const ANG = { A: 30, B: 150, C: 270 };   // dos adelante y una atrás
const P = Object.fromEntries(Object.entries(ANG).map(([k, a]) => [k, [RP * Math.cos(a * Math.PI / 180), RP * Math.sin(a * Math.PI / 180)]]));
const K = Object.keys(P);
const CONT = Array.from({ length: 360 }, (_, i) => {
  const t = i * Math.PI / 180; let r = RB;
  for (const a of Object.values(ANG)) { const f = Math.atan2(Math.sin(t - a * Math.PI / 180), Math.cos(t - a * Math.PI / 180)), s = RP * Math.sin(f); if (Math.abs(s) <= RE && Math.cos(f) > 0) r = Math.max(r, RP * Math.cos(f) + Math.sqrt(RE * RE - s * s)); }
  return [r * Math.cos(t), r * Math.sin(t)];
});
const chapa = (id, z, extra = {}) => ({ id, tipo: 'perfil', puntos: CONT, pos: [0, 0, z], z0: 0, z1: CHAPA, mat: 'chapa', huecos: K.map((k) => agujero(...P[k])), ...extra });
const reg = () => K.map((k) => regaton('C.' + k, P[k]));
const pies = () => K.map((k) => cil('pie.' + k, [...P[k], REG], L_CORTO, R_CANO));
const esp = (n, z) => K.map((k) => esparrago(`B${n}.${k}`, P[k], z));
const largos = () => K.map((k) => cil('largo.' + k, [...P[k], Z1 + CHAPA], L_LARGO, R_CANO));
const cortos = () => K.map((k) => cil('corto.' + k, [...P[k], Z2 + CHAPA], L_CORTO, R_CANO));
const s1 = () => [...reg(), ...pies(), ...esp(1, Z1)];
const s2 = () => [...s1(), chapa('chapa.1', Z1)];
const s3 = () => [...s2(), ...largos()];
const s4 = () => [...s3(), chapa('chapa.2', Z2), ...esp(2, Z2)];
const s5 = () => [...s4(), ...cortos()];
const mesa = () => [...s5(), chapa('chapa.3', Z3), ...K.flatMap((k) => allen('A.' + k, P[k], Z3 + CHAPA))];
const IDS_A = idsAllen(K.map((k) => 'A.' + k));

const NA = 7, paso = P_(NA, { yaw: -26, pitch: 24 });
const acostado = (id, x, y, l) => cil(id, [x, y, R_CANO], l, R_CANO, 'chapa', { eje: [1, 0, 0] });
const ordenPiezas = () => [
  manta(1080, 640),
  ...[0, 1, 2].map((i) => chapa('pz.1.' + i, i * 2.6, { pos: [-270, -20, i * 2.6] })),
  { id: 'rotulo.1', tipo: 'texto', txt: '1 · CHAPAS ×3', pos: [-270, 220, .3], alto: 34 },
  ...[0, 1, 2].map((i) => acostado('pz.2.' + i, 60, 130 - i * 45, L_LARGO)),
  { id: 'rotulo.2', tipo: 'texto', txt: '2 · CAÑOS LARGOS ×3', pos: [240, 200, .3], alto: 28 },
  ...[0, 1, 2, 3, 4, 5].map((i) => acostado('pz.3.' + i, 100 + (i % 3) * 100, -130 - Math.floor(i / 3) * 45, L_CORTO)),
  { id: 'rotulo.3', tipo: 'texto', txt: '3 · CAÑOS CORTOS ×6', pos: [240, -60, .3], alto: 28 },
];

export default {
  id: 'ch12', version: 1, pasosManual: NA,
  marca: marca('https://dege.com.ar/productos/mesita-de-luz-redonda-3-niveles/', ['#7e1f2a', '#77773F', '#ffffff', '#e9e4d6']),
  materiales: MATS('#7e1f2a'),
  inventario: [{ id: 'C', n: 3, label: 'C · Regatones' }, { id: 'B', n: 6, label: 'B · Espárragos' }, { id: 'A', n: 3, label: 'A · Tornillos Allen' }],
  textos: textos({
    nombre: 'Mesita de luz redonda', codigo: 'CH12', cabecera: 'Mesita de luz CH12', sust: 'mesita', art: 'la',
    ladoCuerpo: 'Tres chapas redondas y tres patas de caño. Seguí los 7 pasos del manual de fábrica y girá el modelo para ver cada unión.',
    datos: [['layers', '12 piezas', '+ 12 herrajes'], ['steps', '7 pasos', 'llave Allen incluida'], ['box', '36 × 36 × 51', 'cm · ancho, fondo y alto']],
    momTitulo: 'Tu mesita,<br><em>de abajo hacia arriba</em>', momCuerpo: 'Todo se enrosca a mano; la llave Allen, que viene en la caja, es para el final.',
    tips: [['space', 'Hacé lugar', 'Una manta o el cartón de la caja en el piso'], ['kids', 'Separá los caños', '3 largos de 36 cm y 6 cortos de 6 cm'], ['time', 'Sin apuro', 'Seguí los pasos en orden'], ['music', 'Y poné música', 'La que te acompañe mientras armás']],
    finCuerpo: 'Velador y vaso arriba, el celular en el estante angosto y un canasto abajo.',
  }),
  cotas: { w: 36, d: 36, h: 51, unidad: 'cm', caja: [-180, 180, -180, 180, 0, ALTO], lineas: [
    [[180, 0, 0], [-180, 0, 0], [0, 260, 0], 36], [[180, 0, 0], [180, 0, Z3 + CHAPA], [60, 0, 0], 51],
  ] },
  escenas: [
    { id: 'portada', grupo: 'Portada', vista: { yaw: -20, pitch: 16 }, piezas: mesa(), mueven: [] },
    { id: 'orden', grupo: 'Antes de empezar', titulo: 'Ordená las piezas', titular: 'Revisá que estén todas',
      subs: { a: ['Sacá todo de la caja: 3 chapas, 3 caños largos y 6 caños cortos.', 'El número es el que vas a ver en cada paso.'], b: [], tip: 'Las 3 chapas son iguales.' },
      usa: ['1 · Chapas ×3', '2 · Caños largos ×3', '3 · Caños cortos ×6'],
      elegir: [{ m: ['pz.1'], t: 'Las 3 chapas redondas, iguales, con tres orejas perforadas.' }, { m: ['pz.2'], t: 'Los 3 caños largos, de 36 cm.' }, { m: ['pz.3'], t: 'Los 6 caños cortos, de 6 cm: tres son las patas y tres van arriba.' }],
      cuenta: { fijo: '12 piezas · 3 tipos' }, encuadrarTodo: true, vista: { yaw: -6, pitch: 62 }, piezas: ordenPiezas(), resaltar: ['pz.1'], mueven: [mover('pz.1', 60)] },
    { id: 'herrajes', grupo: 'Antes de empezar', titulo: 'Contá los herrajes', titular: 'Contá antes de armar',
      subs: { a: ['Son 3 tornillos, 6 espárragos, 3 regatones y la llave Allen D.', 'Tocá cada grupo a medida que lo contás.'], b: [], tip: '' },
      usa: ['D · Llave Allen incluida'], check: [[3, 'A · Tornillos Allen'], [6, 'B · Espárragos'], [3, 'C · Regatones'], [1, 'D · Llave Allen']],
      cuenta: { fijo: '12 herrajes · 1 llave' }, encuadrarTodo: true, vista: { yaw: -6, pitch: 56 },
      piezas: herrajes([{ letra: 'A', n: 3, tipo: 'allen' }, { letra: 'B', n: 6, tipo: 'esparrago' }, { letra: 'C', n: 3, tipo: 'regaton' }], true, { rotuloLlave: 'D · LLAVE' }), resaltar: ['llave'], mueven: [mover('llave', 90)] },
    paso(1, 'patas', 'Las patas', ['En 3 caños cortos, enroscá un regatón C de un lado y un espárrago B del otro.'], [manta(), ...s1()], {
      usa: ['3 · Caños cortos ×3', 'C · Regatones ×3', 'B · Espárragos ×3'], hw: { C: 3, B: 3 }, titular: 'Regatón abajo, espárrago arriba', resaltar: ['C', 'B1'], unir: ['pie'],
      mueven: [mover('C', 40, [0, 0, -1], 0), mover('B1', 70, [0, 0, 1], .5)], vista: { yaw: -26, pitch: 32 } }),
    paso(2, 'chapa1', 'La primera chapa', ['Apoyá una chapa 1 haciendo pasar cada espárrago por su agujero.'], [manta(), ...s2()], {
      usa: ['1 · Chapa'], titular: 'Cada espárrago, en su agujero', resaltar: ['chapa.1'], unir: ['pie', 'B1'], mueven: [mover('chapa.1', 120)] }),
    paso(3, 'largos', 'Los caños largos', ['Enroscá los 3 caños largos en los espárragos.'], [manta(), ...s3()], {
      usa: ['2 · Caños largos ×3'], titular: 'A mano, hasta el tope', cuenta: { de: 'largo.', n: 3, txt: 'Caño', fin: '3 caños en su lugar' }, resaltar: ['largo'], unir: ['chapa.1', 'B1'],
      mueven: K.map((k, i) => mover('largo.' + k, 140, [0, 0, 1], i * .3)) }),
    paso(4, 'chapa2', 'La segunda chapa', ['Apoyá otra chapa 1 sobre los 3 caños.', 'Enroscá un espárrago B en cada unión.'], [manta(), ...s4()], {
      usa: ['1 · Chapa', 'B · Espárragos ×3'], hw: { B: 3 }, titular: 'Chapa y espárragos', resaltar: ['chapa.2', 'B2'], unir: ['largo'], mueven: [mover('chapa.2', 110), mover('B2', 80, [0, 0, 1], .6)] }),
    paso(5, 'cortos', 'Los caños cortos', ['Enroscá los 3 caños cortos que quedan en los espárragos.'], [manta(), ...s5()], {
      usa: ['3 · Caños cortos ×3'], titular: 'El estante angosto', cuenta: { de: 'corto.', n: 3, txt: 'Caño', fin: '3 caños en su lugar' }, resaltar: ['corto'], unir: ['chapa.2', 'B2'],
      subs: { a: ['Enroscá los 3 caños cortos que quedan en los espárragos.'], b: [], tip: 'El manual de papel les pone el número 2: son los cortos (3).' },
      mueven: K.map((k, i) => mover('corto.' + k, 110, [0, 0, 1], i * .3)) }),
    paso(6, 'chapa3', 'La última chapa', ['Apoyá la última chapa 1 con cada agujero sobre un caño.'], [manta(), ...mesa()], {
      usa: ['1 · Chapa', 'A · Tornillos ×3', 'D · Llave Allen'], hw: { A: 3 }, titular: 'Cada agujero, sobre su caño', resaltar: ['chapa.3', 'A'], unir: ['corto'],
      subs: { a: ['Apoyá la última chapa 1 con cada agujero sobre un caño.'], b: ['Poné un tornillo A en cada agujero.', 'Ajustalos con la llave Allen D.'], tip: 'El manual de papel dice «tornillos B»: son los A.' },
      mueven: [mover('chapa.3', 120), mover('A', 70, [0, 0, 1], .6)],
      fases: { pieza: ['chapa.3'], hw: IDS_A, retener: ['A'], ocultarEnA: IDS_A, ref: 'A.A', vistaB: { yaw: -26, pitch: 50 }, titularB: 'Un tornillo en cada caño', herramienta: { tipo: 'allen', pos: [...P.A, Z3 + CHAPA + 3] } } }),
    paso(7, 'revisar', 'Revisá que esté firme', ['Verificá que todo esté bien ajustado.', 'Si el piso está desparejo, girá los regatones para nivelarla.'], [manta(), ...mesa()], {
      usa: ['D · Llave Allen'], titular: 'Que no se mueva nada', sinFantasma: true, resaltar: ['A', 'C'], vista: { yaw: -34, pitch: 14 } }),
    { id: 'fin', grupo: 'Listo', vista: { yaw: -20, pitch: 16 }, piezas: mesa(), mueven: [] },
  ],
};
