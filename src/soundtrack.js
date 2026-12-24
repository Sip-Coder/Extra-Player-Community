// Original coffee-shop soundtrack. Every note is synthesized in the browser
// with the Web Audio API: no audio files, no CDN, no copyrighted recordings.

const midiHz = (midi) => 440 * 2 ** ((midi - 69) / 12)

export const playlist = [
  {
    id: 'first-light-table',
    title: 'First Light at the Table',
    key: 'F major',
    tempo: 74,
    swing: 0.08,
    bars: 16,
    chords: [
      [53, 57, 60, 64],
      [50, 53, 57, 60],
      [46, 50, 53, 57],
      [48, 52, 55, 58],
    ],
    bass: [41, 38, 34, 36],
    melody: [72, 0, 74, 76, 77, 76, 74, 72, 69, 0, 72, 74, 76, 0, 74, 72],
  },
  {
    id: 'fremont-window',
    title: 'Fremont Window Seat',
    key: 'B-flat major',
    tempo: 82,
    swing: 0.14,
    bars: 16,
    chords: [
      [58, 62, 65, 69],
      [55, 58, 62, 65],
      [51, 55, 58, 62],
      [53, 57, 60, 63],
    ],
    bass: [46, 43, 39, 41],
    melody: [77, 74, 72, 70, 69, 70, 72, 74, 77, 0, 79, 77, 74, 72, 70, 0],
  },
  {
    id: 'library-rain',
    title: 'Library District Rain',
    key: 'C major',
    tempo: 70,
    swing: 0.05,
    bars: 16,
    chords: [
      [48, 52, 55, 59],
      [55, 59, 62, 65],
      [57, 60, 64, 67],
      [53, 57, 60, 64],
    ],
    bass: [36, 43, 45, 41],
    melody: [76, 0, 79, 76, 74, 72, 71, 72, 74, 76, 0, 74, 72, 71, 67, 0],
  },
  {
    id: 'night-roast',
    title: 'Night Roast',
    key: 'D minor',
    tempo: 78,
    swing: 0.11,
    bars: 16,
    chords: [
      [50, 53, 57, 60],
      [46, 50, 53, 57],
      [53, 57, 60, 64],
      [48, 52, 55, 58],
    ],
    bass: [38, 34, 41, 36],
    melody: [74, 72, 69, 0, 70, 72, 74, 77, 76, 74, 72, 69, 67, 69, 70, 0],
  },
  {
    id: 'arts-district-swing',
    title: 'Arts District Swing',
    key: 'G major',
    tempo: 90,
    swing: 0.18,
    bars: 16,
    chords: [
      [55, 59, 62, 66],
      [48, 52, 55, 59],
      [50, 54, 57, 60],
      [48, 52, 55, 59],
    ],
    bass: [43, 36, 38, 36],
    melody: [79, 78, 76, 74, 71, 74, 76, 78, 79, 0, 81, 79, 78, 76, 74, 71],
  },
  {
    id: 'late-afternoon-steam',
    title: 'Late Afternoon Steam',
    key: 'E-flat major',
    tempo: 68,
    swing: 0.06,
    bars: 16,
    chords: [
      [55, 58, 62, 65],
      [53, 56, 60, 63],
      [51, 55, 58, 62],
      [51, 55, 58, 63],
    ],
    bass: [43, 41, 39, 39],
    melody: [75, 0, 77, 79, 82, 79, 77, 75, 74, 75, 77, 0, 75, 74, 70, 0],
  },
  {
    id: 'corner-booth',
    title: 'Corner Booth Conversation',
    key: 'A minor',
    tempo: 80,
    swing: 0.1,
    bars: 16,
    chords: [
      [57, 60, 64, 67],
      [53, 57, 60, 64],
      [55, 59, 62, 65],
      [52, 55, 59, 62],
    ],
    bass: [45, 41, 43, 40],
    melody: [76, 72, 69, 72, 76, 79, 76, 72, 71, 72, 74, 76, 72, 69, 67, 0],
  },
  {
    id: 'sunday-pour-over',
    title: 'Sunday Pour Over',
    key: 'D major',
    tempo: 86,
    swing: 0.16,
    bars: 16,
    chords: [
      [50, 54, 57, 61],
      [54, 57, 61, 64],
      [55, 59, 62, 66],
      [57, 61, 64, 67],
    ],
    bass: [38, 42, 43, 45],
    melody: [78, 81, 78, 76, 74, 76, 78, 0, 81, 83, 81, 78, 76, 74, 73, 74],
  },
  {
    id: 'neon-afterglow',
    title: 'Neon Afterglow',
    key: 'A-flat major',
    tempo: 72,
    swing: 0.07,
    bars: 16,
    chords: [
      [56, 60, 63, 67],
      [51, 55, 58, 62],
      [53, 56, 60, 63],
      [48, 51, 55, 58],
    ],
    bass: [44, 39, 41, 36],
    melody: [80, 79, 77, 75, 72, 75, 77, 79, 80, 0, 82, 80, 79, 77, 75, 72],
  },
  {
    id: 'last-cup-jack-in',
    title: 'Last Cup Before Jack In',
    key: 'E minor',
    tempo: 76,
    swing: 0.12,
    bars: 16,
    chords: [
      [52, 55, 59, 62],
      [50, 54, 57, 60],
      [48, 52, 55, 59],
      [50, 54, 57, 60],
    ],
    bass: [40, 38, 36, 38],
    melody: [76, 74, 71, 67, 69, 71, 74, 76, 79, 76, 74, 71, 69, 67, 64, 0],
  },
]

