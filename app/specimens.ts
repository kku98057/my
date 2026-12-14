import * as T from "three";
import { finishes } from "./materials";

const { sin, cos, PI, pow } = Math;
const tau = PI * 2;
const point = (x: number, y: number, z = 0) => new T.Vector3(x, y, z);
type Surface = (u: number, v: number) => T.Vector3;
function surface(cols: number, rows: number, at: Surface) {
  const geometry = new T.PlaneGeometry(1, 1, cols, rows);
  const { position, uv } = geometry.attributes;
  for (let i = 0; i < position.count; i++) {
    const p = at(uv.getX(i), uv.getY(i));
    position.setXYZ(i, p.x, p.y, p.z);
  }
  geometry.computeVertexNormals();
  return geometry;
}

function butterfly(
  group: T.Group,
  materials: T.Material[],
  pearl: ReturnType<typeof ornaments>,
) {
  const wings: T.Group[] = [];
  // Each set of control points describes one continuous outer margin
  // between the two attachment points on the thorax.
  const margins = [
    [
      [0.28, 1.03],
      [0.94, 1.94],
      [1.88, 2.61],
      [2.94, 3.03],
      [3.72, 3.19],
      [4.07, 2.97],
      [3.94, 2.35],
      [3.66, 1.61],
      [3.32, 0.9],
      [2.86, 0.29],
      [2.2, -0.12],
      [1.23, -0.33],
      [0.36, -0.34],
    ],
    [
      [0.43, 0.26],
      [1.56, 0.47],
      [2.48, 0.38],
      [2.92, -0.08],
      [2.95, -0.86],
      [2.62, -1.56],
      [2.24, -2.14],
      [2.26, -2.88],
      [2.37, -3.42],
      [2.03, -3.22],
      [1.61, -2.52],
      [1.05, -2.2],
      [0.57, -1.63],
      [0.24, -0.79],
    ],
  ];
  for (const [k, points] of margins.entries()) {
    const count = k ? 10 : 12;
    const margin = new T.CatmullRomCurve3(points.map(([x, y]) => point(x, y)));
    const at: Surface = (u, v) => {
      const out = margin.getPointAt(u);
      const scallop = sin(u * PI * count) ** 2;
      const r = v * (1 + 0.029 * scallop * pow(v, 4));
      const x = 0.09 + (out.x - 0.09) * r;
      const y =
        (k ? -0.15 : 0.29) * (1 - v) +
        out.y * r +
        0.15 * sin(PI * v) * cos(u * PI);
      const z =
        (k ? -0.24 : 0.08) +
        (0.22 + 0.28 * sin(u * 5)) * sin(PI * v) +
        0.063 * scallop * sin(v * 2.65) +
        0.14 * v * sin(u * 14) * v;
      return point(x, y, z);
    };
    const membrane = surface(228, 62, at);
    const wing = new T.Group();
    wing.add(new T.Mesh(membrane, materials[k]));
    function filament(
      steps: number,
      radius: number,
      curve: (t: number) => T.Vector3,
    ) {
      const path = new T.CatmullRomCurve3(
        Array.from({ length: steps + 1 }, (_, j) => curve(j / steps)),
      );
      wing.add(
        new T.Mesh(
          new T.TubeGeometry(path, steps, radius, 5, false),
          materials[5],
        ),
      );
    }
    filament(220, 0.018, (t) => at(t, 1));
    for (let i = 0; i <= count; i++) {
      filament(24, i === 0 ? 0.023 : 0.009, (t) => at(i / count, t));
    }
    for (const sign of [-1, 1]) {
      const side = wing.clone();
      side.scale.x = sign;
      wings.push(side);
      group.add(side);
    }
  }
  pearl(0, 0.19, 0.06, 0.205, 0.52, 0.23);
  pearl(0, 0.77, 0.08, 0.185, 0.19, 0.18);
  for (let j = 0; j < 11; j++) {
    const r = 0.157 - 0.008 * j + 0.026 * sin(j * 0.45);
    pearl(0, -0.32 - 0.153 * j, -0.045 * j, r, 0.153, r);
  }
  for (const s of [-1, 1]) {
    pearl(0.125 * s, 0.795, 0.165, 0.085, 0.115, 0.09);
    const antenna = new T.CatmullRomCurve3([
      point(0.065 * s, 0.88, 0.14),
      point(0.18 * s, 1.36, 0.25),
      point(0.61 * s, 1.93, 0.29),
      point(0.77 * s, 2.32, 0.2),
    ]);
    group.add(
      new T.Mesh(
        new T.TubeGeometry(antenna, 40, 0.022, 7, false),
        materials[5],
      ),
    );
    pearl(0.77 * s, 2.32, 0.2, 0.049, 0.124, 0.045);
    for (let k = 0; k < 3; k++) {
      const leg = new T.CatmullRomCurve3([
        point(0.1 * s, 0.43 - k * 0.22, -0.04),
        point(s * (0.4 + 0.11 * k), 0.48 - 0.32 * k, -0.44),
        point(s * (0.64 + 0.09 * k), 0.88 - 0.62 * k, -0.6),
        point(s * (0.8 + 0.12 * k), 0.91 - 0.66 * k, -0.77),
      ]);
      group.add(
        new T.Mesh(new T.TubeGeometry(leg, 20, 0.018, 6, false), materials[5]),
      );
    }
  }
  return (t: number, energy: number) => {
    const beat = sin(2.1 * t + 0.45 * sin(3 * t)) + 0.15 * sin(4.2 * t);
    wings.forEach((w, i) => {
      const rear = i > 1;
      const lift =
        (rear ? 0.1 : 0.23) +
        0.18 * beat +
        energy * (0.45 + 0.4 * sin(9 * t)) +
        (rear ? 0.09 * sin(2.1 * t - 1) : 0);
      w.rotation.y = i % 2 ? -lift : lift;
      w.rotation.z = (i % 2 ? 1 : -1) * (rear ? -0.04 : 0.04) * beat;
    });
  };
}

