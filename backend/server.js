
const dns = require('dns')
dns.setServers(['8.8.8.8', '8.8.4.4'])

require('dotenv').config()

const express = require('express')
const cors = require('cors')
const mongoose = require('mongoose')

const Machine = require('./models/Machine')
const Alert = require('./models/Alert')

const app = express()
const PORT = 5000

app.use(cors())
app.use(express.json())

// =====================================
// 1. INITIAL MACHINE DATA
// =====================================

let machines = [
  {
    id: 'M-01',
    name: 'Hydraulic Press',
    status: 'Healthy',
    temperature: 42,
    vibration: 2.1
  },
  {
    id: 'M-02',
    name: 'CNC Machine',
    status: 'Healthy',
    temperature: 48,
    vibration: 2.5
  },
  {
    id: 'M-03',
    name: 'Industrial Motor',
    status: 'Warning',
    temperature: 78,
    vibration: 6.8
  },
  {
    id: 'M-04',
    name: 'Cooling System',
    status: 'Critical',
    temperature: 95,
    vibration: 8.5
  }
]

// Temporary alert storage when MongoDB is unavailable
const memoryAlerts = []

// =====================================
// 2. SENSOR HISTORY
// =====================================

const sensorHistory = {}

machines.forEach((machine) => {
  sensorHistory[machine.id] = [
    {
      temperature: machine.temperature,
      vibration: machine.vibration,
      timestamp: new Date()
    }
  ]
})

// =====================================
// 3. CALCULATE MACHINE STATUS
// =====================================

function calculateStatus(temperature, vibration) {
  if (temperature >= 90 || vibration >= 8) {
    return 'Critical'
  }

  if (temperature >= 70 || vibration >= 6) {
    return 'Warning'
  }

  return 'Healthy'
}

// =====================================
// 4. LIVE SENSOR SIMULATION
// =====================================

function startSensorSimulation() {
  setInterval(() => {

    machines.forEach((machine) => {

      const temperatureChange = (Math.random() - 0.5) * 6
      const vibrationChange = (Math.random() - 0.5) * 0.6

      machine.temperature = Math.max(
        25,
        Number((machine.temperature + temperatureChange).toFixed(1))
      )

      machine.vibration = Math.max(
        1,
        Number((machine.vibration + vibrationChange).toFixed(1))
      )

      machine.status = calculateStatus(
        machine.temperature,
        machine.vibration
      )

      sensorHistory[machine.id].push({
        temperature: machine.temperature,
        vibration: machine.vibration,
        timestamp: new Date()
      })

      if (sensorHistory[machine.id].length > 20) {
        sensorHistory[machine.id].shift()
      }

    })

    console.log('Sensor readings updated')

  }, 3000)
}

// =====================================
// 5. ROOT ROUTE
// =====================================

app.get('/', (req, res) => {
  res.send('ForgeMind AI Backend is running!')
})

// =====================================
// 6. GET ALL MACHINES
// =====================================

app.get('/api/machines', (req, res) => {
  res.json(machines)
})

// =====================================
// 7. SEARCH MACHINES
// =====================================

app.get('/api/machines/search', (req, res) => {

  const searchTerm = req.query.q

  if (!searchTerm) {
    return res.json(machines)
  }

  const results = machines.filter((machine) =>
    machine.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    machine.id.toLowerCase().includes(searchTerm.toLowerCase())
  )

  res.json(results)
})

// =====================================
// 8. FILTER MACHINES BY STATUS
// =====================================

app.get('/api/machines/status/:status', (req, res) => {

  const status = req.params.status.toLowerCase()

  const results = machines.filter(
    machine => machine.status.toLowerCase() === status
  )

  res.json(results)
})

// =====================================
// 9. MACHINE STATISTICS
// =====================================

app.get('/api/machines/stats', (req, res) => {

  const stats = {
    total: machines.length,
    healthy: machines.filter(m => m.status === 'Healthy').length,
    warning: machines.filter(m => m.status === 'Warning').length,
    critical: machines.filter(m => m.status === 'Critical').length
  }

  res.json(stats)
})

// =====================================
// 10. GET SENSOR HISTORY
// =====================================

app.get('/api/machines/:id/history', (req, res) => {

  const machineId = req.params.id

  if (!sensorHistory[machineId]) {
    return res.status(404).json({
      message: 'Machine history not found'
    })
  }

  res.json(sensorHistory[machineId])
})

