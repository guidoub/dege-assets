import { manta, mover, herrajes, perfil, paso as P_, textos, marca, MATS, cil, caja, regaton, esparrago, allen, idsAllen, REG } from './_estimado.js?v=7c353f878d';

const W = 667.7, D = 299, E = 15, H = 1670, R_CANO = 14.5;
const P = { fi: [310, 125], fd: [-310, 125], ti: [310, -125], td: [-310, -125] }, K = Object.keys(P);
const [PX, PY] = [240, 0];
const Z1 = REG + 60, Z2 = Z1 + E + 325, ZP = Z2 + E;
const TRAMOS = [673, 151, 151, 151, 90], EG = 2.5, ZT = TRAMOS.map((_, i) => ZP + i * EG + TRAMOS.slice(0, i).reduce((a, b) => a + b, 0));   // EG: espesor de cada chapita gancho
const ZTOP = ZT[4] + TRAMOS[4];
const hueco = ([x, y]) => ({ x, y, w: 8.5, d: 8.5, r: 4.25 });
const tabla = (id, z, quinto = false) => ({ ...caja(id, -W / 2, W / 2, -D / 2, D / 2, z, E, 'madera'), huecos: [...K.map((k) => hueco(P[k])), ...(quinto ? [hueco([PX, PY])] : [])] });
const reg = () => K.map((k) => regaton('reg.' + k, P[k]));
const pies = () => K.map((k) => cil('pie.' + k, [...P[k], REG], Z1 - REG, R_CANO));
const esp1 = () => K.map((k) => esparrago('esp1.' + k, P[k], Z1));
const canos = () => K.map((k) => cil('cano.' + k, [...P[k], Z1 + E], Z2 - Z1 - E, R_CANO));
const DIR = [[-1, 0], [0, 1], [0, -1], [1, 0]];
const gancho = (k) => { const z = ZT[k + 1], [dx, dy] = DIR[k], id = 'gancho.' + (k + 1), z0 = z - EG;
  const q = (a, b) => [PX + dx * a - dy * b, PY + dy * a + dx * b];   // a: hacia afuera · b: a lo ancho
  const redondo = Array.from({ length: 13 }, (_, i) => { const t = Math.PI / 2 + Math.PI * i / 12; return q(14 * Math.cos(t), 14 * Math.sin(t)); });
  return [perfil(id + '.base', [q(66, 11), ...redondo, q(66, -11)], z0, EG),
    perfil(id + '.punta', [q(66, 11), q(66, -11), q(69, -11), q(69, 11)], z0, 26)]; };
const tramo = (k) => cil('poste.' + (k + 1), [PX, PY, ZT[k]], TRAMOS[k], R_CANO);
const tornPoste = () => [cil('F.0', [PX, PY, Z2], 2, 20, 'zinc', { eje: [0, 0, -1] }), cil('E.poste.cana', [PX, PY, Z2 - 2], 38, 3, 'zinc', { seg: 14 }), cil('E.poste.cabeza', [PX, PY, Z2 - 2], 3, 7, 'negro', { eje: [0, 0, -1], seg: 24 })];
const s1 = () => [...reg(), ...pies(), ...esp1()];
const s2 = () => [...s1(), tabla('est1', Z1)];
const s3 = () => [...s2(), ...canos()];
const s4 = () => [...s3(), tabla('est2', Z2, true), ...K.flatMap((k) => allen('A.' + k, P[k], Z2 + E))];
const s5 = () => [...s4(), tramo(0), ...tornPoste()];
const perchero = () => [...s5(), ...[0, 1, 2, 3].flatMap((k) => [esparrago('esp3.' + (k + 1), [PX, PY], ZT[k + 1]), ...gancho(k), tramo(k + 1)])];
const IDS_A = idsAllen(K.map((k) => 'A.' + k));

