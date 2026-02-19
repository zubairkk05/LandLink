import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Settings, Calendar, DollarSign } from 'lucide-react';

interface AdditionalInfoSectionProps {
  formData: {
    availableFrom: string;
    maintenanceCharges: string;
    securityDeposit: string;
    priceNegotiable: boolean;
    possessionStatus: string;
    ownershipType: string;
    transactionType: string;
    additionalRooms: string[];
    highlights: string;
  };
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => void;
  onCheckboxChange: (field: string, value: boolean) => void;
  onAdditionalRoomsChange: (rooms: string[]) => void;
  onSelectChange?: (name: string, value: string) => void;
  listingType: 'buy' | 'rent' | 'project';
  propertyType?: string;
}

const possessionOptions = ['Ready to Move', 'Under Construction', 'Within 1 Month', 'Within 3 Months', 'Within 6 Months', 'Within 1 Year'];
const ownershipOptions = ['Freehold', 'Leasehold', 'Co-operative Society', 'Power of Attorney'];
const transactionTypes = ['New Property', 'Resale'];
const additionalRoomOptions = ['Study Room', 'Servant Room', 'Pooja Room', 'Store Room', 'Extra Bathroom'];

export default function AdditionalInfoSection({
  formData,
  onChange,
  onCheckboxChange,
  onAdditionalRoomsChange,
  onSelectChange,
  listingType,
  propertyType = 'apartment'
}: AdditionalInfoSectionProps) {
  const isPlot = propertyType === 'plot';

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

  const toggleRoom = (room: string) => {
    if (formData.additionalRooms.includes(room)) {
      onAdditionalRoomsChange(formData.additionalRooms.filter(r => r !== room));
    } else {
      onAdditionalRoomsChange([...formData.additionalRooms, room]);
    }
  };

  return (
    <div className="glass-card p-6 rounded-xl space-y-6">
      <h2 className="font-semibold text-foreground flex items-center gap-2">
        <Settings className="w-5 h-5 text-gold" />
        Additional Information
      </h2>

      {/* Pricing & Availability */}
      <div className="space-y-4">
        <h3 className="text-sm font-medium text-muted-foreground flex items-center gap-2">
          <DollarSign className="w-4 h-4" />
          Pricing & Availability
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="space-y-2">
            <Label htmlFor="availableFrom" className="flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              Available From
            </Label>
            <Input
              id="availableFrom"
              name="availableFrom"
              type="date"
              value={formData.availableFrom}
              onChange={onChange}
              className="bg-background/50"
            />
          </div>

          {listingType === 'rent' && (
            <div className="space-y-2">
              <Label htmlFor="securityDeposit">Security Deposit</Label>
              <Input
                id="securityDeposit"
                name="securityDeposit"
                type="number"
                value={formData.securityDeposit}
                onChange={onChange}
                placeholder="50000"
                className="bg-background/50"
              />
            </div>
          )}

          {!isPlot && (
            <div className="space-y-2">
              <Label htmlFor="maintenanceCharges">Maintenance (per month)</Label>
              <Input
                id="maintenanceCharges"
                name="maintenanceCharges"
                type="number"
                value={formData.maintenanceCharges}
                onChange={onChange}
                placeholder="5000"
                className="bg-background/50"
              />
            </div>
          )}
        </div>

        <div className="flex items-center space-x-2">
          <Checkbox
            id="priceNegotiable"
            checked={formData.priceNegotiable}
            onCheckedChange={(checked) => onCheckboxChange('priceNegotiable', checked as boolean)}
          />
          <Label htmlFor="priceNegotiable" className="text-sm cursor-pointer">
            Price is negotiable
          </Label>
        </div>
      </div>

      {/* Ownership & Possession */}
      {listingType !== 'rent' && (
        <div className="space-y-4">
          <h3 className="text-sm font-medium text-muted-foreground">Ownership & Possession</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {!isPlot && (
              <div className="space-y-2">
                <Label>Possession Status</Label>
                <Select value={formData.possessionStatus || ''} onValueChange={(val) => handleSelectChange('possessionStatus', val)}>
                  <SelectTrigger className="bg-background">
                    <SelectValue placeholder="Select Status" />
                  </SelectTrigger>
                  <SelectContent>
                    {possessionOptions.map(opt => (
                      <SelectItem key={opt} value={opt}>{opt}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            )}
            <div className="space-y-2">
              <Label>Ownership Type</Label>
              <Select value={formData.ownershipType || ''} onValueChange={(val) => handleSelectChange('ownershipType', val)}>
                <SelectTrigger className="bg-background">
                  <SelectValue placeholder="Select Type" />
                </SelectTrigger>
                <SelectContent>
                  {ownershipOptions.map(opt => (
                    <SelectItem key={opt} value={opt}>{opt}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Transaction Type</Label>
              <Select value={formData.transactionType || ''} onValueChange={(val) => handleSelectChange('transactionType', val)}>
                <SelectTrigger className="bg-background">
                  <SelectValue placeholder="Select Type" />
                </SelectTrigger>
                <SelectContent>
                  {transactionTypes.map(opt => (
                    <SelectItem key={opt} value={opt}>{opt}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      )}

      {/* Additional Rooms - only for non-plot types */}
      {!isPlot && (
        <div className="space-y-3">
          <h3 className="text-sm font-medium text-muted-foreground">Additional Rooms</h3>
          <div className="flex flex-wrap gap-2">
            {additionalRoomOptions.map(room => (
              <button
                key={room}
                type="button"
                onClick={() => toggleRoom(room)}
                className={`px-3 py-1.5 rounded-full text-sm transition-all ${
                  formData.additionalRooms.includes(room)
                    ? 'bg-emerald text-emerald-foreground'
                    : 'bg-muted text-muted-foreground hover:bg-muted/80'
                }`}
              >
                {room}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Property Highlights */}
      <div className="space-y-2">
        <Label htmlFor="highlights">Property Highlights / USP</Label>
        <Textarea
          id="highlights"
          name="highlights"
          value={formData.highlights}
          onChange={onChange}
          placeholder={isPlot
            ? "List unique selling points, nearby development, soil type, legal clearances..."
            : "List unique selling points, special features, or any additional information buyers should know..."
          }
          rows={3}
          className="bg-background/50"
        />
      </div>
    </div>
  );
}
