export interface Property {
  id: string;
  title: string;
  description: string;
  price: number;
  priceType: 'sale' | 'rent';
  listingType: 'buy' | 'rent' | 'project';
  type: 'apartment' | 'house' | 'villa' | 'penthouse' | 'plot' | 'commercial' | 'office' | 'warehouse' | 'farmhouse';
  category: string;
  bedrooms: number;
  bathrooms: number;
  area: number;
  location: {
    address: string;
    city: string;
    country: string;
    lat: number;
    lng: number;
  };
  images: string[];
  amenities: string[];
  featured: boolean;
  verified: boolean;
  dealerId: string;
  dealerName: string;
  status: 'active' | 'pending' | 'sold' | 'rejected';
  createdAt: string;
  views: number;
  inquiries: number;
  // Project specific fields
  isProject?: boolean;
  projectName?: string;
  builder?: string;
  completionDate?: string;
  totalUnits?: number;
  availableUnits?: number;
  priceRange?: { min: number; max: number };
}

export interface Lead {
  id: string;
  propertyId: string;
  propertyTitle: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  status: 'new' | 'contacted' | 'qualified' | 'closed';
  createdAt: string;
}

export interface Dealer {
  id: string;
  name: string;
  email: string;
  company: string;
  phone: string;
  verified: boolean;
  plan: 'free' | 'starter' | 'professional' | 'enterprise';
  listingsCount: number;
  totalViews: number;
  totalLeads: number;
  joinedAt: string;
  avatar?: string;
  listingLimit?: number;
  featuredLimit?: number;
  bio?: string;
  website?: string;
  address?: string;
  specialties?: string[];
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  icon: string;
  isActive: boolean;
  propertyCount: number;
}

export interface Subscription {
  id: string;
  dealerId: string;
  dealerName: string;
  plan: 'free' | 'starter' | 'professional' | 'enterprise';
  status: 'active' | 'cancelled' | 'past_due' | 'trialing';
  amount: number;
  billingCycle: 'monthly' | 'yearly';
  startDate: string;
  nextBillingDate: string;
  paymentMethod?: string;
  lastPayment?: {
    date: string;
    amount: number;
    status: 'succeeded' | 'failed';
  };
}

export const MOCK_CATEGORIES: Category[] = [
  { id: '1', name: 'Residential', slug: 'residential', description: 'Houses, apartments, and villas', icon: 'Home', isActive: true, propertyCount: 245 },
  { id: '2', name: 'Commercial', slug: 'commercial', description: 'Offices, retail spaces, and warehouses', icon: 'Building2', isActive: true, propertyCount: 89 },
  { id: '3', name: 'Plots', slug: 'plots', description: 'Land and plots for development', icon: 'Map', isActive: true, propertyCount: 156 },
  { id: '4', name: 'Projects', slug: 'projects', description: 'New construction projects and pre-booking', icon: 'Hammer', isActive: true, propertyCount: 34 },
  { id: '5', name: 'Luxury', slug: 'luxury', description: 'Premium and ultra-luxury properties', icon: 'Crown', isActive: true, propertyCount: 67 },
  { id: '6', name: 'Farmhouse', slug: 'farmhouse', description: 'Agricultural and farm properties', icon: 'Trees', isActive: true, propertyCount: 28 },
];

export const MOCK_SUBSCRIPTIONS: Subscription[] = [
  {
    id: 'sub_1',
    dealerId: '2',
    dealerName: 'John Dealer',
    plan: 'professional',
    status: 'active',
    amount: 99,
    billingCycle: 'monthly',
    startDate: '2024-01-15',
    nextBillingDate: '2024-03-15',
    paymentMethod: 'Visa •••• 4242',
    lastPayment: { date: '2024-02-15', amount: 99, status: 'succeeded' },
  },
  {
    id: 'sub_2',
    dealerId: '4',
    dealerName: 'Lisa Chen',
    plan: 'enterprise',
    status: 'active',
    amount: 299,
    billingCycle: 'monthly',
    startDate: '2023-12-01',
    nextBillingDate: '2024-03-01',
    paymentMethod: 'Mastercard •••• 5555',
    lastPayment: { date: '2024-02-01', amount: 299, status: 'succeeded' },
  },
  {
    id: 'sub_3',
    dealerId: '5',
    dealerName: 'Robert Martinez',
    plan: 'starter',
    status: 'active',
    amount: 29,
    billingCycle: 'monthly',
    startDate: '2024-02-10',
    nextBillingDate: '2024-03-10',
    paymentMethod: 'Visa •••• 1234',
    lastPayment: { date: '2024-02-10', amount: 29, status: 'succeeded' },
  },
];

