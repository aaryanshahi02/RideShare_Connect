import React from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ActiveRideCard = ({ ride }) => {
  const navigate = useNavigate();

  const getStatusInfo = () => {
    switch (ride?.status) {
      case 'confirmed':
        return {
          icon: 'Clock',
          text: 'Driver confirmed',
          color: 'text-warning bg-warning/10',
          bgColor: 'bg-warning/5'
        };
      case 'in_progress':
        return {
          icon: 'Navigation',
          text: 'En route',
          color: 'text-primary bg-primary/10',
          bgColor: 'bg-primary/5'
        };
      case 'arriving':
        return {
          icon: 'MapPin',
          text: 'Arriving soon',
          color: 'text-success bg-success/10',
          bgColor: 'bg-success/5'
        };
      default:
        return {
          icon: 'Car',
          text: 'Active',
          color: 'text-primary bg-primary/10',
          bgColor: 'bg-primary/5'
        };
    }
  };

  const statusInfo = getStatusInfo();

  const handleViewDetails = () => {
    navigate('/ride-details');
  };

  const handleContactDriver = () => {
    window.open(`tel:${ride?.driver?.phone}`);
  };

  return (
    <div className={`bg-card border border-border rounded-lg p-4 ${statusInfo?.bgColor} hover-lift card-elevation-2`}>
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center space-x-2">
          <div className={`px-2 py-1 rounded-full ${statusInfo?.color} flex items-center space-x-1`}>
            <Icon name={statusInfo?.icon} size={14} />
            <span className="text-xs font-medium">{statusInfo?.text}</span>
          </div>
          <span className="text-xs text-muted-foreground">#{ride?.id}</span>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={handleViewDetails}
          iconName="ExternalLink"
          iconSize={14}
        >
          View
        </Button>
      </div>
      <div className="space-y-3">
        {/* Route Information */}
        <div className="space-y-2">
          <div className="flex items-start space-x-2">
            <Icon name="Circle" size={12} className="text-success mt-1" />
            <div className="flex-1">
              <p className="text-sm font-medium text-foreground">{ride?.pickup?.address}</p>
              <p className="text-xs text-muted-foreground">{ride?.pickup?.time}</p>
            </div>
          </div>
          <div className="ml-2 border-l-2 border-dashed border-muted h-4"></div>
          <div className="flex items-start space-x-2">
            <Icon name="MapPin" size={12} className="text-error mt-1" />
            <div className="flex-1">
              <p className="text-sm font-medium text-foreground">{ride?.destination?.address}</p>
              <p className="text-xs text-muted-foreground">ETA: {ride?.destination?.estimatedArrival}</p>
            </div>
          </div>
        </div>

        {/* Driver Information */}
        <div className="flex items-center justify-between pt-3 border-t border-border">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
              <Icon name="User" size={16} color="white" />
            </div>
            <div>
              <p className="text-sm font-medium text-foreground">{ride?.driver?.name}</p>
              <div className="flex items-center space-x-1">
                <Icon name="Star" size={12} className="text-warning fill-current" />
                <span className="text-xs text-muted-foreground">{ride?.driver?.rating}</span>
                <span className="text-xs text-muted-foreground">•</span>
                <span className="text-xs text-muted-foreground">{ride?.driver?.car}</span>
              </div>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={handleContactDriver}
              iconName="Phone"
              iconSize={14}
            />
            <div className="text-right">
              <p className="text-sm font-semibold text-foreground">{ride?.fare}</p>
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        {ride?.progress && (
          <div className="pt-2">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs text-muted-foreground">Trip Progress</span>
              <span className="text-xs text-muted-foreground">{ride?.progress}%</span>
            </div>
            <div className="w-full bg-muted rounded-full h-2">
              <div 
                className="bg-primary h-2 rounded-full transition-all duration-500 ease-out"
                style={{ width: `${ride?.progress}%` }}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ActiveRideCard;