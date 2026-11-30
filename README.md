# ForgeMind AI 🏭

**Industrial Intelligence & Predictive Maintenance Dashboard**

ForgeMind AI is an industrial machine monitoring system designed to monitor machine health, visualize sensor data, track operational alerts, and lay the foundation for AI-driven predictive maintenance.

The project simulates industrial sensor readings and provides a centralized dashboard for monitoring machine conditions in real time, helping identify abnormal behavior before it leads to potential equipment failure.

---

## 🚀 Project Overview

Industrial machines can experience unexpected failures due to overheating, excessive vibration, and other abnormal operating conditions. Such failures can lead to downtime, reduced productivity, and maintenance costs.

ForgeMind AI aims to address this problem through a centralized industrial monitoring dashboard that tracks machine health indicators, monitors changing sensor readings, and identifies machines that require attention.

---

## ✨ Features

- **Real-Time Machine Monitoring** – Monitor simulated sensor readings with automatic updates.
- **Machine Health Status** – Track machine conditions such as Healthy, Warning, and Critical.
- **Temperature Monitoring** – Visualize machine temperature changes.
- **Vibration Monitoring** – Track vibration readings to identify abnormal machine behavior.
- **Machine Details** – View individual machine information and sensor trends.
- **Alert Management** – Monitor machine alerts and acknowledge notifications.
- **Interactive Dashboard** – View machine statistics and operational information in one place.
- **Database Integration** – Store machine and alert information using MongoDB.

---

## 🖥️ Project Dashboard

The dashboard provides a centralized view of machine health, sensor information, and operational alerts.

> Screenshots of the dashboard and individual machine monitoring pages will be added here.

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React | Frontend UI |
| Vite | Frontend development environment |
| JavaScript | Application logic |
| CSS | Styling and responsive UI |
| Node.js | Backend runtime |
| Express.js | Backend API |
| MongoDB Atlas | Database |
| Git & GitHub | Version control |

---

## 🏗️ Architecture

```text
ForgeMind-AI
│
├── frontend
│   ├── src
│   │   ├── components
│   │   ├── pages
│   │   └── services
│   └── React + Vite
│
├── backend
│   ├── server.js
│   └── Express API
│
└── MongoDB Atlas
```

The frontend communicates with the backend through REST APIs. The backend manages machine data, sensor updates, and database interactions with MongoDB.

---

## 📊 Monitored Parameters

| Parameter | Description |
|---|---|
| Temperature | Tracks machine operating temperature |
| Vibration | Tracks simulated mechanical vibration |
| Machine Status | Indicates machine health condition |
| Alerts | Identifies machines requiring attention |

---

## 🔮 Future Enhancements

- AI-based predictive maintenance
- Machine failure prediction using historical sensor data
- Anomaly detection algorithms
- Remaining Useful Life (RUL) estimation
- Advanced analytics and reporting
- Improved sensor data visualization
- Integration with real IoT sensors

---

## ▶️ Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/disharimandal74-sys/ForgeMind-AI.git
```

### 2. Navigate to the project

```bash
cd ForgeMind-AI
```

### 3. Start the backend

```bash
cd backend
npm install
node server.js
```

### 4. Start the frontend

Open a separate terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL provided by Vite in your browser.

> Database configuration requires the appropriate environment variables to be configured in the backend.

---

## ⚠️ Disclaimer

ForgeMind AI currently uses simulated machine sensor readings for development and demonstration purposes. It is not connected to real industrial equipment and should not be used for actual industrial safety or maintenance decisions.

---

## 👨‍💻 Project Status

<code>Active Development</code>

ForgeMind AI is an evolving project. Features are being developed incrementally, with a focus on building a functional industrial monitoring system and gradually incorporating intelligent predictive maintenance capabilities.

---

**Built as a learning and engineering project exploring industrial monitoring, full-stack development, data visualization, and AI-driven maintenance systems.**