const CROSSFADE = 3.4
const MASTER = 0.16

function makeNoise(ctx) {
  const buffer = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate)
  const data = buffer.getChannelData(0)
  let last = 0
  for (let i = 0; i < data.length; i++) {
    last = last * 0.86 + (Math.random() * 2 - 1) * 0.14
    data[i] = last
  }
  return buffer
}

function envGain(ctx, time, peak, attack, hold, release) {
  const gain = ctx.createGain()
  gain.gain.setValueAtTime(0.0001, time)
  gain.gain.exponentialRampToValueAtTime(peak, time + attack)
  gain.gain.exponentialRampToValueAtTime(Math.max(peak * 0.42, 0.0001), time + attack + hold)
  gain.gain.exponentialRampToValueAtTime(0.0001, time + attack + hold + release)
  return gain
}

function rhodes(ctx, dest, midi, time, dur, vel) {
  const freq = midiHz(midi)
  const filter = ctx.createBiquadFilter()
  filter.type = 'lowpass'
  filter.frequency.setValueAtTime(1680, time)
  filter.frequency.exponentialRampToValueAtTime(920, time + dur)
  filter.Q.value = 0.7
  const gain = envGain(ctx, time, vel, 0.018, dur * 0.45, Math.max(0.28, dur * 0.55))
  const sine = ctx.createOscillator()
  const body = ctx.createOscillator()
  const tine = ctx.createOscillator()
  sine.type = 'sine'
  body.type = 'triangle'
  tine.type = 'sine'
  sine.frequency.value = freq
  body.frequency.value = freq
  tine.frequency.value = freq * 2
  body.detune.value = 6
  const bodyGain = ctx.createGain()
  const tineGain = ctx.createGain()
  bodyGain.gain.value = 0.22
  tineGain.gain.value = 0.08
  sine.connect(filter)
  body.connect(bodyGain).connect(filter)
  tine.connect(tineGain).connect(filter)
  filter.connect(gain).connect(dest)
  const stop = time + dur + 0.7
  sine.start(time)
  body.start(time)
  tine.start(time)
  sine.stop(stop)
  body.stop(stop)
  tine.stop(stop)
}

function bassNote(ctx, dest, midi, time, dur, vel) {
  const osc = ctx.createOscillator()
  const filter = ctx.createBiquadFilter()
  const gain = envGain(ctx, time, vel, 0.02, dur * 0.5, 0.22)
  osc.type = 'sine'
  osc.frequency.value = midiHz(midi)
  filter.type = 'lowpass'
  filter.frequency.value = 280
  osc.connect(filter).connect(gain).connect(dest)
  osc.start(time)
  osc.stop(time + dur + 0.3)
}

function brush(ctx, dest, noise, time, vel, bright) {
  const src = ctx.createBufferSource()
  const filter = ctx.createBiquadFilter()
  const gain = envGain(ctx, time, vel, 0.004, 0.02, bright ? 0.09 : 0.14)
  src.buffer = noise
  filter.type = 'bandpass'
  filter.frequency.value = bright ? 4200 : 2400
  filter.Q.value = 0.8
  src.connect(filter).connect(gain).connect(dest)
  src.start(time)
  src.stop(time + 0.2)
}

function warmth(ctx, dest, noise) {
  const src = ctx.createBufferSource()
  const filter = ctx.createBiquadFilter()
  const gain = ctx.createGain()
  src.buffer = noise
  src.loop = true
  filter.type = 'lowpass'
  filter.frequency.value = 420
  gain.gain.value = 0.045
  src.connect(filter).connect(gain).connect(dest)
  src.start()
  return src
}

