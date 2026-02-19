import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Search, Filter, Check, X, Eye, MoreHorizontal, ChevronDown, Building2, Trash2, MapPin, Bed, Bath, Square, Calendar, User, ExternalLink } from 'lucide-react';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import { getProperties, saveProperties, Property } from '@/data/mockData';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogDescription,
} from '@/components/ui/dialog';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { Separator } from '@/components/ui/separator';

export default function AdminListings() {
  const [properties, setProperties] = useState<Property[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const [isViewOpen, setIsViewOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [propertyToDelete, setPropertyToDelete] = useState<Property | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    setProperties(getProperties());
  }, []);

  const filteredProperties = properties.filter(p => {
    const matchesSearch = p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.location.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.dealerName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || p.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const updatePropertyStatus = (id: string, status: Property['status']) => {
    const updated = properties.map(p => p.id === id ? { ...p, status } : p);
    setProperties(updated);
    saveProperties(updated);
    
    // Update selected property if viewing
    if (selectedProperty?.id === id) {
      setSelectedProperty({ ...selectedProperty, status });
    }
    
    toast({
      title: 'Status Updated',
      description: `Property ${status === 'active' ? 'approved' : status === 'rejected' ? 'rejected' : status === 'pending' ? 'suspended' : 'marked as sold'} successfully.`,
    });
  };

  const deleteProperty = () => {
    if (!propertyToDelete) return;
    
    const updated = properties.filter(p => p.id !== propertyToDelete.id);
    setProperties(updated);
    saveProperties(updated);
    setIsDeleteOpen(false);
    setPropertyToDelete(null);
    
    // Close view dialog if deleting viewed property
    if (selectedProperty?.id === propertyToDelete.id) {
      setIsViewOpen(false);
      setSelectedProperty(null);
    }
    
    toast({
      title: 'Property Deleted',
      description: 'The property has been permanently removed.',
      variant: 'destructive',
    });
  };

  const openDeleteConfirm = (property: Property) => {
    setPropertyToDelete(property);
    setIsDeleteOpen(true);
  };

  const getStatusBadge = (status: Property['status']) => {
    const styles = {
      active: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
      pending: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
      rejected: 'bg-red-500/20 text-red-400 border-red-500/30',
      sold: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
    };
    return <Badge variant="outline" className={styles[status]}>{status}</Badge>;
  };

  const stats = {
    total: properties.length,
    active: properties.filter(p => p.status === 'active').length,
    pending: properties.filter(p => p.status === 'pending').length,
    rejected: properties.filter(p => p.status === 'rejected').length,
  };

  const openViewDetails = (property: Property) => {
    setSelectedProperty(property);
    setIsViewOpen(true);
  };

  return (
    <DashboardLayout type="admin">
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-display text-foreground">Listings Management</h1>
            <p className="text-sm text-muted-foreground mt-1">Review and moderate property listings</p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { label: 'Total', value: stats.total, color: 'text-foreground' },
            { label: 'Active', value: stats.active, color: 'text-emerald-500' },
            { label: 'Pending', value: stats.pending, color: 'text-yellow-500' },
            { label: 'Rejected', value: stats.rejected, color: 'text-red-500' },
          ].map(stat => (
            <div key={stat.label} className="glass-card p-4 rounded-xl">
              <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search listings..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" className="gap-2">
                <Filter className="w-4 h-4" />
                {statusFilter === 'all' ? 'All Status' : statusFilter}
                <ChevronDown className="w-4 h-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem onClick={() => setStatusFilter('all')}>All Status</DropdownMenuItem>
              <DropdownMenuItem onClick={() => setStatusFilter('active')}>Active</DropdownMenuItem>
              <DropdownMenuItem onClick={() => setStatusFilter('pending')}>Pending</DropdownMenuItem>
              <DropdownMenuItem onClick={() => setStatusFilter('rejected')}>Rejected</DropdownMenuItem>
              <DropdownMenuItem onClick={() => setStatusFilter('sold')}>Sold</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {/* Table */}
        <div className="glass-card rounded-xl overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Property</TableHead>
                <TableHead>Location</TableHead>
                <TableHead>Price</TableHead>
                <TableHead>Dealer</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Views</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredProperties.map((property) => (
                <TableRow key={property.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <img
                        src={property.images[0]}
                        alt=""
                        className="w-12 h-12 rounded-lg object-cover"
                      />
                      <div className="min-w-0">
                        <p className="font-medium truncate max-w-[200px]">{property.title}</p>
                        <p className="text-xs text-muted-foreground">{property.type}</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>{property.location.city}, {property.location.country}</TableCell>
                  <TableCell className="font-medium">
                    ${property.price.toLocaleString()}
                    {property.priceType === 'rent' && <span className="text-muted-foreground">/mo</span>}
                  </TableCell>
                  <TableCell>{property.dealerName}</TableCell>
                  <TableCell>{getStatusBadge(property.status)}</TableCell>
                  <TableCell>{property.views.toLocaleString()}</TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreHorizontal className="w-4 h-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => openViewDetails(property)}>
                          <Eye className="w-4 h-4 mr-2" /> View Details
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild>
                          <Link to={`/property/${property.id}`} target="_blank">
                            <ExternalLink className="w-4 h-4 mr-2" /> View Public Page
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        {property.status === 'pending' && (
                          <>
                            <DropdownMenuItem onClick={() => updatePropertyStatus(property.id, 'active')}>
                              <Check className="w-4 h-4 mr-2 text-emerald-500" /> Approve
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => updatePropertyStatus(property.id, 'rejected')}>
                              <X className="w-4 h-4 mr-2 text-red-500" /> Reject
                            </DropdownMenuItem>
                          </>
                        )}
                        {property.status === 'active' && (
                          <>
                            <DropdownMenuItem onClick={() => updatePropertyStatus(property.id, 'pending')}>
                              Suspend Listing
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => updatePropertyStatus(property.id, 'sold')}>
                              Mark as Sold
                            </DropdownMenuItem>
                          </>
                        )}
                        {property.status === 'rejected' && (
                          <DropdownMenuItem onClick={() => updatePropertyStatus(property.id, 'active')}>
                            <Check className="w-4 h-4 mr-2 text-emerald-500" /> Approve
                          </DropdownMenuItem>
                        )}
                        {property.status === 'sold' && (
                          <DropdownMenuItem onClick={() => updatePropertyStatus(property.id, 'active')}>
                            Relist Property
                          </DropdownMenuItem>
                        )}
                        <DropdownMenuSeparator />
                        <DropdownMenuItem 
                          onClick={() => openDeleteConfirm(property)}
                          className="text-red-500 focus:text-red-500"
                        >
                          <Trash2 className="w-4 h-4 mr-2" /> Delete Property
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          {filteredProperties.length === 0 && (
            <div className="p-12 text-center">
              <Building2 className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">No listings found</p>
            </div>
          )}
        </div>
      </div>

      {/* View Details Dialog */}
      <Dialog open={isViewOpen} onOpenChange={setIsViewOpen}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Property Details</DialogTitle>
            <DialogDescription>
              Review property information and take moderation actions
            </DialogDescription>
          </DialogHeader>
          
          {selectedProperty && (
            <div className="space-y-6">
              {/* Property Images */}
              <div className="grid grid-cols-2 gap-2">
                {selectedProperty.images.slice(0, 4).map((img, idx) => (
                  <img
                    key={idx}
                    src={img}
                    alt={`Property ${idx + 1}`}
                    className="w-full h-32 object-cover rounded-lg"
                  />
                ))}
              </div>

              {/* Status and Quick Actions */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="text-sm text-muted-foreground">Status:</span>
                  {getStatusBadge(selectedProperty.status)}
                </div>
                <div className="flex gap-2">
                  {selectedProperty.status === 'pending' && (
                    <>
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => updatePropertyStatus(selectedProperty.id, 'rejected')}
                        className="text-red-500 hover:text-red-500"
                      >
                        <X className="w-4 h-4 mr-1" /> Reject
                      </Button>
                      <Button 
                        variant="emerald" 
                        size="sm"
                        onClick={() => updatePropertyStatus(selectedProperty.id, 'active')}
                      >
                        <Check className="w-4 h-4 mr-1" /> Approve
                      </Button>
                    </>
                  )}
                  {selectedProperty.status === 'active' && (
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => updatePropertyStatus(selectedProperty.id, 'pending')}
                    >
                      Suspend
                    </Button>
                  )}
                  {selectedProperty.status === 'rejected' && (
                    <Button 
                      variant="emerald" 
                      size="sm"
                      onClick={() => updatePropertyStatus(selectedProperty.id, 'active')}
                    >
                      <Check className="w-4 h-4 mr-1" /> Approve
                    </Button>
                  )}
                </div>
              </div>

              <Separator />

              {/* Property Info */}
              <div>
                <h3 className="text-xl font-semibold">{selectedProperty.title}</h3>
                <div className="flex items-center gap-2 mt-2 text-muted-foreground">
                  <MapPin className="w-4 h-4" />
                  <span>{selectedProperty.location.address}, {selectedProperty.location.city}, {selectedProperty.location.country}</span>
                </div>
              </div>

              {/* Price and Type */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="p-3 bg-muted/30 rounded-lg">
                  <p className="text-sm text-muted-foreground">Price</p>
                  <p className="text-lg font-semibold text-gold">
                    ${selectedProperty.price.toLocaleString()}
                    {selectedProperty.priceType === 'rent' && <span className="text-sm">/mo</span>}
                  </p>
                </div>
                <div className="p-3 bg-muted/30 rounded-lg">
                  <p className="text-sm text-muted-foreground">Type</p>
                  <p className="text-lg font-semibold capitalize">{selectedProperty.type}</p>
                </div>
                <div className="p-3 bg-muted/30 rounded-lg">
                  <p className="text-sm text-muted-foreground">Category</p>
                  <p className="text-lg font-semibold capitalize">{selectedProperty.category}</p>
                </div>
                <div className="p-3 bg-muted/30 rounded-lg">
                  <p className="text-sm text-muted-foreground">Listing Type</p>
                  <p className="text-lg font-semibold capitalize">{selectedProperty.listingType}</p>
                </div>
              </div>

              {/* Specs */}
              <div className="flex flex-wrap gap-4">
                <div className="flex items-center gap-2">
                  <Bed className="w-5 h-5 text-muted-foreground" />
                  <span>{selectedProperty.bedrooms} Bedrooms</span>
                </div>
                <div className="flex items-center gap-2">
                  <Bath className="w-5 h-5 text-muted-foreground" />
                  <span>{selectedProperty.bathrooms} Bathrooms</span>
                </div>
                <div className="flex items-center gap-2">
                  <Square className="w-5 h-5 text-muted-foreground" />
                  <span>{selectedProperty.area.toLocaleString()} sqft</span>
                </div>
              </div>

              {/* Description */}
              <div>
                <h4 className="font-medium mb-2">Description</h4>
                <p className="text-muted-foreground">{selectedProperty.description}</p>
              </div>

              {/* Amenities */}
              {selectedProperty.amenities.length > 0 && (
                <div>
                  <h4 className="font-medium mb-2">Amenities</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProperty.amenities.map((amenity, idx) => (
                      <Badge key={idx} variant="secondary">{amenity}</Badge>
                    ))}
                  </div>
                </div>
              )}

              <Separator />

              {/* Dealer Info */}
              <div className="flex items-center justify-between p-4 bg-muted/30 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gold/20 flex items-center justify-center text-gold font-semibold">
                    {selectedProperty.dealerName.charAt(0)}
                  </div>
                  <div>
                    <p className="font-medium">{selectedProperty.dealerName}</p>
                    <p className="text-sm text-muted-foreground">Dealer ID: {selectedProperty.dealerId}</p>
                  </div>
                </div>
                <Link to={`/dealer/${selectedProperty.dealerId}`} target="_blank">
                  <Button variant="outline" size="sm">
                    <User className="w-4 h-4 mr-2" /> View Dealer
                  </Button>
                </Link>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4 text-center">
                <div className="p-3 bg-muted/30 rounded-lg">
                  <p className="text-2xl font-bold">{selectedProperty.views.toLocaleString()}</p>
                  <p className="text-sm text-muted-foreground">Views</p>
                </div>
                <div className="p-3 bg-muted/30 rounded-lg">
                  <p className="text-2xl font-bold">{selectedProperty.inquiries}</p>
                  <p className="text-sm text-muted-foreground">Inquiries</p>
                </div>
                <div className="p-3 bg-muted/30 rounded-lg">
                  <div className="flex items-center justify-center gap-1">
                    <Calendar className="w-4 h-4 text-muted-foreground" />
                    <p className="text-sm">{selectedProperty.createdAt}</p>
                  </div>
                  <p className="text-sm text-muted-foreground">Created</p>
                </div>
              </div>
            </div>
          )}

          <DialogFooter className="gap-2">
            <Button variant="outline" onClick={() => setIsViewOpen(false)}>
              Close
            </Button>
            {selectedProperty && (
              <>
                <Button variant="outline" asChild>
                  <Link to={`/property/${selectedProperty.id}`} target="_blank">
                    <ExternalLink className="w-4 h-4 mr-2" /> View Public Page
                  </Link>
                </Button>
                <Button 
                  variant="destructive"
                  onClick={() => {
                    setIsViewOpen(false);
                    openDeleteConfirm(selectedProperty);
                  }}
                >
                  <Trash2 className="w-4 h-4 mr-2" /> Delete
                </Button>
              </>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={isDeleteOpen} onOpenChange={setIsDeleteOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Property</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete "{propertyToDelete?.title}"? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={deleteProperty}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </DashboardLayout>
  );
}
