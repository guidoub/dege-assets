import { cil, caja, perfil, mover, regaton, allen, idsAllen } from './_estimado.js?v=cb85631e72';
import { rigido, prefijo, Rz } from './_rigido.js?v=cb85631e72';

export const COLOR = '#77773F';
const REGX = 20, R = 11, XL = 284, YL = 298, L_DEL = 325, L_TRAS = 665, T = 2;
const ZD = REGX + L_DEL, ZT = REGX + L_TRAS;                 // 345 y 685: puntas de las patas
const DIAG = Math.hypot(2 * XL, 2 * YL), H_TR = 40, E_TR = 20;
const PEND = (52) / DIAG, Z0 = ZD - 6;                        // el travesaño baja 5 cm de adelante hacia atrás
const reg = (id, x, y) => cil(id, [x, y, 0], REGX, 10, 'negro');
function travesano(id, sx, muesca) {
  const g = Math.atan2(-2 * YL, -2 * sx * XL) * 180 / Math.PI, z = (d) => -PEND * d, a = R - 2, b = DIAG - R + 2, c = DIAG / 2, m = 11.5;
  const arr = [[c - m, z(c - m)], [c - m, z(c - m) - H_TR / 2], [c + m, z(c + m) - H_TR / 2], [c + m, z(c + m)]];
  const aba = [[c + m, z(c + m) - H_TR], [c + m, z(c + m) - H_TR / 2], [c - m, z(c - m) - H_TR / 2], [c - m, z(c - m) - H_TR]];
  const puntos = [[a, z(a) - H_TR], ...(muesca === 'abajo' ? aba.slice().reverse() : []), [b, z(b) - H_TR], [b, z(b)], ...(muesca === 'arriba' ? arr.slice().reverse() : []), [a, z(a)]];
  const u = [Math.cos(g * Math.PI / 180), Math.sin(g * Math.PI / 180)];
  return { id, tipo: 'perfil', puntos, pos: [sx * XL - u[1] * E_TR / 2, YL + u[0] * E_TR / 2, Z0], z0: 0, z1: E_TR, mat: 'chapa', rotacion: [90, g, 0] };
}
const pata = (n, sx, muesca) => [
  cil(`${n}.corto`, [sx * XL, YL, REGX], L_DEL, R), cil(`${n}.alto`, [-sx * XL, -YL, REGX], L_TRAS, R), travesano(`${n}.travesano`, sx, muesca)];
export const patas = () => [...pata('2', -1, 'arriba'), ...pata('3', 1, 'abajo')];
export const regatones = () => [reg('A.2a', -XL, YL), reg('A.2b', XL, -YL), reg('A.3a', XL, YL), reg('A.3b', -XL, -YL)];
const ZC = Z0 - PEND * DIAG / 2;                               // cara de arriba del cruce
export const tornB = () => [cil('B.cana', [0, 0, ZC], 58, 3.5, 'zinc', { eje: [0, 0, -1], seg: 14 }), cil('B.cabeza', [0, 0, ZC], 3, 8.5, 'negro', { seg: 24 }), cil('C', [0, 0, ZC - H_TR - 7], 7, 6.5, 'zinc', { seg: 6 })];
export const Z_CRUCE = ZC + 3;

const YJ = -115, FRENTE = 318, ZF = ZD + T;
const A_AS = Math.atan2(38, FRENTE - YJ) * 180 / Math.PI, ZJ = ZF - 38;            // asiento: baja 38 mm hacia atrás
const YTOP = -272, A_RE = Math.atan2(ZT + T - ZJ, YTOP - YJ) * 180 / Math.PI;      // respaldo
const largo = (dy, dz) => Math.hypot(dy, dz), LA = largo(FRENTE - YJ, 38), LR = largo(YTOP - YJ, ZT + T - ZJ);
const redondo = (x0, x1, y0, y1, r) => { const p = [], q = (cx, cy, a) => { for (let i = 0; i <= 6; i++) { const t = (a + 90 * i / 6) * Math.PI / 180; p.push([cx + r * Math.cos(t), cy + r * Math.sin(t)]); } }; q(x1 - r, y0 + r, -90); q(x1 - r, y1 - r, 0); q(x0 + r, y1 - r, 90); q(x0 + r, y0 + r, 180); return p; };
const ranura = (x, y, l) => ({ x, y, w: 4, d: l, r: 2 });
const ranuras = (L) => [ranura(-105, L * .5, 85), ranura(0, L * .5, 175), ranura(105, L * .5, 85)];
const TRAMOS = [[-292, -132], [-88, 88], [132, 292]];          // entre tramo y tramo pasan los travesaños
const BOLTS = [-275, -150, -72, -25, 25, 72, 150, 275];
const pestana = (id, y) => TRAMOS.map(([a, b], i) => ({ id: `${id}.pestana.${i}`, tipo: 'perfil', puntos: redondo(a, b, -24, 0, 5), pos: [0, y, ZJ], z0: 0, z1: T, mat: 'chapa', rotacion: [90, 0, 0],
  huecos: BOLTS.filter((x) => x > a && x < b).map((x) => ({ x, y: -13, w: 5, d: 5, r: 2.5 })) }));
