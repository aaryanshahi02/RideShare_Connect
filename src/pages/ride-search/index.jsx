import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import ActiveRideStatusBar from '../../components/ui/ActiveRideStatusBar';
import SearchFilters from './components/SearchFilters';
import SearchResults from './components/SearchResults';
import MapView from './components/MapView';
import MobileFilters from './components/MobileFilters';
import Button from '../../components/ui/Button';


const RideSearch = () => {
  const [filters, setFilters] = useState({
    origin: '',
    destination: '',
    date: '',
    time: '',
    passengers: '1',
    priceRange: { min: 0, max: 100 },
    vehicleType: 'any',
    minRating: 0,
    sortBy: 'departure_early'
  });

  const [rides, setRides] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showMap, setShowMap] = useState(false);
  const [selectedRide, setSelectedRide] = useState(null);
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  // Mock ride data
  const mockRides = [
    {
      id: 'ride-001',
      driver: {
        name: 'Sarah Johnson',
        avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
        rating: 4.9,
        reviewCount: 127,
        isVerified: true
      },
      vehicle: {
        type: 'sedan',
        model: 'Honda Civic',
        color: 'Silver',
        plate: 'ABC-123'
      },
      origin: {
        name: 'Downtown Station',
        address: '123 Main St, Downtown',
        lat: 40.7128,
        lng: -74.0060
      },
      destination: {
        name: 'Airport Terminal',
        address: '456 Airport Blvd, Queens',
        lat: 40.6892,
        lng: -73.7781
      },
      date: '12/09/2025',
      departureTime: '14:30',
      arrivalTime: '15:45',
      duration: '1h 15m',
      distance: '25.3 miles',
      price: 18,
      availableSeats: 3,
      instantBooking: true,
      amenities: [
        { name: 'WiFi', icon: 'Wifi' },
        { name: 'AC', icon: 'Wind' },
        { name: 'Music', icon: 'Music' }
      ]
    },
    {
      id: 'ride-002',
      driver: {
        name: 'Michael Chen',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
        rating: 4.7,
        reviewCount: 89,
        isVerified: true
      },
      vehicle: {
        type: 'suv',
        model: 'Toyota RAV4',
        color: 'Blue',
        plate: 'XYZ-789'
      },
      origin: {
        name: 'Central Park',
        address: '789 Park Ave, Manhattan',
        lat: 40.7829,
        lng: -73.9654
      },
      destination: {
        name: 'Brooklyn Bridge',
        address: '321 Bridge St, Brooklyn',
        lat: 40.7061,
        lng: -73.9969
      },
      date: '12/09/2025',
      departureTime: '16:00',
      arrivalTime: '16:50',
      duration: '50m',
      distance: '12.8 miles',
      price: 12,
      availableSeats: 2,
      instantBooking: false,
      amenities: [
        { name: 'AC', icon: 'Wind' },
        { name: 'Phone Charger', icon: 'Battery' }
      ]
    },
    {
      id: 'ride-003',
      driver: {
        name: 'Emily Rodriguez',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
        rating: 4.8,
        reviewCount: 156,
        isVerified: true
      },
      vehicle: {
        type: 'hatchback',
        model: 'Volkswagen Golf',
        color: 'Red',
        plate: 'DEF-456'
      },
      origin: {
        name: 'Times Square',
        address: '1 Times Square, Manhattan',
        lat: 40.7580,
        lng: -73.9855
      },
      destination: {
        name: 'JFK Airport',
        address: 'JFK Airport, Queens',
        lat: 40.6413,
        lng: -73.7781
      },
      date: '12/09/2025',
      departureTime: '18:15',
      arrivalTime: '19:30',
      duration: '1h 15m',
      distance: '28.5 miles',
      price: 22,
      availableSeats: 1,
      instantBooking: true,
      amenities: [
        { name: 'WiFi', icon: 'Wifi' },
        { name: 'AC', icon: 'Wind' }
      ]
    },
    {
      id: 'ride-004',
      driver: {
        name: 'David Kim',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
        rating: 4.6,
        reviewCount: 73,
        isVerified: false
      },
      vehicle: {
        type: 'minivan',
        model: 'Honda Odyssey',
        color: 'White',
        plate: 'GHI-012'
      },
      origin: {
        name: 'Grand Central',
        address: '89 E 42nd St, Manhattan',
        lat: 40.7527,
        lng: -73.9772
      },
      destination: {
        name: 'LaGuardia Airport',
        address: 'LaGuardia Airport, Queens',
        lat: 40.7769,
        lng: -73.8740
      },
      date: '12/09/2025',
      departureTime: '20:00',
      arrivalTime: '20:45',
      duration: '45m',
      distance: '15.2 miles',
      price: 15,
      availableSeats: 5,
      instantBooking: false,
      amenities: [
        { name: 'AC', icon: 'Wind' },
        { name: 'Large Space', icon: 'Package' }
      ]
    }
  ];

  const handleSearch = async () => {
    setIsLoading(true);
    setHasSearched(true);
    
    // Simulate API call
    setTimeout(() => {
      let filteredRides = [...mockRides];

      // Apply filters
      if (filters?.origin) {
        filteredRides = filteredRides?.filter(ride => 
          ride?.origin?.name?.toLowerCase()?.includes(filters?.origin?.toLowerCase()) ||
          ride?.origin?.address?.toLowerCase()?.includes(filters?.origin?.toLowerCase())
        );
      }

      if (filters?.destination) {
        filteredRides = filteredRides?.filter(ride => 
          ride?.destination?.name?.toLowerCase()?.includes(filters?.destination?.toLowerCase()) ||
          ride?.destination?.address?.toLowerCase()?.includes(filters?.destination?.toLowerCase())
        );
      }

      if (filters?.vehicleType !== 'any') {
        filteredRides = filteredRides?.filter(ride => ride?.vehicle?.type === filters?.vehicleType);
      }

      if (filters?.minRating > 0) {
        filteredRides = filteredRides?.filter(ride => ride?.driver?.rating >= filters?.minRating);
      }

      // Apply price range filter
      filteredRides = filteredRides?.filter(ride => 
        ride?.price >= filters?.priceRange?.min && ride?.price <= filters?.priceRange?.max
      );

      // Apply sorting
      switch (filters?.sortBy) {
        case 'price_low':
          filteredRides?.sort((a, b) => a?.price - b?.price);
          break;
        case 'price_high':
          filteredRides?.sort((a, b) => b?.price - a?.price);
          break;
        case 'rating':
          filteredRides?.sort((a, b) => b?.driver?.rating - a?.driver?.rating);
          break;
        case 'departure_early':
          filteredRides?.sort((a, b) => a?.departureTime?.localeCompare(b?.departureTime));
          break;
        case 'departure_late':
          filteredRides?.sort((a, b) => b?.departureTime?.localeCompare(a?.departureTime));
          break;
        default:
          break;
      }

      setRides(filteredRides);
      setIsLoading(false);
    }, 1000);
  };

  const handleRideHover = (ride) => {
    setSelectedRide(ride);
  };

  const handleRideLeave = () => {
    setSelectedRide(null);
  };

  const handleToggleMap = () => {
    setShowMap(!showMap);
  };

  // Auto-search when filters change (debounced)
  useEffect(() => {
    if (hasSearched) {
      const timeoutId = setTimeout(() => {
        handleSearch();
      }, 500);
      return () => clearTimeout(timeoutId);
    }
  }, [filters, hasSearched]);

  const searchQuery = hasSearched ? {
    origin: filters?.origin,
    destination: filters?.destination,
    date: filters?.date
  } : null;

  return (
    <>
      <Helmet>
        <title>Find Rides - RideShare Connect</title>
        <meta name="description" content="Search and book rides with trusted drivers. Find affordable transportation options for your journey." />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header 
          onToggleRideStatus={() => {}}
          hasActiveRide={false}
        />
        <ActiveRideStatusBar isCollapsed={true} />
        
        <main className="pt-16 pb-20 md:pb-8">
          <div className="container mx-auto px-4 py-6">
            {/* Mobile Filter Button */}
            <div className="md:hidden mb-4">
              <Button
                variant="outline"
                onClick={() => setShowMobileFilters(true)}
                iconName="Filter"
                iconPosition="left"
                fullWidth
              >
                Filters & Search
              </Button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Desktop Filters Sidebar */}
              <div className="hidden md:block lg:col-span-4">
                <SearchFilters
                  filters={filters}
                  onFiltersChange={setFilters}
                  onSearch={handleSearch}
                  isLoading={isLoading}
                />
              </div>

              {/* Main Content Area */}
              <div className="lg:col-span-8">
                <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                  {/* Search Results */}
                  <div className={showMap ? 'xl:col-span-1' : 'xl:col-span-2'}>
                    <SearchResults
                      rides={rides}
                      isLoading={isLoading}
                      onRideHover={handleRideHover}
                      onRideLeave={handleRideLeave}
                      onToggleMap={handleToggleMap}
                      showMap={showMap}
                      searchQuery={searchQuery}
                    />
                  </div>

                  {/* Map View - Desktop */}
                  {showMap && (
                    <div className="hidden xl:block xl:col-span-1">
                      <div className="sticky top-20">
                        <MapView
                          rides={rides}
                          selectedRide={selectedRide}
                          onRideSelect={setSelectedRide}
                          isVisible={showMap}
                        />
                      </div>
                    </div>
                  )}
                </div>

                {/* Map View - Mobile/Tablet (Full Width) */}
                {showMap && (
                  <div className="xl:hidden mt-6">
                    <MapView
                      rides={rides}
                      selectedRide={selectedRide}
                      onRideSelect={setSelectedRide}
                      isVisible={showMap}
                    />
                  </div>
                )}
              </div>
            </div>
          </div>
        </main>

        {/* Mobile Filters Modal */}
        <MobileFilters
          isOpen={showMobileFilters}
          onClose={() => setShowMobileFilters(false)}
          filters={filters}
          onFiltersChange={setFilters}
          onSearch={handleSearch}
          isLoading={isLoading}
        />

        {/* Quick Action FAB - Mobile */}
        <div className="fixed bottom-20 right-4 md:hidden z-30">
          <Button
            variant="default"
            size="icon"
            onClick={handleToggleMap}
            className="w-14 h-14 rounded-full shadow-elevation-3"
            iconName="Map"
          />
        </div>
      </div>
    </>
  );
};

export default RideSearch;