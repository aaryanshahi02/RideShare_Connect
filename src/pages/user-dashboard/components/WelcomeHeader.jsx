import React from 'react';
import Icon from '../../../components/AppIcon';

const WelcomeHeader = ({ user }) => {
  const getCurrentGreeting = () => {
    const hour = new Date()?.getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  };

  const getWeatherIcon = () => {
    // Mock weather - in real app this would come from weather API
    const conditions = ['Sun', 'Cloud', 'CloudRain'];
    return conditions?.[Math.floor(Math.random() * conditions?.length)];
  };

  return (
    <div className="bg-gradient-to-r from-primary to-primary/80 text-primary-foreground rounded-lg p-6 card-elevation-2">
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <div className="flex items-center space-x-2 mb-2">
            <h1 className="text-2xl font-bold">
              {getCurrentGreeting()}, {user?.firstName}!
            </h1>
            <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
              <Icon name={getWeatherIcon()} size={20} />
            </div>
          </div>
          <p className="text-primary-foreground/80 text-sm">
            Ready for your next journey? Let's get you moving!
          </p>
        </div>
        
        <div className="hidden sm:flex items-center space-x-4">
          <div className="text-right">
            <p className="text-sm text-primary-foreground/80">Current Location</p>
            <p className="font-medium">{user?.currentLocation}</p>
          </div>
          <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
            <Icon name="MapPin" size={24} />
          </div>
        </div>
      </div>
      {/* Quick Stats Bar */}
      <div className="mt-6 pt-4 border-t border-white/20">
        <div className="grid grid-cols-3 gap-4">
          <div className="text-center">
            <p className="text-2xl font-bold">{user?.stats?.activeRides}</p>
            <p className="text-xs text-primary-foreground/80">Active Rides</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold">{user?.stats?.upcomingRides}</p>
            <p className="text-xs text-primary-foreground/80">Upcoming</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold">{user?.stats?.unreadMessages}</p>
            <p className="text-xs text-primary-foreground/80">Messages</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WelcomeHeader;