export const MOCK_PROPERTIES: Property[] = [
  {
    id: '1',
    title: 'Luxury Penthouse with Ocean View',
    description: 'Stunning penthouse featuring floor-to-ceiling windows, private terrace, and breathtaking ocean views. Premium finishes throughout.',
    price: 2500000,
    priceType: 'sale',
    listingType: 'buy',
    type: 'penthouse',
    category: 'luxury',
    bedrooms: 4,
    bathrooms: 3,
    area: 3500,
    location: {
      address: '123 Ocean Drive',
      city: 'Miami',
      country: 'USA',
      lat: 25.7617,
      lng: -80.1918,
    },
    images: [
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800',
    ],
    amenities: ['Pool', 'Gym', 'Concierge', 'Parking', 'Security'],
    featured: true,
    verified: true,
    dealerId: '2',
    dealerName: 'John Dealer',
    status: 'active',
    createdAt: '2024-01-15',
    views: 1250,
    inquiries: 45,
  },
  {
    id: '2',
    title: 'Modern Villa in Beverly Hills',
    description: 'Contemporary masterpiece with smart home technology, infinity pool, and panoramic city views.',
    price: 8500000,
    priceType: 'sale',
    listingType: 'buy',
    type: 'villa',
    category: 'luxury',
    bedrooms: 6,
    bathrooms: 7,
    area: 8000,
    location: {
      address: '456 Sunset Blvd',
      city: 'Los Angeles',
      country: 'USA',
      lat: 34.0736,
      lng: -118.4004,
    },
    images: [
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800',
    ],
    amenities: ['Pool', 'Home Theater', 'Wine Cellar', 'Guest House', 'Tennis Court'],
    featured: true,
    verified: true,
    dealerId: '2',
    dealerName: 'John Dealer',
    status: 'active',
    createdAt: '2024-01-20',
    views: 2100,
    inquiries: 78,
  },
  {
    id: '3',
    title: 'Elegant Apartment in Manhattan',
    description: 'Sophisticated pre-war apartment with high ceilings, original moldings, and Central Park views.',
    price: 15000,
    priceType: 'rent',
    listingType: 'rent',
    type: 'apartment',
    category: 'residential',
    bedrooms: 3,
    bathrooms: 2,
    area: 2200,
    location: {
      address: '789 Fifth Avenue',
      city: 'New York',
      country: 'USA',
      lat: 40.7648,
      lng: -73.9732,
    },
    images: [
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800',
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800',
    ],
    amenities: ['Doorman', 'Gym', 'Rooftop', 'Storage', 'Laundry'],
    featured: false,
    verified: true,
    dealerId: '2',
    dealerName: 'John Dealer',
    status: 'active',
    createdAt: '2024-02-01',
    views: 890,
    inquiries: 32,
  },
  {
    id: '4',
    title: 'Waterfront Estate in Dubai',
    description: 'Exclusive waterfront property with private beach, yacht dock, and unparalleled luxury.',
    price: 12000000,
    priceType: 'sale',
    listingType: 'buy',
    type: 'villa',
    category: 'luxury',
    bedrooms: 8,
    bathrooms: 10,
    area: 15000,
    location: {
      address: 'Palm Jumeirah',
      city: 'Dubai',
      country: 'UAE',
      lat: 25.1124,
      lng: 55.1390,
    },
    images: [
      'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800',
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800',
    ],
    amenities: ['Private Beach', 'Yacht Dock', 'Staff Quarters', 'Elevator', 'Cinema'],
    featured: true,
    verified: true,
    dealerId: '2',
    dealerName: 'John Dealer',
    status: 'active',
    createdAt: '2024-02-10',
    views: 3400,
    inquiries: 120,
  },
  {
    id: '5',
    title: 'Historic Mansion in London',
    description: 'Grade II listed Georgian mansion with period features, private garden, and modern amenities.',
    price: 25000000,
    priceType: 'sale',
    listingType: 'buy',
    type: 'house',
    category: 'luxury',
    bedrooms: 10,
    bathrooms: 8,
    area: 12000,
    location: {
      address: 'Mayfair',
      city: 'London',
      country: 'UK',
      lat: 51.5074,
      lng: -0.1478,
    },
    images: [
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800',
      'https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?w=800',
    ],
    amenities: ['Garden', 'Library', 'Wine Cellar', 'Staff Quarters', 'Garage'],
    featured: true,
    verified: true,
    dealerId: '2',
    dealerName: 'John Dealer',
    status: 'active',
    createdAt: '2024-02-15',
    views: 1800,
    inquiries: 55,
  },
  {
    id: '6',
    title: 'Ski Chalet in Swiss Alps',
    description: 'Luxurious alpine retreat with ski-in/ski-out access, spa, and breathtaking mountain views.',
    price: 45000,
    priceType: 'rent',
    listingType: 'rent',
    type: 'house',
    category: 'luxury',
    bedrooms: 5,
    bathrooms: 5,
    area: 4500,
    location: {
      address: 'Zermatt',
      city: 'Zermatt',
      country: 'Switzerland',
      lat: 46.0207,
      lng: 7.7491,
    },
    images: [
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800',
    ],
    amenities: ['Spa', 'Sauna', 'Fireplace', 'Ski Storage', 'Hot Tub'],
    featured: false,
    verified: true,
    dealerId: '2',
    dealerName: 'John Dealer',
    status: 'active',
    createdAt: '2024-02-20',
    views: 2200,
    inquiries: 88,
  },
  {
    id: '7',
    title: 'Premium Commercial Plot - Downtown',
    description: 'Prime commercial plot in the heart of downtown. Ideal for mixed-use development with high ROI potential.',
    price: 5000000,
    priceType: 'sale',
    listingType: 'buy',
    type: 'plot',
    category: 'plots',
    bedrooms: 0,
    bathrooms: 0,
    area: 25000,
    location: {
      address: 'Downtown Business District',
      city: 'Chicago',
      country: 'USA',
      lat: 41.8781,
      lng: -87.6298,
    },
    images: [
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800',
    ],
    amenities: ['Corner Plot', 'All Utilities', 'Road Access', 'Commercial Zoning'],
    featured: true,
    verified: true,
    dealerId: '4',
    dealerName: 'Lisa Chen',
    status: 'active',
    createdAt: '2024-02-22',
    views: 890,
    inquiries: 23,
  },
  {
    id: '8',
    title: 'Skyline Residences - New Launch',
    description: 'Pre-book your dream home in this iconic tower. World-class amenities and stunning city views.',
    price: 850000,
    priceType: 'sale',
    listingType: 'project',
    type: 'apartment',
    category: 'projects',
    bedrooms: 3,
    bathrooms: 2,
    area: 1800,
    location: {
      address: 'Financial District',
      city: 'Singapore',
      country: 'Singapore',
      lat: 1.2789,
      lng: 103.8536,
    },
    images: [
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800',
    ],
    amenities: ['Sky Lounge', 'Infinity Pool', 'Tennis Court', 'Kids Play Area', '24/7 Security'],
    featured: true,
    verified: true,
    dealerId: '4',
    dealerName: 'Lisa Chen',
    status: 'active',
    createdAt: '2024-02-25',
    views: 4500,
    inquiries: 156,
    isProject: true,
    projectName: 'Skyline Residences',
    builder: 'Premium Developers Ltd',
    completionDate: '2026-12-01',
    totalUnits: 450,
    availableUnits: 289,
    priceRange: { min: 650000, max: 2500000 },
  },
  {
    id: '9',
    title: 'Tech Park Office Space',
    description: 'Modern office space in premium tech park. Fully furnished with meeting rooms and parking.',
    price: 8500,
    priceType: 'rent',
    listingType: 'rent',
    type: 'office',
    category: 'commercial',
    bedrooms: 0,
    bathrooms: 2,
    area: 5000,
    location: {
      address: 'Tech Park Boulevard',
      city: 'San Francisco',
      country: 'USA',
      lat: 37.7749,
      lng: -122.4194,
    },
    images: [
      'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800',
    ],
    amenities: ['Parking', 'Meeting Rooms', 'High-Speed Internet', 'Cafeteria', 'Security'],
    featured: false,
    verified: true,
    dealerId: '4',
    dealerName: 'Lisa Chen',
    status: 'active',
    createdAt: '2024-02-26',
    views: 560,
    inquiries: 18,
  },
  // Additional Rent Properties
  {
    id: '10',
    title: 'Luxury Studio in Downtown Seattle',
    description: 'Modern studio with stunning city views, fully furnished with premium appliances.',
    price: 3200,
    priceType: 'rent',
    listingType: 'rent',
    type: 'apartment',
    category: 'residential',
    bedrooms: 0,
    bathrooms: 1,
    area: 650,
    location: {
      address: '100 Pike Street',
      city: 'Seattle',
      country: 'USA',
      lat: 47.6062,
      lng: -122.3321,
    },
    images: ['https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800'],
    amenities: ['Gym', 'Rooftop', 'Concierge', 'Pet Friendly'],
    featured: false,
    verified: true,
    dealerId: '4',
    dealerName: 'Lisa Chen',
    status: 'active',
    createdAt: '2024-02-27',
    views: 320,
    inquiries: 12,
  },
  {
    id: '11',
    title: 'Beachfront Villa Monthly Rental',
    description: 'Stunning 4-bedroom villa with private pool and direct beach access. Perfect for extended stays.',
    price: 18000,
    priceType: 'rent',
    listingType: 'rent',
    type: 'villa',
    category: 'luxury',
    bedrooms: 4,
    bathrooms: 4,
    area: 4200,
    location: {
      address: 'Malibu Beach',
      city: 'Malibu',
      country: 'USA',
      lat: 34.0259,
      lng: -118.7798,
    },
    images: ['https://images.unsplash.com/photo-1613977257363-707ba9348227?w=800'],
    amenities: ['Private Pool', 'Beach Access', 'Hot Tub', 'BBQ', 'Parking'],
    featured: true,
    verified: true,
    dealerId: '2',
    dealerName: 'John Dealer',
    status: 'active',
    createdAt: '2024-02-28',
    views: 890,
    inquiries: 34,
  },
  // Additional Buy Properties
  {
    id: '12',
    title: 'Modern Townhouse in Austin',
    description: 'Contemporary 3-story townhouse in the heart of Austin. Smart home features throughout.',
    price: 750000,
    priceType: 'sale',
    listingType: 'buy',
    type: 'house',
    category: 'residential',
    bedrooms: 3,
    bathrooms: 3,
    area: 2400,
    location: {
      address: '456 Congress Ave',
      city: 'Austin',
      country: 'USA',
      lat: 30.2672,
      lng: -97.7431,
    },
    images: ['https://images.unsplash.com/photo-1605146769289-440113cc3d00?w=800'],
    amenities: ['Smart Home', 'Rooftop Deck', 'Garage', 'Office'],
    featured: false,
    verified: true,
    dealerId: '5',
    dealerName: 'Robert Martinez',
    status: 'active',
    createdAt: '2024-02-28',
    views: 445,
    inquiries: 18,
  },
  {
    id: '13',
    title: 'Golf Course Estate',
    description: 'Magnificent 6-bedroom estate overlooking the 18th hole. Resort-style living at its finest.',
    price: 4200000,
    priceType: 'sale',
    listingType: 'buy',
    type: 'villa',
    category: 'luxury',
    bedrooms: 6,
    bathrooms: 7,
    area: 8500,
    location: {
      address: 'PGA Boulevard',
      city: 'Palm Beach',
      country: 'USA',
      lat: 26.8206,
      lng: -80.0729,
    },
    images: ['https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800'],
    amenities: ['Golf Course View', 'Pool', 'Wine Cellar', 'Home Theater', 'Guest House'],
    featured: true,
    verified: true,
    dealerId: '4',
    dealerName: 'Lisa Chen',
    status: 'active',
    createdAt: '2024-02-28',
    views: 1200,
    inquiries: 45,
  },
  // Additional Project Properties
  {
    id: '14',
    title: 'Marina Bay Towers - Pre-Launch',
    description: 'Ultra-luxury waterfront development with yacht berths. Limited pre-launch pricing available.',
    price: 1200000,
    priceType: 'sale',
    listingType: 'project',
    type: 'apartment',
    category: 'projects',
    bedrooms: 2,
    bathrooms: 2,
    area: 1500,
    location: {
      address: 'Marina District',
      city: 'Miami',
      country: 'USA',
      lat: 25.7617,
      lng: -80.1918,
    },
    images: ['https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800'],
    amenities: ['Yacht Berth', 'Infinity Pool', 'Spa', 'Private Beach', 'Valet'],
    featured: true,
    verified: true,
    dealerId: '4',
    dealerName: 'Lisa Chen',
    status: 'active',
    createdAt: '2024-03-01',
    views: 2800,
    inquiries: 89,
    isProject: true,
    projectName: 'Marina Bay Towers',
    builder: 'Oceanic Developments',
    completionDate: '2027-06-01',
    totalUnits: 280,
    availableUnits: 245,
    priceRange: { min: 950000, max: 4500000 },
  },
  {
    id: '15',
    title: 'Green Valley Villas - Eco Living',
    description: 'Sustainable luxury villas with solar power, rainwater harvesting, and organic gardens.',
    price: 680000,
    priceType: 'sale',
    listingType: 'project',
    type: 'villa',
    category: 'projects',
    bedrooms: 4,
    bathrooms: 3,
    area: 3200,
    location: {
      address: 'Green Valley',
      city: 'Portland',
      country: 'USA',
      lat: 45.5152,
      lng: -122.6784,
    },
    images: ['https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800'],
    amenities: ['Solar Power', 'EV Charging', 'Organic Garden', 'Smart Home', 'Community Pool'],
    featured: false,
    verified: true,
    dealerId: '2',
    dealerName: 'John Dealer',
    status: 'active',
    createdAt: '2024-03-01',
    views: 1560,
    inquiries: 67,
    isProject: true,
    projectName: 'Green Valley Villas',
    builder: 'EcoLux Builders',
    completionDate: '2025-12-01',
    totalUnits: 50,
    availableUnits: 32,
    priceRange: { min: 580000, max: 980000 },
  },
  // More Rent Properties
  {
    id: '16',
    title: 'Penthouse Suite with City Skyline',
    description: 'Breathtaking penthouse rental with 360-degree city views, private elevator, and rooftop terrace.',
    price: 25000,
    priceType: 'rent',
    listingType: 'rent',
    type: 'penthouse',
    category: 'luxury',
    bedrooms: 3,
    bathrooms: 3,
    area: 3200,
    location: {
      address: 'Billionaires Row',
      city: 'New York',
      country: 'USA',
      lat: 40.7648,
      lng: -73.9732,
    },
    images: ['https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800'],
    amenities: ['Private Elevator', 'Rooftop Terrace', 'Wine Room', 'Smart Home', 'Concierge'],
    featured: true,
    verified: true,
    dealerId: '4',
    dealerName: 'Lisa Chen',
    status: 'active',
    createdAt: '2024-03-02',
    views: 1800,
    inquiries: 56,
  },
  {
    id: '17',
    title: 'Furnished Loft in Brooklyn',
    description: 'Industrial-chic loft with exposed brick, high ceilings, and modern amenities in trendy Williamsburg.',
    price: 5500,
    priceType: 'rent',
    listingType: 'rent',
    type: 'apartment',
    category: 'residential',
    bedrooms: 2,
    bathrooms: 1,
    area: 1400,
    location: {
      address: 'Bedford Ave',
      city: 'Brooklyn',
      country: 'USA',
      lat: 40.7081,
      lng: -73.9571,
    },
    images: ['https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800'],
    amenities: ['Exposed Brick', 'High Ceilings', 'In-unit Laundry', 'Bike Storage'],
    featured: false,
    verified: true,
    dealerId: '5',
    dealerName: 'Robert Martinez',
    status: 'active',
    createdAt: '2024-03-02',
    views: 650,
    inquiries: 28,
  },
  {
    id: '18',
    title: 'Executive Apartment in Financial District',
    description: 'Fully furnished executive apartment perfect for business travelers. Walking distance to major offices.',
    price: 7200,
    priceType: 'rent',
    listingType: 'rent',
    type: 'apartment',
    category: 'residential',
    bedrooms: 1,
    bathrooms: 1,
    area: 850,
    location: {
      address: 'Wall Street',
      city: 'New York',
      country: 'USA',
      lat: 40.7074,
      lng: -74.0113,
    },
    images: ['https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800'],
    amenities: ['Fully Furnished', 'Gym', 'Business Center', '24/7 Doorman'],
    featured: false,
    verified: true,
    dealerId: '4',
    dealerName: 'Lisa Chen',
    status: 'active',
    createdAt: '2024-03-03',
    views: 420,
    inquiries: 15,
  },
  {
    id: '19',
    title: 'Lakefront Cottage Retreat',
    description: 'Charming lakefront cottage with private dock. Perfect for weekend getaways or extended stays.',
    price: 4800,
    priceType: 'rent',
    listingType: 'rent',
    type: 'house',
    category: 'residential',
    bedrooms: 2,
    bathrooms: 2,
    area: 1600,
    location: {
      address: 'Lake Shore Drive',
      city: 'Lake Tahoe',
      country: 'USA',
      lat: 39.0968,
      lng: -120.0324,
    },
    images: ['https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800'],
    amenities: ['Private Dock', 'Kayaks', 'Fireplace', 'Mountain Views'],
    featured: true,
    verified: true,
    dealerId: '2',
    dealerName: 'John Dealer',
    status: 'active',
    createdAt: '2024-03-03',
    views: 780,
    inquiries: 32,
  },
  // More Buy Properties
  {
    id: '20',
    title: 'Mediterranean Estate in Scottsdale',
    description: 'Stunning Mediterranean-style estate with mountain views, resort pool, and guest casita.',
    price: 3800000,
    priceType: 'sale',
    listingType: 'buy',
    type: 'villa',
    category: 'luxury',
    bedrooms: 5,
    bathrooms: 6,
    area: 7200,
    location: {
      address: 'Camelback Mountain',
      city: 'Scottsdale',
      country: 'USA',
      lat: 33.4942,
      lng: -111.9261,
    },
    images: ['https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800'],
    amenities: ['Mountain Views', 'Resort Pool', 'Guest Casita', 'Wine Cellar', 'Outdoor Kitchen'],
    featured: true,
    verified: true,
    dealerId: '4',
    dealerName: 'Lisa Chen',
    status: 'active',
    createdAt: '2024-03-04',
    views: 1450,
    inquiries: 48,
  },
  {
    id: '21',
    title: 'Renovated Brownstone in Boston',
    description: 'Meticulously renovated 1890s brownstone combining historic charm with modern luxury.',
    price: 2900000,
    priceType: 'sale',
    listingType: 'buy',
    type: 'house',
    category: 'residential',
    bedrooms: 4,
    bathrooms: 4,
    area: 4200,
    location: {
      address: 'Beacon Hill',
      city: 'Boston',
      country: 'USA',
      lat: 42.3601,
      lng: -71.0589,
    },
    images: ['https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800'],
    amenities: ['Original Details', 'Garden', 'Chef Kitchen', 'Wine Cellar'],
    featured: false,
    verified: true,
    dealerId: '2',
    dealerName: 'John Dealer',
    status: 'active',
    createdAt: '2024-03-04',
    views: 890,
    inquiries: 34,
  },
  {
    id: '22',
    title: 'Oceanfront Condo in San Diego',
    description: 'Stunning oceanfront condo with floor-to-ceiling windows and unobstructed Pacific views.',
    price: 1650000,
    priceType: 'sale',
    listingType: 'buy',
    type: 'apartment',
    category: 'residential',
    bedrooms: 2,
    bathrooms: 2,
    area: 1800,
    location: {
      address: 'La Jolla Cove',
      city: 'San Diego',
      country: 'USA',
      lat: 32.8328,
      lng: -117.2713,
    },
    images: ['https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800'],
    amenities: ['Ocean Views', 'Beach Access', 'Pool', 'Fitness Center', 'Covered Parking'],
    featured: true,
    verified: true,
    dealerId: '5',
    dealerName: 'Robert Martinez',
    status: 'active',
    createdAt: '2024-03-05',
    views: 1120,
    inquiries: 42,
  },
  {
    id: '23',
    title: 'Mountain Retreat in Aspen',
    description: 'Luxurious ski-in/ski-out property with panoramic mountain views and world-class amenities.',
    price: 12500000,
    priceType: 'sale',
    listingType: 'buy',
    type: 'house',
    category: 'luxury',
    bedrooms: 7,
    bathrooms: 8,
    area: 9500,
    location: {
      address: 'Aspen Mountain',
      city: 'Aspen',
      country: 'USA',
      lat: 39.1911,
      lng: -106.8175,
    },
    images: ['https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800'],
    amenities: ['Ski-in/Ski-out', 'Hot Tub', 'Theater Room', 'Wine Cellar', 'Heated Driveway'],
    featured: true,
    verified: true,
    dealerId: '4',
    dealerName: 'Lisa Chen',
    status: 'active',
    createdAt: '2024-03-05',
    views: 2100,
    inquiries: 65,
  },
  // More Project Properties
  {
    id: '24',
    title: 'Azure Heights - Luxury High-Rise',
    description: 'Ultra-modern 60-story tower featuring smart apartments with AI integration and panoramic views.',
    price: 980000,
    priceType: 'sale',
    listingType: 'project',
    type: 'apartment',
    category: 'projects',
    bedrooms: 2,
    bathrooms: 2,
    area: 1350,
    location: {
      address: 'Downtown Core',
      city: 'Chicago',
      country: 'USA',
      lat: 41.8781,
      lng: -87.6298,
    },
    images: ['https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800'],
    amenities: ['AI Smart Home', 'Sky Deck', 'Infinity Pool', 'Coworking Space', 'EV Charging'],
    featured: true,
    verified: true,
    dealerId: '4',
    dealerName: 'Lisa Chen',
    status: 'active',
    createdAt: '2024-03-06',
    views: 3200,
    inquiries: 112,
    isProject: true,
    projectName: 'Azure Heights',
    builder: 'Metropolitan Developers',
    completionDate: '2027-03-01',
    totalUnits: 420,
    availableUnits: 380,
    priceRange: { min: 750000, max: 3200000 },
  },
  {
    id: '25',
    title: 'The Gardens - Townhome Community',
    description: 'Exclusive gated townhome community with private gardens, pools, and community clubhouse.',
    price: 520000,
    priceType: 'sale',
    listingType: 'project',
    type: 'house',
    category: 'projects',
    bedrooms: 3,
    bathrooms: 3,
    area: 2200,
    location: {
      address: 'Suburban Oasis',
      city: 'Denver',
      country: 'USA',
      lat: 39.7392,
      lng: -104.9903,
    },
    images: ['https://images.unsplash.com/photo-1605146769289-440113cc3d00?w=800'],
    amenities: ['Private Garden', 'Community Pool', 'Clubhouse', 'Dog Park', 'Walking Trails'],
    featured: false,
    verified: true,
    dealerId: '2',
    dealerName: 'John Dealer',
    status: 'active',
    createdAt: '2024-03-06',
    views: 1890,
    inquiries: 78,
    isProject: true,
    projectName: 'The Gardens',
    builder: 'Harmony Homes',
    completionDate: '2025-09-01',
    totalUnits: 85,
    availableUnits: 52,
    priceRange: { min: 480000, max: 720000 },
  },
  {
    id: '26',
    title: 'Harbor View Residences',
    description: 'Waterfront living at its finest. Premium condos with yacht access and marina views.',
    price: 1450000,
    priceType: 'sale',
    listingType: 'project',
    type: 'apartment',
    category: 'projects',
    bedrooms: 3,
    bathrooms: 2,
    area: 2100,
    location: {
      address: 'Harbor District',
      city: 'San Francisco',
      country: 'USA',
      lat: 37.7749,
      lng: -122.4194,
    },
    images: ['https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800'],
    amenities: ['Marina Access', 'Yacht Club', 'Fine Dining', 'Spa', 'Concierge'],
    featured: true,
    verified: true,
    dealerId: '4',
    dealerName: 'Lisa Chen',
    status: 'active',
    createdAt: '2024-03-07',
    views: 2650,
    inquiries: 94,
    isProject: true,
    projectName: 'Harbor View Residences',
    builder: 'Pacific Coast Developers',
    completionDate: '2026-08-01',
    totalUnits: 200,
    availableUnits: 156,
    priceRange: { min: 1100000, max: 4800000 },
  },
];

