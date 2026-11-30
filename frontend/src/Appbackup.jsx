
import { useState, useEffect, useRef } from 'react'
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts'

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

// STATUS BADGE
function StatusBadge({ status }) {
  return (
    <span className={`status-badge ${status.toLowerCase()}`}>
      {status}
    </span>
  )
}

// TEMPERATURE INDICATOR
function TemperatureIndicator({ temperature }) {
  let level = 'Normal'

  if (temperature >= 90) {
    level = 'Critical'
  } else if (temperature >= 70) {
    level = 'High'
  }

  return (
    <span className={`temperature-badge ${level.toLowerCase()}`}>
      {temperature.toFixed(1)}°C - {level}
    </span>
  )
}

// MACHINE DETAILS
function MachineDetails({ machine, onBack, history }) {
  return (
    <div className="machine-details">

      <button onClick={onBack} className="back-button">
        ← Back to Dashboard
      </button>

      <h2>{machine.name}</h2>
      <p>Machine ID: {machine.id}</p>

      <div className="stats-container">

        <div className="stat-card">
          <h3>Current Temperature</h3>
          <h2>{machine.temperature.toFixed(1)}°C</h2>
          <TemperatureIndicator temperature={machine.temperature} />
        </div>

        <div className="stat-card">
          <h3>Current Vibration</h3>
          <h2>{machine.vibration.toFixed(2)} mm/s</h2>
        </div>

        <div className="stat-card">
          <h3>Machine Status</h3>
          <StatusBadge status={machine.status} />
        </div>

      </div>

      <div className="dashboard-bottom">

        <div className="chart-card">
          <h3>Temperature History</h3>

          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={history}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="time" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip />

              <Line
                type="monotone"
                dataKey="temperature"
                stroke="#38bdf8"
                strokeWidth={3}
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card">
          <h3>Vibration History</h3>

          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={history}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="time" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip />

              <Line
                type="monotone"
                dataKey="vibration"
                stroke="#a78bfa"
                strokeWidth={3}
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

      </div>
    </div>
  )
}

