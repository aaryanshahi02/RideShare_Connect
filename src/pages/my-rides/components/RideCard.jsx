import React from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const RideCard = ({ ride, onCancel, onContact, onRate, onRebook }) => {
  const navigate = useNavigate();

  const getStatusConfig = (status) => {
    const configs = {
      confirmed: { color: 'text-success', bg: 'bg-success/10', icon: 'CheckCircle', text: 'Confirmed' },
      pending: { color: 'text-warning', bg: 'bg-warning/10', icon: 'Clock', text: 'Pending' },
      in_progress: { color: 'text-primary', bg: 'bg-primary/10', icon: 'Navigation', text: 'In Progress' },
      completed: { color: 'text-muted-foreground', bg: 'bg-muted', icon: 'Check', text: 'Completed' },
      cancelled: { color: 'text-error', bg: 'bg-error/10', icon: 'X', text: 'Cancelled' },
      rejected: { color: 'text-error', bg: 'bg-error/10', icon: 'XCircle', text: 'Rejected' }
    };
    return configs?.[status] || configs?.pending;
  };

  const statusConfig = getStatusConfig(ride?.status);

  const handleViewDetails = () => {
    navigate('/ride-details', { state: { rideId: ride?.id } });
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date?.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      weekday: 'short'
    });
  };

  const formatTime = (timeString) => {
    const time = new Date(`2000-01-01T${timeString}`);
    return time?.toLocaleTimeString('en-US', { 
      hour: 'numeric', 
      minute: '2-digit',
      hour12: true 
    });
  };

  return (
    <div className="bg-card border border-border rounded-lg p-4 hover:shadow-elevation-2 transition-all duration-200">
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
            <Icon name={ride?.type === 'driver' ? 'Car' : 'User'} size={20} className="text-primary" />
          </div>
          <div>
            <h3 className="font-semibold text-foreground">{ride?.route}</h3>
            <p className="text-sm text-muted-foreground">
              {ride?.type === 'driver' ? 'Offering ride' : 'Booked ride'}
            </p>
          </div>
        </div>
        <div className={`px-2 py-1 rounded-full ${statusConfig?.bg} flex items-center space-x-1`}>
          <Icon name={statusConfig?.icon} size={14} className={statusConfig?.color} />
          <span className={`text-xs font-medium ${statusConfig?.color}`}>
            {statusConfig?.text}
          </span>
        </div>
      </div>
      {/* Route Details */}
      <div className="space-y-2 mb-4">
        <div className="flex items-center space-x-2">
          <Icon name="Circle" size={12} className="text-success" />
          <span className="text-sm text-foreground">{ride?.pickup}</span>
        </div>
        <div className="flex items-center space-x-2 ml-2">
          <div className="w-px h-4 bg-border"></div>
        </div>
        <div className="flex items-center space-x-2">
          <Icon name="MapPin" size={12} className="text-error" />
          <span className="text-sm text-foreground">{ride?.destination}</span>
        </div>
      </div>
      {/* Date, Time, and Details */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4 text-sm">
        <div>
          <p className="text-muted-foreground">Date</p>
          <p className="font-medium text-foreground">{formatDate(ride?.date)}</p>
        </div>
        <div>
          <p className="text-muted-foreground">Time</p>
          <p className="font-medium text-foreground">{formatTime(ride?.time)}</p>
        </div>
        <div>
          <p className="text-muted-foreground">Seats</p>
          <p className="font-medium text-foreground">{ride?.seats}</p>
        </div>
        <div>
          <p className="text-muted-foreground">Price</p>
          <p className="font-medium text-foreground">Rs.{ride?.price}</p>
        </div>
      </div>
      {/* Passengers/Driver Info */}
      {ride?.participants && ride?.participants?.length > 0 && (
        <div className="mb-4">
          <p className="text-sm text-muted-foreground mb-2">
            {ride?.type === 'driver' ? 'Passengers' : 'Driver'}
          </p>
          <div className="flex items-center space-x-2">
            {ride?.participants?.slice(0, 3)?.map((participant, index) => (
              <div key={index} className="flex items-center space-x-2">
                <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center">
                  <Icon name="User" size={12} color="white" />
                </div>
                <span className="text-sm text-foreground">{participant?.name}</span>
              </div>
            ))}
            {ride?.participants?.length > 3 && (
              <span className="text-sm text-muted-foreground">
                +{ride?.participants?.length - 3} more
              </span>
            )}
          </div>
        </div>
      )}
      {/* Rating (for completed rides) */}
      {ride?.status === 'completed' && ride?.rating && (
        <div className="flex items-center space-x-1 mb-4">
          <Icon name="Star" size={16} className="text-warning fill-current" />
          <span className="text-sm font-medium text-foreground">{ride?.rating}</span>
          <span className="text-sm text-muted-foreground">({ride?.reviewCount} reviews)</span>
        </div>
      )}
      {/* Action Buttons */}
      <div className="flex items-center justify-between pt-3 border-t border-border">
        <Button
          variant="ghost"
          size="sm"
          onClick={handleViewDetails}
          iconName="Eye"
          iconPosition="left"
        >
          View Details
        </Button>

        <div className="flex items-center space-x-2">
          {ride?.status === 'confirmed' && (
            <>
              <Button
                variant="outline"
                size="sm"
                onClick={() => onContact(ride)}
                iconName="MessageCircle"
                iconPosition="left"
              >
                Contact
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => onCancel(ride)}
                iconName="X"
                iconPosition="left"
                className="text-error hover:text-error"
              >
                Cancel
              </Button>
            </>
          )}

          {ride?.status === 'in_progress' && (
            <Button
              variant="default"
              size="sm"
              onClick={handleViewDetails}
              iconName="Navigation"
              iconPosition="left"
            >
              Track Ride
            </Button>
          )}

          {ride?.status === 'completed' && !ride?.rated && (
            <Button
              variant="outline"
              size="sm"
              onClick={() => onRate(ride)}
              iconName="Star"
              iconPosition="left"
            >
              Rate
            </Button>
          )}

          {ride?.status === 'completed' && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onRebook(ride)}
              iconName="RotateCcw"
              iconPosition="left"
            >
              Rebook
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};

export default RideCard;