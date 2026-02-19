import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

const propertyTypes = ['apartment', 'house', 'villa', 'penthouse', 'plot', 'commercial', 'office', 'warehouse', 'farmhouse', 'studio', 'duplex', 'townhouse'];
const listingTypes = ['buy', 'rent', 'project'];
const categories = ['residential', 'commercial', 'plots', 'projects', 'luxury', 'farmhouse', 'industrial'];

const listingTypeLabels: Record<string, string> = {
  buy: 'For Sale',
  rent: 'For Rent',
  project: 'Project (Pre-booking)',
};

interface BasicInfoSectionProps {
  formData: {
    title: string;
    description: string;
    price: string;
    priceType: 'sale' | 'rent';
    listingType: 'buy' | 'rent' | 'project';
    type: string;
    category: string;
  };
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => void;
  onListingTypeChange: (value: 'buy' | 'rent' | 'project') => void;
  onSelectChange?: (name: string, value: string) => void;
}

export default function BasicInfoSection({ formData, onChange, onListingTypeChange, onSelectChange }: BasicInfoSectionProps) {
  const handleSelectChange = (name: string, value: string) => {
    if (onSelectChange) {
      onSelectChange(name, value);
    } else {
      const syntheticEvent = {
        target: { name, value },
      } as React.ChangeEvent<HTMLSelectElement>;
      onChange(syntheticEvent);
    }
  };

  return (
    <div className="glass-card p-6 rounded-xl space-y-4">
      <h2 className="font-semibold text-foreground">Basic Information</h2>
      
      <div className="space-y-2">
        <Label htmlFor="title">Property Title *</Label>
        <Input
          id="title"
          name="title"
          value={formData.title}
          onChange={onChange}
          placeholder="Luxury Penthouse with Ocean View"
          required
          className="bg-background/50"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">Description *</Label>
        <Textarea
          id="description"
          name="description"
          value={formData.description}
          onChange={onChange}
          placeholder="Describe your property in detail... Include key selling points, neighborhood highlights, and unique features."
          rows={5}
          required
          className="bg-background/50"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="space-y-2">
          <Label htmlFor="price">Price *</Label>
          <Input
            id="price"
            name="price"
            type="number"
            value={formData.price}
            onChange={onChange}
            placeholder="1000000"
            required
            className="bg-background/50"
          />
        </div>
        <div className="space-y-2">
          <Label>Listing Type *</Label>
          <Select value={formData.listingType} onValueChange={(val) => onListingTypeChange(val as 'buy' | 'rent' | 'project')}>
            <SelectTrigger className="bg-background">
              <SelectValue placeholder="Select listing type" />
            </SelectTrigger>
            <SelectContent>
              {listingTypes.map(type => (
                <SelectItem key={type} value={type}>
                  {listingTypeLabels[type] || type}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label>Property Type *</Label>
          <Select value={formData.type} onValueChange={(val) => handleSelectChange('type', val)}>
            <SelectTrigger className="bg-background">
              <SelectValue placeholder="Select type" />
            </SelectTrigger>
            <SelectContent>
              {propertyTypes.map(type => (
                <SelectItem key={type} value={type}>
                  {type.charAt(0).toUpperCase() + type.slice(1)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label>Category *</Label>
          <Select value={formData.category} onValueChange={(val) => handleSelectChange('category', val)}>
            <SelectTrigger className="bg-background">
              <SelectValue placeholder="Select category" />
            </SelectTrigger>
            <SelectContent>
              {categories.map(cat => (
                <SelectItem key={cat} value={cat}>
                  {cat.charAt(0).toUpperCase() + cat.slice(1)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  );
}