// =====================================
// 11. GET ONE MACHINE
// =====================================

app.get('/api/machines/:id', (req, res) => {

  const machine = machines.find(
    item => item.id === req.params.id
  )

  if (!machine) {
    return res.status(404).json({
      message: 'Machine not found'
    })
  }

  res.json(machine)
})

// =====================================
// 12. GET ALL ALERTS
// =====================================

app.get('/api/alerts', async (req, res) => {

  try {

    if (mongoose.connection.readyState === 1) {
      const alerts = await Alert.find().sort({ createdAt: -1 })
      return res.json(alerts)
    }

    res.json(memoryAlerts)

  } catch (error) {

    res.status(500).json({
      message: 'Failed to fetch alerts',
      error: error.message
    })

  }
})

// =====================================
// 13. CREATE ALERT
// =====================================

app.post('/api/alerts', async (req, res) => {

  try {

    const { machineId } = req.body

    if (!machineId) {
      return res.status(400).json({
        message: 'Machine ID is required'
      })
    }

    const machine = machines.find(
      item => item.id === machineId
    )

    if (!machine) {
      return res.status(404).json({
        message: 'Machine not found'
      })
    }

    if (
      machine.status !== 'Warning' &&
      machine.status !== 'Critical'
    ) {
      return res.status(400).json({
        message: 'Machine is currently healthy. No alert needed.'
      })
    }

    const alertData = {
      machineId: machine.id,
      machineName: machine.name,
      status: machine.status,
      temperature: machine.temperature,
      vibration: machine.vibration,
      message: `${machine.name} is in ${machine.status} condition.`,
      acknowledged: false
    }

    let newAlert

    if (mongoose.connection.readyState === 1) {

      newAlert = await Alert.create(alertData)

    } else {

      newAlert = {
        _id: new mongoose.Types.ObjectId(),
        ...alertData,
        createdAt: new Date(),
        updatedAt: new Date()
      }

      memoryAlerts.unshift(newAlert)

    }

    res.status(201).json({
      message: 'Alert created successfully',
      alert: newAlert
    })

  } catch (error) {

    res.status(500).json({
      message: 'Failed to create alert',
      error: error.message
    })

  }
})

// =====================================
// 14. ACKNOWLEDGE ALERT
// =====================================

app.patch('/api/alerts/:id/acknowledge', async (req, res) => {

  try {

    const alertId = req.params.id

    let updatedAlert

    if (mongoose.connection.readyState === 1) {

      if (!mongoose.Types.ObjectId.isValid(alertId)) {
        return res.status(400).json({
          message: 'Invalid alert ID'
        })
      }

      updatedAlert = await Alert.findByIdAndUpdate(
        alertId,
        { acknowledged: true },
        { new: true }
      )

    } else {

      updatedAlert = memoryAlerts.find(
        alert => alert._id.toString() === alertId
      )

      if (updatedAlert) {
        updatedAlert.acknowledged = true
      }

    }

    if (!updatedAlert) {
      return res.status(404).json({
        message: 'Alert not found'
      })
    }

    res.json({
      message: 'Alert acknowledged successfully',
      alert: updatedAlert
    })

  } catch (error) {

    res.status(500).json({
      message: 'Failed to acknowledge alert',
      error: error.message
    })

  }
})

// =====================================
// 15. SAVE INITIAL MACHINES TO MONGODB
// =====================================

async function initializeMachines() {

  try {

    for (const machine of machines) {

      await Machine.findOneAndUpdate(
        { id: machine.id },
        {
          id: machine.id,
          name: machine.name,
          status: machine.status,
          temperature: machine.temperature,
          vibration: machine.vibration
        },
        { upsert: true, new: true }
      )

    }

    console.log('Initial machines saved to MongoDB')

  } catch (error) {

    console.log('Machine initialization failed:', error.message)

  }
}

// =====================================
// 16. START SERVER
// =====================================

async function startServer() {

  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`)
  })

  startSensorSimulation()

  try {

    console.log('Connecting to MongoDB Atlas...')

    await mongoose.connect(process.env.MONGODB_URI, {
      serverSelectionTimeoutMS: 15000
    })

    console.log('MongoDB connected successfully!')

    await initializeMachines()

  } catch (error) {

    console.log('MongoDB connection failed.')
    console.log('Backend will continue using temporary memory data.')
    console.log(error.message)

  }
}

startServer()
