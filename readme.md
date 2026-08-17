cat << 'EOF' > README.md
# Glider Control & Telemetry System

A central avionics and ground control integration project for an autonomous long-endurance glider, featuring real-time ESP32 telemetry streaming, Raspberry Pi edge-AI human detection, and a web-based dashboard.

---

## System Architecture

[ESP32 Telemetry & Sensors] ──► (Wi-Fi/HTTP) ──► [Node.js Ground Server] ◄── [Raspberry Pi Edge-AI]
                                                            │
                                                            ▼
                                                [Web Browser Dashboard UI]

---

## Core Features

- **Long-Endurance Flight Aerodynamics:** Fixed-wing glider structure designed for extended coverage compared to standard multirotors.
- **Real-Time Telemetry Pipeline:** ESP32 streaming live Roll, Pitch, Yaw, and spatial coordinates.
- **Edge-AI Computer Vision:** Localized human detection using a Raspberry Pi and Hailo AI accelerator chip with zero internet dependency.
- **Custom Ground Control Station:** Interactive web dashboard for tracking flight status and AI detection alerts in real time.

---

## Tech Stack

- **Hardware:** ESP32, Raspberry Pi 4/5, Hailo AI Acceleration Module, IMU/GPS modules
- **Backend:** Node.js, Express, WebSockets/REST APIs
- **Frontend:** HTML5, CSS3, JavaScript
- **AI/Vision:** Python, OpenCV, HailoRT

---

## Directory Structure

```text
glider_control/
├── esp32_firmware/         # ESP32 sensor acquisition & telemetry code
├── raspberry_pi_edge_ai/   # Hailo AI camera human detection scripts
├── ground_station/         # Node.js backend server and client UI
└── README.md               # Project documentation

Getting Started
1. Set Up the Ground Station Server
Bash
cd ground_station
npm install
npm start


License
Proprietary and confidential. All rights reserved.