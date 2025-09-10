import React from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const UpcomingRidesCard = ({ upcomingRides }) => {
  const navigate = useNavigate();

  const handleViewRide = (rideId) => {
    navigate('/ride-details');
  };

  const handleViewAllRides = () => {
    navigate('/my-rides');
  };

  const formatDate = (date) => {
    return new Intl.DateTimeFormat('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })?.format(date);
  };

  const getRideTypeInfo = (type) => {
    switch (type) {
      case 'passenger':
        return {
          icon: 'User',
          label: 'Passenger',
          color: 'text-primary bg-primary/10'
        };
      case 'driver':
        return {
          icon: 'Car',
          label: 'Driver',
          color: 'text-secondary bg-secondary/10'
        };
      default:
        return {
          icon: 'Car',
          label: 'Ride',
          color: 'text-primary bg-primary/10'
        };
    }
  };

  if (!upcomingRides || upcomingRides?.length === 0) {
    return (
      <div className="bg-card border border-border rounded-lg p-6 card-elevation-1">
        <div className="mb-4">
          <h2 className="text-lg font-semibold text-foreground">Upcoming Rides</h2>
          <p className="text-sm text-muted-foreground">Your scheduled rides</p>
        </div>
        
        <div className="text-center py-8">
          <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
            <Icon name="Calendar" size={24} className="text-muted-foreground" />
          </div>
          <p className="text-sm text-muted-foreground mb-4">No upcoming rides scheduled</p>
          <Button
            variant="outline"
            onClick={() => navigate('/ride-search')}
            iconName="Search"
            iconPosition="left"
          >
            Find Rides
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-card border border-border rounded-lg p-6 card-elevation-1">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-lg font-semibold text-foreground">Upcoming Rides</h2>
          <p className="text-sm text-muted-foreground">Your scheduled rides</p>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={handleViewAllRides}
          iconName="ExternalLink"
          iconSize={16}
        >
          View All
        </Button>
      </div>
      <div className="space-y-4">
        {upcomingRides?.slice(0, 3)?.map((ride) => {
          const typeInfo = getRideTypeInfo(ride?.type);
          
          return (
            <div
              key={ride?.id}
              className="border border-border rounded-lg p-4 hover:bg-muted/30 transition-colors cursor-pointer"
              onClick={() => handleViewRide(ride?.id)}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center space-x-2">
                  <div className={`px-2 py-1 rounded-full ${typeInfo?.color} flex items-center space-x-1`}>
                    <Icon name={typeInfo?.icon} size={12} />
                    <span className="text-xs font-medium">{typeInfo?.label}</span>
                  </div>
                  <span className="text-xs text-muted-foreground">#{ride?.id}</span>
                </div>
                <span className="text-xs text-muted-foreground">
                  {formatDate(ride?.dateTime)}
                </span>
              </div>
              <div className="space-y-2">
                <div className="flex items-start space-x-2">
                  <Icon name="Circle" size={10} className="text-success mt-1.5" />
                  <div className="flex-1">
                    <p className="text-sm font-medium text-foreground">{ride?.pickup}</p>
                  </div>
                </div>
                <div className="ml-2 border-l-2 border-dashed border-muted h-3"></div>
                <div className="flex items-start space-x-2">
                  <Icon name="MapPin" size={10} className="text-error mt-1.5" />
                  <div className="flex-1">
                    <p className="text-sm font-medium text-foreground">{ride?.destination}</p>
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between mt-3 pt-3 border-t border-border">
                <div className="flex items-center space-x-2">
                  {ride?.type === 'passenger' && ride?.driver && (
                    <>
                      <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center">
                        <Icon name="User" size={12} color="white" />
                      </div>
                      <span className="text-sm text-foreground">{ride?.driver?.name}</span>
                    </>
                  )}
                  {ride?.type === 'driver' && (
                    <span className="text-sm text-foreground">
                      {ride?.passengers} passenger{ride?.passengers !== 1 ? 's' : ''}
                    </span>
                  )}
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-sm font-semibold text-foreground">{ride?.fare}</span>
                  <Icon name="ChevronRight" size={16} className="text-muted-foreground" />
                </div>
              </div>
            </div>
          );
        })}
      </div>
      {upcomingRides?.length > 3 && (
        <div className="mt-4 pt-4 border-t border-border">
          <Button
            variant="ghost"
            size="sm"
            onClick={handleViewAllRides}
            fullWidth
          >
            View {upcomingRides?.length - 3} more upcoming rides
          </Button>
        </div>
      )}
    </div>
  );
};

export default UpcomingRidesCard;