import React from 'react';
import Icon from '../../../components/AppIcon';

const TripDetails = ({ ride }) => {
  const amenities = [
    { icon: 'Wifi', label: 'WiFi', available: ride?.amenities?.wifi },
    { icon: 'Snowflake', label: 'AC', available: ride?.amenities?.ac },
    { icon: 'Music', label: 'Music', available: ride?.amenities?.music },
    { icon: 'Cigarette', label: 'No Smoking', available: !ride?.amenities?.smoking },
    { icon: 'Dog', label: 'Pets OK', available: ride?.amenities?.pets },
    { icon: 'Package', label: 'Luggage', available: ride?.amenities?.luggage }
  ];

  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <h3 className="font-semibold text-foreground mb-4">Trip Details</h3>
      <div className="space-y-4">
        {/* Basic Info */}
        <div className="grid grid-cols-2 gap-4">
          <div className="flex items-center space-x-2">
            <Icon name="Calendar" size={16} className="text-muted-foreground" />
            <div>
              <p className="text-sm font-medium text-foreground">Date</p>
              <p className="text-sm text-muted-foreground">{ride?.date}</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <Icon name="Clock" size={16} className="text-muted-foreground" />
            <div>
              <p className="text-sm font-medium text-foreground">Departure</p>
              <p className="text-sm text-muted-foreground">{ride?.time}</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <Icon name="Users" size={16} className="text-muted-foreground" />
            <div>
              <p className="text-sm font-medium text-foreground">Available Seats</p>
              <p className="text-sm text-muted-foreground">
                {ride?.availableSeats} of {ride?.totalSeats}
              </p>
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <Icon name="DollarSign" size={16} className="text-muted-foreground" />
            <div>
              <p className="text-sm font-medium text-foreground">Price per seat</p>
              <p className="text-sm text-muted-foreground">Rs.{ride?.pricePerSeat}</p>
            </div>
          </div>
        </div>
        
        {/* Amenities */}
        <div>
          <p className="text-sm font-medium text-foreground mb-3">Amenities & Preferences</p>
          <div className="grid grid-cols-3 gap-3">
            {amenities?.map((amenity) => (
              <div
                key={amenity?.label}
                className={`flex items-center space-x-2 p-2 rounded-lg ${
                  amenity?.available
                    ? 'bg-success/10 text-success' :'bg-muted text-muted-foreground'
                }`}
              >
                <Icon
                  name={amenity?.available ? amenity?.icon : "X"}
                  size={14}
                />
                <span className="text-xs">{amenity?.label}</span>
              </div>
            ))}
          </div>
        </div>
        
        {/* Additional Notes */}
        {ride?.notes && (
          <div>
            <p className="text-sm font-medium text-foreground mb-2">Additional Notes</p>
            <div className="bg-muted/50 rounded-lg p-3">
              <p className="text-sm text-muted-foreground">{ride?.notes}</p>
            </div>
          </div>
        )}
        
        {/* Cancellation Policy */}
        <div>
          <p className="text-sm font-medium text-foreground mb-2">Cancellation Policy</p>
          <div className="bg-warning/10 border border-warning/20 rounded-lg p-3">
            <div className="flex items-start space-x-2">
              <Icon name="AlertTriangle" size={16} className="text-warning mt-0.5" />
              <div className="text-sm text-foreground">
                <p className="font-medium mb-1">Free cancellation until 24h before departure</p>
                <p className="text-muted-foreground">
                  Cancellations within 24 hours may incur a Rs.{ride?.cancellationFee} fee.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TripDetails;