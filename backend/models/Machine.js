
const mongoose = require('mongoose')

const machineSchema = new mongoose.Schema({
  id: {
    type: String,
    required: true,
    unique: true
  },

  name: {
    type: String,
    required: true
  },

  status: {
    type: String,
    required: true
  },

  temperature: {
    type: Number,
    required: true
  },

  vibration: {
    type: Number,
    required: true
  }
})

const Machine = mongoose.model('Machine', machineSchema)

module.exports = Machine
