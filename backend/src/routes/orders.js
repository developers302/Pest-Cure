import { Router } from 'express'
import { Order } from '../models/Order.js'
import { Product } from '../models/Product.js'
import { protect, optionalAuth, adminOnly, signToken } from '../middleware/auth.js'
import { User } from '../models/User.js'
import { sendNotification } from '../utils/mail.js'
import {
  BASE_POINT,
  deliveryFromCoords,
  getDeliveryCharge,
} from '../utils/delivery.js'
import { deliveryFromPincode } from '../utils/pincode.js'
import {
  getRazorpay,
  isRazorpayConfigured,
  toPaise,
  verifyPaymentSignature,
} from '../utils/razorpay.js'

const router = Router()

async function assertOrderOwner(req, order) {
  if (!order) return { status: 404, message: 'Order not found' }
  const ownerId = order.user?._id || order.user
  if (String(ownerId) !== String(req.user._id) && req.user.role !== 'admin') {
    return { status: 403, message: 'Not allowed' }
  }
  return null
}

async function markOrderPaid(order, refs = {}) {
  order.paymentStatus = 'paid'
  order.orderStatus = 'confirmed'
  order.paymentRef = refs.paymentRef || order.paymentRef || ''
  if (refs.razorpayOrderId) order.razorpayOrderId = refs.razorpayOrderId
  if (refs.razorpayPaymentId) order.razorpayPaymentId = refs.razorpayPaymentId
  if (refs.razorpaySignature) order.razorpaySignature = refs.razorpaySignature
  await order.save()

  for (const item of order.items) {
    await Product.findByIdAndUpdate(item.product, {
      $inc: { stock: -item.quantity },
    })
  }
  return order
}

