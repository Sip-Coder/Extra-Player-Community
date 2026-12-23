// A distant painted skyline. Keep it separate from the foreground so even the
// close-up camera presets retain a horizon and a sense of place.
export function paintSky(canvas, mood) {
  const ctx = canvas.getContext('2d')
  const h = 1100,
    w = Math.max(1360, Math.round(((h * innerWidth) / innerHeight) * 1.1))
  canvas.width = w
  canvas.height = h
  const night = mood === 2
  const colors = [
    ['#557a95', '#96c1d1', '#ffe1b6', '#ffb67e', '#797890', '#313147'],
    ['#413755', '#92607b', '#fc9061', '#ffc478', '#955165', '#261f35'],
    ['#0a122a', '#202c61', '#644984', '#ce6681', '#382f5c', '#13122d'],
  ][mood]
  let seed = 92
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  const rect = (x, y, a, b, c) => {
    ctx.fillStyle = c
    ctx.fillRect(x, y, a, b)
  }
  const disc = (x, y, r, c) => {
    ctx.fillStyle = c
    ctx.beginPath()
    ctx.arc(x, y, r, 0, Math.PI * 2)
    ctx.fill()
  }
  const line = (x, y, tx, ty, c, n = 1) => {
    ctx.beginPath()
    ctx.moveTo(x, y)
    ctx.lineTo(tx, ty)
    ctx.strokeStyle = c
    ctx.lineWidth = n
    ctx.stroke()
  }
  const glow = (x, y, r, c) => {
    const g = ctx.createRadialGradient(x, y, 0, x, y, r)
    g.addColorStop(0, c)
    g.addColorStop(1, c.slice(0, 7) + '00')
    disc(x, y, r, g)
  }
  const sky = ctx.createLinearGradient(0, 0, 0, h)
  ;[0, 0.14, 0.3, 0.39, 0.5, 0.8].forEach((v, i) => sky.addColorStop(v, colors[i]))
  rect(0, 0, w, h, sky)
  for (let i = 0; i < (night ? 460 : 65); i++)
    disc(random() * w, random() * 320, random() * 1.25, '#fff3d9aa')
  const stretch = w / (((h * innerWidth) / innerHeight) * 1.1)
  const sx = w * (stretch > 1 ? 0.775 : 0.821),
    sy = night ? 188 : 263
  ctx.save()
  ctx.translate(sx, sy)
  ctx.scale(stretch, 1)
  ctx.translate(-sx, -sy)
  glow(sx, sy, 485, night ? '#ab9eff66' : '#ffb34fe8')
  glow(sx, sy, 170, night ? '#cdc4fe55' : '#ffe98af2')
  disc(sx, sy, night ? 35 : 53, night ? '#fffde5' : '#fffbd3')
  ctx.restore()
  for (let i = 0; i < 55; i++) {
    const x = random() * w,
      y = 110 + random() * 260
    for (let j = 0; j < 6; j++) {
      ctx.beginPath()
      ctx.ellipse(
        x + random() * 145,
        y + random() * 13,
        random() * 90 + 8,
        random() * 4 + 0.5,
        -0.04,
        0,
        Math.PI * 2,
      )
      ctx.fillStyle = night ? '#c2c4ff07' : '#fff0c313'
      ctx.fill()
    }
  }
  for (let j = 0; j < 4; j++) {
    const y0 = 395 + j * 42
    ctx.beginPath()
    ctx.moveTo(0, h)
    for (let x = 0; x <= w + 14; x += 14) {
      const y = y0 + 24 * Math.sin(x * 0.014 + j * 14) + 12 * Math.sin(x * 0.025 + j) + random() * 12
      ctx.lineTo(x, y)
    }
    ctx.lineTo(w + 16, h)
    ctx.fillStyle = night ? '#211f49aa' : ['#ae54604d', '#89405b70', '#6934528a', '#523353a3'][j]
    ctx.fill()
  }
  const light = night ? '#ffce92' : '#ffd490'
  for (let j = 0; j < 3; j++) {
    const dark = night ? ['#433661', '#2d2a51', '#201f3e'][j] : ['#77405c77', '#5c3552b5', '#39293ff0'][j]
    const y = 562 + j * 70
    for (let x = 0; x < w;) {
      const a = 12 + random() * 60,
        b = random() ** 2 * 135 + 30
      rect(x, y - b, a, b + 150, dark)
      if (random() < 0.5) rect(x + 6, y - b - 7, a * 0.48, 7, dark)
      for (let dx = 4; dx < a - 2; dx += 6)
        for (let dy = 6; dy < b; dy += 8) {
          if (random() < 0.19) rect(x + dx, y - b + dy, random() * 4 + 1, 2, light + (night ? 'ae' : '59'))
        }
      x += a + random() * 6
    }
  }
  // Observation tower, High Roller and a few hotel marquees on the Strip.
  const tower = w * (stretch > 1 ? 0.195 : 0.271),
    ink = night ? '#1d1c38' : '#51314a'
  rect(tower - 9, 328, 18, 300, ink)
  rect(tower - 2, 225, 4, 102, ink)
  for (let i = 0; i < 6; i++) rect(tower - 3, 260 + i * 8, 6, 4, light)
  for (let i = 0; i < 46; i++) {
    const half = 10 + Math.sin((i / 46) * Math.PI) ** 0.72 * 24
    rect(tower - half, 298 + i, half * 2, 1.5, i === 15 || i === 28 ? light : ink)
  }
  glow(tower, 224, 13, '#ff5945')
  disc(tower, 224, 2, '#fff4cf')
  const wheel = w * 0.872
  ctx.save()
  ctx.translate(wheel, 0)
  ctx.scale(stretch, 1)
  ctx.translate(-wheel, 0)
  line(wheel - 38, 610, wheel, 485, ink, 7)
  line(wheel + 38, 610, wheel, 485, ink, 7)
  for (let i = 0; i < 36; i++) {
    const a = (i * Math.PI) / 18
    const x = wheel + 89 * Math.cos(a),
      y = 485 + 89 * Math.sin(a)
    line(x, y, wheel, 485, ink + '99', 1)
    line(x, y, wheel + 89 * Math.cos(a + 0.175), 485 + 89 * Math.sin(a + 0.175), ink, 4)
    disc(x, y, 4, ink)
    disc(x, y, 2, light)
  }
  ctx.restore()
  for (const x of [w * 0.083, w * 0.28, w * 0.956]) {
    const y = 395 + random() * 60
    rect(x - 48, y, 90, 295, ink)
    for (let l = 0; l < 22; l++) rect(x - 46, y + 5 + l * 9, 87, 2, light + '52')
    rect(x - 39, y - 18, 70, 18, ink)
    rect(x - 47, y, 89, 3, light)
    for (let k = 0; k < 6; k++) rect(x - 48 + 16 * k, y, 3, 230, ink)
  }
  for (let i = 0; i < w * 1.6; i++) {
    const x = random() * w,
      y = 570 + random() ** 1.45 * 410
    const r = random() ** 3 * 4 + 1
    const color = ['#ffaf53', '#ff8766', '#ffe3ac', '#fea058', '#e2d6ff'][i % 5]
    glow(x, y, r * 5, color + '55')
    disc(x, y, r, color + 'ba')
  }
  // Wind-blown palm silhouettes in the near distance.
  function palm(x, y, s) {
    ctx.save()
    ctx.translate(x, y)
    ctx.scale(s, s)
    const c = night ? '#101024' : '#261d31'
    for (let i = 0; i < 75; i++) rect(Math.sin(i * 0.03) * 25 - 9 - i * 0.08, i * 7, 17 + i * 0.16, 8, c)
    for (let k = 0; k < 17; k++) {
      const a = k * 0.535,
        bend = random() * 0.8 + 0.45
      for (let l = 0; l < 45; l++) {
        const px = Math.cos(a) * l * 4.2,
          py = Math.sin(a) * l * 3 + l * l * 0.064 * bend
        const size = Math.sin((Math.PI * l) / 45) ** 0.8 * 38
        line(px, py, px + Math.cos(a) * size * 0.65, py + size * random(), c, 4)
        line(px, py, px + Math.cos(a) * size * 0.8, py - size * 0.45 * random(), c, 4)
      }
    }
    ctx.restore()
  }
  palm(w * 0.018, 514, 1.3)
  palm(w * 0.115, 683, 0.82)
  palm(w * 0.998, 483, 1.25)
  palm(w * 0.905, 735, 0.74)
  const shade = ctx.createLinearGradient(0, 0, 0, h)
  shade.addColorStop(0, '#1d15254d')
  shade.addColorStop(0.34, '#27193000')
  shade.addColorStop(0.64, '#20182d66')
  shade.addColorStop(0.89, '#15131ff2')
  shade.addColorStop(1, '#13121d')
  rect(0, 0, w, h, shade)
}
