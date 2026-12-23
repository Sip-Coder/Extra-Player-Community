const wood = '#9b542d',
  oak = '#de9858',
  iron = '#292634',
  brass = '#e9ae57',
  cream = '#fff0ce'
const people = [
  ['#b66a40', '#281b21', '#17797a'],
  ['#f1b783', '#6a3523', '#e7a52b'],
  ['#de9462', '#211c24', '#d75a3a'],
  ['#8c4c35', '#261923', '#6c77a8'],
  ['#ffcc98', '#b64c2d', '#31745e'],
  ['#bf734c', '#382129', '#e6cf9a'],
]
export function props(m) {
  const { box, soft, ball, gem, cyl, pot, rod, lit, group, ao, hoop, rnd, bulb, animate } = m
  function plant(x, y, z, s = 1, color = '#ba5632') {
    group(x, y, z, 0, s, () => {
      ao(0, 0, 0, 1.1, 1.1)
      pot(0, 0.32, 0, 0.73, 0.64, color)
      cyl(0, 0.6, 0, 0.8, 0.15, color)
      cyl(0, 0.685, 0, 0.67, 0.025, '#392326')
      for (let i = 0; i < 16; i++) {
        const a = i * 2.39,
          r = 0.1 + rnd() * 0.52,
          h = 1.45 - r + rnd() * 0.55
        const x = Math.sin(a) * r,
          z = Math.cos(a) * r
        rod([0, 0.55, 0], [x, h, z], 0.038, '#4f6426')
        gem(
          x,
          h,
          z,
          0.26 + rnd() * 0.23,
          0.66 + rnd() * 0.45,
          0.14,
          ['#386333', '#68953b', '#255441', '#89a137'][i % 4],
          r * 1.9,
          a,
        )
      }
    })
  }
  function mug(x, y, z, color = cream) {
    ao(x, y, z, 0.38, 0.38)
    cyl(x, y + 0.11, z, 0.19, 0.22, color)
    cyl(x, y + 0.222, z, 0.156, 0.01, '#5b2d18')
    hoop(x + 0.093, y + 0.125, z, 0.14, 0.14, 0.23, color)
  }
  function laptop(x, y, z, yaw = 0) {
    group(x, y, z, yaw, 1, () => {
      ao(0, 0, 0, 1.24, 0.87)
      soft(0, 0.035, 0, 0.84, 0.057, 0.54, '#adb2b8')
      box(0, 0.067, -0.04, 0.748, 0.01, 0.33, iron)
      for (let i = 0; i < 4; i++) box(0, 0.074, 0.08 - i * 0.076, 0.7, 0.008, 0.052, '#706774')
      const lid = group(0, 0.075, -0.25, 0, 1, () => {
        soft(0, 0.285, 0, 0.85, 0.57, 0.05, iron)
        soft(0, 0.285, -0.022, 0.84, 0.56, 0.039, '#828691')
        lit(0, 0.29, -0.046, 0.1, 0.1, 0.008, '#fff9e0').rotation.z = 0.785
        lit(0, 0.285, 0.028, 0.77, 0.49, 0.008, '#26324b')
        for (let i = 0; i < 6; i++)
          lit(
            -0.16 + rnd() * 0.16,
            0.46 - i * 0.06,
            0.034,
            0.12 + rnd() * 0.3,
            0.02,
            0.006,
            i % 2 ? '#ecab63' : '#90d7d7',
          )
      })
      lid.rotation.x = -0.28
    })
  }
  function person(x, y, z, yaw, id, seated, story, s = 1) {
    group(x, y, z, yaw, s, () => {
      const [skin, hair, shirt] = people[id % 6]
      const waist = seated ? 0.64 : 0.96
      ao(0, 0, 0, 1.26, 1.18)
      for (const k of [-1, 1]) {
        if (seated) soft(k * 0.185, 0.65, 0.25, 0.31, 0.28, 0.69, '#323246')
        soft(k * 0.185, waist / 2, seated ? 0.49 : 0, 0.285, waist, 0.32, '#323246')
        soft(k * 0.185, 0.115, seated ? 0.55 : 0.06, 0.32, 0.22, 0.48, iron)
        soft(k * 0.185, 0.055, seated ? 0.55 : 0.06, 0.33, 0.09, 0.5, cream)
      }
      const torso = group(0, waist, 0, 0, 1, () => {
        soft(0, 0.4, 0, 0.76, 0.86, 0.52, shirt)
        cyl(0, 0.82, 0, 0.35, 0.29, skin)
        if (id % 2 === 0) soft(0, 0.69, -0.22, 0.71, 0.34, 0.35, shirt)
        const head = group(0, 0.87, 0, 0, 1, () => {
          soft(0, 0.34, 0.015, 0.72, 0.74, 0.68, skin)
          soft(0, 0.675, -0.054, 0.8, 0.31, 0.76, hair)
          soft(0, 0.42, -0.25, 0.77, 0.52, 0.4, hair)
          for (const k of [-1, 1]) {
            ball(k * 0.36, 0.31, 0.04, 0.17, 0.24, 0.19, skin)
            soft(k * 0.16, 0.35, 0.361, 0.059, 0.098, 0.024, iron)
            soft(k * 0.16, 0.47, 0.367, 0.125, 0.034, 0.018, hair)
            if (id % 3 === 0) hoop(k * 0.166, 0.35, 0.38, 0.32, 0.26, 0.18, iron)
          }
          if (id % 3 === 0) box(0, 0.37, 0.384, 0.09, 0.036, 0.024, iron)
          soft(0, 0.25, 0.365, 0.08, 0.08, 0.065, skin)
          soft(0, 0.147, 0.36, 0.114, 0.022, 0.02, hair)
          if (id % 6 === 0) {
            soft(0, 0.064, 0.15, 0.71, 0.2, 0.45, hair)
            soft(-0.18, 0.735, 0.22, 0.58, 0.24, 0.37, hair, 0, 0, 0.18)
          } else if (id % 6 === 2 || id % 6 === 5) {
            soft(0, 0.76, 0, 0.86, 0.33, 0.81, id % 6 === 2 ? '#ca5030' : '#205963')
            soft(0, 0.64, 0.38, 0.81, 0.095, 0.51, id % 6 === 2 ? '#a73927' : '#184053')
          } else if (id % 6 === 3) {
            for (let i = 0; i < 13; i++)
              gem(rnd() * 0.65 - 0.33, 0.77 + rnd() * 0.12, rnd() * 0.68 - 0.34, 0.4, 0.38, 0.37, hair)
          } else {
            soft(0, 0.29, -0.34, 0.86, 0.96, 0.35, hair)
            soft(-0.323, 0.4, 0.11, 0.19, 0.64, 0.52, hair, 0, 0, -0.12)
            soft(-0.138, 0.656, 0.318, 0.6, 0.22, 0.18, hair, 0, 0, 0.26)
            if (id % 6 === 4) ball(0, 0.89, -0.26, 0.54, 0.55, 0.56, hair)
          }
        })
        animate(head, (t, active) => {
          head.rotation.x = (seated ? 0.18 : 0) + Math.sin(t * 2 + id) * 0.055
          head.rotation.y = Math.sin(t * 0.97 + id * 2) * (active === story ? 0.42 : 0.16)
        })
        for (const k of [-1, 1]) {
          const hand = group(k * 0.394, 0.64, 0.02, 0, 1, () => {
            rod([0, 0, 0], [k * 0.05, -0.318, 0.16], 0.255, shirt)
            ball(k * 0.05, -0.31, 0.16, 0.25, 0.244, 0.24, shirt)
            rod([k * 0.05, -0.31, 0.16], [-k * 0.095, -0.29, 0.59], 0.186, skin)
            soft(-k * 0.09, -0.29, 0.6, 0.19, 0.155, 0.216, skin)
          })
          animate(hand, (t, active) => {
            const phase = t * 6 + id * 41 + k * 2
            hand.rotation.x = seated
              ? -0.16 + Math.sin(phase) * 0.055
              : active === story
                ? -0.72 + Math.sin(phase * 0.46) * 0.4
                : 0.35 + Math.sin(phase * 0.36) * 0.21
          })
        }
      })
      torso.rotation.x = seated ? 0.075 : 0
    })
  }
  function team(x, y, z, yaw, s, count, story, offset = 0) {
    group(x, y, z, yaw, s, () => {
      const length = count > 4 ? 5 : 3.46
      ao(0, 0, 0, length * 1.45, 3.8)
      for (const k of [-1, 1])
        for (const i of [-1, 1]) {
          box(k * (length / 2 - 0.29), 0.48, i * 0.8, 0.155, 0.96, 0.155, iron)
        }
      soft(0, 0.957, 0, length, 0.18, 2.08, wood)
      soft(0, 1.023, 0, length + 0.02, 0.11, 2.1, oak)
      for (let i = 0; i < count; i++) {
        const side = i % 2 ? -1 : 1,
          along = (Math.floor(i / 2) - (Math.ceil(count / 2) - 1) / 2) * 1.54
        group(along, 0, 1.42 * side, side === 1 ? Math.PI : 0, 1, () => {
          for (const k of [-1, 1])
            for (const n of [-1, 1]) {
              box(0.31 * k, 0.285, 0.29 * n, 0.09, 0.57, 0.09, wood)
            }
          soft(0, 0.54, 0, 0.86, 0.13, 0.83, wood)
          soft(0, 0.986, -0.4, 0.83, 0.925, 0.132, wood)
          soft(0, 1.036, -0.472, 0.705, 0.58, 0.046, '#914329')
          person(0, 0, 0, 0, i + offset, true, story)
          laptop(0, 1.08, 0.87, Math.PI)
          mug(0.56, 1.08, 0.88, i % 2 ? cream : '#274e52')
        })
      }
      plant(0, 1.08, 0, 0.317, cream)
      soft(-1.34, 1.117, 0, 0.6, 0.065, 0.37, '#b3482b', 0, 0.12)
      soft(-1.34, 1.156, 0, 0.56, 0.012, 0.34, cream, 0, 0.12)
    })
  }
  function lights(x1, z1, x2, z2, y, count) {
    let prev = [x1, y, z1]
    for (let i = 1; i <= count; i++) {
      const f = i / count,
        x = x1 + (x2 - x1) * f,
        z = z1 + (z2 - z1) * f,
        h = y - 0.52 * Math.sin(f * Math.PI)
      rod(prev, [x, h, z], 0.027, iron)
      prev = [x, h, z]
      cyl(x, h - 0.058, z, 0.065, 0.135, iron)
      bulb(x, h - 0.16, z, 0.134, 6)
    }
  }
  function plinth(w, d) {
    soft(0, -0.47, 0, w - 0.37, 0.55, d - 0.37, '#3d2330')
    soft(0, -0.29, 0, w - 0.1, 0.14, d - 0.1, brass)
    soft(0, -0.16, 0, w, 0.29, d, '#7e3e27')
    const rows = Math.ceil(d / 0.45)
    for (let i = 0; i < rows; i++) {
      const z = ((i + 0.5) * d) / rows - d / 2
      const join = ((i * 3.22) % 5) - 2.5
      for (const k of [-1, 1])
        box(
          (k * w) / 4 + join / 2,
          -0.036,
          z,
          w / 2 - k * join - 0.012,
          0.072,
          d / rows - 0.012,
          ['#c57c46', '#db9557', '#ce894f', '#d08c50'][Math.floor(rnd() * 4)],
        )
    }
  }
  return { plant, mug, laptop, person, team, lights, plinth }
}
