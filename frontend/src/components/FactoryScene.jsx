
function FactoryScene({ machines, onSelectMachine }) {
  const markerPositions = [
    { id: 'M-01', left: '20%', top: '36%' },
    { id: 'M-02', left: '48%', top: '18%' },
    { id: 'M-03', left: '76%', top: '37%' },
    { id: 'M-04', left: '55%', top: '72%' }
  ]

  return (
    <section className="factory-section">
      <div className="factory-heading">
        <div>
          <h2>3D Factory Overview</h2>
          <p>Click a machine to view its live details</p>
        </div>
        <span className="factory-online">● Factory Online</span>
      </div>

      <div className="factory-scene">
        <div className="factory-grid"></div>

<div className="factory-plant">
  <div className="factory-building building-one">
    <div className="building-roof"></div>
    <div className="building-windows"></div>
  </div>

  <div className="factory-building building-two">
    <div className="building-roof"></div>
    <div className="building-windows"></div>
  </div>

  <div className="factory-building building-three">
    <div className="building-roof"></div>
    <div className="building-windows"></div>
  </div>

  <div className="factory-tank tank-one"></div>
  <div className="factory-tank tank-two"></div>

  <div className="factory-conveyor"></div>
</div>


        {markerPositions.map((position) => {
          const machine = machines.find(
            (item) => item.id === position.id
          )

          if (!machine) return null

          return (
            <button
              key={machine.id}
              className={`factory-marker ${machine.status.toLowerCase()}`}
              style={{
                left: position.left,
                top: position.top
              }}
              onClick={() => onSelectMachine(machine)}
            >
              <span className="marker-dot"></span>

              <span className="marker-info">
                <strong>{machine.id}</strong>
                <small>{machine.name}</small>
                <small>{machine.status}</small>
              </span>
            </button>
          )
        })}

        <div className="factory-caption">
          SMART INDUSTRIAL FACILITY
        </div>
      </div>
    </section>
  )
}

export default FactoryScene
