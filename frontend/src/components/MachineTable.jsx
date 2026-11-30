import StatusBadge from './StatusBadge'
import TemperatureIndicator from './TemperatureIndicator'

function MachineTable({
  machines,
  searchTerm,
  setSearchTerm,
  statusFilter,
  setStatusFilter,
  onSelectMachine
}) {
  const filteredMachines = machines.filter((machine) => {
    const matchesSearch =
      machine.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      machine.id.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesStatus =
      statusFilter === 'All' || machine.status === statusFilter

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
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="All">All</option>
          <option value="Healthy">Healthy</option>
          <option value="Warning">Warning</option>
          <option value="Critical">Critical</option>
        </select>
      </div>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Machine</th>
            <th>Status</th>
            <th>Temperature</th>
            <th>Vibration</th>
          </tr>
        </thead>

        <tbody>
          {filteredMachines.map((machine) => (
            <tr
              key={machine.id}
              onClick={() => onSelectMachine(machine)}
            >
              <td>{machine.id}</td>
              <td>{machine.name}</td>
              <td><StatusBadge status={machine.status} /></td>
              <td>
                <TemperatureIndicator temperature={machine.temperature} />
              </td>
              <td>{machine.vibration.toFixed(1)}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {filteredMachines.length === 0 && <p>No machines found.</p>}
    </div>
  )
}

export default MachineTable