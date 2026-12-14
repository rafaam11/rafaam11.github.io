/* smcnavi: the coordinate chain of the navigation platform (synthetic skull, no patient data).
 * Phase 1: tracker -> patient reference -> CT image frame. Phase 2: tracker -> pointer -> tool tip, and the
 * mandible marker following mandibular motion. The tracker is drawn closer than in a real room so that the whole
 * chain fits the figure. The final two views show the tracking rig and bench setup.
 */
(function (S) {
  'use strict';
  if (!S) return;
  // Bench demonstration. The cart, cloth and operator are procedural surfaces.
  // All instruments, anatomy and monitor graphics are synthetic.
  function bench(scene, T) {
    const D = S,
      V = (...a) => new T.Vector3(...a);
    const wp = (o, ...p) => {
      o.updateWorldMatrix(true, false);
      return o.localToWorld(V(...p));
    };
    const paint = (color, rough = 0.4, metal = 0.05, other = {}) => D.mat(T, color, { rough, metal, ...other });
    function add(g, o, p) {
      g.add(o);
      if (p) o.position.set(...p);
      return o;
    }
    const group = (g, p) => add(g, new T.Group(), p);
    const mesh = (g, geo, m, p) => add(g, new T.Mesh(geo, m), p);
    const box = (g, m, p, d, r = 0) => mesh(g, r ? D.rbox(T, ...d, r) : new T.BoxGeometry(...d), m, p);
    function oval(g, m, p, d) {
      const q = mesh(g, new T.SphereGeometry(1, 28, 18), m, p);
      q.scale.set(...d);
      return q;
    }
    function shaft(g, m, a, b, r, r2 = r, n = 28) {
      const v = V(...b).sub(V(...a)),
        o = mesh(g, new T.CylinderGeometry(r2, r, v.length(), n), m);
      o.position.copy(V(...a).addScaledVector(v, 0.5));
      o.quaternion.setFromUnitVectors(V(0, 1, 0), v.normalize());
      return o;
    }
    function cable(g, m, pts, r, n = 36) {
      return mesh(g, new T.TubeGeometry(new T.CatmullRomCurve3(pts.map((p) => V(...p))), n, r, 10, false), m);
    }

    // Merge repeated static details by material. Keep objects with semantic anchors separate.
    function batch(g) {
      const sets = new Map();
      g.updateWorldMatrix(true, true);
      const inv = g.matrixWorld.clone().invert();
      g.traverse((o) => {
        if (o.isMesh && !o.material.map && !o.material.transparent) {
          if (!sets.has(o.material)) sets.set(o.material, []);
          sets.get(o.material).push(o);
        }
      });
      for (const [m, items] of sets) {
        if (items.length < 2) continue;
        const v = [],
          n = [],
          idx = [];
        for (const o of items) {
          const geo = o.geometry.clone().applyMatrix4(new T.Matrix4().multiplyMatrices(inv, o.matrixWorld));
          const a = geo.attributes.position,
            off = v.length / 3;
          for (let i = 0; i < a.array.length; i++) {
            v.push(a.array[i]);
            n.push(geo.attributes.normal.array[i]);
          }
          for (let i = 0; i < (geo.index ? geo.index.count : a.count); i++) idx.push(off + (geo.index ? geo.index.array[i] : i));
          o.parent.remove(o);
          geo.dispose();
        }
        const geom = new T.BufferGeometry();
        geom.setAttribute('position', new T.Float32BufferAttribute(v, 3));
        geom.setAttribute('normal', new T.Float32BufferAttribute(n, 3));
        geom.setIndex(idx);
        mesh(g, geom, m);
      }
    }
    const silicone = paint(0x586778, 0.55),
      white = paint(0xe5e9eb, 0.4),
      trim = paint(0x99a9b5, 0.31, 0.32),
      navy = paint(0x293e55, 0.44),
      rubber = paint(0x28353f, 0.66),
      alloy = paint(0x9aa8b4, 0.28, 0.79);
    const room = group(scene);
    room.name = 'Lab';
    const { loft, limb } = D.profiles(T);
    // Rail-base workstation and motorised support column. Layout is illustrative.
    const cart = group(room, [10, -109, -99]);
    cart.rotation.y = -1.32;
    for (const x of [-23, 23]) {
      box(cart, white, [x, 13, 0], [8.7, 6.3, 59], 2.5);
      for (const z of [-25, 25]) {
        const pivot = group(cart, [x, 0, z]);
        pivot.rotation.y = 0.51 + z * 0.016;
        shaft(pivot, alloy, [0, 9, 0], [0, 12, 0], 2.4);
        box(pivot, trim, [0, 8, 1], [6.5, 5.3, 8], 1.8);
        for (const s of [-1, 1]) {
          shaft(pivot, rubber, [1.3 * s, 4.75, 2], [3.85 * s, 4.75, 2], 4.75);
          shaft(pivot, white, [3.86 * s, 4.75, 2], [4.1 * s, 4.75, 2], 3.3);
          shaft(pivot, trim, [4.12 * s, 4.75, 2], [4.23 * s, 4.75, 2], 1.43);
        }
        box(pivot, navy, [0, 8, -4.1], [5, 0.94, 4.2], 0.42).rotation.x = -0.25;
      }
    }
    box(cart, trim, [0, 15, 0], [51, 6, 45], 2.6);
    box(cart, white, [0, 18.5, 0], [54, 4, 48], 1.67);
    box(cart, white, [0, 53, -8], [42, 69, 29], 2);
    box(cart, navy, [0, 47, 7], [37, 50, 3], 1.18);
    for (let i = 0; i < 11; i++) box(cart, rubber, [0, 30 + i * 1.67, 8.53], [28, 0.65, 0.33]);
    box(cart, alloy, [0, 66, 8.55], [29, 0.42, 0.45]);
    oval(cart, paint(0x1fe0e2, 0.25, 0.1, { emissive: 0x00bda8 }), [13, 61, 8.5], [0.58, 0.58, 0.27]);
    for (const x of [-20, 20]) box(cart, trim, [x, 53, 6], [2.3, 68, 2.6], 0.54);
    for (const y of [77, 86]) {
      box(cart, white, [0, y, 5], [43, 8.5, 20], 0.78);
      box(cart, trim, [0, y + 1.5, 15.35], [19, 1.5, 1.34], 0.64);
    }
    box(cart, navy, [0, 92, 0], [59, 3.8, 50], 1.5);
    box(cart, white, [0, 94, 0], [60, 2.4, 51], 0.94);
    cable(
      cart,
      alloy,
      [
        [-22, 93, 21],
        [-22, 93, 30],
        [0, 93, 31],
        [22, 93, 30],
        [22, 93, 21]
      ],
      1.1
    );
    box(cart, rubber, [-4, 96, 10], [39, 1.45, 13], 0.5);
    for (let i = 0; i < 5; i++)
      for (let j = 0; j < 15; j++) box(cart, navy, [-21 + 2.4 * j, 96.96, 5.6 + i * 2.23], [2.16, 0.62, 1.92]);
    oval(cart, white, [21, 96.5, 11], [3.2, 2, 5.6]);
    shaft(cart, alloy, [0, 95, -18], [0, 156, -18], 2.6);
    shaft(cart, trim, [0, 130, -18], [0, 130, -8], 3.3);
    const screen = group(cart, [0, 127, -6]);
    screen.rotation.x = -0.1;
    box(screen, rubber, [0, 0, 0], [61, 36.25, 3.6], 1.33);

    // All views are generated from the schematic slice library.
    box(screen, navy, [0, 0, 1.85], [59, 33, 0.2]);
    const cyan = paint(0x41d2ed, 0.4);
    for (const [x, y, kind] of [
      [-15, 7.6, 'ax'],
      [12, 7.6, 'sag'],
      [-15, -8, 'cor'],
      [12, -8, 'ax']
    ]) {
      const image = group(screen, [x, y, 2]);
      box(image, rubber, [0, 0, 0], [26.6, 15, 0.12]);
      const display = new T.MeshBasicMaterial({ map: D.ctTex(T, kind), toneMapped: false });
      mesh(image, new T.PlaneGeometry(15, 15), display, [0, 0, 0.18]);
      box(image, cyan, [0, 0, 0.36], [26, 0.1, 0.1]);
      box(image, cyan, [0, 0, 0.36], [0.1, 15, 0.1]);
      for (let i = 0; i < 4; i++) box(image, i === 1 ? cyan : trim, [-10, 6 - i * 0.72, 0.22], [3 - i * 0.45, 0.24, 0.12]);
    }
    box(screen, trim, [0, -17.2, 1.81], [4, 0.42, 0.15]);
    const base = wp(cart, 0, 155, -18),
      joint = V(22, 60, -46),
      head = V(31, 52, 12);
    function arm(a, b) {
      const v = b.clone().sub(a),
        h = group(room, a.toArray());
      h.quaternion.setFromUnitVectors(V(0, 1, 0), v.clone().normalize());
      box(h, white, [0, v.length() / 2, 0], [5, v.length(), 6], 1.6);
      box(h, trim, [2.44, v.length() / 2, 0], [0.22, v.length() * 0.92, 2.4]);
      shaft(room, navy, [a.x, a.y - 3.9, a.z], [a.x, a.y + 3.9, a.z], 3.97);
      shaft(room, white, [a.x, a.y + 3.91, a.z], [a.x, a.y + 4.38, a.z], 3.66);
    }
    arm(base, joint);
    arm(joint, head);
    shaft(room, navy, [31, 52, 12], [31, 46, 12], 1.73);
    cable(
      room,
      rubber,
      [
        wp(cart, 11, 83, -22).toArray(),
        wp(cart, 12, 107, -26).toArray(),
        wp(cart, 3, 133, -21).toArray(),
        [base.x, base.y + 4, base.z],
        [22, 64, -46],
        [31, 56, 12],
        [31, 50, 11]
      ],
      0.58
    );
    const stand = group(room, [0, -109, -18]);
    box(stand, trim, [0, 4, 0], [46, 8, 69], 3.1);
    box(stand, white, [0, 25, 0], [32, 36, 38], 6.2);
    box(stand, alloy, [0, 56, 0], [24, 31, 30], 3.2);
    box(stand, white, [0, 78, 0], [43, 20, 62], 4);
    // Soft rectangular drape with pleats around the stand, ending above the base.
    const cloth = paint(0x138078, 0.87, 0.01, { side: true });
    const bench = group(stand, [0, 99, 0]);
    {
      const row = [
        [-47, 31, 47],
        [-37, 30, 46],
        [-26, 29, 46],
        [-15, 28, 45],
        [-9, 28, 44],
        [-2.5, 27, 43],
        [-0.3, 24, 40],
        [-0.08, 19, 35],
        [0, 12, 24],
        [0, 0.01, 0.01]
      ];
      const o = loft(bench, cloth, row, 0, 224),
        p = o.geometry.attributes.position;
      for (let j = 0; j < p.count; j++) {
        const a = ((j % 224) / 224) * 2 * Math.PI,
          y = p.getY(j),
          k = Math.min(1, -y / 10),
          v =
            1 +
            k *
              (0.035 * Math.sin(22 * a + y * 0.055) +
                0.052 * Math.sin(13 * a - y * 0.034) +
                0.018 * Math.sin(30 * a + 0.15 * y) +
                0.011 * Math.cos(42 * a + 0.33 * y));
        const square = (t) => Math.sign(t) * Math.pow(Math.abs(t), 0.58);
        p.setXYZ(
          j,
          Math.hypot(p.getX(j), p.getZ(j) * 0.66) * square(Math.sin(a)) * v,
          y + k * (3 * Math.sin(a * 4) + 8 * Math.cos(a * 3 + 1) + 5 * Math.sin(a * 9)) + 0.057 * Math.sin(p.getZ(j) * 0.8),
          Math.hypot(p.getX(j) * 1.52, p.getZ(j)) * square(Math.cos(a)) * v
        );
      }
      o.geometry.computeVertexNormals();
      o.material.side = T.DoubleSide;
    }

    const TR = D.skadiCam(T).root;
    room.add(TR);
    TR.scale.setScalar(0.62);
    TR.position.copy(head).add(V(0, -6, 0));
    TR.lookAt(0, 0, 6);
    const skull = D.skull(T).root;
    skull.position.set(0, 1.9, 1);
    skull.rotation.x = -0.35;
    room.add(skull);
    const marker = D.marker4(T, 1.2);
    marker.position.set(0, 14, 6);
    room.add(marker);
    shaft(room, alloy, [0, 9, 4], [0, 14, 6], 0.28);
    const HP = group(room, [-3, -0.6, 9]);
    HP.quaternion.setFromUnitVectors(V(1, 0, 0), V(-0.15, 0.3, 0.94).normalize());
    const stylus = D.pointer(T, { len: 21, marker: 1.15 }).root;
    stylus.rotation.z = -Math.PI / 2;
    stylus.position.y = 1;
    HP.add(stylus);
    shaft(HP, alloy, [10, 1, 0], [23, 1, 0], 1, 0.8);
    cable(
      HP,
      silicone,
      [
        [23, 1, 0],
        [25, 1, 0],
        [28, 1, 0.35]
      ],
      0.36
    );
    // Operator in scrub attire. Local +Z faces the work area.
    const scrub = paint(0x466fa4, 0.81),
      rib = paint(0x305785, 0.76),
      cap = paint(0x80bacc, 0.76),
      skin = paint(0xc49780, 0.63),
      glove = paint(0xe0e5de, 0.61),
      mask = paint(0xb7e0e3, 0.76),
      hair = paint(0x302c2c, 0.8);
    const human = group(room, [9, -109, 52]);
    human.rotation.y = -2.61;
    for (const s of [-1, 1]) {
      limb(
        human,
        scrub,
        [9 * s, 4, s * 6],
        [8 * s, 86, 0],
        [
          [0, 6.3],
          [0.07, 7.2],
          [0.11, 6.4],
          [0.38, 7.7],
          [0.48, 7.3],
          [0.69, 9.1],
          [1, 10.7]
        ],
        0.7
      );
      oval(human, rubber, [9 * s, 1.72, 4 + s * 6], [6.45, 1.72, 13]);
      oval(human, white, [9 * s, 4.43, 4 + s * 6], [6.32, 4.62, 12.9]);
    }
    loft(
      human,
      scrub,
      [
        [76, 17, 11],
        [77, 18, 12],
        [80, 17.8, 12],
        [86, 18.4, 12.6],
        [91, 17, 11],
        [94, 17.5, 11.5, 1],
        [100, 16, 10, 1],
        [108, 16, 11, 2],
        [123, 18, 12, 4],
        [133, 21, 12, 6],
        [139, 20, 10, 7],
        [142, 13, 8.4, 8],
        [143, 6, 6, 9]
      ],
      0.88
    );
    shaft(human, skin, [0, 138, 9], [0, 151, 13], 5.82, 5.45);
    for (const s of [-1, 1])
      cable(
        human,
        rib,
        [
          [s * 6, 143, 9],
          [s * 5, 141, 15],
          [s * 2, 137, 17.3],
          [0, 134, 18.3]
        ],
        0.77
      );
    const pocket = group(human, [-9, 124, 14]);
    pocket.rotation.y = -0.25;
    box(pocket, scrub, [0, 0, 0], [8.76, 10.2, 0.72], 0.33);
    box(pocket, rib, [0, 4, 0.44], [8.78, 0.37, 0.17]);
    shaft(pocket, navy, [2, 3, 0.12], [2, 7, 0.12], 0.36);
    const face = group(human, [0, 152.2, 15]);
    face.rotation.x = 0.71;
    face.rotation.y = 0.16;
    loft(face, skin, [
      [-11, 2.74, 3.8, 5],
      [-9.4, 5.7, 6.5, 3.1],
      [-5, 7.18, 8.9, 0.85],
      [-2, 7.61, 9.52],
      [3, 7.73, 9.7, -0.24],
      [7.4, 6.8, 8.25, -0.5],
      [10, 4.51, 5],
      [11, 0.6, 0.5]
    ]);
    oval(face, hair, [0, 3, -2], [8.1, 8.62, 9.1]);
    loft(
      face,
      cap,
      [
        [1.25, 8.18, 10.41, -1],
        [2.12, 8.21, 10.32, -0.5],
        [2.8, 8.78, 10.8, -0.41],
        [5.62, 9.03, 11.34, -0.74],
        [8.8, 8.42, 10.76, -1.12],
        [11.6, 5.5, 7.7, -1.4],
        [12.57, 1.1, 1.66, -1.25]
      ],
      0.35
    );
    oval(face, cap, [0, 2.47, -11.4], [5.1, 5.13, 4.22]);
    for (const s of [-1, 1]) {
      oval(face, skin, [7.34 * s, -2.55, 0.14], [1.25, 2.48, 1.63]);
      cable(
        face,
        white,
        [
          [s * 6, -3, 7],
          [s * 8, 0.47, 0.1],
          [s * 8, -3, -1.6],
          [s * 6, -8, 6]
        ],
        0.182
      );
      cable(
        face,
        hair,
        [
          [s * 1.46, 0.1, 9.66],
          [s * 3.45, 0.48, 8.86],
          [s * 5.14, 0.25, 7.39]
        ],
        0.25
      );
      oval(face, hair, [s * 3.4, -1, 8.84], [1.43, 0.29, 0.26]).rotation.y = s * 0.33;
      const lens = group(face, [s * 3.86, -0.92, 9.95]);
      lens.rotation.y = s * 0.34;
      box(lens, paint(0x658594, 0.21, 0.24, { opacity: 0.61 }), [0, 0, 0], [6.9, 4.2, 0.49], 0.22);
      box(lens, navy, [0, 2.06, 0], [7.12, 0.47, 0.65], 0.22);
      cable(
        face,
        navy,
        [
          [s * 0.1, 0.67, 11.2],
          [s * 5, 1, 9.8],
          [s * 7.9, 0.86, 7.6],
          [s * 8.5, 0.16, -1]
        ],
        0.26
      );
    }
    oval(face, mask, [0, -6.72, 6.15], [7.9, 5.93, 6.48]);
    for (let j = 0; j < 4; j++) {
      const y = -3 - j * 1.94;
      cable(
        face,
        j === 0 ? white : mask,
        [
          [-6.93, y, 6.83],
          [-4.7, y + 0.23, 10.33],
          [0, y + 0.9, 12.63 - Math.abs(2 - j) * 0.36],
          [4.7, y + 0.23, 10.33],
          [6.93, y, 6.83]
        ],
        0.22
      );
    }
    const palm = wp(HP, 10, 1.06, 0);
    const tipHand = group(room, palm.toArray());
    tipHand.quaternion.copy(HP.quaternion);
    // Pinch grip follows the shaft, with bent, tapered finger joints.
    const finger = (g, a, b, c, d, r = 0.88) => {
      cable(g, glove, [a, b, c, d], r, 22);
      oval(g, glove, d, [r, r, r]);
      oval(g, glove, a, [r, r, r]);
    };
    const grip = group(tipHand);
    grip.quaternion.copy(HP.quaternion).invert();
    oval(grip, glove, [-4, -0.52, 2.01], [3.6, 2.29, 4.84]).rotation.z = 0.73;
    finger(grip, [-4, 1.14, 2.14], [-3, 2.04, 0.07], [-1.1, 1.5, -1.22], [0.38, 1, -0.67], 0.94);
    finger(grip, [-4.05, 0.55, -0.27], [-3.46, 0.75, -2.17], [-1.98, 0.28, -3.74], [-0.57, -0.56, -2.72]);
    for (let i = 0; i < 3; i++) {
      const z = -1.25 + i * 1.83;
      finger(grip, [-4.33, -0.63, z], [-3.44, -2.65, z], [-1.71, -2.43, z], [0.13 - i * 0.45, -1.57, z + 0.1], 0.83);
    }
    for (const s of [1, -1]) {
      const top = wp(human, s * 17.5, 133.4, 6.3).toArray(),
        elbow = s === 1 ? [-22, -0.6, 36] : [26, 1.6, 33],
        end = s === 1 ? wp(grip, -5.75, 0.1, 4.25).toArray() : [17, -6.5, 13];
      limb(
        room,
        scrub,
        top,
        elbow,
        [
          [-0.19, 2],
          [-0.13, 6],
          [0.05, 8.1],
          [0.37, 7.5],
          [0.51, 7.93],
          [0.58, 7.6]
        ],
        0.48
      );
      limb(
        room,
        skin,
        top,
        elbow,
        [
          [0.44, 5.44],
          [0.75, 4.69],
          [0.94, 4.6],
          [1.09, 3.2]
        ],
        0.08
      );
      oval(room, skin, elbow, [4.71, 4.66, 4.65]);
      limb(room, skin, elbow, end, [
        [0, 4.57],
        [0.26, 4.62],
        [0.6, 3.44],
        [0.91, 2.61],
        [1, 2.24]
      ]);
      limb(
        room,
        glove,
        elbow,
        end,
        [
          [0.63, 3.77],
          [0.67, 3.79],
          [0.69, 3.48],
          [0.81, 3.13],
          [0.84, 3.29],
          [0.86, 2.96],
          [0.88, 3.15],
          [0.93, 2.94],
          [1.04, 2.65]
        ],
        0.14
      );
    }
    oval(room, glove, [14.24, -7.1, 10], [4.25, 2.35, 5.23]).rotation.y = 0.67;
    for (let i = 0; i < 4; i++)
      finger(
        room,
        [12 + i * 1.54, -7.23, 8],
        [10 + i * 1.51, -7.62, 6],
        [9 + i * 1.6, -8.39, 3.8],
        [8.6 + i * 1.62, -9.15, 2.16 + 0.43 * i],
        0.78
      );
    finger(room, [11.1, -7.2, 10.2], [9, -7.2, 9.5], [8.42, -7.66, 8.58], [7.83, -8.58, 7.74], 1.02);
    const tether = wp(HP, 28, 1.065, 0.35);
    cable(
      room,
      silicone,
      [
        tether.toArray(),
        [tether.x - 2, tether.y - 1, tether.z + 2],
        [-13, -2, 32],
        [-28, -22, 22],
        [-34, -84, 5],
        [-30, -107, -10],
        [-26, -107, -53],
        [-25, -95, -85],
        [-14, -86, -92],
        [4, -76, -95]
      ],
      0.35,
      80
    );
    batch(room);
    // Keep a short local contact shadow even when the large boom is in view.
    const shade = document.createElement('canvas');
    shade.width = shade.height = 128;
    const c = shade.getContext('2d'),
      r = c.createRadialGradient(64, 64, 2, 64, 64, 64);
    r.addColorStop(0, 'rgba(6,25,54,.43)');
    r.addColorStop(1, 'rgba(6,25,54,0)');
    c.fillStyle = r;
    c.fillRect(0, 0, 128, 128);
    const shadow = new T.MeshBasicMaterial({ map: new T.CanvasTexture(shade), transparent: true, depthWrite: false });
    for (const [x, y, z, w, h] of [
      [10, -108.9, -99, 97, 82],
      [0, -108.9, -18, 76, 107],
      [11, -108.9, 55, 57, 48],
      [0, -9.86, 4, 22, 19]
    ]) {
      mesh(room, new T.PlaneGeometry(w, h), shadow, [x, y, z]).rotation.x = -Math.PI / 2;
    }

    return room;
  }

  S.register('smcnavi', {
    target: [42, 8, 55], dist: 245, yaw: -0.5, pitch: 0.4, fov: 30, autoYaw: 0.015, ground: false,
    loop: 18,
    steps: [
      { id: 'chain', t0: 0, t1: 4, label: { ko: '환자–CT 좌표 체인', en: 'Patient–CT transform chain' } },
      { id: 'track', t0: 4.5, t1: 7.5, label: { ko: '도구·하악 추적', en: 'Tool and mandible tracking' } },
      { id: 'bench', t0: 8, t1: 11, label: { ko: '팬텀과 추적 도구', en: 'Phantom and tracked tool' } },
      { id: 'setup', t0: 12, t1: 17, label: { ko: '팬텀 실험 구성', en: 'Phantom setup' } }
    ],
    fit: { box: [[-20, -15, -14], [74, 36, 80]], fill: 0.98 },
    build(world, THREE, box, camera, ctl) {
      const scene = new THREE.Group();
      world.add(scene);
      const lab = bench(world, THREE);
      let overview;
      const detail = { yaw: -.5, pitch: .4, box: this.fit.box, fill: .98 };
      const setup = { yaw: -1.88, pitch: .19, target: [5,-27,-23], dist: 456 };
      const D = S, K = 2.2, V = THREE.Vector3;
      const sk = D.skull(THREE);
      sk.root.scale.setScalar(K);
      scene.add(sk.root);

      const camPos = new V(56, 22, 74);
      const trk = D.skadiCam(THREE);
      trk.root.position.copy(camPos);
      trk.root.lookAt(0, 0, 0);
      scene.add(trk.root);
      trk.root.updateMatrixWorld(true);
      const camAx = D.axes(THREE, 8);
      camAx.position.copy(camPos).add(new V(0, 6, 0)); camAx.quaternion.copy(trk.root.quaternion);
      scene.add(camAx);

      // point on an ellipsoid around the skull (skull-local centre/radii -> world)
      const surf = (c, r, d) => {
        const u = new V().fromArray(d).normalize();
        const k = 1 / Math.hypot(u.x / r[0], u.y / r[1], u.z / r[2]);
        return new V(c[0] + u.x * k, c[1] + u.y * k, c[2] + u.z * k).multiplyScalar(K);
      };
      const CR = [[0, 3, -1], [7.3, 7.6, 9.3]], FA = [[0, -2.6, 4.6], [5.4, 4.6, 4.4]];
      const steel = D.matLib(THREE, 'steel');
      const rod = (a, b, r) => {
        const m = D.mesh(THREE, new THREE.CylinderGeometry(r, r, 1, 12), steel);
        const d = b.clone().sub(a);
        m.position.copy(a).addScaledVector(d, 0.5);
        m.scale.y = d.length();
        m.quaternion.setFromUnitVectors(new V(0, 1, 0), d.normalize());
        return m;
      };

      // patient reference marker clamped to the forehead
      const refBase = surf(CR[0], CR[1], [0.55, 0.55, 0.62]);
      const refPos = refBase.clone().add(new V(7, 8, 9));
      scene.add(rod(refBase, refPos, 0.55));
      const ref = D.marker4(THREE, 1.1, 0x4a5568);
      ref.position.copy(refPos); ref.lookAt(camPos); scene.add(ref);
      const refAx = D.axes(THREE, 6); refAx.position.copy(refPos); scene.add(refAx);

      // mandible marker inside the mandible group (local coordinates, parent scale K)
      const mm = D.marker4(THREE, 0.34, 0x4a5568);
      const mmBase = new V(4.3, -7.5, 4.6), mmPos = new V(7.2, -7.2, 7.4);
      mm.position.copy(mmPos); mm.rotation.y = 0.8;
      const mmRod = rod(mmBase, mmPos, 0.25);
      sk.mandible.add(mmRod, mm);

      // CT image volume around the skull
      const ctC = new V(0, -0.5, 2.5).multiplyScalar(K);
      const ct = D.ctVolume(THREE, 36, 48, 42, 0.1);
      ct.position.copy(ctC); scene.add(ct);
      const ctAx = D.axes(THREE, 9); ctAx.position.copy(ctC); scene.add(ctAx);

      // tracked pointer: the tip visits three points on the face
      const pts = [
        surf(FA[0], FA[1], [-0.62, 0.05, 0.8]),
        surf(CR[0], CR[1], [-0.3, 0.5, 0.82]),
        surf(FA[0], FA[1], [0.4, -0.35, 0.85])
      ];
      const pdir = new V(0.5, 0.42, 0.9).normalize();
      const ptr = D.pointer(THREE, { len: 36, marker: 1.1 });
      scene.add(ptr.root);
      const pm = ptr.marker;
      const pAx = D.axes(THREE, 5); scene.add(pAx);
      const tipObj = new THREE.Object3D(); scene.add(tipObj);
      const up = new V(0, 1, 0);

      // dashed links of the transform chain
      const L = {
        camRef: D.dashLink(THREE, 0x00b7ff, 3), refCt: D.dashLink(THREE, 0x1e5aa8, 2.5),
        camPtr: D.dashLink(THREE, 0x00b7ff, 3), ptrTip: D.dashLink(THREE, 0xe07b22, 2)
      };
      Object.keys(L).forEach(k => { L[k].userData.link = k; scene.add(L[k]); });

      D.labels(box, [
        { t: { ko: '광학 추적기', en: 'Optical tracker' }, c: 's n', at: [31,46,12], ph: '3 4' },
        { t: { ko: '두개골 팬텀', en: 'Skull phantom' }, c: 's c', at: [0,6,0], ph: '3 4' },
        { t: { ko: '추적 도구', en: 'Tracked tool' }, c: 's o', at: [-6,7,29], ph: '3' },
        { t: { ko: '트래커', en: 'Tracker' }, c: 's n', at: [camPos.x, camPos.y + 5, camPos.z], ph: '1 2' },
        { t: { ko: '환자 레퍼런스', en: 'Patient reference' }, c: 's c', at: [refPos.x, refPos.y + 4, refPos.z], ph: '1' },
        { t: 'CT', c: 's n', at: [ctC.x - 18, ctC.y + 24, ctC.z - 21], ph: '1' },
        { t: { ko: '도구 끝', en: 'Tool tip' }, c: 's o', obj: 'tip', off: [0, 0, 0], ph: '2' },
        { t: { ko: '하악 마커', en: 'Mandible marker' }, c: 's c', obj: 'mm', off: [0, 0, 0], ph: '2' }
      ]);

      const read = box.querySelector('.readout');
      const opening = S.t({ ko: '하악 개구 ', en: 'Mandible opening ' });
      const a = new V(), b = new V(), tp = new V(), pmPos = new V(), pq = new THREE.Quaternion();
      const T = 9, ss = x => x * x * (3 - 2 * x);
      let last = '';
      return {
        anchors: { tip: tipObj, mm },
        tick(s) {
          const wide = s < 8 ? 0 : s < 12 ? 1 : 2;
          if (wide !== overview) {
            overview = wide;
            lab.visible = !!wide;
            scene.visible = !wide;
            ctl.goTo({ ...(wide === 2 ? setup : wide ? { yaw: -1.55, pitch: .28, target: [6,15,12], dist: 186 } : detail), snap: true });
          }
          if (wide) {
            box.dataset.ph = 2 + wide;
            tipObj.position.set(0,0,0);
            sk.mandible.rotation.x = 0;
            scene.updateMatrixWorld(true);
            if (read) read.textContent = last = '';
            return;
          }
          const ph = s / T * Math.PI * 2;
          sk.mandible.rotation.x = 0.15 * (1 - Math.cos(ph));
          // pointer: three points, 3 s each (2 s dwell, 1 s move)
          const t = (s % T) / 3, i = Math.floor(t), f = t - i, g = ss(Math.min(1, Math.max(0, (f - 0.62) / 0.38)));
          a.copy(pts[i % 3]); b.copy(pts[(i + 1) % 3]);
          tp.lerpVectors(a, b, g).addScaledVector(pdir, 1.2 + 9 * Math.sin(Math.PI * g) + 0.4 * Math.sin(s * 5));
          tipObj.position.copy(tp);
          ptr.root.position.copy(tp);
          ptr.root.quaternion.setFromUnitVectors(up, pdir);
          pm.lookAt(camPos);
          ptr.root.updateMatrixWorld(true);
          pm.getWorldPosition(pmPos); pm.getWorldQuaternion(pq);
          pAx.position.copy(pmPos); pAx.quaternion.copy(pq);
          scene.updateMatrixWorld(true);
          L.camRef.set(camPos, refPos);
          L.refCt.set(refPos, ctC);
          L.camPtr.set(camPos, pmPos);
          L.ptrTip.set(pmPos, tp);
          // phase 1: tracker - reference - CT only; phase 2: tracker - pointer - tip and the mandible marker
          const two = (s % T) >= 4.5;
          box.dataset.ph = two ? 2 : 1;
          L.camRef.visible = L.refCt.visible = !two;
          L.camPtr.visible = L.ptrTip.visible = two;
          ptr.root.visible = pAx.visible = mm.visible = mmRod.visible = two;
          if (read) {
            const m = opening + (sk.mandible.rotation.x * 180 / Math.PI).toFixed(1) + '°';
            if (m !== last) { read.textContent = m; last = m; }
          }
        }
      };
    }
  });
})(typeof window !== 'undefined' ? window.Scene3D : null);
