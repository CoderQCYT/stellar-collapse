import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Stellar Collapse: deep space, cyan and violet light, a black hole and a blue star.
const { theme, problems } = makeColors({
  label: 'Stellar Collapse',
  only: 'dark',
  roles: { accent: '#38d6f5', danger: '#ff5d73', success: '#5be3a0', warning: '#ffb347', pro: '#a77bff' },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#07060f',
        'surface-1': '#0d0b1c',
        'surface-2': '#131028',
        'surface-3': '#191533',
        'text-primary': '#eef1ff',
        'text-secondary': '#c3c6e6',
        'text-muted': '#9a9cc4',
      },
    },
  },
})

// Stars placed once, from a fixed seed, so every session draws the same sky.
function stars(): string {
  let seed = 7
  const rand = () => {
    seed = (seed * 16807) % 2147483647
    return seed / 2147483647
  }
  const out: string[] = []
  for (let i = 0; i < 140; i++) {
    const x = Math.round(rand() * 1600)
    const y = Math.round(rand() * 1000)
    const r = (rand() * 1.4 + 0.4).toFixed(1)
    const tw = i % 4 === 0 ? ` class="tw t${i % 3}"` : ''
    out.push(`<circle cx="${x}" cy="${y}" r="${r}"${tw}/>`)
  }
  return out.join('')
}