export const MOCK_LEADS: Lead[] = [
  {
    id: '1',
    propertyId: '1',
    propertyTitle: 'Luxury Penthouse with Ocean View',
    name: 'Michael Johnson',
    email: 'michael@example.com',
    phone: '+1 555-0101',
    message: 'I am interested in scheduling a viewing this weekend.',
    status: 'new',
    createdAt: '2024-02-25',
  },
  {
    id: '2',
    propertyId: '2',
    propertyTitle: 'Modern Villa in Beverly Hills',
    name: 'Sarah Williams',
    email: 'sarah@example.com',
    phone: '+1 555-0102',
    message: 'Please send me more details about the property.',
    status: 'contacted',
    createdAt: '2024-02-24',
  },
  {
    id: '3',
    propertyId: '4',
    propertyTitle: 'Waterfront Estate in Dubai',
    name: 'Ahmed Hassan',
    email: 'ahmed@example.com',
    phone: '+971 50-0001234',
    message: 'I would like to discuss the purchase terms.',
    status: 'qualified',
    createdAt: '2024-02-23',
  },
  {
    id: '4',
    propertyId: '5',
    propertyTitle: 'Historic Mansion in London',
    name: 'Emma Thompson',
    email: 'emma@example.com',
    phone: '+44 20-12345678',
    message: 'Is the property available for immediate purchase?',
    status: 'new',
    createdAt: '2024-02-22',
  },
];

