import { manta, mover, herrajes, paso as P_, textos, marca, MATS, cil, caja, volcar } from './_estimado.js?v=5d7dc0b4e4';

const W = 450, D = 300, E = 15, H = 660, ZT = H - E, R = 11, EB = 3;
const XS = [195, -195], YS = [-125, -65], C = XS.flatMap((x, i) => YS.map((y, j) => ({ k: `${i}${j}`, x, y })));
const base = () => ({ id: 'base', tipo: 'perfil', mat: 'chapa', pos: [0, 0, 0], z0: 0, z1: EB,
  puntos: [[-213, -132], [-206, -143], [-195, -147], [195, -147], [206, -143], [213, -132], [213, 235], [206, 246], [195, 250], [184, 246], [177, 235], [177, -111], [-177, -111], [-177, 235], [-184, 246], [-195, 250], [-206, 246], [-213, 235]],
  huecos: C.map(({ x, y }) => ({ x, y, w: 6.5, d: 6.5, r: 3.25 })) });
const canos = () => C.map(({ k, x, y }) => cil('cano.' + k, [x, y, EB], ZT - EB, R));
const tapa = () => caja('tapa', -W / 2, W / 2, -D / 2, D / 2, ZT, E, 'madera');
const esps = () => C.map(({ k, x, y }) => cil('A.' + k, [x, y, ZT - 22], 32, 4, 'zinc', { seg: 14 }));
const torn = () => C.flatMap(({ k, x, y }) => [cil(`B.${k}.cana`, [x, y, 0], 18, 2.8, 'zinc', { seg: 14 }), cil(`B.${k}.cabeza`, [x, y, 0], 1.8, 6, 'zinc', { eje: [0, 0, -1], seg: 24 })]);
const IDS_B = C.flatMap(({ k }) => [`B.${k}.cana`, `B.${k}.cabeza`]);
const mesa = () => [tapa(), ...esps(), ...canos(), base(), ...torn()];
const v = (...p) => volcar(p.flat(), H);   // boca abajo: la tapa queda sobre la manta
const REF = [-XS[0], YS[0], H + 1.8];

const NA = 5, paso = P_(NA, { yaw: -32, pitch: 24 });
const ordenPiezas = () => [
  manta(1250, 860),
  { ...caja('pz.1', -W / 2, W / 2, -D / 2, D / 2, 0, E, 'madera'), pos: [-300, 180, 0] },
  { id: 'rotulo.1', tipo: 'texto', txt: '1 · TAPA', pos: [-300, 370, .3], alto: 26 },
  { ...base(), id: 'pz.2', pos: [280, 90, 0] },
  { id: 'rotulo.2', tipo: 'texto', txt: '2 · BASE', pos: [280, 380, .3], alto: 26 },
  ...[0, 1, 2, 3].map((i) => cil('pz.3.' + i, [ZT / 2, -160 - i * 45, R], ZT - EB, R, 'chapa', { eje: [-1, 0, 0] })),
  { id: 'rotulo.3', tipo: 'texto', txt: '3 · CAÑOS ×4', pos: [0, -355, .3], alto: 26 },
];

