import Inquiry from '../models/Inquiry.js'
import nodemailer from 'nodemailer'

const typeLabels = {
  corporate: 'Corporate Event',
  travel: 'Group Travel',
  fleet: 'Fleet Booking',
}

async function sendNotificationEmail(inquiry) {
  if (!process.env.SMTP_USER || !process.env.SMTP_PASS) return

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.gmail.com',
    port: Number(process.env.SMTP_PORT) || 587,
    secure: false,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  })

  const html = `
    <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; background: #f8f9fa;">
      <div style="background: #01174D; padding: 20px; text-align: center; margin-bottom: 24px;">
        <h1 style="color: #FFCB18; margin: 0; font-size: 1.4rem;">New Inquiry — Happiness Plan</h1>
      </div>
      <table style="width: 100%; border-collapse: collapse;">
        <tr><td style="padding: 10px; border-bottom: 1px solid #eee; color: #666; width: 140px;">Type</td><td style="padding: 10px; border-bottom: 1px solid #eee; font-weight: 600;">${typeLabels[inquiry.type] || inquiry.type}</td></tr>
        <tr><td style="padding: 10px; border-bottom: 1px solid #eee; color: #666;">Name</td><td style="padding: 10px; border-bottom: 1px solid #eee;">${inquiry.name}</td></tr>
        <tr><td style="padding: 10px; border-bottom: 1px solid #eee; color: #666;">Phone</td><td style="padding: 10px; border-bottom: 1px solid #eee;">${inquiry.phone}</td></tr>
        <tr><td style="padding: 10px; border-bottom: 1px solid #eee; color: #666;">Email</td><td style="padding: 10px; border-bottom: 1px solid #eee;">${inquiry.email || '—'}</td></tr>
        <tr><td style="padding: 10px; border-bottom: 1px solid #eee; color: #666;">Location</td><td style="padding: 10px; border-bottom: 1px solid #eee;">${inquiry.location}</td></tr>
        <tr><td style="padding: 10px; border-bottom: 1px solid #eee; color: #666;">Group Size</td><td style="padding: 10px; border-bottom: 1px solid #eee;">${inquiry.groupSize || '—'}</td></tr>
        <tr><td style="padding: 10px; border-bottom: 1px solid #eee; color: #666;">Date</td><td style="padding: 10px; border-bottom: 1px solid #eee;">${inquiry.date || '—'}</td></tr>
        <tr><td style="padding: 10px; color: #666;">Notes</td><td style="padding: 10px;">${inquiry.message || '—'}</td></tr>
      </table>
      <div style="margin-top: 24px; padding: 16px; background: #fff3cd; border-left: 4px solid #FFCB18; font-size: 0.9rem; color: #856404;">
        Respond within 2 hours for best conversion.
      </div>
    </div>
  `

  await transporter.sendMail({
    from: `"Happiness Plan Website" <${process.env.SMTP_USER}>`,
    to: process.env.NOTIFY_EMAIL || process.env.SMTP_USER,
    subject: `🆕 New ${typeLabels[inquiry.type]} Inquiry — ${inquiry.name}`,
    html,
  })
}

// POST /api/inquiry
export async function createInquiry(req, res) {
  try {
    const { type, location, groupSize, date, name, email, phone, message } = req.body

    if (!type || !location || !name || !phone) {
      return res.status(400).json({ error: 'Missing required fields: type, location, name, phone' })
    }

    const inquiry = await Inquiry.create({ type, location, groupSize, date, name, email, phone, message })

    // Fire-and-forget email notification
    sendNotificationEmail(inquiry).catch(err => console.error('Email error:', err))

    res.status(201).json({ success: true, id: inquiry._id, message: 'Inquiry submitted successfully' })
  } catch (err) {
    console.error('Create inquiry error:', err)
    res.status(500).json({ error: 'Internal server error' })
  }
}

// GET /api/inquiry (admin)
export async function getInquiries(req, res) {
  try {
    const { status, type, page = 1, limit = 20 } = req.query
    const filter = {}
    if (status) filter.status = status
    if (type) filter.type = type

    const total = await Inquiry.countDocuments(filter)
    const inquiries = await Inquiry.find(filter)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(Number(limit))

    res.json({ inquiries, total, page: Number(page), pages: Math.ceil(total / limit) })
  } catch (err) {
    console.error('Get inquiries error:', err)
    res.status(500).json({ error: 'Internal server error' })
  }
}

// PATCH /api/inquiry/:id/status
export async function updateStatus(req, res) {
  try {
    const { status } = req.body
    const validStatuses = ['new', 'contacted', 'converted', 'closed']
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ error: 'Invalid status' })
    }

    const inquiry = await Inquiry.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    )
    if (!inquiry) return res.status(404).json({ error: 'Inquiry not found' })

    res.json({ success: true, inquiry })
  } catch (err) {
    res.status(500).json({ error: 'Internal server error' })
  }
}