const NA = 7, paso = P_(NA, { yaw: -26, pitch: 16 });
const acostado = (id, x, y, largo) => cil(id, [x, y, R_CANO], largo, R_CANO, 'chapa', { eje: [1, 0, 0] });
const ordenPiezas = () => [
  manta(1400, 960),
  ...[0, 1].map((i) => ({ ...caja('pz.1.' + i, -W / 2, W / 2, -D / 2, D / 2, 0, E, 'madera'), pos: [-300, 220, i * (E + .5)] })),
  { id: 'rotulo.1', tipo: 'texto', txt: '1 · ESTANTES ×2', pos: [-300, 420, .3], alto: 26 },
  ...[0, 1, 2, 3].map((i) => acostado('pz.2.' + i, 160, 380 - i * 40, Z1 - REG)),
  { id: 'rotulo.2', tipo: 'texto', txt: '2 · PATAS ×4', pos: [230, 440, .3], alto: 20 },
  ...[0, 1, 2, 3].map((i) => acostado('pz.3.' + i, 160, 180 - i * 40, Z2 - Z1 - E)),
  { id: 'rotulo.3', tipo: 'texto', txt: '3 · CAÑOS ×4', pos: [330, 230, .3], alto: 20 },
  acostado('pz.4.0', -620, -130, TRAMOS[0]),
  ...[0, 1, 2].map((i) => acostado('pz.5.' + i, -620 + i * 190, -200, 151)), acostado('pz.6', -620 + 3 * 190, -200, 90),
  { id: 'rotulo.4', tipo: 'texto', txt: '4 · POSTE: 1 LARGO, 3 CORTOS Y LA PUNTA', pos: [-300, -280, .3], alto: 20 },
];