export const asiento = () => [
  perfil('1.as.plano', redondo(-300, 300, 0, LA, 12), 0, T, 'chapa', { pos: [0, YJ, ZJ - T], rotacion: [A_AS, 0, 0], huecos: [...ranuras(LA), ...[-XL, XL].map((x) => ({ x, y: LA - (FRENTE - YL), w: 8, d: 8, r: 4 }))] }),
  { id: '1.as.frente', tipo: 'perfil', puntos: redondo(-292, 292, -24, 0, 5), pos: [0, FRENTE, ZF - 1], z0: 0, z1: T, mat: 'chapa', rotacion: [90, 0, 0] },
  ...pestana('1.as', YJ + T)];
export const respaldo = () => [
  perfil('1.re.plano', redondo(-300, 300, 0, LR, 12), 0, T, 'chapa', { pos: [0, YJ - T, ZJ], rotacion: [A_RE, 0, 0], huecos: ranuras(LR) }),
  perfil('1.re.arriba', redondo(-300, 300, -YL - 16, YTOP, 10), ZT, T, 'chapa', { huecos: [-XL, XL].map((x) => ({ x, y: -YL, w: 8, d: 8, r: 4 })) }),
  ...pestana('1.re', YJ)];
export const bulones = () => BOLTS.flatMap((x, i) => [
  cil(`D.${i}.cana`, [x, YJ - T, ZJ - 13], 12, 2, 'zinc', { eje: [0, 1, 0], seg: 10 }), cil(`D.${i}.cabeza`, [x, YJ - T, ZJ - 13], 2.6, 5, 'zinc', { eje: [0, -1, 0], seg: 18 }),
  cil(`E.${i}`, [x, YJ + T, ZJ - 13], 4, 4.6, 'zinc', { eje: [0, 1, 0], seg: 6 })]);
export const F_ID = ['as0', 'as1', 're0', 're1'];
const F_POS = { as0: [-XL, YL, ZD + 1.5], as1: [XL, YL, ZD + 1.5], re0: [-XL, -YL, ZT + T], re1: [XL, -YL, ZT + T] };
export const tornF = () => F_ID.flatMap((k) => allen('F.' + k, F_POS[k].slice(0, 2), F_POS[k][2]));
export const IDS_F = idsAllen(F_ID.map((k) => 'F.' + k)), POS_F = F_POS;
export const IDS_DE = BOLTS.flatMap((_, i) => [`D.${i}.cana`, `D.${i}.cabeza`, `E.${i}`]);
export const POS_D0 = [BOLTS[0], YJ - T - 2.6, ZJ - 13];
export const estructura = () => [...regatones(), ...patas(), ...tornB()];
export const chapas = () => [...asiento(), ...respaldo(), ...bulones()];
export const sillon = () => [...estructura(), ...chapas(), ...tornF()];
export const ALTO = ZT + T + 3;
export const chapitas = (ps = [[-XL, YL], [XL, -YL], [XL, YL], [-XL, -YL]]) => ps.map(([x, y], i) => cil('4.' + i, [x, y, REGX - 3], 2, 28, 'zinc', { seg: 36 }));

