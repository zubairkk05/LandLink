import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { MapPin } from 'lucide-react';

interface LocationSectionProps {
  formData: {
    address: string;
    city: string;
    state: string;
    country: string;
    pincode: string;
    landmark: string;
    locality: string;
  };
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => void;
}

export default function LocationSection({ formData, onChange }: LocationSectionProps) {
  return (
    <div className="glass-card p-6 rounded-xl space-y-4">
      <h2 className="font-semibold text-foreground flex items-center gap-2">
        <MapPin className="w-5 h-5 text-gold" />
        Location Details
      </h2>
      
      <div className="space-y-2">
        <Label htmlFor="address">Complete Address *</Label>
        <Textarea
          id="address"
          name="address"
          value={formData.address}
          onChange={onChange}
          placeholder="Enter full address including building name, street, etc."
          rows={2}
          required
          className="bg-background/50"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="locality">Locality / Society</Label>
          <Input
            id="locality"
            name="locality"
            value={formData.locality}
            onChange={onChange}
            placeholder="Green Valley Society"
            className="bg-background/50"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="landmark">Landmark</Label>
          <Input
            id="landmark"
            name="landmark"
            value={formData.landmark}
            onChange={onChange}
            placeholder="Near Central Mall"
            className="bg-background/50"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="space-y-2">
          <Label htmlFor="city">City *</Label>
          <Input
            id="city"
            name="city"
            value={formData.city}
            onChange={onChange}
            placeholder="New York"
            required
            className="bg-background/50"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="state">State</Label>
          <Input
            id="state"
            name="state"
            value={formData.state}
            onChange={onChange}
            placeholder="New York"
            className="bg-background/50"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="country">Country *</Label>
          <Input
            id="country"
            name="country"
            value={formData.country}
            onChange={onChange}
            placeholder="USA"
            required
            className="bg-background/50"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="pincode">Postal/Zip Code</Label>
          <Input
            id="pincode"
            name="pincode"
            value={formData.pincode}
            onChange={onChange}
            placeholder="10001"
            className="bg-background/50"
          />
        </div>
      </div>

      <div className="p-4 bg-muted/30 rounded-lg">
        <p className="text-sm text-muted-foreground flex items-center gap-2">
          <MapPin className="w-4 h-4" />
          Location will be automatically mapped. You can adjust the pin after listing.
        </p>
      </div>
    </div>
  );
}
