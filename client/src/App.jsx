import { useEffect, useState } from 'react'
import { io } from 'socket.io-client'
import MapArea from './components/MapArea'
import Glider3D from './components/Glider3D'

const socket = io('http://localhost:3001')

export default function App() {
  const [isConnected, setIsConnected] = useState(false)
  const [telemetry, setTelemetry] = useState({
    lat: 27.58,
    lng: 85.51,
    altitude: 0,
    roll: 0,
    pitch: 0,
    yaw: 0
  })

  useEffect(() => {
    socket.on('connect', () => setIsConnected(true))
    socket.on('disconnect', () => setIsConnected(false))

    socket.on('telemetry', (incomingData) => {
      setTelemetry(incomingData)
    })

    return () => {
      socket.off('connect')
      socket.off('disconnect')
      socket.off('telemetry')
    }
  }, [])

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif', height: '100vh', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', backgroundColor: '#121212', color: '#fff' }}>
      
      {/* Header Bar */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h1 style={{ margin: 0, fontSize: '1.5rem' }}>EKF Glider Control Dashboard</h1>
        
        <div style={{ display: 'flex', gap: '15px', fontSize: '0.9rem', background: '#1e1e1e', padding: '8px 15px', borderRadius: '8px', border: '1px solid #333' }}>
          <span>Alt: <b>{Number(telemetry.altitude).toFixed(1)}m</b></span>
          <span>Lat: <b>{typeof telemetry.lat === 'number' ? telemetry.lat.toFixed(4) : telemetry.lat}</b></span>
          <span>Lng: <b>{typeof telemetry.lng === 'number' ? telemetry.lng.toFixed(4) : telemetry.lng}</b></span>
          <span>Roll: <b>{Number(telemetry.roll).toFixed(1)}°</b></span>
          <span>Pitch: <b>{Number(telemetry.pitch).toFixed(1)}°</b></span>
        </div>

        <div style={{ 
          padding: '8px 16px', 
          backgroundColor: isConnected ? '#1e4620' : '#5c1d24',
          color: isConnected ? '#d4edda' : '#f8d7da',
          borderRadius: '8px',
          fontWeight: 'bold',
          fontSize: '0.9rem'
        }}>
          {isConnected ? '🟢 Live' : '🔴 Offline'}
        </div>
      </div>

      {/* Main Container */}
      <div style={{ position: 'relative', flex: 1, border: '2px solid #333', borderRadius: '10px', overflow: 'hidden' }}>
        
        {/* Full Screen Map */}
        <MapArea telemetry={telemetry} />

        {/* Floating 3D Glider (Overflow Visible over top-right corner) */}
        <div style={{ 
          position: 'absolute', 
          top: '15px', 
          right: '15px', 
          width: '240px', 
          height: '240px', 
          zIndex: 1000, 
          overflow: 'visible',
          pointerEvents: 'auto'
        }}>
          <Glider3D telemetry={telemetry} />
        </div>

      </div>
    </div>
  )
}