router.post('/delivery-quote', async (req, res) => {
  try {
    const { lat, lng, distanceKm, pincode, subtotal } = req.body
    const cartTotal = Number(subtotal) || 0
    let result
    if (pincode) {
      result = await deliveryFromPincode(pincode, cartTotal)
    } else if (Number.isFinite(Number(distanceKm))) {
      result = getDeliveryCharge(distanceKm, cartTotal)
    } else if (Number.isFinite(Number(lat)) && Number.isFinite(Number(lng))) {
      result = deliveryFromCoords(Number(lat), Number(lng), cartTotal)
    } else {
      return res.status(400).json({
        message: 'Provide pincode, lat/lng or distanceKm',
        basePoint: BASE_POINT,
      })
    }
    // Never expose pricing slabs to clients
    const { slab, ...safe } = result
    res.json({ ...safe, basePoint: BASE_POINT })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

router.post('/', optionalAuth, async (req, res) => {
  try {
    const { items, shippingAddress, distanceKm, lat, lng, paymentMethod, pincode, account } =
      req.body

    let user = req.user
    let authToken = null
    if (!user) {
      const email = String(account?.email || '').trim().toLowerCase()
      const password = String(account?.password || '')
      const name = shippingAddress?.fullName || account?.name || ''
      const phone = shippingAddress?.phone || account?.phone || ''
      if (!email || !password) {
        return res.status(400).json({
          message: 'Email and password are required to place the order',
        })
      }
      if (password.length < 6) {
        return res.status(400).json({ message: 'Password must be at least 6 characters' })
      }
      const existing = await User.findOne({ email })
      if (existing) {
        if (!(await existing.comparePassword(password))) {
          return res.status(400).json({
            message: 'This email is already registered. Use the same password to continue.',
          })
        }
        user = existing
      } else {
        user = await User.create({ name, email, password, phone, role: 'user' })
      }
      authToken = signToken(user)
    }
    if (!Array.isArray(items) || !items.length) {
      return res.status(400).json({ message: 'Cart is empty' })
    }
    if (!shippingAddress?.fullName || !shippingAddress?.addressLine1) {
      return res.status(400).json({ message: 'Shipping address is required' })
    }

    let delivery
    const pin = pincode || shippingAddress?.pincode
    if (pin) {
      delivery = await deliveryFromPincode(pin)
    } else if (Number.isFinite(Number(lat)) && Number.isFinite(Number(lng))) {
      delivery = deliveryFromCoords(Number(lat), Number(lng))
    } else {
      delivery = getDeliveryCharge(distanceKm)
    }
    if (!delivery.ok) {
      return res.status(400).json({ message: delivery.message || 'Delivery not available' })
    }

    const orderItems = []
    let subtotal = 0
    for (const line of items) {
      const product = await Product.findById(line.productId)
      if (!product || !product.isActive) {
        return res.status(400).json({ message: `Product unavailable: ${line.productId}` })
      }
      const qty = Math.max(1, Number(line.quantity) || 1)
      if (product.stock < qty) {
        return res.status(400).json({ message: `Insufficient stock for ${product.name}` })
      }
      orderItems.push({
        product: product._id,
        name: product.name,
        price: product.price,
        quantity: qty,
        image: product.image,
      })
      subtotal += product.price * qty
    }

    delivery = getDeliveryCharge(delivery.distanceKm, subtotal)
    if (!delivery.ok) {
      return res.status(400).json({ message: delivery.message || 'Delivery not available' })
    }

    const total = subtotal + delivery.charge
    const order = await Order.create({
      user: user._id,
      items: orderItems,
      shippingAddress: {
        ...shippingAddress,
        lat: lat ?? shippingAddress.lat,
        lng: lng ?? shippingAddress.lng,
      },
      distanceKm: delivery.distanceKm,
      deliverySlab: delivery.slab,
      deliveryCharge: delivery.charge,
      subtotal,
      total,
      paymentMethod: paymentMethod || 'online',
      paymentStatus: 'pending',
      orderStatus: 'placed',
    })

    sendNotification({
      subject: `New Pest Cure® order ₹${total}`,
      text: [
        `Order ${order._id}`,
        `Customer: ${user.name} · ${user.email} · ${user.phone || ''}`,
        `Address: ${shippingAddress.addressLine1}, ${shippingAddress.city} ${shippingAddress.pincode}`,
        `Items: ${orderItems.map((i) => `${i.name} x ${i.quantity}`).join(', ')}`,
        `Subtotal ₹${subtotal} · Delivery ₹${delivery.charge} · Total ₹${total}`,
      ].join('\n'),
    })
    if (user.email) {
      sendNotification({
        to: user.email,
        subject: `Order placed — Pest Cure® #${String(order._id).slice(-8)}`,
        text: [
          `Hi ${user.name || 'Customer'},`,
          '',
          `Your order has been placed. Complete payment to confirm.`,
          `Order ID: ${order._id}`,
          `Total: ₹${total}`,
          `Items: ${orderItems.map((i) => `${i.name} x ${i.quantity}`).join(', ')}`,
          '',
          '— Pest Cure®',
        ].join('\n'),
      })
    }

    res.status(201).json({
      order,
      basePoint: BASE_POINT,
      token: authToken,
      user: user.toSafeJSON(),
    })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

/** Create Razorpay order for Checkout */
router.post('/:id/create-razorpay-order', protect, async (req, res) => {
  try {
    if (!isRazorpayConfigured()) {
      return res.status(503).json({
        message:
          'Razorpay is not configured. Add RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET to backend .env',
      })
    }

    const order = await Order.findById(req.params.id).populate(
      'user',
      'name email phone',
    )
    const denied = await assertOrderOwner(req, order)
    if (denied) return res.status(denied.status).json({ message: denied.message })
    if (order.paymentStatus === 'paid') {
      return res.json({ order, message: 'Already paid' })
    }

    const razorpay = getRazorpay()
    const amountPaise = toPaise(order.total)
    if (!amountPaise || amountPaise < 100) {
      return res.status(400).json({ message: 'Order amount too low for online payment' })
    }

    const receipt = `pc_${String(order._id).slice(-10)}_${Date.now()}`.slice(0, 40)
    const rpOrder = await razorpay.orders.create({
      amount: amountPaise,
      currency: 'INR',
      receipt,
      notes: {
        pestcureOrderId: String(order._id),
        customerEmail: order.user?.email || '',
      },
    })

    order.razorpayOrderId = rpOrder.id
    order.paymentStatus = 'pending'
    await order.save()

    res.json({
      keyId: process.env.RAZORPAY_KEY_ID,
      razorpayOrderId: rpOrder.id,
      amount: rpOrder.amount,
      currency: rpOrder.currency,
      orderId: order._id,
      customer: {
        name: order.shippingAddress?.fullName || order.user?.name || '',
        email: order.user?.email || '',
        contact: order.shippingAddress?.phone || order.user?.phone || '',
      },
    })
  } catch (err) {
    console.error('Razorpay create order failed:', err)
    res.status(500).json({ message: err.message || 'Could not start payment' })
  }
})

/** Verify Razorpay payment signature and mark order paid */
router.post('/:id/verify-payment', protect, async (req, res) => {
  try {
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
    } = req.body || {}

    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return res.status(400).json({ message: 'Missing Razorpay payment fields' })
    }

    const order = await Order.findById(req.params.id).populate(
      'user',
      'name email phone',
    )
    const denied = await assertOrderOwner(req, order)
    if (denied) return res.status(denied.status).json({ message: denied.message })

    if (order.paymentStatus === 'paid') {
      return res.json({ order, message: 'Already paid' })
    }

    if (
      order.razorpayOrderId &&
      order.razorpayOrderId !== razorpay_order_id
    ) {
      return res.status(400).json({ message: 'Razorpay order mismatch' })
    }

    const ok = verifyPaymentSignature({
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
    })
    if (!ok) {
      order.paymentStatus = 'failed'
      await order.save()
      return res.status(400).json({ message: 'Payment verification failed' })
    }

    await markOrderPaid(order, {
      paymentRef: razorpay_payment_id,
      razorpayOrderId: razorpay_order_id,
      razorpayPaymentId: razorpay_payment_id,
      razorpaySignature: razorpay_signature,
    })

    const paidUser = order.user
    sendNotification({
      subject: `Pest Cure® payment received ₹${order.total}`,
      text: [
        `Order ${order._id} paid via Razorpay`,
        `Payment ID: ${razorpay_payment_id}`,
        `Customer: ${paidUser?.name || ''} · ${paidUser?.email || ''} · ${paidUser?.phone || ''}`,
        `Amount: ₹${order.total}`,
      ].join('\n'),
    })
    if (paidUser?.email) {
      sendNotification({
        to: paidUser.email,
        subject: `Payment received — Pest Cure® order ${String(order._id).slice(-8)}`,
        text: [
          `Hi ${paidUser.name || 'Customer'},`,
          '',
          `We received your payment of ₹${order.total}.`,
          `Order ID: ${order._id}`,
          `Payment ID: ${razorpay_payment_id}`,
          '',
          'Thank you for shopping with Pest Cure®.',
        ].join('\n'),
      })
    }

    res.json({ order, message: 'Payment successful' })
  } catch (err) {
    console.error('Razorpay verify failed:', err)
    res.status(500).json({ message: err.message || 'Payment verification error' })
  }
})

/**
 * Legacy/simulated pay — only when Razorpay keys are NOT set (local testing).
 * Production with Razorpay keys must use create-razorpay-order + verify-payment.
 */
router.post('/:id/pay', protect, async (req, res) => {
  try {
    if (isRazorpayConfigured()) {
      return res.status(400).json({
        message: 'Use Razorpay Checkout. Call /create-razorpay-order then /verify-payment.',
      })
    }

    const order = await Order.findById(req.params.id)
    const denied = await assertOrderOwner(req, order)
    if (denied) return res.status(denied.status).json({ message: denied.message })
    if (order.paymentStatus === 'paid') {
      return res.json({ order, message: 'Already paid' })
    }

    await markOrderPaid(order, {
      paymentRef:
        req.body.paymentRef ||
        `PC-TEST-${Date.now()}-${Math.random().toString(36).slice(2, 8).toUpperCase()}`,
    })

    res.json({ order, message: 'Payment successful (test mode — Razorpay not configured)' })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

router.get('/mine', protect, async (req, res) => {
  const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 })
  res.json({ orders })
})

router.get('/', protect, adminOnly, async (_req, res) => {
  const orders = await Order.find()
    .populate('user', 'name email phone')
    .sort({ createdAt: -1 })
  res.json({ orders })
})

router.get('/:id', protect, async (req, res) => {
  const order = await Order.findById(req.params.id).populate('user', 'name email phone')
  if (!order) return res.status(404).json({ message: 'Order not found' })
  if (
    String(order.user._id || order.user) !== String(req.user._id) &&
    req.user.role !== 'admin'
  ) {
    return res.status(403).json({ message: 'Not allowed' })
  }
  res.json({ order })
})

router.patch('/:id/status', protect, adminOnly, async (req, res) => {
  const order = await Order.findByIdAndUpdate(
    req.params.id,
    {
      orderStatus: req.body.orderStatus,
      paymentStatus: req.body.paymentStatus,
    },
    { new: true },
  ).populate('user', 'name email phone')
  if (!order) return res.status(404).json({ message: 'Order not found' })

  const status = String(req.body.orderStatus || '').toLowerCase()
  const customerEmail = order.user?.email
  const customerName = order.user?.name || 'Customer'
  const notifyAdmin = ['cancelled', 'rejected', 'confirmed', 'shipped', 'delivered'].includes(
    status,
  )

  if (notifyAdmin) {
    sendNotification({
      subject: `Pest Cure® order ${status}: ${order._id}`,
      text: [
        `Order ${order._id} is now "${status}".`,
        `Customer: ${customerName} · ${customerEmail || ''} · ${order.user?.phone || ''}`,
        `Payment: ${order.paymentStatus} · Total ₹${order.total}`,
        `Items: ${(order.items || []).map((i) => `${i.name} x ${i.quantity}`).join(', ')}`,
      ].join('\n'),
    })
  }

  // Customer mail on reject/cancel or confirmation
  if (customerEmail && ['cancelled', 'rejected', 'confirmed', 'delivered'].includes(status)) {
    const subjectMap = {
      cancelled: 'Your Pest Cure® order was cancelled',
      rejected: 'Your Pest Cure® order was rejected',
      confirmed: 'Your Pest Cure® order is confirmed',
      delivered: 'Your Pest Cure® order was delivered',
    }
    sendNotification({
      to: customerEmail,
      subject: subjectMap[status] || `Pest Cure® order update: ${status}`,
      text: [
        `Hi ${customerName},`,
        '',
        `Your order ${order._id} status is now: ${status}.`,
        `Payment status: ${order.paymentStatus}`,
        `Total: ₹${order.total}`,
        '',
        'If you have questions, reply to this email or call +91 85100-95200.',
        '',
        '— Pest Cure®',
      ].join('\n'),
    })
  }

  res.json({ order })
})

export default router
