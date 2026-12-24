import '@fontsource-variable/dm-sans'
import './style.css'
import {
  createIcons,
  Coffee,
  UsersRound,
  Building2,
  Building,
  Globe,
  MapPin,
  Play,
  Pause,
  SlidersHorizontal,
  Sunrise,
  Sun,
  Moon,
  Maximize,
  Minimize,
  EyeOff,
  Eye,
  Plus,
  Minus,
  Scan,
  Camera,
  ChevronLeft,
  ChevronRight,
  CircleHelp,
  Mouse,
  X,
  RotateCcw,
  Shuffle,
  Clapperboard,
  ArrowRight,
  Presentation,
  Volume2,
  VolumeX,
} from 'lucide'
import { scene } from './scene.js'
import { stages } from './stages.js'
import { slides } from './deck.js'
import { createSoundtrack } from './soundtrack.js'

const icons = {
  Coffee,
  UsersRound,
  Building2,
  Building,
  Globe,
  MapPin,
  Play,
  Pause,
  SlidersHorizontal,
  Sunrise,
  Sun,
  Moon,
  Maximize,
  Minimize,
  EyeOff,
  Eye,
  Plus,
  Minus,
  Scan,
  Camera,
  ChevronLeft,
  ChevronRight,
  CircleHelp,
  Mouse,
  X,
  RotateCcw,
  Shuffle,
  Clapperboard,
  ArrowRight,
  Presentation,
  Volume2,
  VolumeX,
}
const $ = (selector) => document.querySelector(selector)
const all = (selector) => [...document.querySelectorAll(selector)]
const icon = (name) => `<i data-lucide="${name}"></i>`
const panel = $('#panel'),
  help = $('#help')
let index = 0,
  scenario = 0,
  mode = 'overview',
  step = 0,
  story = -1,
  playing = false,
  pitching = false,
  slide = 0,
  timer
const stage = () => stages[index]
const tour = () => stage().scenarios[scenario]
const shots = () => {
  const scripted = tour()[2]
  const seen = new Set(scripted.map(([id]) => id))
  const missing = stage().stories.flatMap((story, id) =>
    seen.has(id) ? [] : [[id, story[0], story[2]]],
  )
  return missing.length ? [...scripted, ...missing] : scripted
}
const number = (i) => String(i + 1).padStart(2, '0')
const world = scene($('#world'), pause)

$('#stages').innerHTML = stages
  .map((s, i) => `<button data-stage="${i}"><span>${icon(s.icon)}</span>${s.name}</button>`)
  .join('')
