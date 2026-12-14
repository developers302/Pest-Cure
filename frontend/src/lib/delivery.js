/** Client-side helpers matching backend slabs */
export const BASE_POINT = {
  name: 'Subhash Nagar, New Delhi',
  lat: 28.6406,
  lng: 77.1005,
}

export function haversineKm(lat1, lng1, lat2, lng2) {
  const toRad = (d) => (d * Math.PI) / 180
  const R = 6371
  const dLat = toRad(lat2 - lat1)
  const dLng = toRad(lng2 - lng1)
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
}

export function getDeliveryCharge(distanceKm) {
  const d = Number(distanceKm)
  if (!Number.isFinite(d) || d < 0) {
    return { ok: false, message: 'Invalid distance', charge: 0, distanceKm: d }
  }
  if (d <= 10) return { ok: true, charge: 100, distanceKm: d, slab: 'Upto 10 kms' }
  if (d <= 50) return { ok: true, charge: 200, distanceKm: d, slab: '11 - 50 kms' }
  if (d <= 100) return { ok: true, charge: 300, distanceKm: d, slab: '51 - 100 kms' }
  return {
    ok: false,
    charge: 0,
    distanceKm: d,
    message: 'Delivery only up to 100 km from Subhash Nagar, New Delhi',
  }
}

export async function geocodeAddress(query) {
  const url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(
    query,
  )}&limit=1`
  const res = await fetch(url, {
    headers: { Accept: 'application/json' },
  })
  const data = await res.json()
  if (!data?.length) throw new Error('Could not locate address. Try a clearer address.')
  return { lat: Number(data[0].lat), lng: Number(data[0].lon) }
}