const MX = 273, MY = 213, ZM = REGX + 325;
const PM = { a: [MX, MY], b: [-MX, MY], c: [MX, -MY], d: [-MX, -MY] }, KM = Object.keys(PM);
export const mReg = () => KM.map((k) => reg('mA.' + k, ...PM[k]));
export const mCanos = () => KM.map((k) => cil('m2.' + k, [...PM[k], REGX], 325, R));
export const mChapa = () => [
  perfil('m1.plano', redondo(-285, 285, -225, 225, 12), ZM, T, 'chapa', { huecos: [...KM.map((k) => ({ x: PM[k][0], y: PM[k][1], w: 8, d: 8, r: 4 })), { x: 0, y: -55, w: 85, d: 4, r: 2 }, { x: 0, y: 0, w: 175, d: 4, r: 2 }, { x: 0, y: 55, w: 85, d: 4, r: 2 }] }),
  ...[[225, 't0'], [-223, 't1']].map(([y, n]) => ({ id: 'm1.' + n, tipo: 'perfil', puntos: redondo(-272, 272, -24, 0, 4), pos: [0, y, ZM + T], z0: 0, z1: T, mat: 'chapa', rotacion: [90, 0, 0] })),
  caja('m1.l0', 283, 285, -212, 212, ZM - 22, 23), caja('m1.l1', -285, -283, -212, 212, ZM - 22, 23)];
export const mTorn = () => KM.flatMap((k) => allen('mB.' + k, PM[k], ZM + T));
export const IDS_MB = idsAllen(KM.map((k) => 'mB.' + k)), POS_MB = [...PM.a, ZM + T + 3];
export const mesita = () => [...mReg(), ...mCanos(), ...mChapa(), ...mTorn()];

export const situar = (ps, pre, giro, t) => rigido(prefijo(ps, pre), Rz(giro), t);

export const chapaSuelta = (id, x, y, n = 1) => Array.from({ length: n }, (_, i) => perfil(`${id}.${i}`, redondo(-300, 300, -217, 217, 12), i * 3, T, 'chapa', { pos: [x, y, i * 3], huecos: ranuras(0).map((h) => ({ ...h })) }));
export const pataSuelta = (id, n, x, y) => {        // acostada en la manta: d → X, z → −Y
  const base = travesano('x', 1, n === '2' ? 'arriba' : 'abajo');
  return [{ ...base, id: id + '.travesano', pos: [x, y, 1], rotacion: undefined },
    cil(id + '.corto', [x, y + 6, R], L_DEL, R, 'chapa', { eje: [0, -1, 0] }), cil(id + '.alto', [x + DIAG, y - (Z0 - ZT), R], L_TRAS, R, 'chapa', { eje: [0, -1, 0] })];
};

