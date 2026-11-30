
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts'

function Charts({ readingHistory = [] }) {
  return (
    <div className="machine-charts">

      {/* Temperature Graph */}
      <div className="chart-card">
        <h3>Temperature History (°C)</h3>

        <ResponsiveContainer width="100%" height={280}>
          <LineChart data={readingHistory}>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
            <XAxis dataKey="time" stroke="#94a3b8" />
            <YAxis stroke="#94a3b8" />
            <Tooltip />
            <Line
              type="monotone"
              dataKey="temperature"
              stroke="#42e6b5"
              strokeWidth={3}
              dot={false}
              isAnimationActive={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Vibration Graph */}
      <div className="chart-card">
        <h3>Vibration History (mm/s)</h3>

        <ResponsiveContainer width="100%" height={280}>
          <LineChart data={readingHistory}>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
            <XAxis dataKey="time" stroke="#94a3b8" />
            <YAxis stroke="#94a3b8" />
            <Tooltip />
            <Line
              type="monotone"
              dataKey="vibration"
              stroke="#38bdf8"
              strokeWidth={3}
              dot={false}
              isAnimationActive={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {readingHistory.length < 2 && (
        <p className="chart-message">
          Collecting sensor readings... Graph will develop as new readings arrive.
        </p>
      )}

    </div>
  )
}

export default Charts
