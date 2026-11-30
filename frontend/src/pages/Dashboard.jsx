

import Sidebar from '../components/Sidebar'
import Navbar from '../components/Navbar'
import StatCard from '../components/StatCard'
import MachineTable from '../components/MachineTable'
import AlertPanel from '../components/AlertPanel'
import AIInsights from '../components/AIInsights'
import FactoryScene from '../components/FactoryScene'

import { useState, useEffect } from 'react'

function Dashboard({
  machines,
  alerts,
  onSelectMachine,
  onAcknowledge
}) {

  // Search and filter states
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')

  // Store statistics received from backend
  const [stats, setStats] = useState(null)

  // Fetch machine statistics from backend
  useEffect(() => {

    const fetchStats = async () => {

      try {

        const response = await fetch(
          'http://localhost:5000/api/machines/stats'
        )

        if (!response.ok) {
          throw new Error('Failed to fetch machine statistics')
        }

        const data = await response.json()

        setStats(data)

        console.log('Machine statistics received:', data)

      } catch (error) {

        console.error('Statistics API error:', error)

      }

    }

    // Fetch immediately
    fetchStats()

    // Fetch again every 3 seconds
    const interval = setInterval(fetchStats, 3000)

    // Clean up interval
    return () => clearInterval(interval)

  }, [])

  // Use backend statistics when available.
  // Fall back to machine data if the API is unavailable.
  const totalMachines = stats?.totalMachines ?? machines.length

  const healthyMachines = stats?.healthyMachines ??
    machines.filter(
      (machine) => machine.status === 'Healthy'
    ).length

  const warningMachines = stats?.warningMachines ??
    machines.filter(
      (machine) => machine.status === 'Warning'
    ).length

  const criticalMachines = stats?.criticalMachines ??
    machines.filter(
      (machine) => machine.status === 'Critical'
    ).length

  // Calculate overall system health
  const systemHealth = totalMachines === 0
    ? 0
    : Math.round((healthyMachines / totalMachines) * 100)

  return (

    <div className="app">

      <Sidebar />

      <div className="main-content">

        <Navbar />

        {/* Dashboard Statistics */}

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

          <StatCard
            title="System Health"
            value={`${systemHealth}%`}
          />

        </div>

        {/* Factory Visualization */}

        <FactoryScene
          machines={machines}
          onSelectMachine={onSelectMachine}
        />

        {/* Machine Table */}

        <MachineTable
          machines={machines}
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          statusFilter={statusFilter}
          setStatusFilter={setStatusFilter}
          onSelectMachine={onSelectMachine}
        />

        {/* Alerts and AI Insights */}

        <div className="dashboard-bottom">

          <AlertPanel
            alerts={alerts}
            onAcknowledge={onAcknowledge}
          />

          <AIInsights machines={machines} />

        </div>

      </div>

    </div>

  )

}

export default Dashboard