all('[data-stage]').forEach((button, i) => (button.onclick = () => select(i)))
function mountStage(next) {
  stop()
  story = -1
  scenario = 0
  index = (next + stages.length) % stages.length
  all('[data-stage]').forEach((button, i) =>
    button.setAttribute('aria-current', i === index ? 'step' : 'false'),
  )
  const pins = stage().stories.map(([label], i) => {
    const b = document.createElement('button')
    b.className = 'pin'
    b.setAttribute('aria-label', label)
    b.innerHTML = `<span>${icon('plus')}</span><em>${label}</em>`
    b.onclick = () => visit(i)
    return b
  })
  $('#pins').replaceChildren(...pins)
  world.change(index, pins)
  syncPitchToggle()
}
function select(next, directing = false) {
  if (pitching) closePitch(false)
  mode = directing ? 'director' : 'overview'
  mountStage(next)
  render()
}
function stop() {
  clearTimeout(timer)
  playing = false
}
function pause() {
  if (playing) {
    stop()
    render()
  }
}
function overview() {
  if (pitching) {
    applyCue(slides[slide].cue)
    return
  }
  stop()
  mode = 'overview'
  story = -1
  world.story(-1)
  render()
}
function visit(i) {
  if (pitching) closePitch(false)
  stop()
  mode = 'story'
  story = i % stage().stories.length
  world.story(story)
  render()
}
function direct() {
  stop()
  mode = 'director'
  story = -1
  world.story(-1)
  render()
}
function play(i = 0, auto = true) {
  stop()
  mode = 'playback'
  step = i
  story = shots()[i][0]
  world.story(story)
  playing = auto
  render()
  if (auto)
    timer = setTimeout(() => {
      if (i === shots().length - 1) {
        stop()
        mode = 'complete'
        render()
      } else play(i + 1)
    }, 11500)
}
function metrics() {
  const { members, projects, guests, funding } = stage()
  return `<div class="metrics">
    <div><strong>${members.toLocaleString('en-US')}</strong>Members</div>
    <div><strong>${projects}</strong>Active projects</div>
    <div><strong>${guests}</strong>Guest lecturers</div>
    </div>
    <p class="line"><b>Funding</b> ${funding}</p>
    <p class="line"><b>Goal</b> ${tour()[1]}</p>`
}
function render() {
  const focused = panel.contains(document.activeElement) ? document.activeElement.id : null
  const s = stage()
  const label = `<div class="eyebrow">Stage ${number(index)} <span></span> ${s.scale}</div>`
  const close = '<button id="close" class="round" aria-label="Close panel">' + icon('x') + '</button>'
  const pitchBtn =
    index === 0
      ? `<button class="pitch-open" id="pitch-open">${icon('presentation')}Pitch Deck</button>`
      : ''
  const controls = `<div class="actions">${pitchBtn}<button class="primary" id="play">${icon('play')}Play scenario</button>
    <button class="glass" id="director" aria-label="Scenario director" title="Scenario director">${icon('sliders-horizontal')}</button></div>`
  panel.className = mode
  if (mode === 'overview') {
    panel.innerHTML = `${label}<h1>${s.name}</h1>
      <div class="place">${icon('map-pin')}${s.place}</div><p>${s.description}</p>${controls}`
  } else if (mode === 'story') {
    const [title, , description] = s.stories[story]
    panel.innerHTML = `${close}<div class="eyebrow">${s.name} <span></span> Story ${number(story)}</div>
      <h2>${title}</h2><p>${description}</p>
      <button class="link" id="more">Next story ${icon('arrow-right')}</button>`
    $('#more').onclick = () => visit(story + 1)
  } else if (mode === 'director') {
    panel.innerHTML = `${close}<div class="eyebrow">${icon('clapperboard')}Scenario director</div>
      <label>Growth stage<select id="stage-choice">${stages.map((item, i) => `<option value="${i}" ${i === index ? 'selected' : ''}>${number(i)} · ${item.name}</option>`).join('')}</select></label>
      <label>Scenario<select id="scenario-choice">${s.scenarios.map(([title], i) => `<option value="${i}" ${i === scenario ? 'selected' : ''}>${title}</option>`).join('')}</select></label>
      ${metrics()}<small>Illustrative figures · no confirmed partners</small>
      <div class="actions"><button class="primary" id="play">${icon('play')}Play scenario</button>
      <button class="glass" id="shuffle" aria-label="Shuffle scenario" title="Shuffle scenario">${icon('shuffle')}</button></div>`
    $('#stage-choice').onchange = (e) => select(Number(e.target.value), true)
    $('#scenario-choice').onchange = (e) => {
      scenario = Number(e.target.value)
      render()
    }
    $('#shuffle').onclick = () => {
      scenario = (scenario + 1) % s.scenarios.length
      render()
    }
  } else {
    const [, part, description] = shots()[step]
    const done = mode === 'complete'
    panel.innerHTML = `${close}<div class="eyebrow">${s.name} <span></span> ${done ? 'Complete' : `Scene ${step + 1} / ${shots().length}`}</div>
      <h2>${tour()[0]}</h2><p><b>${part}.</b> ${description}</p>
      <details ${done ? 'open' : ''}><summary>Scenario metrics · illustrative</summary>${metrics()}</details>
      <div class="transport">
        <button id="back" aria-label="Previous scene" ${step === 0 ? 'disabled' : ''}>${icon('chevron-left')}</button>
        <button id="toggle" class="primary">${icon(done ? 'rotate-ccw' : playing ? 'pause' : 'play')}${done ? 'Replay' : playing ? 'Pause' : 'Resume'}</button>
        <button id="forward" aria-label="Next scene" ${step === shots().length - 1 ? 'disabled' : ''}>${icon('chevron-right')}</button>
        <button id="director" aria-label="Scenario director" title="Scenario director">${icon('sliders-horizontal')}</button>
      </div>`
    $('#toggle').onclick = () => (playing ? pause() : play(done ? 0 : step))
    $('#back').onclick = () => play(step - 1, playing)
    $('#forward').onclick = () => play(step + 1, playing)
    $('details').ontoggle = (e) => {
      if (e.target.isConnected && e.target.open && playing) {
        stop()
        $('#toggle').innerHTML = icon('play') + 'Resume'
        createIcons({ icons })
      }
    }
  }
  if ($('#close')) $('#close').onclick = overview
  if ($('#play')) $('#play').onclick = () => play()
  if ($('#director')) $('#director').onclick = direct
  if ($('#pitch-open')) $('#pitch-open').onclick = () => openPitch()
  all('.pin').forEach((pin, i) => pin.classList.toggle('active', story === i))
  createIcons({ icons })
  if (focused) (document.getElementById(focused) || $('#close') || $('#play'))?.focus({ preventScroll: true })
  panel.scrollTop = 0
}

