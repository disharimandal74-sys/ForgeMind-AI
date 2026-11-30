
import { useState, useEffect } from 'react'

import StatusBadge from '../components/StatusBadge'
import TemperatureIndicator from '../components/TemperatureIndicator'
import Charts from '../components/Charts'

function MachineDetails({ machine, readingHistory, onBack }) {

  const [backendHistory, setBackendHistory] = useState([])
  const [historyError, setHistoryError] = useState('')

  // Fetch sensor history for the selected machine
  useEffect(() => {

    if (!machine?.id) return

    const fetchHistory = async () => {

      try {

        const response = await fetch(
          `http://localhost:5000/api/machines/${machine.id}/history`
        )

        if (!response.ok) {
          throw new Error('Failed to fetch sensor history')
        }

        const data = await response.json()

        // Convert backend timestamp into chart time format
        const formattedHistory = data.map((reading) => ({
          temperature: reading.temperature,
          vibration: reading.vibration,
          time: new Date(reading.timestamp).toLocaleTimeString()
        }))

        setBackendHistory(formattedHistory)
        setHistoryError('')

      } catch (error) {

        console.error('Sensor history error:', error)
        setHistoryError('Unable to load backend sensor history.')

      }

    }

    // Fetch immediately
    fetchHistory()

    // Refresh history every 3 seconds
    const interval = setInterval(fetchHistory, 3000)

    return () => clearInterval(interval)

  }, [machine?.id])

  // Use backend history when available
  const chartHistory = backendHistory.length > 0
    ? backendHistory
    : readingHistory

  return (

    <div className="main-content">

      {/* Back Button */}
      <button className="back-button" onClick={onBack}>
        ← Back to Dashboard
      </button>

      <div className="machine-details">

        {/* Machine Information */}
        <h1>{machine.name}</h1>
        <p>Machine ID: {machine.id}</p>

        {/* Current Status */}
        <div>
          <h3>Current Status</h3>
          <StatusBadge status={machine.status} />
        </div>

        {/* Temperature */}
        <div>
          <h3>Temperature</h3>
          <TemperatureIndicator
            temperature={machine.temperature}
          />
        </div>

        {/* Vibration */}
        <div>
          <h3>Vibration</h3>
          <p>{machine.vibration.toFixed(1)} mm/s</p>
        </div>

        {/* Sensor Graphs */}
        <h2>Sensor History</h2>

        {historyError && (
          <p className="chart-message">{historyError}</p>
        )}

        <Charts readingHistory={chartHistory} />

      </div>

    </div>

  )

}

export default MachineDetails
