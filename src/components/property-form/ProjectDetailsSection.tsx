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

interface ProjectDetailsSectionProps {
  formData: {
    projectName: string;
    builder: string;
    completionDate: string;
    totalUnits: string;
    availableUnits: string;
    reraNumber: string;
    projectPhase: string;
    projectDescription: string;
  };
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => void;
  onSelectChange?: (name: string, value: string) => void;
}

const projectPhases = ['Pre-Launch', 'New Launch', 'Under Construction', 'Ready to Move', 'Completed'];

export default function ProjectDetailsSection({ formData, onChange, onSelectChange }: ProjectDetailsSectionProps) {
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
    <div className="glass-card p-6 rounded-xl space-y-4 border-2 border-purple-500/20">
      <h2 className="font-semibold text-foreground flex items-center gap-2">
        <span className="px-2 py-0.5 rounded-full text-xs bg-purple-500 text-white">Project</span>
        Builder & Project Details
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="projectName">Project Name *</Label>
          <Input
            id="projectName"
            name="projectName"
            value={formData.projectName}
            onChange={onChange}
            placeholder="Skyline Residences"
            required
            className="bg-background/50"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="builder">Builder / Developer *</Label>
          <Input
            id="builder"
            name="builder"
            value={formData.builder}
            onChange={onChange}
            placeholder="Premium Developers Ltd"
            required
            className="bg-background/50"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="completionDate">Expected Completion</Label>
          <Input
            id="completionDate"
            name="completionDate"
            type="date"
            value={formData.completionDate}
            onChange={onChange}
            className="bg-background/50"
          />
        </div>
        <div className="space-y-2">
          <Label>Project Phase</Label>
          <Select value={formData.projectPhase || ''} onValueChange={(val) => handleSelectChange('projectPhase', val)}>
            <SelectTrigger className="bg-background">
              <SelectValue placeholder="Select Phase" />
            </SelectTrigger>
            <SelectContent>
              {projectPhases.map(phase => (
                <SelectItem key={phase} value={phase}>{phase}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="totalUnits">Total Units</Label>
          <Input
            id="totalUnits"
            name="totalUnits"
            type="number"
            value={formData.totalUnits}
            onChange={onChange}
            placeholder="500"
            className="bg-background/50"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="availableUnits">Available Units</Label>
          <Input
            id="availableUnits"
            name="availableUnits"
            type="number"
            value={formData.availableUnits}
            onChange={onChange}
            placeholder="120"
            className="bg-background/50"
          />
        </div>
        <div className="space-y-2 md:col-span-2">
          <Label htmlFor="reraNumber">RERA Registration Number</Label>
          <Input
            id="reraNumber"
            name="reraNumber"
            value={formData.reraNumber}
            onChange={onChange}
            placeholder="RERA/PRJ/2024/XXXXX"
            className="bg-background/50"
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="projectDescription">Project Highlights</Label>
        <Textarea
          id="projectDescription"
          name="projectDescription"
          value={formData.projectDescription}
          onChange={onChange}
          placeholder="Describe project amenities, connectivity, and unique selling points..."
          rows={3}
          className="bg-background/50"
        />
      </div>

      <p className="text-xs text-muted-foreground">
        Projects are displayed in a special section and allow users to pre-book units.
      </p>
    </div>
  );
}
