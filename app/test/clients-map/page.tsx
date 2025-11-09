"use client"

import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet"
import "leaflet/dist/leaflet.css"
import L from "leaflet"

const clients = [
  { id: 1, name: "Alice Johnson", city: "New York", latitude: 40.7128, longitude: -74.006 },
  { id: 2, name: "Bob Smith", city: "Los Angeles", latitude: 34.0522, longitude: -118.2437 },
  { id: 3, name: "Charlie Brown", city: "Chicago", latitude: 41.8781, longitude: -87.6298 },
]

// Fix default marker issue in Leaflet + Next.js
const icon = L.icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
})

export default function ClientsMapPage() {
  return (
    <div className="h-screen w-full">
      <MapContainer
        center={[39.5, -98.35]} // center of USA
        zoom={4}
        className="h-full w-full z-0"
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution="&copy; OpenStreetMap contributors"
        />
        {clients.map((c) => (
          <Marker key={c.id} position={[c.latitude, c.longitude]} icon={icon}>
            <Popup>
              <b>{c.name}</b>
              <br />
              {c.city}
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  )
}
