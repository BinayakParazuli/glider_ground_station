import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import { useEffect } from 'react'
import L from 'leaflet'

import markerIcon from 'leaflet/dist/images/marker-icon.png'
import markerShadow from 'leaflet/dist/images/marker-shadow.png'

const DefaultIcon = L.icon({
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
  iconAnchor: [12, 41]
})
L.Marker.prototype.options.icon = DefaultIcon

function RecenterMap({ lat, lng }) {
  const map = useMap()
  useEffect(() => {
    if (typeof lat === 'number' && typeof lng === 'number') {
      map.setView([lat, lng])
    }
  }, [lat, lng, map])
  return null
}

export default function MapArea({ telemetry }) {
  const position = [telemetry?.lat || 27.58, telemetry?.lng || 85.51]

  return (
    <MapContainer 
      center={position} 
      zoom={16} 
      style={{ height: '100%', width: '100%' }}
    >
      <TileLayer 
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" 
        attribution='&copy; OpenStreetMap contributors'
      />
      <Marker position={position}>
        <Popup>
          <b>Glider Live Telemetry</b> <br />
          Altitude: {telemetry?.altitude || 0}m <br />
          Lat: {telemetry?.lat}, Lng: {telemetry?.lng}
        </Popup>
      </Marker>
      <RecenterMap lat={telemetry?.lat} lng={telemetry?.lng} />
    </MapContainer>
  )
}