function flower(
  group: T.Group,
  m: T.Material[],
  pearl: ReturnType<typeof ornaments>,
) {
  const petals: { mesh: T.Mesh; level: number; a: number }[] = [];
  for (let level = 0; level < 5; level++) {
    const count = 11 - level;
    const length = 3.88 - level * 0.55;
    const geometry = surface(34, 52, (u, v) => {
      const side = u * 2 - 1;
      const w = pow(Math.max(0, sin(PI * v)), 0.66) * (1 + 0.54 * v);
      return point(
        side * w * length * 0.234,
        0.23 + length * v,
        0.48 * side * side * w +
          0.17 * v * sin(u * 9) +
          0.7 * sin(v * PI) -
          0.56 * pow(v, 5) +
          level * 0.04,
      );
    });
    for (let j = 0; j < count; j++) {
      const mesh = new T.Mesh(geometry, m[2]);
      const a = (tau * j) / count + level * 2.4;
      mesh.rotation.order = "ZXY";
      mesh.rotation.z = a;
      mesh.rotation.y = 0.19 + 0.07 * cos(j * 9);
      mesh.position.z = level * 0.077;
      petals.push({ mesh, level, a });
      group.add(mesh);
    }
  }
  for (let j = 0; j < 64; j++) {
    const a = j * 2.39996,
      r = 0.62 * Math.sqrt(j / 64);
    const tip = point(
      r * cos(a),
      r * sin(a),
      1.6 - r * 0.89 + 0.1 * sin(j * 8),
    );
    const path = new T.LineCurve3(point(0.2 * tip.x, 0.2 * tip.y, 0.42), tip);
    group.add(new T.Mesh(new T.TubeGeometry(path, 2, 0.011, 4), m[5]));
    pearl(tip.x, tip.y, tip.z, 0.054, 0.054, 0.1);
  }
  return (t: number, energy: number) => {
    for (const { mesh, level, a } of petals) {
      mesh.rotation.x =
        0.065 +
        level * 0.135 +
        0.095 * sin(t * 1.5 + a * 0.6 + level * 0.3) +
        energy * 0.68;
    }
  };
}