export function pasosSillon(mk, manta) {
  const M = () => manta();
  return [
    mk(1, 'regatones', 'Los regatones', ['Enroscá un regatón A en cada punta de abajo de las patas 2 y 3.'], [M(), ...patas(), ...regatones()], {
      usa: ['2 · Pata A', '3 · Pata B', 'A · Regatones ×4'], hw: { A: 4 }, titular: 'Cuatro, uno por caño', resaltar: ['A'], unir: ['2', '3'],
      subs: { a: ['Enroscá un regatón A en cada punta de abajo de las patas 2 y 3.'], b: [], tip: '¿Va sobre pasto? Antes de enroscarlos, poné una chapita 4 entre el caño y el regatón.' },
      mueven: [mover('A', 60, [0, 0, -1])], vista: { yaw: -26, pitch: 10 } }),
    mk(2, 'encastre', 'Encastrá las patas', ['Cruzá las patas 2 y 3 en X y encastralas por las muescas del centro.', 'La pata 2 tiene la muesca hacia arriba y va por debajo de la 3.'], [M(), ...regatones(), ...patas()], {
      usa: ['2 · Pata A', '3 · Pata B'], titular: 'La 3 entra desde arriba', resaltar: ['3', 'A.3a', 'A.3b'], unir: ['2'],
      subs: { a: ['Cruzá las patas 2 y 3 en X y encastralas por las muescas del centro.', 'La pata 2 tiene la muesca hacia arriba y va por debajo de la 3.'], b: [], tip: 'Los dos caños altos quedan atrás. Si los travesaños no quedan a la misma altura, están al revés.' },
      mueven: [mover(['3', 'A.3a', 'A.3b'], 150)], vista: { yaw: -26, pitch: 26 } }),
    mk(3, 'cruce', 'Fijá el cruce', ['Pasá el tornillo B por el agujero del cruce, de arriba hacia abajo.', 'Poné la tuerca C por debajo.'], [M(), ...estructura()], {
      usa: ['B · Tornillo largo', 'C · Tuerca', 'H · Llave Allen'], hw: { B: 1, C: 1 }, titular: 'Un tornillo largo y su tuerca', resaltar: ['B', 'C'], unir: ['2.travesano', '3.travesano'],
      subs: { a: ['Pasá el tornillo B por el agujero del cruce, de arriba hacia abajo.', 'Poné la tuerca C por debajo.'], b: ['Sostené la tuerca y ajustá el tornillo con la llave Allen H.'], tip: 'La parte redondeada de la tuerca va hacia abajo.' },
      mueven: [mover('B', 110), mover('C', 60, [0, 0, -1], .5)],
      fases: { pieza: ['C'], hw: ['B.cana', 'B.cabeza'], retener: [], ref: 'B', vistaB: { yaw: -26, pitch: 40 }, titularB: 'Con la llave Allen H', herramienta: { tipo: 'allen', pos: [0, 0, Z_CRUCE] } }, vista: { yaw: -26, pitch: 24 } }),
    mk(4, 'chapas', 'Uní las dos chapas', ['Juntá las dos chapas 1 por el lado de las pestañas, formando una «L».', 'Hacé coincidir los 8 agujeros.'], [M(), ...rigido(chapas(), Rz(0), [0, 0, -ZJ + 26])], {
      usa: ['1 · Chapas ×2', 'D · Tornillos ×8', 'E · Tuercas ×8', 'G · Llave', 'Destornillador Phillips'], hw: { D: 8, E: 8 }, titular: 'Formando una «L»', resaltar: ['1.as', '1.re', 'D', 'E'],
      subs: { a: ['Juntá las dos chapas 1 por el lado de las pestañas, formando una «L».', 'Hacé coincidir los 8 agujeros.'], b: ['Poné un tornillo D y una tuerca E en cada agujero.', 'Sostené la tuerca con la llave G y ajustá con el destornillador.'], tip: 'Poné los 8 tornillos flojos y recién después ajustalos.' },
      mueven: [mover('1.as', 110, [0, 1, 0]), mover('1.re', 110, [0, -1, 0]), mover('D', 70, [0, -1, 0], .6), mover('E', 60, [0, 1, 0], .6)],
      fases: { pieza: ['1.as', '1.re'], hw: IDS_DE, retener: ['D', 'E'], ocultarEnA: IDS_DE, ref: 'D.0', vistaB: { yaw: 152, pitch: 8 }, titularB: 'Tornillo de un lado, tuerca del otro', herramienta: { tipo: 'phillips', pos: [POS_D0[0], POS_D0[1], 13], eje: [0, -1, 0] } }, vista: { yaw: -34, pitch: 24 } }),
    mk(5, 'apoyar', 'Apoyá las chapas', ['Apoyá las chapas sobre la estructura: cada perforación, sobre un caño.', 'Atrás, los travesaños entran en los huecos entre las pestañas.'], [M(), ...estructura(), ...chapas()], {
      usa: ['Las chapas ya unidas'], titular: 'Que encastre atrás', dos: true, resaltar: ['1', 'D', 'E'], unir: ['2', '3'], mueven: [mover(['1', 'D', 'E'], 180)], vista: { yaw: -30, pitch: 18 } }),
    mk(6, 'fijar', 'Fijá las chapas', ['Poné los 4 tornillos F: primero los dos del asiento y después los dos del respaldo.'], [M(), ...sillon()], {
      usa: ['F · Tornillos Allen ×4', 'H · Llave Allen'], hw: { F: 4 }, titular: 'Primero el asiento, después el respaldo', resaltar: ['F'], unir: ['1.as', '1.re'],
      subs: { a: ['Poné los 4 tornillos F: primero los dos del asiento y después los dos del respaldo.'], b: ['Ajustalos de a poco, uno y otro, con la llave Allen H.'], tip: 'No ajustes ninguno del todo hasta tener los cuatro puestos.' },
      mueven: [mover(['F.as0', 'F.as1'], 80), mover(['F.re0', 'F.re1'], 80, [0, 0, 1], .6)],
      fases: { pieza: ['1.as', '1.re'], hw: IDS_F, retener: [], ref: 'F.as1', vistaB: { yaw: -30, pitch: 40 }, titularB: 'De a poco, los cuatro', herramienta: { tipo: 'allen', pos: [F_POS.as1[0], F_POS.as1[1], F_POS.as1[2] + 3] } }, vista: { yaw: -30, pitch: 22 } }),
  ];
}
