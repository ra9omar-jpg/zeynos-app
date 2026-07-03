import { describe, it, expect } from 'vitest'
import { parseHeartRate } from './heartRate'
import {
  buildTcx,
  estimateCalories,
  formatDuration,
  formatPace,
  hrStats,
  type Workout,
} from './workout'

function dv(bytes: number[]): DataView {
  return new DataView(new Uint8Array(bytes).buffer)
}

describe('parseHeartRate', () => {
  it('læser 8-bit puls (flag bit0 = 0)', () => {
    // flags=0x00 → uint8 puls i byte 1
    expect(parseHeartRate(dv([0x00, 140]))).toBe(140)
  })

  it('læser 16-bit puls (flag bit0 = 1)', () => {
    // flags=0x01 → uint16 (little endian): 300 bpm = 0x2C 0x01
    expect(parseHeartRate(dv([0x01, 0x2c, 0x01]))).toBe(300)
  })
})

describe('hrStats', () => {
  it('regner gennemsnit, maks og min', () => {
    const s = hrStats([
      { t: 0, bpm: 120 },
      { t: 1, bpm: 150 },
      { t: 2, bpm: 90 },
    ])
    expect(s.avg).toBe(120)
    expect(s.max).toBe(150)
    expect(s.min).toBe(90)
  })

  it('håndterer tom liste', () => {
    expect(hrStats([])).toEqual({ avg: 0, max: 0, min: 0 })
  })
})

describe('formattering', () => {
  it('formaterer varighed under en time', () => {
    expect(formatDuration(65)).toBe('01:05')
  })
  it('formaterer varighed over en time', () => {
    expect(formatDuration(3661)).toBe('1:01:01')
  })
  it('regner tempo i min/km', () => {
    // 30 min på 6 km = 5:00 /km
    expect(formatPace(1800, 6)).toBe('5:00 /km')
  })
  it('viser streg ved ingen distance', () => {
    expect(formatPace(1800, 0)).toBe('–')
  })
})

describe('estimateCalories', () => {
  it('~1 kcal pr kg pr km', () => {
    expect(estimateCalories(5, 75)).toBe(375)
  })
})

describe('buildTcx', () => {
  const workout: Workout = {
    id: 'x',
    startedAt: '2026-07-03T08:00:00.000Z',
    durationSec: 600,
    distanceKm: 2,
    samples: [
      { t: 0, bpm: 120 },
      { t: 300, bpm: 150 },
      { t: 600, bpm: 160 },
    ],
    avgHr: 143,
    maxHr: 160,
    minHr: 120,
    calories: 150,
  }

  it('er gyldig TCX med aktivitet og distance', () => {
    const xml = buildTcx(workout)
    expect(xml).toContain('<TrainingCenterDatabase')
    expect(xml).toContain('Sport="Running"')
    expect(xml).toContain('<TotalTimeSeconds>600.0</TotalTimeSeconds>')
    expect(xml).toContain('<DistanceMeters>2000.0</DistanceMeters>')
    expect(xml).toContain('<AverageHeartRateBpm><Value>143</Value></AverageHeartRateBpm>')
    expect(xml).toContain('<MaximumHeartRateBpm><Value>160</Value></MaximumHeartRateBpm>')
  })

  it('indsætter puls i trackpoints og fordeler distance over tid', () => {
    const xml = buildTcx(workout)
    expect(xml).toContain('<HeartRateBpm><Value>120</Value></HeartRateBpm>')
    // midtvejs (t=300 af 600) → 1000 m
    expect(xml).toContain('<DistanceMeters>1000.0</DistanceMeters>')
  })

  it('bruger manuel gns. puls og syntetiske trackpoints uden live-data', () => {
    const manual: Workout = {
      ...workout,
      samples: [],
      avgHr: 0,
      maxHr: 0,
      minHr: 0,
      manualAvgHr: 145,
    }
    const xml = buildTcx(manual)
    expect(xml).toContain('<AverageHeartRateBpm><Value>145</Value></AverageHeartRateBpm>')
    expect(xml).toContain('<HeartRateBpm><Value>145</Value></HeartRateBpm>')
  })
})
