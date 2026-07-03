// Datamodel for en løbetur + eksport til Garmin Connect (.TCX).
//
// Garmin Connect kan importere .TCX-filer manuelt via
// "+ (Upload)" → "Importér data". TCX (Training Center XML) kan indeholde
// tid, distance og puls-graf, så turen ser ud som en normal aktivitet.

export interface HrSample {
  t: number // sekunder siden start
  bpm: number
}

export interface Workout {
  id: string
  startedAt: string // ISO-tidsstempel
  durationSec: number
  distanceKm: number
  samples: HrSample[]
  avgHr: number
  maxHr: number
  minHr: number
  calories: number
  // Manuel gennemsnitspuls hvis der ikke er live-data (fx ingen Bluetooth).
  manualAvgHr?: number
}

const STORAGE_KEY = 'zeynos-runs'

export function hrStats(samples: HrSample[]): { avg: number; max: number; min: number } {
  if (samples.length === 0) return { avg: 0, max: 0, min: 0 }
  let sum = 0
  let max = 0
  let min = Infinity
  for (const s of samples) {
    sum += s.bpm
    if (s.bpm > max) max = s.bpm
    if (s.bpm < min && s.bpm > 0) min = s.bpm
  }
  return {
    avg: Math.round(sum / samples.length),
    max,
    min: min === Infinity ? 0 : min,
  }
}

/**
 * Grov kalorieestimering for løb: ca. 1 kcal pr. kg kropsvægt pr. km.
 * Bruges kun som et pænt tal — Garmin genberegner selv ud fra puls/vægt.
 */
export function estimateCalories(distanceKm: number, weightKg: number): number {
  return Math.round(distanceKm * weightKg)
}

export function formatDuration(totalSec: number): string {
  const h = Math.floor(totalSec / 3600)
  const m = Math.floor((totalSec % 3600) / 60)
  const s = Math.floor(totalSec % 60)
  const pad = (n: number) => n.toString().padStart(2, '0')
  return h > 0 ? `${h}:${pad(m)}:${pad(s)}` : `${pad(m)}:${pad(s)}`
}

/** Tempo i min/km som tekst, fx "5:30 /km". */
export function formatPace(durationSec: number, distanceKm: number): string {
  if (distanceKm <= 0 || durationSec <= 0) return '–'
  const secPerKm = durationSec / distanceKm
  const m = Math.floor(secPerKm / 60)
  const s = Math.round(secPerKm % 60)
  return `${m}:${s.toString().padStart(2, '0')} /km`
}

function xmlEscape(s: string): string {
  return s.replace(/[<>&'"]/g, c => (
    { '<': '&lt;', '>': '&gt;', '&': '&amp;', "'": '&apos;', '"': '&quot;' }[c] as string
  ))
}

/**
 * Bygger en TCX-fil (Running) med tid, distance og puls pr. trackpoint.
 * Distancen fordeles jævnt over tiden (konstant løbebåndsfart), så
 * Garmin viser korrekt distance, tempo og pulsgraf.
 */
export function buildTcx(workout: Workout): string {
  const start = new Date(workout.startedAt)
  const totalMeters = workout.distanceKm * 1000
  const dur = Math.max(workout.durationSec, 1)

  const effectiveAvg = workout.samples.length > 0
    ? workout.avgHr
    : (workout.manualAvgHr ?? 0)
  const effectiveMax = workout.maxHr || effectiveAvg

  // Trackpoints: brug live-samples hvis vi har dem, ellers ét pr. 10 sek.
  const points: HrSample[] = workout.samples.length > 0
    ? workout.samples
    : buildSyntheticSamples(dur, workout.manualAvgHr ?? 0)

  const trackpoints = points.map(sample => {
    const time = new Date(start.getTime() + sample.t * 1000).toISOString()
    const dist = (totalMeters * Math.min(sample.t / dur, 1)).toFixed(1)
    const hrTag = sample.bpm > 0
      ? `\n        <HeartRateBpm><Value>${sample.bpm}</Value></HeartRateBpm>`
      : ''
    return `      <Trackpoint>
        <Time>${time}</Time>
        <DistanceMeters>${dist}</DistanceMeters>${hrTag}
      </Trackpoint>`
  }).join('\n')

  const avgHrTag = effectiveAvg > 0
    ? `\n      <AverageHeartRateBpm><Value>${effectiveAvg}</Value></AverageHeartRateBpm>`
    : ''
  const maxHrTag = effectiveMax > 0
    ? `\n      <MaximumHeartRateBpm><Value>${effectiveMax}</Value></MaximumHeartRateBpm>`
    : ''

  return `<?xml version="1.0" encoding="UTF-8"?>
<TrainingCenterDatabase
  xmlns="http://www.garmin.com/xmlschemas/TrainingCenterDatabase/v2"
  xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
  xsi:schemaLocation="http://www.garmin.com/xmlschemas/TrainingCenterDatabase/v2 http://www.garmin.com/xmlschemas/TrainingCenterDatabasev2.xsd">
  <Activities>
    <Activity Sport="Running">
      <Id>${xmlEscape(workout.startedAt)}</Id>
      <Lap StartTime="${xmlEscape(workout.startedAt)}">
        <TotalTimeSeconds>${dur.toFixed(1)}</TotalTimeSeconds>
        <DistanceMeters>${totalMeters.toFixed(1)}</DistanceMeters>
        <Calories>${workout.calories}</Calories>${avgHrTag}${maxHrTag}
        <Intensity>Active</Intensity>
        <TriggerMethod>Manual</TriggerMethod>
        <Track>
${trackpoints}
        </Track>
      </Lap>
      <Notes>Løbebånd — registreret med COROS pulsmåler i Zeynos-appen.</Notes>
      <Creator xsi:type="Device_t">
        <Name>Zeynos Løbebånd</Name>
        <UnitId>0</UnitId>
        <ProductID>0</ProductID>
      </Creator>
    </Activity>
  </Activities>
</TrainingCenterDatabase>`
}

function buildSyntheticSamples(durationSec: number, bpm: number): HrSample[] {
  const out: HrSample[] = []
  const step = 10
  for (let t = 0; t <= durationSec; t += step) {
    out.push({ t, bpm })
  }
  if (out.length === 0 || out[out.length - 1].t !== durationSec) {
    out.push({ t: durationSec, bpm })
  }
  return out
}

export function tcxFilename(workout: Workout): string {
  const d = new Date(workout.startedAt)
  const pad = (n: number) => n.toString().padStart(2, '0')
  const stamp = `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}_${pad(d.getHours())}${pad(d.getMinutes())}`
  return `loeb_${stamp}.tcx`
}

/** Downloader TCX-filen i browseren. */
export function downloadTcx(workout: Workout): void {
  const xml = buildTcx(workout)
  const blob = new Blob([xml], { type: 'application/vnd.garmin.tcx+xml' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = tcxFilename(workout)
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

export function loadRuns(): Workout[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? (JSON.parse(raw) as Workout[]) : []
  } catch {
    return []
  }
}

export function saveRun(workout: Workout): Workout[] {
  const runs = [workout, ...loadRuns()].slice(0, 50)
  localStorage.setItem(STORAGE_KEY, JSON.stringify(runs))
  return runs
}

export function deleteRun(id: string): Workout[] {
  const runs = loadRuns().filter(r => r.id !== id)
  localStorage.setItem(STORAGE_KEY, JSON.stringify(runs))
  return runs
}