export const MOCK_DEALERS: Dealer[] = [
  {
    id: '2',
    name: 'John Dealer',
    email: 'dealer@Landlink.com',
    company: 'Premium Realty',
    phone: '+1 555-0200',
    verified: true,
    plan: 'professional',
    listingsCount: 6,
    totalViews: 11640,
    totalLeads: 418,
    joinedAt: '2024-01-15',
    bio: 'Specializing in luxury properties across the USA for over 15 years.',
    website: 'https://premiumrealty.com',
    address: '123 Business Ave, Miami, FL',
    specialties: ['Luxury Homes', 'Penthouses', 'Waterfront Properties'],
  },
  {
    id: '4',
    name: 'Lisa Chen',
    email: 'lisa@globalestates.com',
    company: 'Global Estates',
    phone: '+1 555-0201',
    verified: true,
    plan: 'enterprise',
    listingsCount: 24,
    totalViews: 45000,
    totalLeads: 890,
    joinedAt: '2023-12-01',
    bio: 'International real estate expert with properties in 20+ countries.',
    website: 'https://globalestates.com',
    address: '456 Global Tower, New York, NY',
    specialties: ['International Properties', 'Commercial Real Estate', 'Investment Properties'],
  },
  {
    id: '5',
    name: 'Robert Martinez',
    email: 'robert@luxhomes.com',
    company: 'Lux Homes Inc',
    phone: '+1 555-0202',
    verified: false,
    plan: 'starter',
    listingsCount: 3,
    totalViews: 1200,
    totalLeads: 45,
    joinedAt: '2024-02-10',
    bio: 'New to the platform, focused on residential properties.',
    specialties: ['Residential', 'First-time Buyers'],
  },
];

