import StatusBadge from './StatusBadge'

function AlertPanel({ alerts, onAcknowledge }) {
  const activeAlerts = alerts.filter(
    (alert) => !alert.acknowledged && !alert.resolved
  )

  const alertHistory = alerts.filter(
    (alert) => alert.acknowledged || alert.resolved
  )

  return (
    <div className="alert-panel">
      <h2>Alert Management</h2>

      <div className="alert-tabs">
        <div>
          <h3>Active Alerts ({activeAlerts.length})</h3>

          {activeAlerts.length === 0 && <p>No active alerts.</p>}

          {activeAlerts.map((alert) => (
            <div className="alert-item" key={alert.id}>
              <div>
                <h4>{alert.machineName}</h4>
                <p>{alert.message}</p>
                <StatusBadge status={alert.status} />
              </div>

              <button onClick={() => onAcknowledge(alert.id)}>
                Acknowledge
              </button>
            </div>
          ))}
        </div>

        <div>
          <h3>Alert History ({alertHistory.length})</h3>

          {alertHistory.length === 0 && <p>No alert history yet.</p>}

          {alertHistory.map((alert) => (
            <div className="alert-item" key={alert.id}>
              <div>
                <h4>{alert.machineName}</h4>
                <p>{alert.message}</p>
                <span>
                  {alert.resolved ? 'Resolved' : 'Acknowledged'}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default AlertPanel