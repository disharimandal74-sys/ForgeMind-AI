function AIInsights({ machines }) {
  const warningMachines = machines.filter(
    (machine) => machine.status === 'Warning'
  )

  const criticalMachines = machines.filter(
    (machine) => machine.status === 'Critical'
  )

  return (
    <div className="ai-insights">
      <h2>AI-Powered Insights</h2>

      {criticalMachines.length > 0 && (
        <div className="insight-item">
          <h3>Critical Attention Required</h3>
          <p>
            {criticalMachines.length} machine(s) have critical status.
            Immediate inspection is recommended.
          </p>
        </div>
      )}

      {warningMachines.length > 0 && (
        <div className="insight-item">
          <h3>Warning Detected</h3>
          <p>
            {warningMachines.length} machine(s) may require maintenance.
          </p>
        </div>
      )}

      {criticalMachines.length === 0 &&
        warningMachines.length === 0 && (
          <p>All machines are operating normally.</p>
        )}
    </div>
  )
}

export default AIInsights