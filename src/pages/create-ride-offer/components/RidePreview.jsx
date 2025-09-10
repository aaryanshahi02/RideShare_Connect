import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const RidePreview = ({ formData, onEdit }) => {
  const formatDate = (dateString) => {
    if (!dateString) return 'Not set';
    const date = new Date(dateString);
    return date?.toLocaleDateString('en-US', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  const formatTime = (timeString) => {
    if (!timeString) return 'Not set';
    const [hours, minutes] = timeString?.split(':');
    const date = new Date();
    date?.setHours(parseInt(hours), parseInt(minutes));
    return date?.toLocaleTimeString('en-US', { 
      hour: 'numeric', 
      minute: '2-digit',
      hour12: true 
    });
  };

  const getComfortIcon = (level) => {
    switch (level) {
      case 'luxury': return 'Crown';
      case 'comfort': return 'Star';
      case 'standard': return 'Check';
      default: return 'Car';
    }
  };

  const getFeatureIcon = (feature) => {
    const iconMap = {
      airConditioning: 'Wind',
      musicSystem: 'Music',
      phoneCharger: 'Battery',
      wifiHotspot: 'Wifi',
      petFriendly: 'Heart',
      smokingAllowed: 'Cigarette'
    };
    return iconMap?.[feature] || 'Check';
  };

  const enabledFeatures = formData?.vehicleFeatures ? 
    Object.entries(formData?.vehicleFeatures)?.filter(([key, value]) => value)?.map(([key]) => key) : [];

  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-2">
          <Icon name="Eye" size={20} className="text-primary" />
          <h3 className="text-lg font-semibold text-foreground">Ride Preview</h3>
        </div>
        <Button variant="outline" size="sm" iconName="Edit" iconPosition="left">
          Edit Details
        </Button>
      </div>
      {/* Preview Card - How passengers will see it */}
      <div className="bg-gradient-to-br from-primary/5 to-secondary/5 rounded-lg border border-primary/20 p-6 mb-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <div className="flex items-center space-x-2 mb-2">
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                <Icon name="User" size={20} color="white" />
              </div>
              <div>
                <h4 className="font-semibold text-foreground">John Doe</h4>
                <div className="flex items-center space-x-1">
                  <Icon name="Star" size={14} className="text-warning fill-current" />
                  <span className="text-sm text-muted-foreground">4.8 (127 rides)</span>
                </div>
              </div>
            </div>
            
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <Icon name="Circle" size={12} className="text-success" />
                <span className="text-sm font-medium text-foreground">
                  {formData?.origin || 'Pickup location not set'}
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <Icon name="MapPin" size={12} className="text-error" />
                <span className="text-sm font-medium text-foreground">
                  {formData?.destination || 'Destination not set'}
                </span>
              </div>
            </div>
          </div>

          <div className="text-right">
            <div className="text-2xl font-bold text-primary">
              Rs.{formData?.pricePerSeat || '0.00'}
            </div>
            <div className="text-sm text-muted-foreground">per seat</div>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
          <div className="text-center">
            <Icon name="Calendar" size={16} className="text-muted-foreground mx-auto mb-1" />
            <div className="text-sm font-medium text-foreground">
              {formatDate(formData?.departureDate)}
            </div>
          </div>
          <div className="text-center">
            <Icon name="Clock" size={16} className="text-muted-foreground mx-auto mb-1" />
            <div className="text-sm font-medium text-foreground">
              {formatTime(formData?.departureTime)}
            </div>
          </div>
          <div className="text-center">
            <Icon name="Users" size={16} className="text-muted-foreground mx-auto mb-1" />
            <div className="text-sm font-medium text-foreground">
              {formData?.availableSeats || 0} seats
            </div>
          </div>
          <div className="text-center">
            <Icon name={getComfortIcon(formData?.comfortLevel)} size={16} className="text-muted-foreground mx-auto mb-1" />
            <div className="text-sm font-medium text-foreground capitalize">
              {formData?.comfortLevel || 'Standard'}
            </div>
          </div>
        </div>

        {/* Vehicle Features */}
        {enabledFeatures?.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-4">
            {enabledFeatures?.map((feature) => (
              <div key={feature} className="flex items-center space-x-1 bg-white/50 rounded-full px-3 py-1">
                <Icon name={getFeatureIcon(feature)} size={14} className="text-primary" />
                <span className="text-xs font-medium text-foreground capitalize">
                  {feature?.replace(/([A-Z])/g, ' $1')?.trim()}
                </span>
              </div>
            ))}
          </div>
        )}

        {/* Trip Info */}
        {formData?.routeInfo && (
          <div className="flex items-center justify-between text-sm text-muted-foreground border-t border-border/50 pt-3">
            <span>{formData?.routeInfo?.distance} km</span>
            <span>
              {Math.floor(formData?.routeInfo?.duration / 60)}h {formData?.routeInfo?.duration % 60}m
            </span>
            <span>
              {formData?.instantBooking ? 'Instant booking' : 'Requires approval'}
            </span>
          </div>
        )}
      </div>
      {/* Detailed Information */}
      <div className="space-y-6">
        {/* Passenger Preferences */}
        <div>
          <h4 className="font-medium text-foreground mb-3">Passenger Preferences</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Gender preference</span>
                <span className="text-sm font-medium text-foreground capitalize">
                  {formData?.genderPreference || 'Any'}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Age range</span>
                <span className="text-sm font-medium text-foreground">
                  {formData?.ageRange || 'Any age'}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Smoking policy</span>
                <span className="text-sm font-medium text-foreground capitalize">
                  {formData?.smokingPolicy?.replace('-', ' ') || 'No smoking'}
                </span>
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Music preference</span>
                <span className="text-sm font-medium text-foreground capitalize">
                  {formData?.musicPreference?.replace('-', ' ') || "Driver's choice"}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Small bags allowed</span>
                <span className="text-sm font-medium text-foreground">
                  {formData?.smallBagsAllowed || 1} per passenger
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Large bags allowed</span>
                <span className="text-sm font-medium text-foreground">
                  {formData?.largeBagsAllowed || 1} per passenger
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Payment & Policies */}
        <div>
          <h4 className="font-medium text-foreground mb-3">Payment & Policies</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <Icon 
                  name={formData?.acceptCash ? "Check" : "X"} 
                  size={16} 
                  className={formData?.acceptCash ? "text-success" : "text-error"} 
                />
                <span className="text-sm text-foreground">Cash payments</span>
              </div>
              <div className="flex items-center space-x-2">
                <Icon 
                  name={formData?.requireUpfront ? "Check" : "X"} 
                  size={16} 
                  className={formData?.requireUpfront ? "text-success" : "text-error"} 
                />
                <span className="text-sm text-foreground">Upfront payment required</span>
              </div>
              <div className="flex items-center space-x-2">
                <Icon 
                  name={formData?.allowPartialRefunds ? "Check" : "X"} 
                  size={16} 
                  className={formData?.allowPartialRefunds ? "text-success" : "text-error"} 
                />
                <span className="text-sm text-foreground">Partial refunds allowed</span>
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <Icon 
                  name={formData?.splitTolls ? "Check" : "X"} 
                  size={16} 
                  className={formData?.splitTolls ? "text-success" : "text-error"} 
                />
                <span className="text-sm text-foreground">Split toll costs</span>
              </div>
              <div className="flex items-center space-x-2">
                <Icon 
                  name={formData?.splitParking ? "Check" : "X"} 
                  size={16} 
                  className={formData?.splitParking ? "text-success" : "text-error"} 
                />
                <span className="text-sm text-foreground">Split parking fees</span>
              </div>
              <div className="flex items-center space-x-2">
                <Icon 
                  name={formData?.instantBooking ? "Check" : "X"} 
                  size={16} 
                  className={formData?.instantBooking ? "text-success" : "text-error"} 
                />
                <span className="text-sm text-foreground">Instant booking</span>
              </div>
            </div>
          </div>
        </div>

        {/* Additional Notes */}
        {formData?.additionalNotes && (
          <div>
            <h4 className="font-medium text-foreground mb-2">Additional Notes</h4>
            <p className="text-sm text-muted-foreground bg-muted rounded-lg p-3">
              {formData?.additionalNotes}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default RidePreview;