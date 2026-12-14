export function digitsOnly(value, max = 10) {
  return String(value || '')
    .replace(/\D/g, '')
    .slice(0, max)
}

export function isValidName(name) {
  const v = String(name || '').trim()
  return /^[A-Za-z][A-Za-z\s.'-]{1,59}$/.test(v)
}

export function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email || '').trim())
}

export function isValidPhone(phone) {
  return /^\d{10}$/.test(String(phone || '').replace(/\D/g, '').slice(-10))
}

export function isValidPincode(pin) {
  return /^\d{6}$/.test(String(pin || '').replace(/\D/g, ''))
}

export function validateFields(fields) {
  const errors = {}
  if ('name' in fields && !isValidName(fields.name)) {
    errors.name = 'Enter a valid name (letters only)'
  }
  if ('email' in fields && fields.email !== undefined && fields.email !== '') {
    if (!isValidEmail(fields.email)) errors.email = 'Enter a valid email'
  }
  if ('emailRequired' in fields) {
    if (!isValidEmail(fields.emailRequired)) errors.email = 'Enter a valid email'
  }
  if ('phone' in fields && !isValidPhone(fields.phone)) {
    errors.phone = 'Enter a 10-digit phone number'
  }
  if ('pincode' in fields && !isValidPincode(fields.pincode)) {
    errors.pincode = 'Enter a 6-digit pincode'
  }
  return errors
}
