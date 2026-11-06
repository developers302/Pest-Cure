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

/** Delhi NCR only: within 70 km. Cart up to ₹2000 → ₹200, above ₹2000 → ₹100. */
export function getDeliveryCharge(distanceKm, subtotal = 0) {
  const d = Number(distanceKm)
  if (!Number.isFinite(d) || d < 0) {
    return { ok: false, message: 'Invalid distance', charge: 0, distanceKm: d }
  }
  if (d > 70) {
    return {
      ok: false,
      charge: 0,
      distanceKm: d,
      message:
        'Currently we are not delivering in this area.',
    }
  }
  const amount = Number(subtotal) || 0
  const charge = amount > 2000 ? 100 : 200
  return { ok: true, charge, distanceKm: d }
}

export function deliveryFromCoords(lat, lng, subtotal = 0) {
  const distanceKm = haversineKm(BASE_POINT.lat, BASE_POINT.lng, lat, lng)
  return getDeliveryCharge(distanceKm, subtotal)
}