// Helper functions to manage data in localStorage
// Version key to track mock data updates - increment when MOCK_PROPERTIES changes
const MOCK_DATA_VERSION = '2';

export const getProperties = (): Property[] => {
  const storedVersion = localStorage.getItem('Landlink_properties_version');
  const stored = localStorage.getItem('Landlink_properties');
  
  // If version mismatch or no stored data, refresh with latest mock data
  if (storedVersion !== MOCK_DATA_VERSION || !stored) {
    localStorage.setItem('Landlink_properties', JSON.stringify(MOCK_PROPERTIES));
    localStorage.setItem('Landlink_properties_version', MOCK_DATA_VERSION);
    return MOCK_PROPERTIES;
  }
  
  return JSON.parse(stored);
};

// Function to force refresh mock data (useful for development)
export const refreshMockData = () => {
  localStorage.setItem('Landlink_properties', JSON.stringify(MOCK_PROPERTIES));
  localStorage.setItem('Landlink_properties_version', MOCK_DATA_VERSION);
  localStorage.setItem('Landlink_leads', JSON.stringify(MOCK_LEADS));
  localStorage.setItem('Landlink_dealers', JSON.stringify(MOCK_DEALERS));
  localStorage.setItem('Landlink_categories', JSON.stringify(MOCK_CATEGORIES));
  localStorage.setItem('Landlink_subscriptions', JSON.stringify(MOCK_SUBSCRIPTIONS));
};

