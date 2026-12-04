import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

const avatarIcon = L.divIcon({
  className: "map-avatar",
  html: '<span class="map-avatar-pulse"></span><img src="/HarshAvatar.webp" alt="" width="48" height="48" />',
  iconSize: [48, 48],
  iconAnchor: [24, 24],
  popupAnchor: [0, -26],
});

const isTouch = typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches;

/** Leaflet map (lazy-loaded chunk). Dragging is disabled on touch so it never traps page scroll. */
export default function LocationMap({ center, zoom }) {
  return (
    <MapContainer
      center={center}
      zoom={zoom}
      scrollWheelZoom={false}
      dragging={!isTouch}
      touchZoom={!isTouch}
      zoomControl={!isTouch}
      attributionControl
      className="leaflet-host"
    >
      <TileLayer
        attribution='&copy; <a href="https://osm.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <Marker position={center} icon={avatarIcon}>
        <Popup>I am here! 📍</Popup>
      </Marker>
    </MapContainer>
  );
}
