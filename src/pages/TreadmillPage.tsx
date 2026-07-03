import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import TopBar from '../components/TopBar'
import { useStore } from '../store'
import {
  connectHeartRate,
  isBluetoothSupported,
  type HeartRateMonitor,
} from '../lib/heartRate'
import {
  deleteRun,
  downloadTcx,
  estimateCalories,
  formatDuration,
  formatPace,
  hrStats,
  loadRuns,
  saveRun,
  type HrSample,
  type Workout,
} from '../lib/workout'

type Phase = 'ready' | 'running' | 'paused' | 'finished'
type HrStatus = 'idle' | 'connecting' | 'connected' | 'error' | 'unsupported'

const RED = '#D32F2F'
const INK = '#1A1A1A'
const MUTE = '#6B5E58'
const FAINT = '#B8A9A4'
const LINE = '#E5DDD9'

function newId(): string {
  return `run-${Date.now()}-${Math.floor(Math.random() * 1e6)}`
}

export default function TreadmillPage() {
  const { setPage } = useStore()

  const [phase, setPhase] = useState<Phase>('ready')
  const [elapsed, setElapsed] = useState(0)
  const [distanceInput, setDistanceInput] = useState('')
  const [weightInput, setWeightInput] = useState('75')
  const [manualHrInput, setManualHrInput] = useState('')

  const [hrStatus, setHrStatus] = useState<HrStatus>(
    isBluetoothSupported() ? 'idle' : 'unsupported'
  )
  const [currentHr, setCurrentHr] = useState<number | null>(null)
  const [deviceName, setDeviceName] = useState<string>('')

  const [runs, setRuns] = useState<Workout[]>(() => loadRuns())
  const [saved, setSaved] = useState(false)

  // Refs til timer + optagelse (undgår stale closures i BLE-callback).
  const monitorRef = useRef<HeartRateMonitor | null>(null)
  const samplesRef = useRef<HrSample[]>([])
  const startedAtRef = useRef<string>('')
  const segStartRef = useRef<number>(0) // ms da nuværende segment startede
  const baseRef = useRef<number>(0) // akkumulerede sekunder før nuværende segment
  const recordingRef = useRef<boolean>(false)
  const timerRef = useRef<number | undefined>(undefined)

  const currentElapsed = useCallback((): number => {
    if (recordingRef.current) {
      return baseRef.current + (Date.now() - segStartRef.current) / 1000
    }
    return baseRef.current
  }, [])

  // --- Pulsmåler ---------------------------------------------------------
  const handleConnect = useCallback(async () => {
    setHrStatus('connecting')
    try {
      const monitor = await connectHeartRate(
        (bpm) => {
          setCurrentHr(bpm)
          if (recordingRef.current) {
            samplesRef.current.push({ t: Math.round(currentElapsed()), bpm })
          }
        },
        () => {
          setHrStatus('idle')
          setCurrentHr(null)
        }
      )
      monitorRef.current = monitor
      setDeviceName(monitor.deviceName)
      setHrStatus('connected')
    } catch (err) {
      const msg = (err as Error)?.message
      // Bruger annullerede vælgeren → tilbage til idle uden fejl.
      if (msg === 'UNSUPPORTED') setHrStatus('unsupported')
      else setHrStatus(/Cancelled|cancelled|User cancelled/.test(msg || '') ? 'idle' : 'error')
    }
  }, [currentElapsed])

  // Ryd op ved unmount.
  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current)
      monitorRef.current?.disconnect()
    }
  }, [])

  // --- Timer -------------------------------------------------------------
  const startTicking = useCallback(() => {
    if (timerRef.current) window.clearInterval(timerRef.current)
    timerRef.current = window.setInterval(() => {
      setElapsed(currentElapsed())
    }, 250)
  }, [currentElapsed])

  const handleStart = useCallback(() => {
    if (phase === 'ready') {
      startedAtRef.current = new Date().toISOString()
      samplesRef.current = []
      baseRef.current = 0
      setSaved(false)
    }
    segStartRef.current = Date.now()
    recordingRef.current = true
    setPhase('running')
    startTicking()
  }, [phase, startTicking])

  const handlePause = useCallback(() => {
    baseRef.current = currentElapsed()
    recordingRef.current = false
    if (timerRef.current) window.clearInterval(timerRef.current)
    setElapsed(baseRef.current)
    setPhase('paused')
  }, [currentElapsed])

  const handleFinish = useCallback(() => {
    baseRef.current = currentElapsed()
    recordingRef.current = false
    if (timerRef.current) window.clearInterval(timerRef.current)
    setElapsed(baseRef.current)
    setPhase('finished')
  }, [currentElapsed])

  const handleReset = useCallback(() => {
    samplesRef.current = []
    baseRef.current = 0
    recordingRef.current = false
    if (timerRef.current) window.clearInterval(timerRef.current)
    setElapsed(0)
    setDistanceInput('')
    setManualHrInput('')
    setSaved(false)
    setPhase('ready')
  }, [])

  // --- Afledte værdier ---------------------------------------------------
  const distanceKm = useMemo(() => {
    const v = parseFloat(distanceInput.replace(',', '.'))
    return Number.isFinite(v) && v > 0 ? v : 0
  }, [distanceInput])

  const weightKg = useMemo(() => {
    const v = parseFloat(weightInput.replace(',', '.'))
    return Number.isFinite(v) && v > 0 ? v : 75
  }, [weightInput])

  const stats = useMemo(() => hrStats(samplesRef.current), [elapsed, phase])
  const durationSec = Math.round(elapsed)
  const calories = estimateCalories(distanceKm, weightKg)

  const buildWorkout = useCallback((): Workout => {
    const s = hrStats(samplesRef.current)
    const manual = parseInt(manualHrInput, 10)
    return {
      id: newId(),
      startedAt: startedAtRef.current || new Date().toISOString(),
      durationSec: Math.round(elapsed),
      distanceKm,
      samples: samplesRef.current.slice(),
      avgHr: s.avg,
      maxHr: s.max,
      minHr: s.min,
      calories: estimateCalories(distanceKm, weightKg),
      manualAvgHr: Number.isFinite(manual) && manual > 0 ? manual : undefined,
    }
  }, [elapsed, distanceKm, weightKg, manualHrInput])

  const handleDownload = useCallback(() => {
    downloadTcx(buildWorkout())
  }, [buildWorkout])

  const handleSaveHistory = useCallback(() => {
    const updated = saveRun(buildWorkout())
    setRuns(updated)
    setSaved(true)
  }, [buildWorkout])

  const handleDeleteRun = useCallback((id: string) => {
    setRuns(deleteRun(id))
  }, [])

  const hasLiveData = samplesRef.current.length > 0
  const canFinish = phase === 'running' || phase === 'paused'

  // --- Render ------------------------------------------------------------
  return (
    <div style={{ backgroundColor: '#FFFFFF', minHeight: '100dvh', paddingBottom: 40, fontFamily: 'Poppins, sans-serif' }}>
      <TopBar title="Løbebånd" showBack onBack={() => setPage('home')} />

      <div style={{ padding: '20px 20px 0' }}>
        {/* Pulsmåler-kort */}
        <HeartRateCard
          status={hrStatus}
          currentHr={currentHr}
          deviceName={deviceName}
          onConnect={handleConnect}
          recording={phase === 'running'}
        />

        {/* Timer */}
        <div style={{
          marginTop: 16,
          border: `1px solid ${LINE}`,
          borderRadius: 20,
          padding: '28px 20px',
          textAlign: 'center',
          boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
        }}>
          <div style={{ fontSize: 12, color: MUTE, fontWeight: 600, letterSpacing: 1, textTransform: 'uppercase' }}>
            Tid
          </div>
          <div style={{
            fontSize: 56,
            fontWeight: 800,
            color: INK,
            fontVariantNumeric: 'tabular-nums',
            lineHeight: 1.1,
            marginTop: 4,
          }}>
            {formatDuration(durationSec)}
          </div>

          <div style={{ display: 'flex', gap: 10, marginTop: 20, justifyContent: 'center' }}>
            {phase === 'ready' && (
              <BigButton icon="play_arrow" label="Start løb" onClick={handleStart} primary />
            )}
            {phase === 'running' && (
              <>
                <BigButton icon="pause" label="Pause" onClick={handlePause} />
                <BigButton icon="stop" label="Stop" onClick={handleFinish} primary />
              </>
            )}
            {phase === 'paused' && (
              <>
                <BigButton icon="play_arrow" label="Fortsæt" onClick={handleStart} primary />
                <BigButton icon="stop" label="Stop" onClick={handleFinish} />
              </>
            )}
            {phase === 'finished' && (
              <BigButton icon="refresh" label="Nyt løb" onClick={handleReset} />
            )}
          </div>
        </div>

        {/* Distance + vægt */}
        <div style={{ marginTop: 16, display: 'flex', gap: 12 }}>
          <Field
            label="Distance (km)"
            value={distanceInput}
            onChange={setDistanceInput}
            placeholder="fx 5,2"
            inputMode="decimal"
          />
          <Field
            label="Vægt (kg)"
            value={weightInput}
            onChange={setWeightInput}
            placeholder="75"
            inputMode="numeric"
          />
        </div>

        {/* Manuel puls hvis ingen live-data */}
        {!hasLiveData && (phase === 'finished' || phase === 'paused') && (
          <div style={{ marginTop: 12 }}>
            <Field
              label="Gns. puls (skriv selv hvis ingen måler)"
              value={manualHrInput}
              onChange={setManualHrInput}
              placeholder="fx 145"
              inputMode="numeric"
            />
          </div>
        )}

        {/* Live/opsummerings-statistik */}
        <div style={{ marginTop: 16, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          <Stat label="Tempo" value={formatPace(durationSec, distanceKm)} icon="speed" />
          <Stat label="Kalorier" value={distanceKm > 0 ? `${calories} kcal` : '–'} icon="local_fire_department" />
          <Stat
            label="Gns. puls"
            value={hasLiveData ? `${stats.avg} bpm` : (manualHrInput ? `${manualHrInput} bpm` : '–')}
            icon="favorite"
          />
          <Stat label="Maks puls" value={hasLiveData ? `${stats.max} bpm` : '–'} icon="monitor_heart" />
        </div>

        {/* Eksport til Garmin */}
        {phase === 'finished' && (
          <div style={{
            marginTop: 20,
            border: `1px solid ${LINE}`,
            borderRadius: 20,
            padding: 20,
            backgroundColor: '#FFF8F0',
          }}>
            <div style={{ fontWeight: 800, fontSize: 17, color: INK, marginBottom: 6 }}>
              Send til Garmin Connect
            </div>
            {distanceKm === 0 && (
              <div style={{ fontSize: 12, color: RED, marginBottom: 10 }}>
                Skriv hvor mange km du løb ovenfor før du eksporterer.
              </div>
            )}

            <button
              onClick={handleDownload}
              disabled={distanceKm === 0}
              style={{
                width: '100%',
                padding: '15px',
                backgroundColor: distanceKm === 0 ? FAINT : RED,
                border: 'none',
                borderRadius: 9999,
                color: '#fff',
                fontWeight: 700,
                fontSize: 15,
                cursor: distanceKm === 0 ? 'not-allowed' : 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 8,
              }}
            >
              <span className="material-symbols-rounded" style={{ fontSize: 20 }}>download</span>
              Download .TCX-fil
            </button>

            <button
              onClick={handleSaveHistory}
              disabled={distanceKm === 0}
              style={{
                width: '100%',
                marginTop: 10,
                padding: '13px',
                backgroundColor: 'transparent',
                border: `1px solid ${distanceKm === 0 ? FAINT : RED}`,
                borderRadius: 9999,
                color: distanceKm === 0 ? FAINT : RED,
                fontWeight: 700,
                fontSize: 14,
                cursor: distanceKm === 0 ? 'not-allowed' : 'pointer',
              }}
            >
              {saved ? '✓ Gemt i historik' : 'Gem i historik'}
            </button>

            <ol style={{ margin: '16px 0 0', paddingLeft: 18, color: MUTE, fontSize: 13, lineHeight: 1.7 }}>
              <li>Tryk <b>Download .TCX-fil</b> ovenfor.</li>
              <li>Åbn <b>connect.garmin.com</b> (eller Garmin Connect-appen).</li>
              <li>Tryk <b>+</b> → <b>Importér data / Upload fil</b>.</li>
              <li>Vælg den downloadede <b>.tcx</b>-fil — din tur med puls og distance vises nu.</li>
            </ol>
          </div>
        )}

        {/* Historik */}
        {runs.length > 0 && (
          <div style={{ marginTop: 28 }}>
            <div style={{ fontWeight: 700, fontSize: 18, color: INK, marginBottom: 12 }}>
              Tidligere løb
            </div>
            {runs.map(run => (
              <RunRow key={run.id} run={run} onDownload={() => downloadTcx(run)} onDelete={() => handleDeleteRun(run.id)} />
            ))}
          </div>
        )}

        {canFinish && (
          <div style={{ height: 8 }} />
        )}
      </div>
    </div>
  )
}

// ---------------------------------------------------------------------------

function HeartRateCard({ status, currentHr, deviceName, onConnect, recording }: {
  status: HrStatus
  currentHr: number | null
  deviceName: string
  onConnect: () => void
  recording: boolean
}) {
  const connected = status === 'connected'
  return (
    <div style={{
      border: `1px solid ${connected ? RED : LINE}`,
      borderRadius: 20,
      padding: 20,
      boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
      backgroundColor: connected ? '#FFF5F5' : '#FFFFFF',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span className="material-symbols-rounded material-fill" style={{
            fontSize: 28,
            color: connected ? RED : FAINT,
          }}>
            favorite
          </span>
          <div>
            <div style={{ fontWeight: 700, fontSize: 15, color: INK }}>
              {connected ? (deviceName || 'Pulsmåler') : 'COROS pulsmåler'}
            </div>
            <div style={{ fontSize: 12, color: MUTE, marginTop: 1 }}>
              {status === 'connected' && (recording ? 'Optager puls…' : 'Forbundet')}
              {status === 'idle' && 'Ikke forbundet'}
              {status === 'connecting' && 'Søger…'}
              {status === 'error' && 'Kunne ikke forbinde — prøv igen'}
              {status === 'unsupported' && 'Bluetooth ikke muligt i denne browser'}
            </div>
          </div>
        </div>

        {connected && currentHr != null && (
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: 34, fontWeight: 800, color: RED, lineHeight: 1, fontVariantNumeric: 'tabular-nums' }}>
              {currentHr}
            </div>
            <div style={{ fontSize: 10, color: MUTE, fontWeight: 600 }}>BPM</div>
          </div>
        )}
      </div>

      {status !== 'connected' && status !== 'unsupported' && (
        <button
          onClick={onConnect}
          disabled={status === 'connecting'}
          style={{
            width: '100%',
            marginTop: 14,
            padding: '13px',
            backgroundColor: RED,
            border: 'none',
            borderRadius: 9999,
            color: '#fff',
            fontWeight: 700,
            fontSize: 14,
            cursor: status === 'connecting' ? 'wait' : 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 8,
          }}
        >
          <span className="material-symbols-rounded" style={{ fontSize: 18 }}>bluetooth</span>
          {status === 'connecting' ? 'Søger efter måler…' : 'Forbind pulsmåler'}
        </button>
      )}

      {status === 'unsupported' && (
        <div style={{ marginTop: 12, fontSize: 12, color: MUTE, lineHeight: 1.6 }}>
          Denne browser understøtter ikke Bluetooth. Brug <b>Chrome på Android/computer</b>
          {' '}for at forbinde måleren automatisk — eller løb uden og skriv din gns. puls
          selv, når du er færdig.
        </div>
      )}
    </div>
  )
}

function BigButton({ icon, label, onClick, primary }: {
  icon: string; label: string; onClick: () => void; primary?: boolean
}) {
  return (
    <button
      onClick={onClick}
      style={{
        flex: 1,
        maxWidth: 180,
        padding: '14px 16px',
        backgroundColor: primary ? RED : 'transparent',
        border: primary ? 'none' : `1px solid ${RED}`,
        borderRadius: 9999,
        color: primary ? '#fff' : RED,
        fontWeight: 700,
        fontSize: 15,
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 6,
      }}
    >
      <span className="material-symbols-rounded" style={{ fontSize: 20 }}>{icon}</span>
      {label}
    </button>
  )
}

function Field({ label, value, onChange, placeholder, inputMode }: {
  label: string
  value: string
  onChange: (v: string) => void
  placeholder?: string
  inputMode?: 'decimal' | 'numeric' | 'text'
}) {
  return (
    <label style={{ flex: 1, display: 'block' }}>
      <span style={{ fontSize: 12, color: MUTE, fontWeight: 600, display: 'block', marginBottom: 6 }}>
        {label}
      </span>
      <input
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        inputMode={inputMode}
        style={{
          width: '100%',
          padding: '13px 14px',
          border: `1px solid ${LINE}`,
          borderRadius: 12,
          fontSize: 16,
          fontFamily: 'Poppins, sans-serif',
          color: INK,
          outline: 'none',
          boxSizing: 'border-box',
        }}
      />
    </label>
  )
}

function Stat({ label, value, icon }: { label: string; value: string; icon: string }) {
  return (
    <div style={{
      border: `1px solid ${LINE}`,
      borderRadius: 16,
      padding: '14px 16px',
      display: 'flex',
      alignItems: 'center',
      gap: 12,
    }}>
      <span className="material-symbols-rounded" style={{ fontSize: 22, color: RED }}>{icon}</span>
      <div>
        <div style={{ fontSize: 11, color: MUTE, fontWeight: 600 }}>{label}</div>
        <div style={{ fontSize: 16, fontWeight: 700, color: INK, fontVariantNumeric: 'tabular-nums' }}>{value}</div>
      </div>
    </div>
  )
}

function RunRow({ run, onDownload, onDelete }: {
  run: Workout; onDownload: () => void; onDelete: () => void
}) {
  const d = new Date(run.startedAt)
  const dateStr = d.toLocaleDateString('da-DK', { day: 'numeric', month: 'short' })
  const timeStr = d.toLocaleTimeString('da-DK', { hour: '2-digit', minute: '2-digit' })
  const hr = run.avgHr || run.manualAvgHr || 0
  return (
    <div style={{
      border: `1px solid ${LINE}`,
      borderRadius: 16,
      padding: '14px 16px',
      marginBottom: 10,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
    }}>
      <div>
        <div style={{ fontWeight: 700, fontSize: 15, color: INK }}>
          {run.distanceKm.toLocaleString('da-DK')} km · {formatDuration(run.durationSec)}
        </div>
        <div style={{ fontSize: 12, color: MUTE, marginTop: 2 }}>
          {dateStr}, {timeStr}{hr ? ` · ${hr} bpm` : ''}
        </div>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
        <button
          onClick={onDownload}
          title="Download .TCX"
          style={{ background: 'none', border: 'none', cursor: 'pointer', color: RED, padding: 8, display: 'flex' }}
        >
          <span className="material-symbols-rounded" style={{ fontSize: 22 }}>download</span>
        </button>
        <button
          onClick={onDelete}
          title="Slet"
          style={{ background: 'none', border: 'none', cursor: 'pointer', color: FAINT, padding: 8, display: 'flex' }}
        >
          <span className="material-symbols-rounded" style={{ fontSize: 20 }}>delete</span>
        </button>
      </div>
    </div>
  )
}
