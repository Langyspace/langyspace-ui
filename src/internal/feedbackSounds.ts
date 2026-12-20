import {
  feedbackSoundDesign as design,
  hintNote,
} from '../foundations/audio/feedbackSoundDesign'
import type {
  FeedbackSoundKind,
  RouletteFeedbackSequence,
} from './feedbackSounds.types'
import { questionFeedbackSamples } from './questionFeedbackSamples'
import { rouletteFeedbackSamples } from './rouletteFeedbackSamples'

let enabled = true
const listeners = new Set<() => void>()
let context: AudioContext | undefined
let current:
  | {
      gain: AudioParam
      sources: AudioScheduledSourceNode[]
      kind: FeedbackSoundKind
    }
  | undefined
const observedMedia = new WeakSet<HTMLMediaElement>()
const playingMedia = new Set<HTMLMediaElement>()
let mediaIsPlaying: (() => boolean) | undefined

/** Observe detached prepared recordings as well as visible native players. */
export function observeFeedbackMedia(media: HTMLMediaElement) {
  // Optional feedback must never block a consumer's minimal media adapter.
  if (observedMedia.has(media) || typeof media.addEventListener !== 'function')
    return
  observedMedia.add(media)
  mediaIsPlaying = hasActiveMedia
  const clear = () => playingMedia.delete(media)
  media.addEventListener('play', () => {
    playingMedia.add(media)
    if (
      current?.kind === 'hint' ||
      current?.kind === 'question' ||
      current?.kind === 'roulette'
    )
      stopFeedbackSounds()
  })
  for (const event of ['pause', 'ended', 'error', 'emptied']) {
    media.addEventListener(event, clear)
  }
}

function hasActiveMedia() {
  for (const media of playingMedia) {
    if (media.paused || media.ended || media.error) playingMedia.delete(media)
  }
  return playingMedia.size > 0
}
function stopWhenHidden() {
  if (document.hidden) stopFeedbackSounds()
}
let revision = 0

