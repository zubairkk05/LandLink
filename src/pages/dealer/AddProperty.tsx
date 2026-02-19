import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Plus, Save, Eye } from 'lucide-react';
import { Button } from '@/components/ui/button';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import { useAuth } from '@/contexts/AuthContext';
import { getProperties, saveProperties, Property } from '@/data/mockData';
import { useToast } from '@/hooks/use-toast';

import BasicInfoSection from '@/components/property-form/BasicInfoSection';
import ProjectDetailsSection from '@/components/property-form/ProjectDetailsSection';
import PropertyDetailsSection from '@/components/property-form/PropertyDetailsSection';
import LocationSection from '@/components/property-form/LocationSection';
import AmenitiesSection from '@/components/property-form/AmenitiesSection';
import MediaSection from '@/components/property-form/MediaSection';
import AdditionalInfoSection from '@/components/property-form/AdditionalInfoSection';

export default function AddProperty() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    // Basic Info
    title: '',
    description: '',
    price: '',
    priceType: 'sale' as 'sale' | 'rent',
    listingType: 'buy' as 'buy' | 'rent' | 'project',
    type: 'apartment',
    category: 'residential',
    // Property Details
    bedrooms: '',
    bathrooms: '',
    area: '',
    carpetArea: '',
    floorNumber: '',
    totalFloors: '',
    propertyAge: '',
    facing: '',
    furnishing: '',
    parking: '',
    balconies: '',
    // Plot-specific
    plotLength: '',
    plotWidth: '',
    plotType: '',
    boundaryWall: false,
    cornerPlot: false,
    roadWidth: '',
    // Commercial-specific
    washroomCount: '',
    pantry: false,
    centralAC: false,
    oxygenDuct: false,
    // Location
    address: '',
    city: '',
    state: '',
    country: '',
    pincode: '',
    landmark: '',
    locality: '',
    // Project Fields
    projectName: '',
    builder: '',
    completionDate: '',
    totalUnits: '',
    availableUnits: '',
    reraNumber: '',
    projectPhase: '',
    projectDescription: '',
    // Additional Info
    availableFrom: '',
    maintenanceCharges: '',
    securityDeposit: '',
    priceNegotiable: false,
    possessionStatus: '',
    ownershipType: '',
    transactionType: '',
    additionalRooms: [] as string[],
    highlights: '',
  });

  const [selectedAmenities, setSelectedAmenities] = useState<string[]>([]);
  const [images, setImages] = useState<string[]>([
    'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800',
  ]);
  const [videoUrl, setVideoUrl] = useState('');
  const [virtualTourUrl, setVirtualTourUrl] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSelectChange = (name: string, value: string) => {
    setFormData({ ...formData, [name]: value });
  };

  const handleCheckboxChange = (field: string, value: boolean) => {
    setFormData({ ...formData, [field]: value });
  };

  const handleAdditionalRoomsChange = (rooms: string[]) => {
    setFormData({ ...formData, additionalRooms: rooms });
  };

  const handleListingTypeChange = (value: 'buy' | 'rent' | 'project') => {
    setFormData({ 
      ...formData, 
      listingType: value,
      priceType: value === 'rent' ? 'rent' : 'sale'
    });
  };

  const toggleAmenity = (amenity: string) => {
    setSelectedAmenities(prev =>
      prev.includes(amenity)
        ? prev.filter(a => a !== amenity)
        : [...prev, amenity]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const newProperty: Property = {
      id: Date.now().toString(),
      title: formData.title,
      description: formData.description,
      price: parseInt(formData.price),
      priceType: formData.priceType,
      listingType: formData.listingType,
      type: formData.type as Property['type'],
      category: formData.category,
      bedrooms: parseInt(formData.bedrooms) || 0,
      bathrooms: parseInt(formData.bathrooms) || 0,
      area: parseInt(formData.area),
      location: {
        address: formData.address,
        city: formData.city,
        country: formData.country,
        lat: 40.7128 + Math.random() * 0.1,
        lng: -74.0060 + Math.random() * 0.1,
      },
      images,
      amenities: selectedAmenities,
      featured: false,
      verified: false,
      dealerId: user?.id || '2',
      dealerName: user?.name || 'Unknown',
      status: 'pending',
      createdAt: new Date().toISOString().split('T')[0],
      views: 0,
      inquiries: 0,
      isProject: formData.listingType === 'project',
      projectName: formData.projectName || undefined,
      builder: formData.builder || undefined,
      completionDate: formData.completionDate || undefined,
    };

    const properties = getProperties();
    properties.push(newProperty);
    saveProperties(properties);

    toast({
      title: 'Property added successfully!',
      description: 'Your property has been submitted for review and will be live soon.',
    });

    navigate('/dealer/properties');
  };

  const handleSaveDraft = () => {
    toast({
      title: 'Draft saved',
      description: 'Your property listing draft has been saved.',
    });
  };

  // Calculate progress based on property type
  const getRelevantFieldCount = () => {
    const baseFields = ['title', 'description', 'price', 'listingType', 'type', 'category', 'area', 'address', 'city', 'country'];
    const isPlot = formData.type === 'plot';
    const isCommercial = ['commercial', 'office', 'warehouse'].includes(formData.type);
    
    let fields = [...baseFields];
    if (!isPlot) {
      fields.push('bedrooms', 'bathrooms', 'furnishing', 'parking');
    }
    if (isPlot) {
      fields.push('plotLength', 'plotWidth', 'plotType', 'roadWidth');
    }
    if (isCommercial) {
      fields.push('washroomCount');
    }
    
    const filled = fields.filter(f => {
      const val = formData[f as keyof typeof formData];
      return val !== '' && val !== false;
    }).length;
    
    return Math.round((filled / fields.length) * 100);
  };

  return (
    <DashboardLayout type="dealer">
      <div className="max-w-4xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div>
              <h1 className="text-2xl font-display text-foreground">Add New Property</h1>
              <p className="text-muted-foreground">Fill in the details to list your property</p>
            </div>
          </div>
          <div className="hidden md:flex gap-2">
            <Button type="button" variant="outline" onClick={handleSaveDraft}>
              <Save className="w-4 h-4 mr-2" />
              Save Draft
            </Button>
            <Button type="button" variant="outline">
              <Eye className="w-4 h-4 mr-2" />
              Preview
            </Button>
          </div>
        </div>

        {/* Progress Indicator */}
        <div className="glass-card p-4 rounded-xl mb-6">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Listing Progress</span>
            <span className="text-gold font-medium">{getRelevantFieldCount()}% Complete</span>
          </div>
          <div className="mt-2 h-2 bg-muted rounded-full overflow-hidden">
            <div 
              className="h-full bg-gold transition-all duration-300"
              style={{ width: `${getRelevantFieldCount()}%` }}
            />
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Basic Info */}
          <BasicInfoSection 
            formData={formData}
            onChange={handleChange}
            onListingTypeChange={handleListingTypeChange}
            onSelectChange={handleSelectChange}
          />

          {/* Project Details */}
          {formData.listingType === 'project' && (
            <ProjectDetailsSection 
              formData={formData}
              onChange={handleChange}
              onSelectChange={handleSelectChange}
            />
          )}

          {/* Property Details - Dynamic by type */}
          <PropertyDetailsSection 
            formData={formData}
            propertyType={formData.type}
            onChange={handleChange}
            onSelectChange={handleSelectChange}
            onCheckboxChange={handleCheckboxChange}
          />

          {/* Location */}
          <LocationSection 
            formData={formData}
            onChange={handleChange}
          />

          {/* Amenities - hide for plots */}
          {formData.type !== 'plot' && (
            <AmenitiesSection 
              selectedAmenities={selectedAmenities}
              onToggle={toggleAmenity}
            />
          )}

          {/* Media */}
          <MediaSection 
            images={images}
            videoUrl={videoUrl}
            virtualTourUrl={virtualTourUrl}
            onImagesChange={setImages}
            onVideoUrlChange={setVideoUrl}
            onVirtualTourUrlChange={setVirtualTourUrl}
          />

          {/* Additional Info */}
          <AdditionalInfoSection 
            formData={formData}
            onChange={handleChange}
            onCheckboxChange={handleCheckboxChange}
            onAdditionalRoomsChange={handleAdditionalRoomsChange}
            onSelectChange={handleSelectChange}
            listingType={formData.listingType}
            propertyType={formData.type}
          />

          {/* Submit */}
          <div className="flex gap-4 sticky bottom-4 bg-background/80 backdrop-blur-sm p-4 -mx-4 rounded-xl border border-border">
            <Button type="button" variant="outline" onClick={() => navigate(-1)} className="flex-1">
              Cancel
            </Button>
            <Button type="button" variant="outline" onClick={handleSaveDraft} className="flex-1 md:hidden">
              <Save className="w-4 h-4 mr-2" />
              Save Draft
            </Button>
            <Button type="submit" variant="emerald" className="flex-1">
              <Plus className="w-4 h-4 mr-2" />
              Publish Property
            </Button>
          </div>
        </form>
      </div>
    </DashboardLayout>
  );
}