export default {
  id: 'm02', version: 2, pasosManual: NA,
  marca: marca('https://dege.com.ar/productos/mesa-de-arrime-m02/', ['#C8995B', '#1d1d1b', '#ffffff', '#e9e4d6']),
  materiales: MATS('#232323', { madera: { color: '#C99A5E' } }),
  inventario: [{ id: 'A', n: 4, label: 'A · Espárragos' }, { id: 'B', n: 4, label: 'B · Tornillos Phillips' }],
  herramientas: [{ id: 'phillips', n: 1, label: 'Destornillador Phillips', incluida: false }],
  textos: textos({
    nombre: 'Mesa de arrime', codigo: 'M02', cabecera: 'Mesa de arrime M02', sust: 'mesa', art: 'la',
    ladoCuerpo: 'Una base que entra debajo del sillón, cuatro caños y la tapa de melamina. Seguí los pasos y girá el modelo.',
    datos: [['layers', '6 piezas', '+ 8 herrajes'], ['steps', `${NA} pasos`, 'destornillador Phillips'], ['box', '45 × 30 × 66', 'cm · tapa y alto']],
    momTitulo: 'Tu mesa,<br><em>en 10 minutos</em>', momCuerpo: 'Se arma boca abajo, con la tapa apoyada sobre una manta, y al final la das vuelta. Vas a usar un destornillador Phillips.',
    finCuerpo: 'Metela debajo del sillón: la tapa queda arriba, justo donde apoyás la taza o la compu.',
    finTip: 'Cada tanto, repasá los tornillos de la base. ¡Mandanos una foto cuando la tengas armada!',
  }),
  cotas: { w: 45, d: 30, h: 66, unidad: 'cm', llenar: .7, caja: [-W / 2, W / 2, -D / 2, 250, 0, H], lineas: [
    [[W / 2, D / 2, H], [-W / 2, D / 2, H], [0, 0, 70], 45],
    [[-W / 2, D / 2, H], [-W / 2, -D / 2, H], [-70, 0, 0], 30],
    [[W / 2, -D / 2, 0], [W / 2, -D / 2, H], [80, 0, 0], 66],
  ] },
  escenas: [
    { id: 'portada', grupo: 'Portada', vista: { yaw: -30, pitch: 18 }, piezas: mesa(), mueven: [] },
    {
      id: 'orden', grupo: 'Antes de empezar', titulo: 'Ordená las piezas', titular: 'Revisá que estén todas',
      subs: { a: ['Sacá todo de la caja: la tapa, la base y 4 caños.', 'El número es el que vas a ver en cada paso.'], b: [], tip: 'Los 4 caños son iguales.' },
      usa: ['1 · Tapa', '2 · Base', '3 · Caños ×4'],
      elegir: [{ m: ['pz.1'], t: 'Es la tapa de melamina.' }, { m: ['pz.2'], t: 'Es la base de chapa: entra debajo del sillón.' }, { m: ['pz.3'], t: 'Son los 4 caños, iguales.' }],
      cuenta: { fijo: '6 piezas · 3 tipos' }, encuadrarTodo: true, vista: { yaw: -6, pitch: 62 }, piezas: ordenPiezas(), resaltar: ['pz.1'], mueven: [mover('pz.1', 70)],
    },
    {
      id: 'herrajes', grupo: 'Antes de empezar', titulo: 'Contá los herrajes', titular: 'Contá antes de armar',
      subs: { a: ['Son 4 espárragos A y 4 tornillos B.', 'Tocá cada grupo a medida que lo contás.'], b: [], tip: 'El destornillador Phillips no viene en la caja.' },
      usa: ['Destornillador Phillips (no viene)'], check: [[4, 'A · Espárragos'], [4, 'B · Tornillos Phillips']],
      cuenta: { fijo: '8 herrajes' }, encuadrarTodo: true, vista: { yaw: -6, pitch: 56 },
      piezas: herrajes([{ letra: 'A', n: 4, tipo: 'esparrago' }, { letra: 'B', n: 4, tipo: 'fresado' }], false), resaltar: ['h.B'], mueven: [mover('h.B', 60)],
    },
    paso(1, 'esparragos', 'Los espárragos', ['Apoyá la tapa sobre una manta, con los agujeros hacia arriba.', 'Enroscá un espárrago A en cada agujero, hasta que haga tope.'], [manta(), ...v(tapa(), esps())], {
      usa: ['1 · Tapa', 'A · Espárragos ×4', 'A mano'], hw: { A: 4 }, titular: 'La tapa, boca abajo', resaltar: ['A'], unir: ['tapa'],
      subs: { a: ['Apoyá la tapa sobre una manta, con los agujeros hacia arriba.', 'Enroscá un espárrago A en cada agujero, hasta que haga tope.'], b: [], tip: 'Media parte del espárrago queda afuera: ahí se enrosca el caño.' },
      mueven: [mover('A', 70, [0, 0, 1], 0)], vista: { yaw: -30, pitch: 34 },
    }),
    paso(2, 'canos', 'Los caños', ['Enroscá un caño en cada espárrago, a mano.'], [manta(), ...v(tapa(), esps(), canos())], {
      usa: ['3 · Caños ×4', 'A mano'], titular: 'Uno en cada espárrago', resaltar: ['cano'], unir: ['tapa', 'A'], cuenta: { de: 'cano.', n: 4, txt: 'Caño', fin: '4 caños en su lugar' },
      subs: { a: ['Enroscá un caño en cada espárrago, a mano.'], b: [], tip: 'Hasta que cada caño toque la tapa.' },
      mueven: C.map(({ k }, i) => mover('cano.' + k, 160, [0, 0, 1], i * .3)),
    }),
    paso(3, 'base', 'La base', ['Apoyá la base sobre los caños: cada agujero, sobre la punta de un caño.'], [manta(), ...v(mesa())], {
      usa: ['2 · Base', 'B · Tornillos Phillips ×4', 'Destornillador Phillips'], hw: { B: 4 }, titular: 'Cada agujero, sobre su caño', resaltar: ['base', 'B'], unir: ['cano'],
      subs: { a: ['Apoyá la base sobre los caños: cada agujero, sobre la punta de un caño.'], b: ['Poné un tornillo B en cada agujero.', 'Ajustalos con el destornillador Phillips.'], tip: 'Los pies largos van hacia el lado donde la tapa sobresale más.' },
      mueven: [mover('base', 140, [0, 0, 1], 0), mover('B', 50, [0, 0, 1], .6)],
      fases: { pieza: ['base'], hw: IDS_B, retener: ['B'], ocultarEnA: IDS_B, ref: 'B.00', vistaB: { yaw: -30, pitch: 46 }, titularB: 'Un tornillo en cada caño', herramienta: { tipo: 'phillips', pos: REF } },
    }),
    paso(4, 'vuelta', 'Dala vuelta', ['Agarrala de los caños y apoyala sobre la base.'], [manta(), ...mesa()], {
      usa: ['A mano'], titular: 'La tapa, arriba', sinFantasma: true, resaltar: ['tapa'],
      subs: { a: ['Agarrala de los caños y apoyala sobre la base.'], b: [], tip: 'Tiene que apoyar pareja en el piso.' },
      mueven: [mover(['tapa', 'cano', 'base', 'A', 'B'], 90, [0, 0, 1], 0)], vista: { yaw: -30, pitch: 18 },
    }),
    paso(5, 'revisar', 'Revisá que esté firme', ['Fijate que no se mueva.', 'Si baila, repasá los 4 tornillos de la base.'], [manta(), ...mesa()], {
      usa: ['Destornillador Phillips'], titular: 'Que no se mueva nada', sinFantasma: true, resaltar: ['cano', 'base'], vista: { yaw: -40, pitch: 16 },
    }),
    { id: 'fin', grupo: 'Listo', vista: { yaw: -30, pitch: 16 }, piezas: mesa(), mueven: [] },
  ],
};
