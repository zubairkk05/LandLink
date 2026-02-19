import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Home, Building2, TreePine, Warehouse } from 'lucide-react';

interface PropertyDetailsSectionProps {
  formData: {
    bedrooms: string;
    bathrooms: string;
    area: string;
    carpetArea: string;
    floorNumber: string;
    totalFloors: string;
    propertyAge: string;
    facing: string;
    furnishing: string;
    parking: string;
    balconies: string;
    // Plot-specific
    plotLength?: string;
    plotWidth?: string;
    plotType?: string;
    boundaryWall?: boolean;
    cornerPlot?: boolean;
    roadWidth?: string;
    // Commercial-specific
    washroomCount?: string;
    pantry?: boolean;
    centralAC?: boolean;
    oxygenDuct?: boolean;
  };
  propertyType: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => void;
  onSelectChange?: (name: string, value: string) => void;
  onCheckboxChange?: (field: string, value: boolean) => void;
}

const facingOptions = ['North', 'South', 'East', 'West', 'North-East', 'North-West', 'South-East', 'South-West'];
const furnishingOptions = ['Unfurnished', 'Semi-Furnished', 'Fully Furnished'];
const propertyAgeOptions = ['Under Construction', 'Less than 1 year', '1-3 years', '3-5 years', '5-10 years', '10+ years'];
const parkingOptions = ['None', '1 Covered', '2 Covered', '1 Open', '2 Open', '1 Covered + 1 Open', '2 Covered + 1 Open'];
const plotTypeOptions = ['Residential', 'Commercial', 'Agricultural', 'Industrial', 'Mixed Use'];

// Types that show bedrooms/bathrooms
const residentialTypes = ['apartment', 'house', 'villa', 'penthouse', 'farmhouse', 'studio', 'duplex', 'townhouse'];
// Types that show floor info
const floorTypes = ['apartment', 'penthouse', 'office', 'commercial', 'studio', 'duplex'];
// Types that show furnishing
const furnishingTypes = ['apartment', 'house', 'villa', 'penthouse', 'office', 'commercial', 'studio', 'duplex', 'townhouse', 'farmhouse'];

function getTypeIcon(type: string) {
  if (type === 'plot') return <TreePine className="w-5 h-5 text-gold" />;
  if (['commercial', 'office', 'warehouse'].includes(type)) return <Building2 className="w-5 h-5 text-gold" />;
  if (type === 'warehouse') return <Warehouse className="w-5 h-5 text-gold" />;
  return <Home className="w-5 h-5 text-gold" />;
}

function getTypeLabel(type: string) {
  if (type === 'plot') return 'Plot Details';
  if (['commercial', 'office'].includes(type)) return 'Commercial Details';
  if (type === 'warehouse') return 'Warehouse Details';
  return 'Property Details';
}

