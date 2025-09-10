import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Image from '../../../components/AppImage';

const RideCard = ({ ride, onHover, onLeave }) => {
  const navigate = useNavigate();
  const [isBooking, setIsBooking] = useState(false);

  const handleBookRide = async () => {
    setIsBooking(true);
    // Simulate booking process
    setTimeout(() => {
      setIsBooking(false);
      navigate('/ride-details', { state: { rideId: ride?.id } });
    }, 1500);
  };

  const handleViewDetails = () => {
    navigate('/ride-details', { state: { rideId: ride?.id } });
  };

  const formatTime = (time) => {
    return new Date(`2000-01-01T${time}`)?.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });
  };

  const getVehicleIcon = (type) => {
    switch (type) {
      case 'sedan': return 'Car';
      case 'suv': return 'Truck';
      case 'hatchback': return 'Car';
      case 'minivan': return 'Bus';
      default: return 'Car';
    }
  };

  return (
    <div 
      className="bg-card border border-border rounded-lg p-6 hover:shadow-elevation-2 transition-all duration-200 hover-lift"
      onMouseEnter={() => onHover && onHover(ride)}
      onMouseLeave={() => onLeave && onLeave()}
    >
      {/* Header with Driver Info */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="relative">
            <Image
              src={ride?.driver?.avatar}
              alt={ride?.driver?.name}
              className="w-12 h-12 rounded-full object-cover"
            />
            {ride?.driver?.isVerified && (
              <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-success rounded-full flex items-center justify-center">
                <Icon name="Check" size={12} color="white" />
              </div>
            )}
          </div>
          <div>
            <h3 className="font-semibold text-foreground">{ride?.driver?.name}</h3>
            <div className="flex items-center space-x-2">
              <div className="flex items-center space-x-1">
                <Icon name="Star" size={14} className="text-warning fill-current" />
                <span className="text-sm text-muted-foreground">
                  {ride?.driver?.rating} ({ride?.driver?.reviewCount})
                </span>
              </div>
              <div className="flex items-center space-x-1">
                <Icon name={getVehicleIcon(ride?.vehicle?.type)} size={14} className="text-muted-foreground" />
                <span className="text-sm text-muted-foreground">{ride?.vehicle?.model}</span>
              </div>
            </div>
          </div>
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold text-primary">Rs.{ride?.price}</div>
          <div className="text-sm text-muted-foreground">per person</div>
        </div>
      </div>
      {/* Route Information */}
      <div className="space-y-3 mb-4">
        <div className="flex items-center space-x-3">
          <div className="flex flex-col items-center space-y-1">
            <div className="w-3 h-3 bg-success rounded-full"></div>
            <div className="w-0.5 h-8 bg-border"></div>
            <div className="w-3 h-3 bg-error rounded-full"></div>
          </div>
          <div className="flex-1 space-y-2">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-foreground">{ride?.origin?.name}</p>
                <p className="text-sm text-muted-foreground">{ride?.origin?.address}</p>
              </div>
              <div className="text-right">
                <p className="font-medium text-foreground">{formatTime(ride?.departureTime)}</p>
                <p className="text-sm text-muted-foreground">{ride?.date}</p>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-foreground">{ride?.destination?.name}</p>
                <p className="text-sm text-muted-foreground">{ride?.destination?.address}</p>
              </div>
              <div className="text-right">
                <p className="font-medium text-foreground">{formatTime(ride?.arrivalTime)}</p>
                <p className="text-sm text-muted-foreground">
                  {ride?.duration} • {ride?.distance}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Additional Info */}
      <div className="flex items-center justify-between mb-4 p-3 bg-muted/50 rounded-lg">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-1">
            <Icon name="Users" size={16} className="text-muted-foreground" />
            <span className="text-sm text-muted-foreground">
              {ride?.availableSeats} seats left
            </span>
          </div>
          <div className="flex items-center space-x-1">
            <Icon name="Clock" size={16} className="text-muted-foreground" />
            <span className="text-sm text-muted-foreground">
              {ride?.duration}
            </span>
          </div>
          <div className="flex items-center space-x-1">
            <Icon name="Navigation" size={16} className="text-muted-foreground" />
            <span className="text-sm text-muted-foreground">
              {ride?.distance}
            </span>
          </div>
        </div>
        {ride?.instantBooking && (
          <div className="flex items-center space-x-1 text-success">
            <Icon name="Zap" size={16} />
            <span className="text-sm font-medium">Instant Book</span>
          </div>
        )}
      </div>
      {/* Amenities */}
      {ride?.amenities && ride?.amenities?.length > 0 && (
        <div className="flex items-center space-x-3 mb-4">
          <span className="text-sm text-muted-foreground">Amenities:</span>
          <div className="flex items-center space-x-2">
            {ride?.amenities?.map((amenity, index) => (
              <div key={index} className="flex items-center space-x-1">
                <Icon 
                  name={amenity?.icon} 
                  size={14} 
                  className="text-muted-foreground" 
                />
                <span className="text-sm text-muted-foreground">{amenity?.name}</span>
              </div>
            ))}
          </div>
        </div>
      )}
      {/* Action Buttons */}
      <div className="flex items-center space-x-3">
        <Button
          variant="outline"
          onClick={handleViewDetails}
          iconName="Eye"
          iconPosition="left"
          className="flex-1"
        >
          View Details
        </Button>
        <Button
          variant="default"
          onClick={handleBookRide}
          loading={isBooking}
          iconName="Calendar"
          iconPosition="left"
          className="flex-1"
          disabled={ride?.availableSeats === 0}
        >
          {ride?.availableSeats === 0 ? 'Fully Booked' : 'Book Now'}
        </Button>
      </div>
      {/* Urgency Indicator */}
      {ride?.availableSeats <= 2 && ride?.availableSeats > 0 && (
        <div className="mt-3 p-2 bg-warning/10 border border-warning/20 rounded-lg">
          <div className="flex items-center space-x-2">
            <Icon name="AlertTriangle" size={16} className="text-warning" />
            <span className="text-sm text-warning font-medium">
              Only {ride?.availableSeats} seat{ride?.availableSeats === 1 ? '' : 's'} left!
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

export default RideCard;