export function createSoundtrack() {
  let ctx,
    master,
    noise,
    muted = false,
    started = false,
    armed = false,
    trackIndex = 0,
    order = [],
    orderPos = 0,
    timer = 0,
    current,
    upcoming
  const listeners = ['pointerdown', 'touchstart', 'keydown']

  const state = () => ({
    muted,
    started,
    trackIndex,
    trackId: playlist[trackIndex].id,
    playlistSize: playlist.length,
  })

  function publish() {
    document.body.dataset.music = muted ? 'muted' : started ? 'on' : 'waiting'
    document.body.dataset.track = playlist[trackIndex].id
  }

  function shuffle(except) {
    const next = playlist.map((_, i) => i).filter((i) => i !== except)
    for (let i = next.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[next[i], next[j]] = [next[j], next[i]]
    }
    return next
  }

  function setup() {
    if (ctx) return
    const AudioCtx = window.AudioContext || window.webkitAudioContext
    if (!AudioCtx) return
    ctx = new AudioCtx()
    master = ctx.createGain()
    master.gain.value = muted ? 0.0001 : MASTER
    master.connect(ctx.destination)
    noise = makeNoise(ctx)
    warmth(ctx, master, noise)
  }

  function makeVoice(index, when) {
    const track = playlist[index]
    const gain = ctx.createGain()
    gain.gain.setValueAtTime(0.0001, when)
    gain.gain.exponentialRampToValueAtTime(1, when + 0.8)
    gain.connect(master)
    return {
      index,
      track,
      gain,
      step: 0,
      nextTime: when,
      stepDur: 60 / track.tempo / 2,
      ending: false,
    }
  }

  function scheduleVoice(voice, until) {
    const { track } = voice
    const stepsPerBar = 8
    const total = track.bars * stepsPerBar
    while (voice.nextTime < until && voice.step < total) {
      const step = voice.step
      const bar = Math.floor(step / stepsPerBar)
      const beat = step % stepsPerBar
      const swing = beat % 2 === 1 ? track.swing * voice.stepDur : 0
      const time = voice.nextTime + swing
      const chord = track.chords[bar % track.chords.length]
      if (beat === 0) {
        chord.forEach((note, i) => rhodes(ctx, voice.gain, note, time, voice.stepDur * 6.4, 0.11 - i * 0.012))
        bassNote(ctx, voice.gain, track.bass[bar % track.bass.length], time, voice.stepDur * 3.4, 0.16)
      } else if (beat === 4) {
        bassNote(ctx, voice.gain, track.bass[bar % track.bass.length] + 7, time, voice.stepDur * 2.6, 0.1)
        chord.slice(1).forEach((note) => rhodes(ctx, voice.gain, note, time, voice.stepDur * 3.2, 0.055))
      }
      const melody = track.melody[(bar * stepsPerBar + beat) % track.melody.length]
      if (melody) rhodes(ctx, voice.gain, melody, time, voice.stepDur * 1.7, beat % 2 ? 0.07 : 0.09)
      if (beat % 2 === 0) brush(ctx, voice.gain, noise, time, 0.035, false)
      else brush(ctx, voice.gain, noise, time, 0.022, true)
      voice.step += 1
      voice.nextTime += voice.stepDur
    }
    return voice.step >= total
  }

  function fadeOut(voice, when) {
    if (!voice || voice.ending) return
    voice.ending = true
    voice.gain.gain.cancelScheduledValues(when)
    voice.gain.gain.setValueAtTime(Math.max(voice.gain.gain.value, 0.0001), when)
    voice.gain.gain.exponentialRampToValueAtTime(0.0001, when + CROSSFADE)
  }

  function nextTrack() {
    if (orderPos >= order.length) {
      order = shuffle(trackIndex)
      orderPos = 0
    }
    const index = order[orderPos++]
    trackIndex = index
    publish()
    return index
  }

  function tick() {
    if (!ctx || !started) return
    const now = ctx.currentTime
    const horizon = now + 0.18
    if (current && scheduleVoice(current, horizon) && !upcoming) {
      fadeOut(current, now)
      upcoming = makeVoice(nextTrack(), now + 0.05)
      upcoming.gain.gain.setValueAtTime(0.0001, now)
      upcoming.gain.gain.exponentialRampToValueAtTime(1, now + CROSSFADE)
    }
    if (upcoming) {
      scheduleVoice(upcoming, horizon)
      if (upcoming.gain.gain.value > 0.98 && current?.ending) {
        current = upcoming
        upcoming = null
      }
    }
  }

  function begin() {
    if (started || !ctx) return
    started = true
    order = shuffle(-1)
    orderPos = 0
    trackIndex = order[orderPos++]
    current = makeVoice(trackIndex, ctx.currentTime + 0.04)
    upcoming = null
    timer = window.setInterval(tick, 40)
    publish()
  }

  async function unlock() {
    if (muted) {
      publish()
      return false
    }
    setup()
    if (!ctx) return false
    if (ctx.state === 'suspended') {
      try {
        await ctx.resume()
      } catch {
        return false
      }
    }
    if (ctx.state === 'running') {
      begin()
      return true
    }
    return false
  }

  function arm() {
    if (armed) return
    armed = true
    const go = () => {
      listeners.forEach((name) => window.removeEventListener(name, go, true))
      armed = false
      unlock()
    }
    listeners.forEach((name) => window.addEventListener(name, go, true))
    publish()
  }

  async function boot() {
    publish()
    const startedNow = await unlock()
    if (!startedNow && !muted) arm()
  }

  async function setMuted(value) {
    muted = value
    if (master) {
      const now = ctx.currentTime
      master.gain.cancelScheduledValues(now)
      master.gain.setTargetAtTime(muted ? 0.0001 : MASTER, now, 0.05)
    }
    if (!muted) await unlock()
    else publish()
  }

  return {
    playlist,
    boot,
    setMuted,
    unlock,
    state,
    get muted() {
      return muted
    },
  }
}
