/** Base: Subhash Nagar, New Delhi */
export const BASE_POINT = {
  name: process.env.BASE_NAME || 'Subhash Nagar, New Delhi',
  lat: Number(process.env.BASE_LAT || 28.6406),
  lng: Number(process.env.BASE_LNG || 77.1005),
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

/**
 * Upto 10 km : 100
 * 11–50 km  : 200
 * 51–100 km : 300
 * >100 km   : not serviceable
 */
export function getDeliveryCharge(distanceKm) {
  const d = Number(distanceKm)
  if (!Number.isFinite(d) || d < 0) {
    return { ok: false, message: 'Invalid distance', charge: 0, distanceKm: d }
  }
  if (d <= 10) {
    return { ok: true, charge: 100, distanceKm: d, slab: 'Upto 10 kms' }
  }
  if (d <= 50) {
    return { ok: true, charge: 200, distanceKm: d, slab: '11 - 50 kms' }
  }
  if (d <= 100) {
    return { ok: true, charge: 300, distanceKm: d, slab: '51 - 100 kms' }
  }
  return {
    ok: false,
    charge: 0,
    distanceKm: d,
    message: 'Delivery available only up to 100 km from Subhash Nagar, New Delhi',
  }
}

export function deliveryFromCoords(lat, lng) {
  const distanceKm = haversineKm(BASE_POINT.lat, BASE_POINT.lng, lat, lng)
  return getDeliveryCharge(distanceKm)
}
