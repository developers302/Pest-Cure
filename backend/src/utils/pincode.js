import { BASE_POINT, deliveryFromCoords, getDeliveryCharge } from './delivery.js'

/**
 * Approximate km from Subhash Nagar (110018) for common NCR / nearby pincodes.
 * Used when geocoding is slow or unavailable.
 */
const KNOWN_KM = {
  110018: 0,
  110015: 2,
  110016: 4,
  110017: 6,
  110019: 5,
  110020: 8,
  110021: 7,
  110022: 9,
  110023: 10,
  110024: 11,
  110025: 12,
  110026: 8,
  110027: 6,
  110028: 7,
  110029: 9,
  110030: 12,
  110034: 10,
  110045: 5,
  110046: 4,
  110058: 3,
  110059: 4,
  110064: 6,
  110070: 14,
  110075: 16,
  110076: 18,
  110085: 14,
  110091: 20,
  110092: 18,
  110096: 22,
  122001: 18,
  122002: 20,
  122003: 22,
  122009: 20,
  122011: 24,
  122018: 26,
  201301: 28,
  201302: 30,
  201303: 32,
  201304: 34,
  201305: 35,
  201306: 36,
  201007: 25,
  201009: 27,
  201010: 28,
  201014: 30,
  201015: 32,
  121001: 35,
  121002: 36,
  121003: 38,
  121004: 40,
  121005: 42,
  201001: 22,
  201002: 24,
  201003: 25,
  201005: 26,
  201010: 28,
}

function estimateFromSeries(pin) {
  const n = Number(pin)
  if (n >= 110001 && n <= 110096) {
    // Delhi — rough ring from west Delhi base
    const diff = Math.abs(n - 110018)
    return Math.min(45, Math.max(2, diff * 0.35))
  }
  if (n >= 122001 && n <= 122051) return 22 + ((n - 122001) % 40) * 0.4
  if (n >= 201001 && n <= 201318) return 26 + ((n - 201001) % 50) * 0.35
  if (n >= 121001 && n <= 121013) return 35 + ((n - 121001) % 20) * 0.5
  if (n >= 141001 && n <= 141016) return 85 // Ludhiana area
  if (n >= 302001 && n <= 302039) return 95 // Jaipur area
  if (n >= 400001 && n <= 400104) return 120 // Mumbai — out of range
  return null
}

async function geocodePincode(pincode) {
  try {
    const url = `https://nominatim.openstreetmap.org/search?format=json&countrycodes=in&postalcode=${encodeURIComponent(
      pincode,
    )}&limit=1`
    const res = await fetch(url, {
      headers: {
        Accept: 'application/json',
        'User-Agent': 'PestcureDelivery/1.0 (info@pest-cure.com)',
      },
    })
    const data = await res.json()
    if (!data?.length) return null
    return { lat: Number(data[0].lat), lng: Number(data[0].lon) }
  } catch {
    return null
  }
}

export async function deliveryFromPincode(pincode, subtotal = 0) {
  const pin = String(pincode || '').replace(/\D/g, '')
  if (!/^\d{6}$/.test(pin)) {
    return { ok: false, message: 'Enter a valid 6-digit pincode', charge: 0 }
  }

  if (Object.prototype.hasOwnProperty.call(KNOWN_KM, pin)) {
    return {
      ...getDeliveryCharge(KNOWN_KM[pin], subtotal),
      pincode: pin,
      basePincode: '110018',
      basePoint: BASE_POINT,
    }
  }

  const coords = await geocodePincode(pin)
  if (coords && Number.isFinite(coords.lat) && Number.isFinite(coords.lng)) {
    return {
      ...deliveryFromCoords(coords.lat, coords.lng, subtotal),
      ...coords,
      pincode: pin,
      basePincode: '110018',
      basePoint: BASE_POINT,
    }
  }

  const estimated = estimateFromSeries(pin)
  if (estimated != null) {
    return {
      ...getDeliveryCharge(estimated, subtotal),
      pincode: pin,
      basePincode: '110018',
      basePoint: BASE_POINT,
    }
  }

  return {
    ok: false,
    charge: 0,
    message: 'Currently we are not delivering in this area.',
    pincode: pin,
    basePincode: '110018',
    basePoint: BASE_POINT,
  }
}