export const saveProperties = (properties: Property[]) => {
  localStorage.setItem('Landlink_properties', JSON.stringify(properties));
};

export const getLeads = (): Lead[] => {
  const stored = localStorage.getItem('Landlink_leads');
  if (stored) {
    return JSON.parse(stored);
  }
  localStorage.setItem('Landlink_leads', JSON.stringify(MOCK_LEADS));
  return MOCK_LEADS;
};

export const saveLeads = (leads: Lead[]) => {
  localStorage.setItem('Landlink_leads', JSON.stringify(leads));
};

export const getDealers = (): Dealer[] => {
  const stored = localStorage.getItem('Landlink_dealers');
  if (stored) {
    return JSON.parse(stored);
  }
  localStorage.setItem('Landlink_dealers', JSON.stringify(MOCK_DEALERS));
  return MOCK_DEALERS;
};

export const saveDealers = (dealers: Dealer[]) => {
  localStorage.setItem('Landlink_dealers', JSON.stringify(dealers));
};

export const getCategories = (): Category[] => {
  const stored = localStorage.getItem('Landlink_categories');
  if (stored) {
    return JSON.parse(stored);
  }
  localStorage.setItem('Landlink_categories', JSON.stringify(MOCK_CATEGORIES));
  return MOCK_CATEGORIES;
};

export const saveCategories = (categories: Category[]) => {
  localStorage.setItem('Landlink_categories', JSON.stringify(categories));
};

export const getSubscriptions = (): Subscription[] => {
  const stored = localStorage.getItem('Landlink_subscriptions');
  if (stored) {
    return JSON.parse(stored);
  }
  localStorage.setItem('Landlink_subscriptions', JSON.stringify(MOCK_SUBSCRIPTIONS));
  return MOCK_SUBSCRIPTIONS;
};

export const saveSubscriptions = (subscriptions: Subscription[]) => {
  localStorage.setItem('Landlink_subscriptions', JSON.stringify(subscriptions));
};
