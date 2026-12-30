const RAD = Math.PI / 180;
const mul = (A, B) => A.map((f) => [0, 1, 2].map((j) => f[0] * B[0][j] + f[1] * B[1][j] + f[2] * B[2][j]));
const ap = (A, v) => A.map((f) => f[0] * v[0] + f[1] * v[1] + f[2] * v[2]);
export const Rx = (g) => { const c = Math.cos(g * RAD), s = Math.sin(g * RAD); return [[1, 0, 0], [0, c, -s], [0, s, c]]; };
export const Ry = (g) => { const c = Math.cos(g * RAD), s = Math.sin(g * RAD); return [[c, 0, s], [0, 1, 0], [-s, 0, c]]; };
export const Rz = (g) => { const c = Math.cos(g * RAD), s = Math.sin(g * RAD); return [[c, -s, 0], [s, c, 0], [0, 0, 1]]; };
const aEuler = (m) => {   // orden XYZ, como three.js
  const y = Math.asin(Math.max(-1, Math.min(1, m[0][2])));
  const [x, z] = Math.abs(m[0][2]) < .99999 ? [Math.atan2(-m[1][2], m[2][2]), Math.atan2(-m[0][1], m[0][0])] : [Math.atan2(m[2][1], m[1][1]), 0];
  return [x / RAD, y / RAD, z / RAD];
};
export function rigido(ps, R, t = [0, 0, 0]) {
  return ps.map((p) => {
    const pos = ap(R, p.pos || [0, 0, 0]).map((n, i) => n + t[i]);
    if (p.tipo === 'texto' || p.tipo === 'insignia') return { ...p, pos };
    if (p.tipo === 'cilindro' && !p.rotacion) return { ...p, pos, eje: ap(R, p.eje || [0, 0, 1]) };
    const [a, b, c] = p.rotacion || [0, 0, 0];
    return { ...p, pos, rotacion: aEuler(mul(R, mul(Rx(a), mul(Ry(b), Rz(c))))) };
  });
}
export const punto = (v, R, t = [0, 0, 0]) => ap(R, v).map((n, i) => n + t[i]);
export const prefijo = (ps, pre) => ps.map((p) => ({ ...p, id: pre + p.id }));
