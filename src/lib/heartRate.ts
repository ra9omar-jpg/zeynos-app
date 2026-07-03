// Web Bluetooth-forbindelse til en pulsmåler (fx COROS Heart Rate Monitor).
//
// COROS' pulsbælte/armbånd udsender den standardiserede Bluetooth LE
// "Heart Rate Service" (UUID 0x180D) med karakteristikken
// "Heart Rate Measurement" (0x2A37) — præcis som Polar, Garmin HRM osv.
// Derfor kan vi læse pulsen direkte i browseren uden Garmin-ur.

export interface HeartRateMonitor {
  deviceName: string
  disconnect: () => void
}

// Minimal typing for Web Bluetooth (findes ikke i standard DOM-lib).
interface NavigatorBluetooth {
  bluetooth?: {
    requestDevice: (opts: unknown) => Promise<BluetoothDeviceLike>
    getAvailability?: () => Promise<boolean>
  }
}

interface BluetoothDeviceLike {
  name?: string
  gatt?: {
    connect: () => Promise<GattServerLike>
  }
  addEventListener: (type: string, cb: () => void) => void
}

interface GattServerLike {
  connected: boolean
  disconnect: () => void
  getPrimaryService: (uuid: string) => Promise<GattServiceLike>
}

interface GattServiceLike {
  getCharacteristic: (uuid: string) => Promise<GattCharacteristicLike>
}

interface GattCharacteristicLike {
  startNotifications: () => Promise<GattCharacteristicLike>
  stopNotifications: () => Promise<GattCharacteristicLike>
  addEventListener: (type: string, cb: (e: Event) => void) => void
}

export function isBluetoothSupported(): boolean {
  return typeof navigator !== 'undefined' &&
    !!(navigator as unknown as NavigatorBluetooth).bluetooth
}

/**
 * Parser en Heart Rate Measurement-værdi (0x2A37).
 * Første byte er flag: bit 0 = 0 → puls i uint8, bit 0 = 1 → puls i uint16.
 */
export function parseHeartRate(value: DataView): number {
  const flags = value.getUint8(0)
  const is16bit = (flags & 0x01) === 0x01
  return is16bit ? value.getUint16(1, /* littleEndian */ true) : value.getUint8(1)
}

/**
 * Beder brugeren vælge sin pulsmåler og begynder at streame puls.
 * onHeartRate kaldes for hver måling (typisk ~1 gang i sekundet).
 */
export async function connectHeartRate(
  onHeartRate: (bpm: number) => void,
  onDisconnect?: () => void,
): Promise<HeartRateMonitor> {
  const nav = navigator as unknown as NavigatorBluetooth
  if (!nav.bluetooth) {
    throw new Error('UNSUPPORTED')
  }

  const device = await nav.bluetooth.requestDevice({
    // Vis kun enheder der udsender puls-tjenesten.
    filters: [{ services: ['heart_rate'] }],
    optionalServices: ['battery_service'],
  })

  const server = await device.gatt!.connect()
  const service = await server.getPrimaryService('heart_rate')
  const characteristic = await service.getCharacteristic('heart_rate_measurement')

  characteristic.addEventListener('characteristicvaluechanged', (e: Event) => {
    const target = e.target as unknown as { value?: DataView }
    if (target.value) {
      onHeartRate(parseHeartRate(target.value))
    }
  })

  await characteristic.startNotifications()

  device.addEventListener('gattserverdisconnected', () => {
    onDisconnect?.()
  })

  return {
    deviceName: device.name || 'Pulsmåler',
    disconnect: () => {
      try {
        if (server.connected) server.disconnect()
      } catch {
        /* ignoreres */
      }
    },
  }
}
