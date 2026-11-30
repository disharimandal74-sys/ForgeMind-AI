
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

export default TemperatureIndicator