function jellyfish(
  group: T.Group,
  m: T.Material[],
  pearl: ReturnType<typeof ornaments>,
) {
  const crown = new T.Group();
  group.add(crown);
  for (let k = 0; k < 2; k++) {
    const dome = surface(240, 72, (u, v) => {
      const a = u * tau;
      const rad =
        (2.5 - 0.45 * k) *
        sin(v * 1.83) *
        (0.99 + 0.027 * cos(24 * a) + 0.018 * cos(12 * a));
      return point(
        rad * cos(a),
        1.15 +
          (2.01 - k * 0.32) * cos(v * 1.83) +
          0.126 * sin(24 * a) * pow(v, 8),
        rad * sin(a),
      );
    });
    crown.add(new T.Mesh(dome, m[3]));
  }
  for (let i = 0; i < 48; i++) {
    const a = (i * tau) / 48;
    pearl(2.28 * cos(a), 0.7, 2.28 * sin(a), 0.055, 0.067, 0.055);
    const long = i % 6 === 0;
    const r = long ? 0.83 : 1.6 + 0.56 * cos(13 * a);
    const len = long
      ? 4.5 + 0.36 * cos(i)
      : 2.32 + 1.53 * (0.5 + 0.5 * sin(i * 43.52));
    const arm = surface(long ? 10 : 4, 84, (u, v) => {
      const phi = u * tau;
      const w = (1 - v * 0.94) * (long ? 0.21 + 0.052 * sin(v * 49) : 0.028);
      const b = a + 0.22 * sin(a * 7 + 6 * v) + 0.19 * sin(10 * v + i);
      const radius = r * (1 - 0.72 * v) + 0.13 * v * sin(a * 3 + v * 9);
      return point(
        radius * cos(b) + w * cos(phi + v * 29),
        1.04 - v * len + (long ? 0.15 * cos(phi + v * 50) * sin(v * PI) : 0),
        radius * sin(b) + w * sin(phi + v * 29),
      );
    });
    group.add(new T.Mesh(arm, m[4]));
  }
  return (t: number, energy: number) => {
    const pulse = sin(2.64 * t + 0.27 * sin(t));
    crown.scale.set(
      1 - 0.067 * pulse - 0.12 * energy,
      1 + 0.076 * pulse + 0.11 * energy,
      1 - 0.067 * pulse - 0.12 * energy,
    );
  };
}
function ornaments(group: T.Group, material: T.Material) {
  const geometry = new T.SphereGeometry(1, 24, 16);
  return (
    x: number,
    y: number,
    z: number,
    sx: number,
    sy: number,
    sz: number,
  ) => {
    const mesh = new T.Mesh(geometry, material);
    mesh.position.set(x, y, z);
    mesh.scale.set(sx, sy, sz);
    group.add(mesh);
  };
}

export function specimen(index: number) {
  const group = new T.Group();
  const material = finishes(index);
  const update = [butterfly, flower, jellyfish][index](
    group,
    material.shades,
    ornaments(group, material.shades[5]),
  );
  return {
    group,
    animate(t: number, energy: number) {
      material.clock.value = t;
      material.reaction.value = energy;
      update(t, energy);
    },
    dispose() {
      const geometries = new Set<T.BufferGeometry>();
      group.traverse((obj) => {
        if (obj instanceof T.Mesh) geometries.add(obj.geometry);
      });
      geometries.forEach((geo) => geo.dispose());
      material.shades.forEach((m) => m.dispose());
    },
  };
}
