
const mongoose = require('mongoose')

const alertSchema = new mongoose.Schema({

  machineId: {
    type: String,
    required: true
  },

  machineName: {
    type: String,
    required: true
  },

  status: {
    type: String,
    enum: ['Warning', 'Critical'],
    required: true
  },

  temperature: {
    type: Number,
    required: true
  },

  vibration: {
    type: Number,
    required: true
  },

  message: {
    type: String,
    required: true
  },

  acknowledged: {
    type: Boolean,
    default: false
  }

}, {
  timestamps: true
})

const Alert = mongoose.model('Alert', alertSchema)

module.exports = Alert