export const feedbackSoundsEnabled = () => enabled
export const feedbackSoundsServerSnapshot = () => false
export const subscribeFeedbackSounds = (listener: () => void) => {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

export function stopFeedbackSounds() {
  revision++
  const active = current
  current = undefined
  if (!active || !context) return
  const now = context.currentTime
  const end = now + 0.008
  active.gain.cancelScheduledValues(now)
  active.gain.setTargetAtTime(0, now, 0.002)
  for (const source of active.sources) {
    try {
      source.stop(end)
    } catch {
      /* Already ended. */
    }
  }
}

export function setFeedbackSoundsEnabled(value: boolean) {
  if (enabled === value) return
  enabled = value
  if (!value) stopFeedbackSounds()
  for (const listener of listeners) listener()
}

type ScheduleFeedback = (
  audio: AudioContext,
  bus: GainNode,
  sources: AudioScheduledSourceNode[],
  finish: () => void,
) => void

// Keep mute, focus, cancellation and the context shared across all sound kinds.
// Supply synthesis at the call site so a control does not ship every generator.
async function play(
  outcome: FeedbackSoundKind,
  gain: number,
  schedule: ScheduleFeedback,
  acknowledgeMuteControl = false,
) {
  if (
    (!enabled && !acknowledgeMuteControl) ||
    typeof window === 'undefined' ||
    typeof window.AudioContext !== 'function'
  )
    return
  // A deliberate question click still acknowledges while listening; it never controls the recording.
  const deferToMedia = outcome === 'hint' || outcome === 'roulette'
  if (deferToMedia && mediaIsPlaying?.()) return
  stopFeedbackSounds()
  const request = revision
  try {
    if (!context || context.state === 'closed') {
      context = new window.AudioContext({ latencyHint: 'interactive' })
      document.addEventListener('visibilitychange', stopWhenHidden)
    }
    const audio = context
    if (audio.state !== 'running') await audio.resume()
    if (
      (!enabled && !acknowledgeMuteControl) ||
      request !== revision ||
      audio.state !== 'running' ||
      document.hidden
    )
      return
    if (deferToMedia && mediaIsPlaying?.()) return
    const bus = audio.createGain()
    bus.gain.value = design.volume * gain
    bus.connect(audio.destination)
    const active = {
      gain: bus.gain,
      sources: [] as AudioScheduledSourceNode[],
      kind: outcome,
    }
    current = active
    schedule(audio, bus, active.sources, () => {
      bus.disconnect()
      if (current === active) current = undefined
    })
  } catch {
    // Audio availability never controls answer evaluation or its visual feedback.
    if (request === revision) stopFeedbackSounds()
  }
}

function scheduleSamples(
  generate: (rate: number) => Float32Array,
  sequence?: RouletteFeedbackSequence,
): ScheduleFeedback {
  return (audio, bus, sources, finish) => {
    const start = audio.currentTime
    const elapsed = sequence
      ? Math.max(0, (performance.now() - sequence.requestedAt) / 1_000)
      : 0
    if (sequence && elapsed >= sequence.duration) {
      stopFeedbackSounds()
      return
    }
    const samples = generate(audio.sampleRate)
    const buffer = audio.createBuffer(1, samples.length, audio.sampleRate)
    buffer.getChannelData(0).set(samples)
    const source = audio.createBufferSource()
    source.buffer = buffer
    source.connect(bus)
    sources.push(source)
    source.onended = () => {
      source.disconnect()
      finish()
    }
    if (sequence) source.start(start, elapsed)
    else source.start(start)
    source.stop(start + buffer.duration - elapsed)
  }
}

type Note = (
  typeof design.correct | typeof design.wrong | typeof design.hint
)[number]

function scheduleNote(
  audio: AudioContext,
  bus: GainNode,
  sources: AudioScheduledSourceNode[],
  at: number,
  duration: number,
  frequency: number,
  onEnd: () => void,
) {
  for (const harmonic of [1, 2]) {
    const oscillator = audio.createOscillator()
    const envelope = audio.createGain()
    const { gain } = envelope

    const end = at + duration
    const peak = design.peak * (harmonic === 1 ? 1 : design.harmonicGain)
    oscillator.type = 'sine'
    oscillator.frequency.value = frequency * harmonic
    gain.setValueAtTime(0, at)
    gain.linearRampToValueAtTime(peak, at + design.attackSeconds)
    gain.exponentialRampToValueAtTime(peak * 0.35, end - design.releaseSeconds)
    gain.linearRampToValueAtTime(0, end)
    oscillator.connect(envelope)
    envelope.connect(bus)
    sources.push(oscillator)
    oscillator.onended = () => {
      oscillator.disconnect()
      envelope.disconnect()
      onEnd()
    }
    oscillator.start(at)
    oscillator.stop(end)
  }
}
function scheduleNotes(notes: readonly Note[]): ScheduleFeedback {
  return (audio, bus, sources, finish) => {
    const start = audio.currentTime
    let remaining = notes.length * 2
    const onEnd = () => {
      if (--remaining === 0) finish()
    }
    for (const note of notes)
      scheduleNote(
        audio,
        bus,
        sources,
        start + note.start,
        note.duration,
        note.frequency,
        onEnd,
      )
  }
}

// The standalone control uses a single note. Keep the sequence loop and
// the other earcons out of consumers that only import this action.
export function playHint() {
  void play('hint', design.hintGain, (audio, bus, sources, finish) => {
    let remaining = 2
    scheduleNote(
      audio,
      bus,
      sources,
      audio.currentTime + hintNote.start,
      hintNote.duration,
      hintNote.frequency,
      () => {
        if (--remaining === 0) finish()
      },
    )
  })
}

export function playTone(outcome: 'hint' | 'correct' | 'wrong') {
  void play(
    outcome,
    outcome === 'hint' ? design.hintGain : 1,
    scheduleNotes(design[outcome]),
  )
}

export function playFeedbackSound(outcome: FeedbackSoundKind) {
  if (outcome === 'question') {
    void play(
      outcome,
      design.questionGain,
      scheduleSamples(questionFeedbackSamples),
    )
  } else if (outcome !== 'roulette') playTone(outcome)
}

/** Cancellation belongs to this draw only; it must not stop a later, unrelated earcon. */
export function playRouletteSpinSound(
  ticks: readonly number[],
  duration: number,
) {
  const before = revision
  const sequence = { ticks, duration, requestedAt: performance.now() }
  void play(
    'roulette',
    design.roulette.gain,
    scheduleSamples(
      (rate) => rouletteFeedbackSamples(rate, sequence),
      sequence,
    ),
  )
  const request = revision
  return () => {
    if (request !== before && revision === request) stopFeedbackSounds()
  }
}

/** Only the explicit sound switch acknowledges its own change after applying mute immediately. */
export function setFeedbackSoundsEnabledFromControl(value: boolean) {
  if (enabled === value) return
  setFeedbackSoundsEnabled(value)
  void play('hint', design.hintGain, scheduleNotes(design.hint), true)
}