export default {
  id: 'm05', version: 1, pasosManual: NA,
  marca: marca('https://dege.com.ar/productos/perchero-industrial-m05/', ['#C8995B', '#1d1d1b', '#ffffff', '#e9e4d6']),
  materiales: MATS('#232323', { madera: { color: '#C99A5E' } }),
  inventario: [{ id: 'C', n: 4, label: 'C · Regatones' }, { id: 'B', n: 8, label: 'B · Espárragos' }, { id: 'A', n: 4, label: 'A · Tornillos Allen cortos' }, { id: 'E', n: 1, label: 'E · Tornillo Allen largo' }, { id: 'F', n: 1, label: 'F · Chapita redonda' }, { id: 'D', n: 4, label: 'D · Chapitas gancho' }],
  textos: textos({
    nombre: 'Perchero industrial con banco', codigo: 'M05', cabecera: 'Perchero con banco M05', sust: 'perchero', art: 'el',
    ladoCuerpo: 'Un banco de dos niveles y un poste con cuatro ganchos. Seguí los pasos y girá el modelo para ver cada unión.',
    datos: [['layers', '15 piezas', '+ 22 herrajes'], ['steps', `${NA} pasos`, 'llave incluida'], ['box', '68 × 30 × 167', 'cm · ancho, fondo y alto']],
    momTitulo: 'Tu perchero,<br><em>de abajo hacia arriba</em>', momCuerpo: 'Primero el banco y después el poste con los ganchos. La llave viene en la caja.',
    finCuerpo: 'Sentate a ponerte las zapatillas, colgá el abrigo en el poste y dejá el calzado abajo.',
    finTip: 'Apoyalo contra la pared. Cada tanto, repasá los tornillos. ¡Mandanos una foto cuando lo tengas armado!',
  }),
  cotas: { w: 68, d: 30, h: 167, unidad: 'cm', caja: [-W / 2, W / 2, -D / 2, D / 2, 0, H], lineas: [
    [[W / 2, D / 2, 0], [-W / 2, D / 2, 0], [0, 80, 0], 68],
    [[-W / 2, D / 2, 0], [-W / 2, -D / 2, 0], [-70, 0, 0], 30],
    [[-W / 2, -D / 2, 0], [-W / 2, -D / 2, H], [-90, 0, 0], 167],
  ] },
  escenas: [
    { id: 'portada', grupo: 'Portada', vista: { yaw: -24, pitch: 12 }, piezas: perchero(), mueven: [] },
    {
      id: 'orden', grupo: 'Antes de empezar', titulo: 'Ordená las piezas', titular: 'Revisá que estén todas',
      subs: { a: ['Sacá todo de la caja: 2 estantes, 4 patas, 4 caños y los 5 tramos del poste.', 'El número es el que vas a ver en cada paso.'], b: [], tip: 'El asiento es la tabla con 5 agujeros: el quinto es para el poste.' },
      usa: ['1 · Estantes ×2', '2 · Patas ×4', '3 · Caños ×4', '4 · Tramos del poste ×5'],
      elegir: [{ m: ['pz.1'], t: 'Los 2 estantes del banco.' }, { m: ['pz.2'], t: 'Las 4 patas cortas.' }, { m: ['pz.3'], t: 'Los 4 caños entre los estantes.' }, { m: ['pz.4', 'pz.5', 'pz.6'], t: 'El poste: un caño de 67,3 cm, tres de 15,1 y la punta cerrada de 9.' }],
      cuenta: { fijo: '15 piezas' }, encuadrarTodo: true, vista: { yaw: -6, pitch: 64 }, piezas: ordenPiezas(), resaltar: ['pz.4'], mueven: [mover('pz.4', 60)],
    },
    {
      id: 'herrajes', grupo: 'Antes de empezar', titulo: 'Contá los herrajes', titular: 'Contá antes de armar',
      subs: { a: ['Separá los herrajes por tipo.', 'Tocá cada grupo a medida que lo contás.'], b: [], tip: 'De los 5 tornillos Allen, uno es más largo: guardalo para el poste.' },
      usa: ['Llave incluida'], check: [[8, 'B · Espárragos'], [4, 'A · Tornillos Allen cortos'], [1, 'E · Tornillo Allen largo'], [1, 'F · Chapita redonda'], [4, 'D · Chapitas gancho'], [4, 'C · Regatones'], [1, 'Llave Allen']],
      cuenta: { fijo: '22 herrajes · 1 llave' }, encuadrarTodo: true, vista: { yaw: -6, pitch: 56 },
      piezas: herrajes([{ letra: 'B', n: 8, tipo: 'esparrago' }, { letra: 'A', n: 4, tipo: 'allen' }, { letra: 'E', n: 1, tipo: 'allen', largo: 42 }, { letra: 'F', n: 1, piezas: (cx, y) => [cil('h.F.0', [cx, y - 10, 0], 2, 17, 'zinc'), cil('h.F.luz', [cx, y - 10, 2.1], .2, 3.5, 'oscuro', { sinContorno: true, sinAristas: true })] }, { letra: 'D', n: 4, conCantidad: 1, piezas: (cx, y) => [0, 1].flatMap((i) => [caja(`h.D.${i}.base`, cx - 9 + (i ? -20 : 20), cx + 9 + (i ? -20 : 20), y - 50, y, 0, 2.5, 'negro'), caja(`h.D.${i}.punta`, cx - 9 + (i ? -20 : 20), cx + 9 + (i ? -20 : 20), y - 52, y - 50, 0, 20, 'negro')]) }, { letra: 'C', n: 4, tipo: 'regaton' }]), resaltar: ['llave'], mueven: [mover('llave', 90)],
    },
    paso(1, 'patas', 'Las patas', ['Enroscá un regatón C en una punta de cada pata y un espárrago B en la otra.'], [manta(), ...s1()], {
      usa: ['2 · Patas ×4', 'C · Regatones ×4', 'B · Espárragos ×4'], hw: { C: 4, B: 4 }, titular: 'Regatón abajo, espárrago arriba', resaltar: ['reg', 'esp1'], unir: ['pie'],
      subs: { a: ['Enroscá un regatón C en una punta de cada pata y un espárrago B en la otra, hasta la mitad.'], b: [], tip: 'Si el regatón ya viene puesto, seguí con el espárrago.' },
      mueven: [mover('reg', 40, [0, 0, -1], 0), mover('esp1', 70, [0, 0, 1], .5)], vista: { yaw: -24, pitch: 30 },
    }),
    paso(2, 'est1', 'El estante de abajo', ['Apoyá un estante haciendo coincidir cada espárrago con su agujero.'], [manta(), ...s2()], {
      usa: ['1 · Estante'], titular: 'Cada espárrago, en su agujero', resaltar: ['est1'], unir: ['pie', 'esp1'], mueven: [mover('est1', 120, [0, 0, 1], 0)], vista: { yaw: -24, pitch: 26 },
    }),
    paso(3, 'canos', 'Los caños', ['Enroscá un caño en cada espárrago, a mano.'], [manta(), ...s3()], {
      usa: ['3 · Caños ×4'], titular: 'Uno en cada esquina', resaltar: ['cano'], unir: ['est1'],
      mueven: K.map((k, i) => mover('cano.' + k, 130, [0, 0, 1], i * .25)), vista: { yaw: -24, pitch: 24 },
    }),
    paso(4, 'est2', 'El asiento', ['Apoyá el estante de 5 agujeros: el quinto agujero queda del lado donde querés el poste.'], [manta(), ...s4()], {
      usa: ['1 · Estante de 5 agujeros', 'A · Tornillos Allen ×4', 'Llave'], hw: { A: 4 }, titular: 'Un tornillo en cada esquina', resaltar: ['est2', ...K.map((k) => 'A.' + k)], unir: ['cano'],
      subs: { a: ['Apoyá el estante de 5 agujeros: el quinto agujero queda del lado donde querés el poste.'], b: ['En las cuatro esquinas, poné un tornillo Allen A.', 'Ajustalos con la llave.'], tip: 'El quinto agujero queda libre: ahí va el poste.' },
      mueven: [mover('est2', 120, [0, 0, 1], 0), mover(K.map((k) => 'A.' + k), 60, [0, 0, 1], .6)],
      fases: { pieza: ['est2'], hw: IDS_A, retener: K.map((k) => 'A.' + k), ocultarEnA: IDS_A, ref: 'A.fi', vistaB: { yaw: -24, pitch: 52 }, titularB: 'Un tornillo en cada caño', herramienta: { tipo: 'allen', pos: [...P.fi, Z2 + E + 3] } },
      vista: { yaw: -24, pitch: 24 },
    }),
    paso(5, 'poste', 'El poste', ['Pará el caño más largo sobre el quinto agujero.'], s5(), {
      usa: ['4 · Caño largo del poste', 'F · Chapita redonda', 'E · Tornillo Allen largo', 'Llave Allen'], hw: { E: 1, F: 1 }, titular: 'Sobre el quinto agujero', resaltar: ['poste.1', 'E', 'F'], unir: ['est2'],
      subs: { a: ['Pará el caño más largo sobre el quinto agujero.'], b: ['Desde abajo del asiento, pasá el tornillo largo E por la chapita F.', 'Enroscalo en el caño y ajustalo con la llave.'], tip: 'Es más fácil entre dos: una persona sostiene el caño y la otra atornilla.' },
      mueven: [mover('poste.1', 200, [0, 0, 1], 0), mover(['E', 'F'], 60, [0, 0, -1], .6)],
      fases: { pieza: ['poste.1'], hw: ['E.poste.cabeza', 'F.0'], retener: ['E+F'], ocultarEnA: ['E', 'F'], ref: 'E.poste', vistaB: { yaw: -26, pitch: -24 }, titularB: 'La chapita y el tornillo largo, desde abajo', herramienta: { tipo: 'allen', pos: [PX, PY, Z2 - 5], eje: [0, 0, -1] } },
      vista: { yaw: -26, pitch: 10 },
    }),
    paso(6, 'ganchos', 'Los ganchos y los tramos cortos', ['En la punta del poste, poné un espárrago B, un gancho D y un tramo corto.', 'Repetí tres veces más: el último es la punta cerrada.'], [manta(), ...perchero()], {
      usa: ['4 · Tramos cortos ×4', 'D · Chapitas gancho ×4', 'B · Espárragos ×4'], hw: { D: 4, B: 4 }, titular: 'Un gancho en cada unión', resaltar: ['gancho', 'poste.2', 'poste.3', 'poste.4', 'poste.5', 'esp3'], unir: ['poste.1'],
      subs: { a: ['En la punta del poste, enroscá un espárrago B hasta la mitad.', 'Apoyá una chapita gancho D y enroscá encima un tramo corto.', 'Repetí tres veces más: el último es la punta cerrada.'], b: [], tip: 'Antes de ajustar cada tramo, girá el gancho hacia donde lo quieras.' },
      mueven: [1, 2, 3, 4].map((k) => mover(['esp3.' + k, 'gancho.' + k, 'poste.' + (k + 1)], 90 + k * 60, [0, 0, 1], k * .25)),
      vista: { yaw: -26, pitch: 12 },
    }),
    paso(7, 'revisar', 'Revisá que esté firme', ['Repasá los 5 tornillos con la llave.', 'Si algo se mueve, ajustalo un poco más.'], [manta(), ...perchero()], {
      usa: ['Llave'], titular: 'Que no se mueva nada', sinFantasma: true, resaltar: ['A', 'E'], vista: { yaw: -34, pitch: 12 },
    }),
    { id: 'fin', grupo: 'Listo', vista: { yaw: -24, pitch: 12 }, piezas: perchero(), mueven: [] },
  ],
};
