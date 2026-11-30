
import { useState, useEffect, useRef } from 'react'

import Dashboard from './pages/Dashboard'
import MachineDetails from './pages/MachineDetails'

// Initial machine data (fallback)
const initialMachines = [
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

function App() {

  // 1. Store machine information
  const [machines, setMachines] = useState(initialMachines)

  // 2. Store selected machine
  const [selectedMachine, setSelectedMachine] = useState(null)

  // 3. Store alerts
  const [alerts, setAlerts] = useState(
    initialMachines
      .filter((machine) => machine.status !== 'Healthy')
      .map((machine, index) => ({
        id: index + 1,
        machineId: machine.id,
        machineName: machine.name,
        status: machine.status,
        message: `${machine.name} has ${machine.status} status`,
        time: new Date().toLocaleTimeString(),
        acknowledged: false,
        resolved: false
      }))
  )

  // 4. Store sensor reading history
  const [readingHistory, setReadingHistory] = useState(
    Object.fromEntries(
      initialMachines.map((machine) => [
        machine.id,
        [{
          time: new Date().toLocaleTimeString(),
          temperature: machine.temperature,
          vibration: machine.vibration
        }]
      ])
    )
  )

  // 5. Remember previous machine statuses
  const previousStatuses = useRef(
    Object.fromEntries(
      initialMachines.map((machine) => [
        machine.id,
        machine.status
      ])
    )
  )

  // Track whether the first backend response has arrived
  const hasLoadedBackendData = useRef(false)

  // 6. Fetch live machine data from backend
  useEffect(() => {

    const fetchMachines = async () => {
      try {
        const response = await fetch(
          'http://localhost:5000/api/machines'
        )

        if (!response.ok) {
          throw new Error('Failed to fetch machine data')
        }

        const data = await response.json()

        // Sync previous statuses on the first backend response
        if (!hasLoadedBackendData.current) {
          previousStatuses.current = Object.fromEntries(
            data.map((machine) => [
              machine.id,
              machine.status
            ])
          )

          hasLoadedBackendData.current = true
        }

        // Update React machine data
        setMachines(data)

        console.log('Live data received:', data)

      } catch (error) {
        console.error('Backend connection error:', error)
      }
    }

    // Fetch immediately
    fetchMachines()

    // Fetch again every 3 seconds
    const interval = setInterval(fetchMachines, 3000)

    return () => clearInterval(interval)

  }, [])

  // 7. Store sensor reading history
  useEffect(() => {

    setReadingHistory((previousHistory) => {

      const updatedHistory = { ...previousHistory }

      machines.forEach((machine) => {

        const newReading = {
          time: new Date().toLocaleTimeString(),
          temperature: machine.temperature,
          vibration: machine.vibration
        }

        const oldReadings = updatedHistory[machine.id] || []

        updatedHistory[machine.id] = [
          ...oldReadings,
          newReading
        ].slice(-10)

      })

      return updatedHistory

    })

  }, [machines])

  // 8. Automatically manage alerts
  useEffect(() => {

    const statusChanges = []

    machines.forEach((machine) => {

      const previousStatus = previousStatuses.current[machine.id]

      if (previousStatus !== machine.status) {

        statusChanges.push(machine)

        previousStatuses.current[machine.id] = machine.status
      }

    })

    if (statusChanges.length > 0) {

      setAlerts((previousAlerts) => {

        let updatedAlerts = [...previousAlerts]

        statusChanges.forEach((machine) => {

          // Resolve previous active alerts for this machine
          updatedAlerts = updatedAlerts.map((alert) =>
            alert.machineId === machine.id && !alert.resolved
              ? { ...alert, resolved: true }
              : alert
          )

          // Create a new alert if machine is not healthy
          if (machine.status !== 'Healthy') {

            updatedAlerts.push({
              id: `${machine.id}-${Date.now()}`,
              machineId: machine.id,
              machineName: machine.name,
              status: machine.status,
              message: `${machine.name} has changed to ${machine.status}`,
              time: new Date().toLocaleTimeString(),
              acknowledged: false,
              resolved: false
            })

          }

        })

        return updatedAlerts

      })

    }

  }, [machines])

  // 9. Select a machine
  const handleSelectMachine = (machine) => {
    setSelectedMachine(machine)
  }

  // 10. Go back to dashboard
  const handleBackToDashboard = () => {
    setSelectedMachine(null)
  }

  // 11. Acknowledge an alert
  const handleAcknowledge = (alertId) => {

    setAlerts((previousAlerts) =>
      previousAlerts.map((alert) =>
        alert.id === alertId
          ? { ...alert, acknowledged: true }
          : alert
      )
    )

  }

  // 12. Display machine details if selected
  if (selectedMachine) {

    const currentMachine = machines.find(
      (machine) => machine.id === selectedMachine.id
    )

    if (currentMachine) {
      return (
        <MachineDetails
          machine={currentMachine}
          readingHistory={readingHistory[selectedMachine.id] || []}
          onBack={handleBackToDashboard}
        />
      )
    }

  }

  // 13. Otherwise display dashboard
  return (
    <Dashboard
      machines={machines}
      alerts={alerts}
      onSelectMachine={handleSelectMachine}
      onAcknowledge={handleAcknowledge}
    />
  )

}

export default App
