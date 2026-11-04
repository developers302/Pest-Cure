import { Router } from 'express'
import { Order } from '../models/Order.js'
import { Product } from '../models/Product.js'
import { protect, adminOnly } from '../middleware/auth.js'
import {
  BASE_POINT,
  deliveryFromCoords,
  getDeliveryCharge,
} from '../utils/delivery.js'
import { deliveryFromPincode } from '../utils/pincode.js'

const router = Router()

router.post('/delivery-quote', async (req, res) => {
  try {
    const { lat, lng, distanceKm, pincode } = req.body
    let result
    if (pincode) {
      result = await deliveryFromPincode(pincode)
    } else if (Number.isFinite(Number(distanceKm))) {
      result = getDeliveryCharge(distanceKm)
    } else if (Number.isFinite(Number(lat)) && Number.isFinite(Number(lng))) {
      result = deliveryFromCoords(Number(lat), Number(lng))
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

router.post('/', protect, async (req, res) => {
  try {
    const { items, shippingAddress, distanceKm, lat, lng, paymentMethod, pincode } =
      req.body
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

    const total = subtotal + delivery.charge
    const order = await Order.create({
      user: req.user._id,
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

    res.status(201).json({ order, basePoint: BASE_POINT })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

/** Simulated payment gateway confirmation */
router.post('/:id/pay', protect, async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
    if (!order) return res.status(404).json({ message: 'Order not found' })
    if (String(order.user) !== String(req.user._id) && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not allowed' })
    }
    if (order.paymentStatus === 'paid') {
      return res.json({ order, message: 'Already paid' })
    }

    order.paymentStatus = 'paid'
    order.orderStatus = 'confirmed'
    order.paymentRef =
      req.body.paymentRef ||
      `PC-${Date.now()}-${Math.random().toString(36).slice(2, 8).toUpperCase()}`
    await order.save()

    for (const item of order.items) {
      await Product.findByIdAndUpdate(item.product, {
        $inc: { stock: -item.quantity },
      })
    }

    res.json({ order, message: 'Payment successful' })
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
  )
  if (!order) return res.status(404).json({ message: 'Order not found' })
  res.json({ order })
})

export default router