function syncPitchToggle() {
  const btn = $('#pitch-toggle')
  btn.hidden = index !== 0 && !pitching
  btn.setAttribute('aria-pressed', String(pitching))
  btn.setAttribute('aria-label', pitching ? "Close founders' pitch deck" : "Open founders' pitch deck")
  const label = btn.querySelector('span')
  if (label) label.textContent = pitching ? 'Close deck' : 'Pitch Deck'
}
function applyCue(cue) {
  if (cue.stage !== index) mountStage(cue.stage)
  if (cue.story >= 0) {
    story = cue.story
    world.story(story)
  } else {
    story = -1
    world.story(-1)
    if (typeof cue.view === 'number') world.fly(cue.view)
  }
  all('.pin').forEach((pin, i) => pin.classList.toggle('active', story === i))
  createIcons({ icons })
}
function showSlide(next) {
  slide = Math.max(0, Math.min(slides.length - 1, next))
  const current = slides[slide]
  const notesOpen = $('#pitch-notes').open
  $('#pitch-kicker').textContent = current.kicker
  $('#pitch-title').textContent = current.title
  $('#pitch-body').innerHTML = current.html
  $('#pitch-notes-text').textContent = current.notes
  $('#pitch-notes').open = notesOpen
  $('#pitch-indicator').textContent = `${slide + 1} / ${slides.length}`
  $('#pitch-jump').value = String(slide)
  $('#pitch-prev').disabled = slide === 0
  $('#pitch-next').disabled = slide === slides.length - 1
  $('#pitch-body').scrollTop = 0
  applyCue(current.cue)
}
function openPitch() {
  stop()
  playing = false
  pitching = true
  document.body.classList.add('pitching')
  $('#pitch').hidden = false
  world.deck(true)
  if (index !== 0) mountStage(0)
  mode = 'overview'
  showSlide(0)
  syncPitchToggle()
  createIcons({ icons })
}
function closePitch(restore = true) {
  if (!pitching) return
  pitching = false
  document.body.classList.remove('pitching')
  $('#pitch').hidden = true
  world.deck(false)
  syncPitchToggle()
  if (restore) {
    mode = 'overview'
    if (index !== 0) mountStage(0)
    else {
      story = -1
      world.story(-1)
    }
    render()
  }
}
function present(value) {
  document.body.classList.toggle('present', value)
  $('#restore').hidden = !value
  world.present(value)
}
function presets(open) {
  $('#presets').hidden = !open
  $('#views').setAttribute('aria-expanded', String(open))
}
$('#hide').onclick = () => present(true)
$('#restore').onclick = () => present(false)
const soundtrack = createSoundtrack()
function syncMute() {
  const muted = soundtrack.muted
  const btn = $('#mute')
  btn.setAttribute('aria-pressed', String(muted))
  btn.setAttribute('aria-label', muted ? 'Unmute coffee shop music' : 'Mute coffee shop music')
  btn.title = muted ? 'Unmute coffee shop music' : 'Mute coffee shop music'
  btn.innerHTML = icon(muted ? 'volume-x' : 'volume-2')
  createIcons({ icons })
}
$('#mute').onclick = async () => {
  await soundtrack.setMuted(!soundtrack.muted)
  syncMute()
}
soundtrack.boot()
$('#pitch-toggle').onclick = () => (pitching ? closePitch() : openPitch())
$('#pitch-close').onclick = () => closePitch()
$('#pitch-prev').onclick = () => showSlide(slide - 1)
$('#pitch-next').onclick = () => showSlide(slide + 1)
$('#pitch-jump').innerHTML = slides
  .map((item, i) => `<option value="${i}">${i + 1} · ${item.title}</option>`)
  .join('')
