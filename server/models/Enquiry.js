const mongoose = require('mongoose');

const enquirySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 100 },
    email: { type: String, required: true, trim: true, lowercase: true, maxlength: 160 },
    phone: { type: String, required: true, trim: true, maxlength: 20 },
    city: { type: String, trim: true, maxlength: 100, default: '' },
    service: {
      type: String,
      trim: true,
      enum: [
        'Home Composting (BioClean)',
        'Institutional Composting',
        'Large-Scale / Municipal Composting',
        'STP & Wastewater Treatment',
        'Septage Management',
        'Business Opportunity',
        'Other',
      ],
      default: 'Other',
    },
    message: { type: String, trim: true, maxlength: 2000, default: '' },
    status: {
      type: String,
      enum: ['new', 'contacted', 'closed'],
      default: 'new',
    },
    mailSent: { type: Boolean, default: false },
    source: { type: String, default: 'landing-page' },
    ip: { type: String, default: '' },
    userAgent: { type: String, default: '' },
  },
  { timestamps: true }
);

enquirySchema.index({ createdAt: -1 });

module.exports = mongoose.model('Enquiry', enquirySchema);
