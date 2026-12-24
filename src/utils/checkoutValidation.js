export const DELIVERY_SLOTS = [
  '10:00 AM – 1:00 PM',
  '1:00 PM – 4:00 PM',
  '4:00 PM – 7:00 PM',
  '7:00 PM – 10:00 PM',
]

// Delivery charges are not yet configured (see PRD open questions).
// Set a numeric amount here when configured by the bakery.
export const CONFIGURED_DELIVERY_CHARGE = null

export function getLocalTodayISO(date = new Date()) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export function getDefaultDeliveryDateISO(date = new Date()) {
  const next = new Date(date.getFullYear(), date.getMonth(), date.getDate() + 1)
  return getLocalTodayISO(next)
}

export function validateCheckoutForm(form, todayISO = getLocalTodayISO()) {
  const errors = {}

  const fullName = String(form.fullName || '').trim()
  if (!fullName) {
    errors.fullName = 'Please enter your full name.'
  } else if (fullName.length < 2) {
    errors.fullName = 'Full name must be at least 2 characters.'
  }

  const rawPhone = String(form.phone || '').trim()
  const digitsOnly = rawPhone.replace(/\D/g, '')
  if (!rawPhone) {
    errors.phone = 'Please enter your mobile number.'
  } else if (digitsOnly.length < 10 || digitsOnly.length > 15) {
    errors.phone = 'Please enter a valid mobile number (at least 10 digits).'
  }

  const email = String(form.email || '').trim()
  if (!email) {
    errors.email = 'Please enter your email address.'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = 'Please enter a valid email address.'
  }

  const addressLine1 = String(form.addressLine1 || '').trim()
  if (!addressLine1) {
    errors.addressLine1 = 'Please enter your complete delivery address.'
  } else if (addressLine1.length < 8) {
    errors.addressLine1 = 'Please include flat/house number and street details.'
  }

  const city = String(form.city || '').trim()
  if (!city) {
    errors.city = 'Please enter your city.'
  }

  const postalCode = String(form.postalCode || '').trim()
  if (!postalCode) {
    errors.postalCode = 'Please enter your PIN code.'
  } else if (!/^\d{6}$/.test(postalCode)) {
    errors.postalCode = 'Please enter a valid 6-digit PIN code.'
  }

  const deliveryDate = String(form.deliveryDate || '').trim()
  if (!deliveryDate) {
    errors.deliveryDate = 'Please select a preferred delivery date.'
  } else if (deliveryDate < todayISO) {
    errors.deliveryDate = 'Past delivery dates cannot be selected.'
  }

  const deliveryTime = String(form.deliveryTime || '').trim()
  if (!deliveryTime || !DELIVERY_SLOTS.includes(deliveryTime)) {
    errors.deliveryTime = 'Please select a preferred delivery time slot.'
  }

  return errors
}

export function calculateCheckoutTotals(subtotal, configuredDeliveryCharge = CONFIGURED_DELIVERY_CHARGE) {
  const safeSubtotal = Math.max(0, Number(subtotal || 0))
  const deliveryCharge =
    typeof configuredDeliveryCharge === 'number' && configuredDeliveryCharge >= 0
      ? configuredDeliveryCharge
      : 0
  return {
    subtotal: safeSubtotal,
    hasConfiguredDeliveryCharge: typeof configuredDeliveryCharge === 'number',
    deliveryCharge,
    finalTotal: safeSubtotal + deliveryCharge,
  }
}
