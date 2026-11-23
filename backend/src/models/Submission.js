import mongoose from 'mongoose'

const submissionSchema = new mongoose.Schema(
  {
    type: {
      type: String,
      enum: [
        'contact-service',
        'contact-job',
        'contact-business',
        'hero',
        'service-enquiry',
        'newsletter',
        'career',
        'other',
      ],
      default: 'other',
    },
    source: { type: String, default: '' },
    name: { type: String, default: '' },
    email: { type: String, default: '' },
    phone: { type: String, default: '' },
    message: { type: String, default: '' },
    meta: { type: mongoose.Schema.Types.Mixed, default: {} },
    status: {
      type: String,
      enum: ['new', 'read', 'replied', 'archived'],
      default: 'new',
    },
  },
  { timestamps: true },
)

export const Submission = mongoose.model('Submission', submissionSchema)
