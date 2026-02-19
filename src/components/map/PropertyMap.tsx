import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import { Icon, LatLngBoundsExpression } from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Link } from 'react-router-dom';
import { useEffect } from 'react';
import { cn } from '@/lib/utils';

interface MapMarker {
  id: string;
  lat: number;
  lng: number;
  title: string;
  price: string;
  image?: string;
}

export interface PropertyMapProps {
  markers: MapMarker[];
  center?: [number, number];
  zoom?: number;
  onMarkerClick?: (id: string) => void;
  selectedMarkerId?: string | null;
}

const customIcon = new Icon({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
});

const selectedIcon = new Icon({
  iconUrl: 'data:image/svg+xml;base64,' + btoa(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 36" width="32" height="48">
      <path fill="#D4AF37" d="M12 0C5.4 0 0 5.4 0 12c0 9 12 24 12 24s12-15 12-24c0-6.6-5.4-12-12-12z"/>
      <circle fill="white" cx="12" cy="12" r="6"/>
    </svg>
  `),
  iconSize: [32, 48],
  iconAnchor: [16, 48],
  popupAnchor: [0, -48],
});

function MapUpdater({ markers, selectedMarkerId }: { markers: MapMarker[]; selectedMarkerId?: string | null }) {
  const map = useMap();

  useEffect(() => {
    if (markers.length > 0) {
      const bounds: LatLngBoundsExpression = markers.map(m => [m.lat, m.lng] as [number, number]);
      map.fitBounds(bounds, { padding: [50, 50], maxZoom: 10 });
    }
  }, [markers, map]);

  useEffect(() => {
    if (selectedMarkerId) {
      const marker = markers.find(m => m.id === selectedMarkerId);
      if (marker) {
        map.flyTo([marker.lat, marker.lng], 12, { duration: 0.5 });
      }
    }
  }, [selectedMarkerId, markers, map]);

  return null;
}

export default function PropertyMap({ 
  markers, 
  center = [40.7128, -74.0060], 
  zoom = 3,
  onMarkerClick,
  selectedMarkerId 
}: PropertyMapProps) {
  return (
    <MapContainer 
      center={center} 
      zoom={zoom} 
      className="h-full w-full rounded-xl" 
      style={{ minHeight: '400px' }}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <MapUpdater markers={markers} selectedMarkerId={selectedMarkerId} />
      {markers.map((marker) => (
        <Marker 
          key={marker.id} 
          position={[marker.lat, marker.lng]} 
          icon={selectedMarkerId === marker.id ? selectedIcon : customIcon}
          eventHandlers={{
            click: () => onMarkerClick?.(marker.id),
          }}
        >
          <Popup>
            <div className="w-48">
              {marker.image && (
                <img src={marker.image} alt={marker.title} className="w-full h-24 object-cover rounded mb-2" />
              )}
              <h3 className="font-semibold text-sm">{marker.title}</h3>
              <p className="text-sm font-bold text-emerald-600 mt-1">{marker.price}</p>
              <Link 
                to={`/property/${marker.id}`} 
                className="inline-block mt-2 text-xs text-blue-600 hover:underline"
              >
                View Details →
              </Link>
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