// MACHINE TABLE
function MachineTable({ machines, onSelectMachine }) {
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState('All')

  const filteredMachines = machines.filter((machine) => {

    const matchesSearch =
      machine.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      machine.id.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesStatus =
      filterStatus === 'All' || machine.status === filterStatus

    return matchesSearch && matchesStatus
  })

  return (
    <div className="machine-table">

      <h2>Machine Overview</h2>

      <div className="table-controls">

        <input
          type="text"
          placeholder="Search machine..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
        >
          <option value="All">All Status</option>
          <option value="Healthy">Healthy</option>
          <option value="Warning">Warning</option>
          <option value="Critical">Critical</option>
        </select>

      </div>

      <table>
        <thead>
          <tr>
            <th>Machine ID</th>
            <th>Machine Name</th>
            <th>Temperature</th>
            <th>Vibration</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {filteredMachines.map((machine) => (
            <tr
              key={machine.id}
              onClick={() => onSelectMachine(machine.id)}
              style={{ cursor: 'pointer' }}
            >
              <td>{machine.id}</td>
              <td>{machine.name}</td>
              <td>{machine.temperature.toFixed(1)}°C</td>
              <td>{machine.vibration.toFixed(2)}</td>
              <td>
                <StatusBadge status={machine.status} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {filteredMachines.length === 0 && (
        <p>No machines found.</p>
      )}

    </div>
  )
}

// STEP 15: SMART ALERT PANEL
function AlertPanel({ alerts, onAcknowledge }) {

  const [activeTab, setActiveTab] = useState('Active')

  const activeAlerts = alerts.filter(
    (alert) => !alert.acknowledged && !alert.resolved
  )

  const historyAlerts = alerts.filter(
    (alert) => alert.acknowledged || alert.resolved
  )

  const displayedAlerts =
    activeTab === 'Active' ? activeAlerts : historyAlerts

  return (
    <div className="alert-panel">

      <h2>Alerts & Notifications</h2>

      <div className="alert-tabs">

        <button
          className={activeTab === 'Active' ? 'selected' : ''}
          onClick={() => setActiveTab('Active')}
        >
          Active ({activeAlerts.length})
        </button>

        <button
          className={activeTab === 'History' ? 'selected' : ''}
          onClick={() => setActiveTab('History')}
        >
          History ({historyAlerts.length})
        </button>

      </div>

      {displayedAlerts.length === 0 ? (

        <p>No alerts in this section.</p>

      ) : (

        displayedAlerts.map((alert) => (

          <div className="alert-item" key={alert.id}>

            <div>
              <h3>{alert.machineName}</h3>

              <p>Machine ID: {alert.machineId}</p>

              <StatusBadge status={alert.status} />

              <p>
                Temperature: {alert.temperature.toFixed(1)}°C
              </p>

              <p>
                Vibration: {alert.vibration.toFixed(2)} mm/s
              </p>

              <p>
                Time: {alert.time}
              </p>

              {alert.resolved && (
                <span className="acknowledged-label">
                  Resolved
                </span>
              )}

              {!alert.resolved && alert.acknowledged && (
                <span className="acknowledged-label">
                  Acknowledged
                </span>
              )}

            </div>

            {!alert.acknowledged && !alert.resolved && (
              <button onClick={() => onAcknowledge(alert.id)}>
                Acknowledge
              </button>
            )}

          </div>

        ))

      )}

    </div>
  )
}

// AI INSIGHTS
function AIInsights() {
  return (
    <div className="ai-insights">

      <h2>AI Insights</h2>

      <div className="insight-item">
        <h3>Predictive Maintenance</h3>
        <p>
          Monitor machines with increasing temperature
          and vibration to identify possible maintenance needs.
        </p>
      </div>

      <div className="insight-item">
        <h3>Machine Health</h3>
        <p>
          Regular monitoring can help reduce unexpected
          machine failures.
        </p>
      </div>

      <div className="insight-item">
        <h3>Recommendation</h3>
        <p>
          Inspect machines currently showing Warning
          or Critical status.
        </p>
      </div>

    </div>
  )
}

// SIDEBAR
function Sidebar() {
  return (
    <div className="sidebar">

      <h2>ForgeMind AI</h2>

      <nav>
        <p>Dashboard</p>
        <p>Machines</p>
        <p>Alerts</p>
        <p>Analytics</p>
        <p>Settings</p>
      </nav>

    </div>
  )
}

// HEADER
function Header() {
  return (
    <div className="header">

      <div>
        <h1>Industrial Intelligence Dashboard</h1>
        <p>Monitor your industrial machines in real time</p>
      </div>

    </div>
  )
}

// STAT CARD
function StatCard({ title, value }) {
  return (
    <div className="stat-card">
      <h3>{title}</h3>
      <h2>{value}</h2>
    </div>
  )
}

// MAIN APP
function App() {

  const [machines, setMachines] = useState(initialMachines)

  const [selectedMachine, setSelectedMachine] = useState(null)

  // STEP 15: CREATE INITIAL ALERTS
  const [alerts, setAlerts] = useState(() =>

    initialMachines
      .filter((machine) => machine.status !== 'Healthy')
      .map((machine, index) => ({
        id: `initial-${index}`,
        machineId: machine.id,
        machineName: machine.name,
        status: machine.status,
        temperature: machine.temperature,
        vibration: machine.vibration,
        time: new Date().toLocaleTimeString(),
        acknowledged: false,
        resolved: false
      }))

  )

  // STEP 14: MACHINE READING HISTORY
  const [readingHistory, setReadingHistory] = useState(() =>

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

  // REMEMBER PREVIOUS MACHINE STATUSES
  const previousStatuses = useRef(
    Object.fromEntries(
      initialMachines.map((machine) => [
        machine.id,
        machine.status
      ])
    )
  )

  // STEP 13: SIMULATED LIVE SENSOR READINGS
  useEffect(() => {

    const interval = setInterval(() => {

      setMachines((previousMachines) => {

        const updatedMachines = previousMachines.map((machine) => {

          const temperatureChange = (Math.random() - 0.5) * 4

          const vibrationChange = (Math.random() - 0.5) * 0.6

          const newTemperature = Math.max(
            20,
            machine.temperature + temperatureChange
          )

          const newVibration = Math.max(
            0.5,
            machine.vibration + vibrationChange
          )

          let newStatus = 'Healthy'

          if (newTemperature >= 90 || newVibration >= 8) {
            newStatus = 'Critical'
          } else if (newTemperature >= 70 || newVibration >= 6) {
            newStatus = 'Warning'
          }

          return {
            ...machine,
            temperature: newTemperature,
            vibration: newVibration,
            status: newStatus
          }

        })

        return updatedMachines

      })

    }, 3000)

    return () => clearInterval(interval)

  }, [])

  // STEP 14: SAVE NEW READINGS
  useEffect(() => {

    const timestamp = new Date().toLocaleTimeString()

    setReadingHistory((previousHistory) => {

      const updatedHistory = { ...previousHistory }

      machines.forEach((machine) => {

        const oldReadings = updatedHistory[machine.id] || []

        const lastReading = oldReadings[oldReadings.length - 1]

        if (
          lastReading &&
          lastReading.temperature === machine.temperature &&
          lastReading.vibration === machine.vibration
        ) {
          return
        }

        const newReading = {
          time: timestamp,
          temperature: machine.temperature,
          vibration: machine.vibration
        }

        updatedHistory[machine.id] = [
          ...oldReadings.slice(-9),
          newReading
        ]

      })

      return updatedHistory

    })

  }, [machines])

  // STEP 15: DETECT STATUS CHANGES AND CREATE ALERTS
  useEffect(() => {

    machines.forEach((machine) => {

      const previousStatus = previousStatuses.current[machine.id]

      const currentStatus = machine.status

      // Only create a new alert when the status changes
      if (previousStatus !== currentStatus) {

        // Mark previous unresolved alerts as resolved
        setAlerts((previousAlerts) => {

          const updatedAlerts = previousAlerts.map((alert) => {

            if (
              alert.machineId === machine.id &&
              !alert.resolved
            ) {
              return {
                ...alert,
                resolved: true
              }
            }

            return alert
          })

          // Create a new alert if the machine is not healthy
          if (currentStatus !== 'Healthy') {

            const newAlert = {
              id: `${machine.id}-${Date.now()}-${Math.random()}`,
              machineId: machine.id,
              machineName: machine.name,
              status: currentStatus,
              temperature: machine.temperature,
              vibration: machine.vibration,
              time: new Date().toLocaleTimeString(),
              acknowledged: false,
              resolved: false
            }

            return [...updatedAlerts, newAlert]
          }

          return updatedAlerts

        })

      }

      // Update the remembered status
      previousStatuses.current[machine.id] = currentStatus

    })

  }, [machines])

  // ACKNOWLEDGE ONE SPECIFIC ALERT
  function handleAcknowledge(alertId) {

    setAlerts((previousAlerts) =>

      previousAlerts.map((alert) =>

        alert.id === alertId
          ? { ...alert, acknowledged: true }
          : alert

      )

    )

  }

  // GET SELECTED MACHINE
  const currentMachine = machines.find(
    (machine) => machine.id === selectedMachine
  )

  // MACHINE DETAILS PAGE
  if (currentMachine) {

    return (
      <div className="app">

        <Sidebar />

        <div className="main-content">

          <MachineDetails
            machine={currentMachine}
            history={readingHistory[currentMachine.id] || []}
            onBack={() => setSelectedMachine(null)}
          />

        </div>

      </div>
    )

  }

  // DASHBOARD STATISTICS
  const totalMachines = machines.length

  const healthyMachines = machines.filter(
    (machine) => machine.status === 'Healthy'
  ).length

  const warningMachines = machines.filter(
    (machine) => machine.status === 'Warning'
  ).length

  const criticalMachines = machines.filter(
    (machine) => machine.status === 'Critical'
  ).length

  const systemHealth = Math.round(
    (healthyMachines / totalMachines) * 100
  )

  // MAIN DASHBOARD
  return (

    <div className="app">

      <Sidebar />

      <div className="main-content">

        <Header />

        <div className="stats-container">

          <StatCard
            title="Total Machines"
            value={totalMachines}
          />

          <StatCard
            title="Healthy Machines"
            value={healthyMachines}
          />

          <StatCard
            title="Warning Machines"
            value={warningMachines}
          />

          <StatCard
            title="Critical Machines"
            value={criticalMachines}
          />

        </div>

        <MachineTable
          machines={machines}
          onSelectMachine={setSelectedMachine}
        />

        <div className="dashboard-bottom">

          <AlertPanel
            alerts={alerts}
            onAcknowledge={handleAcknowledge}
          />

          <AIInsights />

        </div>

        <div className="system-health">

          <h2>System Overview</h2>

          <h3>{systemHealth}% System Health</h3>

        </div>

      </div>

    </div>

  )

}

export default App
