import React, { useState, useEffect } from 'react';
import Header from '../../components/ui/Header';
import ActiveRideStatusBar from '../../components/ui/ActiveRideStatusBar';
import WelcomeHeader from './components/WelcomeHeader';
import ActiveRideCard from './components/ActiveRideCard';
import QuickActionPanel from './components/QuickActionPanel';
import ActivityFeed from './components/ActivityFeed';
import UserStatsCard from './components/UserStatsCard';
import UpcomingRidesCard from './components/UpcomingRidesCard';

const UserDashboard = () => {
  const [user] = useState({
    id: 'user-123',
    firstName: 'John',
    lastName: 'Doe',
    email: 'john.doe@email.com',
    currentLocation: 'Downtown, NYC',
    stats: {
      activeRides: 1,
      upcomingRides: 3,
      unreadMessages: 2
    }
  });

  const [activeRides] = useState([
    {
      id: 'ride-123',
      type: 'passenger',
      status: 'in_progress',
      driver: {
        name: 'Mike Johnson',
        rating: 4.8,
        car: 'Honda Civic - ABC 123',
        phone: '+1234567890'
      },
      pickup: {
        address: '123 Main St, Downtown',
        time: '2:30 PM'
      },
      destination: {
        address: '456 Oak Ave, Uptown',
        estimatedArrival: '3:15 PM'
      },
      fare: '$12.50',
      progress: 65
    }
  ]);

  const [upcomingRides] = useState([
    {
      id: 'ride-456',
      type: 'passenger',
      dateTime: new Date(Date.now() + 86400000), // Tomorrow
      pickup: '789 Pine St, Midtown',
      destination: 'Airport Terminal 1',
      driver: {
        name: 'Sarah Wilson',
        rating: 4.9
      },
      fare: '$25.00',
      passengers: 1
    },
    {
      id: 'ride-789',
      type: 'driver',
      dateTime: new Date(Date.now() + 172800000), // Day after tomorrow
      pickup: 'Home - 321 Elm St',
      destination: 'Business District',
      passengers: 2,
      fare: '$18.75'
    },
    {
      id: 'ride-101',
      type: 'passenger',
      dateTime: new Date(Date.now() + 259200000), // 3 days from now
      pickup: 'Mall Plaza',
      destination: 'University Campus',
      driver: {
        name: 'Alex Chen',
        rating: 4.7
      },
      fare: '$8.50',
      passengers: 1
    }
  ]);

  const [userStats] = useState({
    totalRides: 42,
    moneySaved: 285,
    rating: 4.8,
    co2Saved: 125
  });

  const [hasActiveRide, setHasActiveRide] = useState(false);
  const [showWelcomeBanner, setShowWelcomeBanner] = useState(false);
  const [showRideStatus, setShowRideStatus] = useState(false);

  useEffect(() => {
    setHasActiveRide(activeRides?.length > 0);
  }, [activeRides]);

  const toggleWelcomeBanner = () => {
    setShowWelcomeBanner(!showWelcomeBanner);
  };

  const toggleRideStatus = () => {
    setShowRideStatus(!showRideStatus);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header onToggleRideStatus={toggleRideStatus} hasActiveRide={hasActiveRide} />
      <ActiveRideStatusBar 
        isVisible={hasActiveRide} 
        isCollapsed={!showRideStatus}
      />
      <main className={`${hasActiveRide && showRideStatus ? 'pt-32' : 'pt-16'} pb-20 md:pb-8`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Welcome Section */}
          <div className="mb-8">
            <WelcomeHeader 
              user={user} 
              isVisible={showWelcomeBanner}
              onToggle={toggleWelcomeBanner}
            />
          </div>

          {/* Active Rides Section */}
          {activeRides?.length > 0 && (
            <div className="mb-8">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold text-foreground">Active Rides</h2>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {activeRides?.map((ride) => (
                  <ActiveRideCard key={ride?.id} ride={ride} />
                ))}
              </div>
            </div>
          )}

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
            {/* Left Column - Quick Actions */}
            <div className="lg:col-span-1">
              <QuickActionPanel />
            </div>

            {/* Middle Column - Upcoming Rides */}
            <div className="lg:col-span-1">
              <UpcomingRidesCard upcomingRides={upcomingRides} />
            </div>

            {/* Right Column - User Stats */}
            <div className="lg:col-span-1">
              <UserStatsCard userStats={userStats} />
            </div>
          </div>

          {/* Activity Feed Section */}
          <div className="mb-8">
            <ActivityFeed />
          </div>
        </div>
      </main>
    </div>
  );
};

export default UserDashboard;