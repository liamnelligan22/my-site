import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png'
import markerIcon from 'leaflet/dist/images/marker-icon.png'
import markerShadow from 'leaflet/dist/images/marker-shadow.png'

// Fix default marker icons broken by Vite's asset handling
delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({
  iconUrl: markerIcon,
  iconRetinaUrl: markerIcon2x,
  shadowUrl: markerShadow,
})

const pins = [
  { position: [42.3736, -71.1097], label: 'Cambridge, MA' },
  { position: [41.8336, -87.8670], label: 'La Grange Park, IL' },
]

export default function Map() {
  return (
    <MapContainer
      center={[42.0, -79.5]}
      zoom={5}
      scrollWheelZoom={false}
      className="h-80 w-full rounded-xl"
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {pins.map(({ position, label }) => (
        <Marker key={label} position={position}>
          <Popup>{label}</Popup>
        </Marker>
      ))}
    </MapContainer>
  )
}
