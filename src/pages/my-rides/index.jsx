import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import ActiveRideStatusBar from '../../components/ui/ActiveRideStatusBar';
import TabNavigation from './components/TabNavigation';
import FilterControls from './components/FilterControls';
import QuickActions from './components/QuickActions';
import RideCard from './components/RideCard';
import EmptyState from './components/EmptyState';
import RideActionModal from './components/RideActionModal';
import Icon from '../../components/AppIcon';

const MyRides = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('upcoming');
  const [isFilterExpanded, setIsFilterExpanded] = useState(false);
  const [actionModal, setActionModal] = useState({ isOpen: false, action: null, ride: null });
  const [filters, setFilters] = useState({
    status: 'all',
    type: 'all',
    route: '',
    dateFrom: '',
    dateTo: '',
    sort: 'date_desc'
  });

  // Mock data for rides
  const mockRides = {
    upcoming: [
      {
        id: 'ride-001',
        type: 'passenger',
        route: 'Downtown → Airport',
        pickup: '123 Main St, Downtown',
        destination: 'LAX Airport Terminal 1',
        date: '2025-01-15',
        time: '14:30',
        seats: 1,
        price: '25.00',
        status: 'confirmed',
        participants: [
          { name: 'Mike Johnson', rating: 4.8 }
        ]
      },
      {
        id: 'ride-002',
        type: 'driver',
        route: 'University → Mall',
        pickup: 'UCLA Campus',
        destination: 'Westfield Century City',
        date: '2025-01-16',
        time: '18:00',
        seats: 3,
        price: '15.00',
        status: 'confirmed',
        participants: [
          { name: 'Sarah Wilson', rating: 4.9 },
          { name: 'Tom Brown', rating: 4.7 }
        ]
      },
      {
        id: 'ride-003',
        type: 'passenger',
        route: 'Home → Office',
        pickup: '456 Oak Ave, Westwood',
        destination: '789 Business Blvd, Century City',
        date: '2025-01-17',
        time: '08:30',
        seats: 1,
        price: '12.50',
        status: 'in_progress',
        participants: [
          { name: 'Lisa Garcia', rating: 5.0 }
        ]
      }
    ],
    requests: [
      {
        id: 'req-001',
        type: 'driver',
        route: 'Beach → Downtown',
        pickup: 'Santa Monica Pier',
        destination: 'Downtown LA',
        date: '2025-01-18',
        time: '16:00',
        seats: 2,
        price: '20.00',
        status: 'pending',
        participants: [
          { name: 'John Doe', rating: 4.6 }
        ]
      },
      {
        id: 'req-002',
        type: 'passenger',
        route: 'Airport → Hotel',
        pickup: 'LAX Airport Terminal 3',
        destination: 'Beverly Hills Hotel',
        date: '2025-01-19',
        time: '22:15',
        seats: 1,
        price: '35.00',
        status: 'pending',
        participants: [
          { name: 'Emma Davis', rating: 4.8 }
        ]
      }
    ],
    past: [
      {
        id: 'past-001',
        type: 'passenger',
        route: 'Office → Home',
        pickup: '789 Business Blvd, Century City',
        destination: '456 Oak Ave, Westwood',
        date: '2025-01-10',
        time: '17:30',
        seats: 1,
        price: '12.50',
        status: 'completed',
        rating: 4.8,
        reviewCount: 15,
        rated: true,
        participants: [
          { name: 'Lisa Garcia', rating: 5.0 }
        ]
      },
      {
        id: 'past-002',
        type: 'driver',
        route: 'Mall → University',
        pickup: 'Westfield Century City',
        destination: 'UCLA Campus',
        date: '2025-01-08',
        time: '20:00',
        seats: 2,
        price: '15.00',
        status: 'completed',
        rating: 4.9,
        reviewCount: 8,
        rated: false,
        participants: [
          { name: 'Alex Johnson', rating: 4.7 },
          { name: 'Maria Rodriguez', rating: 4.9 }
        ]
      },
      {
        id: 'past-003',
        type: 'passenger',
        route: 'Airport → Downtown',
        pickup: 'LAX Airport Terminal 2',
        destination: 'Downtown LA',
        date: '2025-01-05',
        time: '11:45',
        seats: 1,
        price: '28.00',
        status: 'cancelled',
        participants: [
          { name: 'Robert Kim', rating: 4.5 }
        ]
      }
    ]
  };

  const rideCounts = {
    upcoming: mockRides?.upcoming?.length,
    requests: mockRides?.requests?.length,
    past: mockRides?.past?.length
  };

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const handleClearFilters = () => {
    setFilters({
      status: 'all',
      type: 'all',
      route: '',
      dateFrom: '',
      dateTo: '',
      sort: 'date_desc'
    });
  };

  const hasActiveFilters = () => {
    return filters?.status !== 'all' || 
           filters?.type !== 'all' || 
           filters?.route !== '' ||
           filters?.dateFrom !== '' ||
           filters?.dateTo !== '';
  };

  const filterRides = (rides) => {
    let filtered = [...rides];

    // Filter by status
    if (filters?.status !== 'all') {
      filtered = filtered?.filter(ride => ride?.status === filters?.status);
    }

    // Filter by type
    if (filters?.type !== 'all') {
      filtered = filtered?.filter(ride => ride?.type === filters?.type);
    }

    // Filter by route
    if (filters?.route) {
      filtered = filtered?.filter(ride => 
        ride?.route?.toLowerCase()?.includes(filters?.route?.toLowerCase()) ||
        ride?.pickup?.toLowerCase()?.includes(filters?.route?.toLowerCase()) ||
        ride?.destination?.toLowerCase()?.includes(filters?.route?.toLowerCase())
      );
    }

    // Filter by date range
    if (filters?.dateFrom) {
      filtered = filtered?.filter(ride => ride?.date >= filters?.dateFrom);
    }
    if (filters?.dateTo) {
      filtered = filtered?.filter(ride => ride?.date <= filters?.dateTo);
    }

    // Sort rides
    filtered?.sort((a, b) => {
      switch (filters?.sort) {
        case 'date_asc':
          return new Date(a.date) - new Date(b.date);
        case 'date_desc':
          return new Date(b.date) - new Date(a.date);
        case 'price_asc':
          return parseFloat(a?.price) - parseFloat(b?.price);
        case 'price_desc':
          return parseFloat(b?.price) - parseFloat(a?.price);
        case 'route':
          return a?.route?.localeCompare(b?.route);
        default:
          return 0;
      }
    });

    return filtered;
  };

  const getCurrentRides = () => {
    const rides = mockRides?.[activeTab] || [];
    return filterRides(rides);
  };

  const handleRideAction = (action, ride) => {
    setActionModal({ isOpen: true, action, ride });
  };

  const handleActionConfirm = (data) => {
    console.log('Action confirmed:', data);
    // In a real app, this would make API calls
    switch (data?.action) {
      case 'cancel':
        console.log(`Cancelling ride ${data?.rideId} with reason: ${data?.reason}`);
        break;
      case 'rate':
        console.log(`Rating ride ${data?.rideId}: ${data?.rating} stars, review: ${data?.review}`);
        break;
      case 'contact':
        console.log(`Sending message for ride ${data?.rideId}: ${data?.message}`);
        break;
      default:
        break;
    }
  };

  const handleRebook = (ride) => {
    navigate('/ride-search', { 
      state: { 
        prefill: {
          pickup: ride?.pickup,
          destination: ride?.destination,
          date: new Date()?.toISOString()?.split('T')?.[0],
          time: ride?.time
        }
      }
    });
  };

  const currentRides = getCurrentRides();

  return (
    <div className="min-h-screen bg-background">
      <Header 
        onToggleRideStatus={() => {}}
        hasActiveRide={false}
      />
      <ActiveRideStatusBar isCollapsed={true} />
      <main className="pt-32 pb-20 md:pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Page Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-foreground">My Rides</h1>
                <p className="text-muted-foreground mt-1">
                  Manage your bookings, offers, and ride history
                </p>
              </div>
              
              <div className="hidden md:flex items-center space-x-3">
                <div className="bg-card border border-border rounded-lg px-4 py-2">
                  <div className="flex items-center space-x-2">
                    <Icon name="TrendingUp" size={16} className="text-success" />
                    <span className="text-sm font-medium text-foreground">
                      4.8 Rating
                    </span>
                  </div>
                </div>
                <div className="bg-card border border-border rounded-lg px-4 py-2">
                  <div className="flex items-center space-x-2">
                    <Icon name="DollarSign" size={16} className="text-primary" />
                    <span className="text-sm font-medium text-foreground">
                      Rs.245 Saved
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Tab Navigation */}
          <TabNavigation
            activeTab={activeTab}
            onTabChange={setActiveTab}
            rideCounts={rideCounts}
          />

          {/* Quick Actions */}
          <QuickActions
            activeTab={activeTab}
            rideCounts={rideCounts}
          />

          {/* Filter Controls */}
          <FilterControls
            filters={filters}
            onFilterChange={handleFilterChange}
            onClearFilters={handleClearFilters}
            isExpanded={isFilterExpanded}
            onToggleExpanded={() => setIsFilterExpanded(!isFilterExpanded)}
          />

          {/* Rides List */}
          <div className="space-y-4">
            {currentRides?.length > 0 ? (
              currentRides?.map((ride) => (
                <RideCard
                  key={ride?.id}
                  ride={ride}
                  onCancel={(ride) => handleRideAction('cancel', ride)}
                  onContact={(ride) => handleRideAction('contact', ride)}
                  onRate={(ride) => handleRideAction('rate', ride)}
                  onRebook={handleRebook}
                />
              ))
            ) : (
              <EmptyState
                type={activeTab}
                hasFilters={hasActiveFilters()}
                onClearFilters={handleClearFilters}
              />
            )}
          </div>

          {/* Load More Button (for pagination) */}
          {currentRides?.length > 0 && currentRides?.length >= 10 && (
            <div className="flex justify-center mt-8">
              <button className="bg-card border border-border rounded-lg px-6 py-3 text-foreground hover:bg-muted transition-colors flex items-center space-x-2">
                <Icon name="ChevronDown" size={16} />
                <span>Load More Rides</span>
              </button>
            </div>
          )}
        </div>
      </main>
      {/* Action Modal */}
      <RideActionModal
        isOpen={actionModal?.isOpen}
        onClose={() => setActionModal({ isOpen: false, action: null, ride: null })}
        action={actionModal?.action}
        ride={actionModal?.ride}
        onConfirm={handleActionConfirm}
      />
    </div>
  );
};

export default MyRides;