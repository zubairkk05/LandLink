import { Check } from 'lucide-react';

const amenityCategories = {
  'Basic Amenities': [
    'Power Backup',
    'Lift/Elevator',
    'Security',
    '24x7 Water Supply',
    'Piped Gas',
    'Intercom',
    'Maintenance Staff',
    'Visitor Parking'
  ],
  'Sports & Recreation': [
    'Swimming Pool',
    'Gym/Fitness Center',
    'Tennis Court',
    'Badminton Court',
    'Squash Court',
    'Basketball Court',
    'Indoor Games',
    'Jogging Track',
    'Yoga/Meditation Area'
  ],
  'Convenience': [
    'Clubhouse',
    'Community Hall',
    'Shopping Center',
    'ATM',
    'Grocery Store',
    'Pharmacy',
    'Salon',
    'Restaurant/Cafeteria'
  ],
  'Safety & Security': [
    'CCTV Surveillance',
    'Gated Community',
    'Fire Safety System',
    'Video Door Phone',
    'Security Cabin',
    'Earthquake Resistant'
  ],
  'Environment & Sustainability': [
    'Rain Water Harvesting',
    'Solar Panels',
    'EV Charging',
    'Waste Management',
    'Organic Garden',
    'Green Building Certified'
  ],
  'Leisure & Lifestyle': [
    'Garden/Park',
    'Children\'s Play Area',
    'Amphitheatre',
    'Pet Area',
    'BBQ Area',
    'Party Lawn',
    'Library',
    'Mini Theatre'
  ]
};

interface AmenitiesSectionProps {
  selectedAmenities: string[];
  onToggle: (amenity: string) => void;
}

export default function AmenitiesSection({ selectedAmenities, onToggle }: AmenitiesSectionProps) {
  return (
    <div className="glass-card p-6 rounded-xl space-y-6">
      <h2 className="font-semibold text-foreground">Amenities & Features</h2>
      
      {Object.entries(amenityCategories).map(([category, amenities]) => (
        <div key={category} className="space-y-3">
          <h3 className="text-sm font-medium text-muted-foreground">{category}</h3>
          <div className="flex flex-wrap gap-2">
            {amenities.map(amenity => (
              <button
                key={amenity}
                type="button"
                onClick={() => onToggle(amenity)}
                className={`px-3 py-1.5 rounded-full text-sm transition-all flex items-center gap-1.5 ${
                  selectedAmenities.includes(amenity)
                    ? 'bg-gold text-background'
                    : 'bg-muted text-muted-foreground hover:bg-muted/80'
                }`}
              >
                {selectedAmenities.includes(amenity) && <Check className="w-3.5 h-3.5" />}
                {amenity}
              </button>
            ))}
          </div>
        </div>
      ))}

      <p className="text-xs text-muted-foreground">
        Select all amenities available at the property. This helps buyers find properties matching their needs.
      </p>
    </div>
  );
}
