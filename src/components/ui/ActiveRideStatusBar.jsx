import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const ActiveRideStatusBar = ({ isVisible = true, isCollapsed = false }) => {
  const navigate = useNavigate();
  const [isExpanded, setIsExpanded] = useState(false);
  const [activeRide] = useState({
    id: 'ride-123',
    type: 'passenger', // 'passenger' or 'driver'
    status: 'in_progress', // 'confirmed', 'in_progress', 'arriving'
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
    fare: 'Rs.12.50',
    progress: 65 // percentage
  });

  if (!isVisible || !activeRide || isCollapsed) {
    return null;
  }

  const handleContactDriver = () => {
    // In a real app, this would open a calling interface
    window.open(`tel:${activeRide?.driver?.phone}`);
  };

  const handleViewDetails = () => {
    navigate('/ride-details');
  };

  const getStatusInfo = () => {
    switch (activeRide?.status) {
      case 'confirmed':
        return {
          icon: 'Clock',
          text: 'Driver is on the way',
          color: 'text-warning'
        };
      case 'in_progress':
        return {
          icon: 'Navigation',
          text: 'En route to destination',
          color: 'text-primary'
        };
      case 'arriving':
        return {
          icon: 'MapPin',
          text: 'Arriving soon',
          color: 'text-success'
        };
      default:
        return {
          icon: 'Car',
          text: 'Active ride',
          color: 'text-primary'
        };
    }
  };

  const statusInfo = getStatusInfo();

  return (
    <div className="fixed top-16 left-0 right-0 z-40 bg-card border-b border-border shadow-elevation-2 animate-in slide-in-from-top-2 duration-200">
      {/* Compact View */}
      <div className="px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className={`${statusInfo?.color} pulse-status`}>
              <Icon name={statusInfo?.icon} size={20} />
            </div>
            <div>
              <p className="font-medium text-sm text-foreground">
                {statusInfo?.text}
              </p>
              <p className="text-xs text-muted-foreground">
                ETA: {activeRide?.destination?.estimatedArrival}
              </p>
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsExpanded(!isExpanded)}
              iconName={isExpanded ? "ChevronUp" : "ChevronDown"}
              iconPosition="right"
            >
              Details
            </Button>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mt-3">
          <div className="w-full bg-muted rounded-full h-2">
            <div 
              className="bg-primary h-2 rounded-full transition-all duration-500 ease-out"
              style={{ width: `${activeRide?.progress}%` }}
            />
          </div>
        </div>
      </div>
      {/* Expanded View */}
      {isExpanded && (
        <div className="px-4 pb-4 border-t border-border bg-muted/30">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
            {/* Driver Info */}
            <div className="space-y-3">
              <h4 className="font-medium text-sm text-foreground">Driver Details</h4>
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                  <Icon name="User" size={20} color="white" />
                </div>
                <div>
                  <p className="font-medium text-sm text-foreground">
                    {activeRide?.driver?.name}
                  </p>
                  <div className="flex items-center space-x-1">
                    <Icon name="Star" size={14} className="text-warning fill-current" />
                    <span className="text-xs text-muted-foreground">
                      {activeRide?.driver?.rating}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {activeRide?.driver?.car}
                  </p>
                </div>
              </div>
            </div>

            {/* Trip Info */}
            <div className="space-y-3">
              <h4 className="font-medium text-sm text-foreground">Trip Details</h4>
              <div className="space-y-2">
                <div className="flex items-start space-x-2">
                  <Icon name="Circle" size={12} className="text-success mt-1" />
                  <div>
                    <p className="text-xs font-medium text-foreground">Pickup</p>
                    <p className="text-xs text-muted-foreground">
                      {activeRide?.pickup?.address}
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-2">
                  <Icon name="MapPin" size={12} className="text-error mt-1" />
                  <div>
                    <p className="text-xs font-medium text-foreground">Destination</p>
                    <p className="text-xs text-muted-foreground">
                      {activeRide?.destination?.address}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center justify-between mt-4 pt-3 border-t border-border">
            <div className="flex items-center space-x-2">
              <Button
                variant="outline"
                size="sm"
                onClick={handleContactDriver}
                iconName="Phone"
                iconPosition="left"
              >
                Call Driver
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={handleViewDetails}
                iconName="ExternalLink"
                iconPosition="left"
              >
                View Full Details
              </Button>
            </div>
            <div className="text-right">
              <p className="text-sm font-medium text-foreground">
                {activeRide?.fare}
              </p>
              <p className="text-xs text-muted-foreground">Total fare</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ActiveRideStatusBar;