export default function PropertyDetailsSection({ formData, propertyType, onChange, onSelectChange, onCheckboxChange }: PropertyDetailsSectionProps) {
  const isPlot = propertyType === 'plot';
  const isCommercial = ['commercial', 'office', 'warehouse'].includes(propertyType);
  const showBedrooms = residentialTypes.includes(propertyType);
  const showFloors = floorTypes.includes(propertyType);
  const showFurnishing = furnishingTypes.includes(propertyType);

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
      <h2 className="font-semibold text-foreground flex items-center gap-2">
        {getTypeIcon(propertyType)}
        {getTypeLabel(propertyType)}
      </h2>

      {/* Plot-Specific Fields */}
      {isPlot && (
        <>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="space-y-2">
              <Label htmlFor="area">Plot Area (sq ft) *</Label>
              <Input
                id="area"
                name="area"
                type="number"
                min="0"
                value={formData.area}
                onChange={onChange}
                placeholder="2400"
                required
                className="bg-background/50"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="plotLength">Length (ft)</Label>
              <Input
                id="plotLength"
                name="plotLength"
                type="number"
                min="0"
                value={formData.plotLength || ''}
                onChange={onChange}
                placeholder="60"
                className="bg-background/50"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="plotWidth">Width (ft)</Label>
              <Input
                id="plotWidth"
                name="plotWidth"
                type="number"
                min="0"
                value={formData.plotWidth || ''}
                onChange={onChange}
                placeholder="40"
                className="bg-background/50"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="roadWidth">Road Width (ft)</Label>
              <Input
                id="roadWidth"
                name="roadWidth"
                type="number"
                min="0"
                value={formData.roadWidth || ''}
                onChange={onChange}
                placeholder="30"
                className="bg-background/50"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label>Plot Type</Label>
              <Select value={formData.plotType || ''} onValueChange={(val) => handleSelectChange('plotType', val)}>
                <SelectTrigger className="bg-background">
                  <SelectValue placeholder="Select plot type" />
                </SelectTrigger>
                <SelectContent>
                  {plotTypeOptions.map(opt => (
                    <SelectItem key={opt} value={opt}>{opt}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Facing Direction</Label>
              <Select value={formData.facing || ''} onValueChange={(val) => handleSelectChange('facing', val)}>
                <SelectTrigger className="bg-background">
                  <SelectValue placeholder="Select facing" />
                </SelectTrigger>
                <SelectContent>
                  {facingOptions.map(dir => (
                    <SelectItem key={dir} value={dir}>{dir}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Property Age</Label>
              <Select value={formData.propertyAge || ''} onValueChange={(val) => handleSelectChange('propertyAge', val)}>
                <SelectTrigger className="bg-background">
                  <SelectValue placeholder="Select age" />
                </SelectTrigger>
                <SelectContent>
                  {propertyAgeOptions.map(age => (
                    <SelectItem key={age} value={age}>{age}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="flex flex-wrap gap-6 pt-2">
            <div className="flex items-center space-x-2">
              <Checkbox
                id="boundaryWall"
                checked={formData.boundaryWall || false}
                onCheckedChange={(checked) => onCheckboxChange?.('boundaryWall', checked as boolean)}
              />
              <Label htmlFor="boundaryWall" className="text-sm cursor-pointer">Boundary Wall</Label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox
                id="cornerPlot"
                checked={formData.cornerPlot || false}
                onCheckedChange={(checked) => onCheckboxChange?.('cornerPlot', checked as boolean)}
              />
              <Label htmlFor="cornerPlot" className="text-sm cursor-pointer">Corner Plot</Label>
            </div>
          </div>
        </>
      )}

      {/* Non-Plot Fields */}
      {!isPlot && (
        <>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {showBedrooms && (
              <>
                <div className="space-y-2">
                  <Label htmlFor="bedrooms">Bedrooms *</Label>
                  <Input
                    id="bedrooms"
                    name="bedrooms"
                    type="number"
                    min="0"
                    value={formData.bedrooms}
                    onChange={onChange}
                    placeholder="3"
                    required
                    className="bg-background/50"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="bathrooms">Bathrooms *</Label>
                  <Input
                    id="bathrooms"
                    name="bathrooms"
                    type="number"
                    min="0"
                    value={formData.bathrooms}
                    onChange={onChange}
                    placeholder="2"
                    required
                    className="bg-background/50"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="balconies">Balconies</Label>
                  <Input
                    id="balconies"
                    name="balconies"
                    type="number"
                    min="0"
                    value={formData.balconies}
                    onChange={onChange}
                    placeholder="2"
                    className="bg-background/50"
                  />
                </div>
              </>
            )}

            {isCommercial && (
              <div className="space-y-2">
                <Label htmlFor="washroomCount">Washrooms</Label>
                <Input
                  id="washroomCount"
                  name="washroomCount"
                  type="number"
                  min="0"
                  value={formData.washroomCount || ''}
                  onChange={onChange}
                  placeholder="2"
                  className="bg-background/50"
                />
              </div>
            )}

            <div className="space-y-2">
              <Label htmlFor="area">
                {isCommercial ? 'Built-up Area (sq ft) *' : 'Super Built-up Area (sq ft) *'}
              </Label>
              <Input
                id="area"
                name="area"
                type="number"
                min="0"
                value={formData.area}
                onChange={onChange}
                placeholder="1500"
                required
                className="bg-background/50"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="carpetArea">Carpet Area (sq ft)</Label>
              <Input
                id="carpetArea"
                name="carpetArea"
                type="number"
                min="0"
                value={formData.carpetArea}
                onChange={onChange}
                placeholder="1200"
                className="bg-background/50"
              />
            </div>

            {showFloors && (
              <>
                <div className="space-y-2">
                  <Label htmlFor="floorNumber">Floor Number</Label>
                  <Input
                    id="floorNumber"
                    name="floorNumber"
                    type="number"
                    min="0"
                    value={formData.floorNumber}
                    onChange={onChange}
                    placeholder="5"
                    className="bg-background/50"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="totalFloors">Total Floors</Label>
                  <Input
                    id="totalFloors"
                    name="totalFloors"
                    type="number"
                    min="0"
                    value={formData.totalFloors}
                    onChange={onChange}
                    placeholder="20"
                    className="bg-background/50"
                  />
                </div>
              </>
            )}

            <div className="space-y-2">
              <Label>Property Age</Label>
              <Select value={formData.propertyAge || ''} onValueChange={(val) => handleSelectChange('propertyAge', val)}>
                <SelectTrigger className="bg-background">
                  <SelectValue placeholder="Select Age" />
                </SelectTrigger>
                <SelectContent>
                  {propertyAgeOptions.map(age => (
                    <SelectItem key={age} value={age}>{age}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label>Facing Direction</Label>
              <Select value={formData.facing || ''} onValueChange={(val) => handleSelectChange('facing', val)}>
                <SelectTrigger className="bg-background">
                  <SelectValue placeholder="Select Facing" />
                </SelectTrigger>
                <SelectContent>
                  {facingOptions.map(dir => (
                    <SelectItem key={dir} value={dir}>{dir}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {showFurnishing && (
              <div className="space-y-2">
                <Label>Furnishing Status</Label>
                <Select value={formData.furnishing || ''} onValueChange={(val) => handleSelectChange('furnishing', val)}>
                  <SelectTrigger className="bg-background">
                    <SelectValue placeholder="Select Status" />
                  </SelectTrigger>
                  <SelectContent>
                    {furnishingOptions.map(opt => (
                      <SelectItem key={opt} value={opt}>{opt}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            )}

            <div className="space-y-2">
              <Label>Parking</Label>
              <Select value={formData.parking || ''} onValueChange={(val) => handleSelectChange('parking', val)}>
                <SelectTrigger className="bg-background">
                  <SelectValue placeholder="Select Parking" />
                </SelectTrigger>
                <SelectContent>
                  {parkingOptions.map(opt => (
                    <SelectItem key={opt} value={opt}>{opt}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Commercial-Specific Checkboxes */}
          {isCommercial && (
            <div className="flex flex-wrap gap-6 pt-2">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="pantry"
                  checked={formData.pantry || false}
                  onCheckedChange={(checked) => onCheckboxChange?.('pantry', checked as boolean)}
                />
                <Label htmlFor="pantry" className="text-sm cursor-pointer">Pantry / Cafeteria</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="centralAC"
                  checked={formData.centralAC || false}
                  onCheckedChange={(checked) => onCheckboxChange?.('centralAC', checked as boolean)}
                />
                <Label htmlFor="centralAC" className="text-sm cursor-pointer">Central AC</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="oxygenDuct"
                  checked={formData.oxygenDuct || false}
                  onCheckedChange={(checked) => onCheckboxChange?.('oxygenDuct', checked as boolean)}
                />
                <Label htmlFor="oxygenDuct" className="text-sm cursor-pointer">Oxygen Duct</Label>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