const SCENE = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice">
<style>
.drift { animation: drift 90s ease-in-out infinite alternate; transform-origin: 800px 500px; }
.drift2 { animation: drift2 120s ease-in-out infinite alternate; transform-origin: 800px 500px; }
.tw { animation: tw 6s ease-in-out infinite; }
.t1 { animation-delay: -2s; }
.t2 { animation-delay: -4s; }
.disk { animation: spin 40s linear infinite; transform-origin: 0px 0px; }
.disk2 { animation: spin 26s linear infinite reverse; transform-origin: 0px 0px; }
.pulse { animation: pulse 5s ease-in-out infinite; transform-origin: 0px 0px; }
@keyframes drift { from { transform: translate(-30px, -10px) scale(1); } to { transform: translate(30px, 15px) scale(1.06); } }
@keyframes drift2 { from { transform: translate(25px, 10px) rotate(-2deg); } to { transform: translate(-25px, -15px) rotate(2deg); } }
@keyframes tw { 0%, 100% { opacity: 0.9; } 50% { opacity: 0.3; } }
@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
@keyframes pulse { 0%, 100% { transform: scale(1); opacity: 0.85; } 50% { transform: scale(1.12); opacity: 1; } }
</style>
<defs>
<radialGradient id="neb1"><stop offset="0" stop-color="#6b2fd6" stop-opacity="0.55"/><stop offset="1" stop-color="#6b2fd6" stop-opacity="0"/></radialGradient>
<radialGradient id="neb2"><stop offset="0" stop-color="#1aa7c9" stop-opacity="0.45"/><stop offset="1" stop-color="#1aa7c9" stop-opacity="0"/></radialGradient>
<radialGradient id="neb3"><stop offset="0" stop-color="#c2357e" stop-opacity="0.35"/><stop offset="1" stop-color="#c2357e" stop-opacity="0"/></radialGradient>
<radialGradient id="glow"><stop offset="0" stop-color="#ffffff"/><stop offset="0.25" stop-color="#9fe8ff"/><stop offset="0.6" stop-color="#2f8cff" stop-opacity="0.5"/><stop offset="1" stop-color="#2f8cff" stop-opacity="0"/></radialGradient>
<linearGradient id="ring" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ff9a3c"/><stop offset="0.5" stop-color="#ffe2a8"/><stop offset="1" stop-color="#a77bff"/></linearGradient>
<radialGradient id="halo"><stop offset="0.55" stop-color="#ffb35c" stop-opacity="0"/><stop offset="0.7" stop-color="#ffb35c" stop-opacity="0.5"/><stop offset="1" stop-color="#a77bff" stop-opacity="0"/></radialGradient>
</defs>
<rect width="1600" height="1000" fill="#05040c"/>
<g class="drift">
<ellipse cx="420" cy="620" rx="560" ry="330" fill="url(#neb1)"/>
<ellipse cx="1150" cy="380" rx="520" ry="300" fill="url(#neb2)"/>
</g>
<g class="drift2">
<ellipse cx="900" cy="820" rx="480" ry="240" fill="url(#neb3)"/>
<ellipse cx="250" cy="200" rx="360" ry="200" fill="url(#neb2)" opacity="0.6"/>
</g>
<g fill="#ffffff" opacity="0.85">${stars()}</g>
<!-- blue star, top left -->
<g transform="translate(170 150)"><g class="pulse">
<circle r="90" fill="url(#glow)"/>
<path d="M0 -70 L6 -6 L70 0 L6 6 L0 70 L-6 6 L-70 0 L-6 -6 Z" fill="#cfefff" opacity="0.7"/>
</g></g>
<!-- black hole, top right -->
<g transform="translate(1390 190)">
<circle r="150" fill="url(#halo)"/>
<g transform="scale(1 0.32)"><g class="disk">
<circle r="135" fill="none" stroke="url(#ring)" stroke-width="22" stroke-dasharray="60 18 30 12" opacity="0.9"/>
</g><g class="disk2">
<circle r="105" fill="none" stroke="#ffd08a" stroke-width="8" stroke-dasharray="20 30" opacity="0.6"/>
</g></g>
<circle r="58" fill="#000000"/>
<circle r="60" fill="none" stroke="#ffe7b8" stroke-width="2" opacity="0.8"/>
</g>
</svg>`

const LOOK: ThemeSetArgs = {
  colors: theme,
  backdrop: { scene: 'stellar', glass: { blur: 14, tint: '#07060f', opacity: 0.55 } },
}

const SOUND: ThemeSetArgs['sound'] = {
  ambience: {
    layers: [
      { wave: 'sine', notes: ['A1', 'E2'], drone: true, gain: 0.12, tremolo: { hz: 0.1, depth: 0.4 } },
      { wave: 'brown', drone: true, gain: 0.08, filter: { type: 'lowpass', hz: 300, to: 600 } },
      { wave: 'bell', notes: ['E5', 'B5', 'F#6'], scatter: 0.05, gain: 0.05, release: 3 },
    ],
    reverb: 0.6,
  },
  cues: {
    done: { layers: [{ wave: 'bell', notes: ['B4', 'F#5', 'B5'], step: 0.12, gain: 0.25, release: 2 }], reverb: 0.5 },
  },
}

const STYLE: ThemeSetArgs['style'] = {
  UserMessage: { backgroundColor: '#16122c', borderColor: '#ff9a3c', borderWidth: 1, radius: 12 },
  AssistantMessage: { backgroundColor: '#0c0b1ef2', borderColor: '#38d6f5', borderWidth: 1, radius: 12, padding: 14 },
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const unpainted = problems.find(line => line.startsWith("Desktop won't paint"))
    if (unpainted !== undefined) {
      $.ui.log(unpainted)
    }
    let set
    try {
      set = await $.theme.set({ ...LOOK, sound: SOUND, style: STYLE })
    } catch (error) {
      $.ui.log(String(error))
      set = await $.theme.set(LOOK)
    }
    if (!set.isDrawn) {
      $.ui.log(set.reason)
    }
    return next(e)
  })

  on('ui.render', { component: 'Backdrop' }, ($, e, next) => {
    if ((e.surface !== 'desktop' && e.surface !== 'mobile') || e.props.scene !== 'stellar') {
      return next(e)
    }
    const { Svg } = $.ui.resolve(e)
    return <Svg source={SCENE} alt="A drifting nebula with a spinning black hole and a pulsing blue star" />
  })
}