$('#pitch-jump').onchange = (e) => showSlide(Number(e.target.value))
$('#guide').onclick = () => {
  pause()
  help.showModal()
}
help.onclick = (e) => {
  if (
    e.target === help &&
    (e.offsetX < 0 || e.offsetY < 0 || e.offsetX > help.clientWidth || e.offsetY > help.clientHeight)
  )
    help.close()
}
$('#prev').onclick = () => select(index - 1)
$('#next').onclick = () => select(index + 1)
$('#in').onclick = () => world.zoom(0.84)
$('#out').onclick = () => world.zoom(1 / 0.84)
$('#reset').onclick = overview
$('#views').onclick = () => presets($('#presets').hidden)
all('#presets button').forEach(
  (b, i) =>
    (b.onclick = () => {
      if (!pitching) overview()
      world.fly(i)
      presets(false)
    }),
)
document.addEventListener('pointerdown', (e) => {
  if (!e.target.closest('.camera')) presets(false)
})
all('.moods button').forEach(
  (button, i) =>
    (button.onclick = () => {
      all('.moods button').forEach((b) => b.setAttribute('aria-pressed', String(b === button)))
      document.body.dataset.mood = i
      world.atmosphere(i)
    }),
)
$('#full').hidden = !document.fullscreenEnabled
$('#full').onclick = async () => {
  if (document.fullscreenElement) await document.exitFullscreen()
  else await document.documentElement.requestFullscreen()
}
document.onfullscreenchange = () => {
  const full = !!document.fullscreenElement,
    b = $('#full')
  b.innerHTML = icon(full ? 'minimize' : 'maximize')
  b.title = full ? 'Exit fullscreen' : 'Enter fullscreen'
  b.setAttribute('aria-label', b.title)
  createIcons({ icons })
}
document.addEventListener('visibilitychange', () => {
  if (document.hidden) pause()
})
document.addEventListener('keydown', (e) => {
  if (help.open || e.target.matches('select') || e.ctrlKey || e.altKey || e.metaKey) return
  if (pitching) {
    if (e.key === 'ArrowLeft') showSlide(slide - 1)
    if (e.key === 'ArrowRight') showSlide(slide + 1)
    if (e.key.toLowerCase() === 'h') present($('#restore').hidden)
    if (e.key === 'Escape') {
      if (!$('#restore').hidden) present(false)
      else if (!$('#presets').hidden) presets(false)
      else closePitch()
    }
    return
  }
  if (e.key === 'ArrowLeft') select(index - 1)
  if (e.key === 'ArrowRight') select(index + 1)
  if (e.key.toLowerCase() === 'h') present($('#restore').hidden)
  if (e.key === 'Escape') {
    if (!$('#restore').hidden) present(false)
    else if (!$('#presets').hidden) presets(false)
    else overview()
  }
})
select(0)
