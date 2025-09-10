import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Image from '../../../components/AppImage';

const DriverProfile = ({ driver, onMessage }) => {
  const verificationBadges = [
    { type: 'phone', verified: driver?.phoneVerified, label: 'Phone' },
    { type: 'email', verified: driver?.emailVerified, label: 'Email' },
    { type: 'license', verified: driver?.licenseVerified, label: 'License' },
    { type: 'background', verified: driver?.backgroundCheck, label: 'Background' }
  ];

  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <h3 className="font-semibold text-foreground mb-4">Driver Information</h3>
      <div className="flex items-start space-x-4">
        <div className="relative">
          <Image
            src={driver?.photo}
            alt={driver?.name}
            className="w-16 h-16 rounded-full object-cover"
          />
          {driver?.isOnline && (
            <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-success rounded-full border-2 border-card" />
          )}
        </div>
        
        <div className="flex-1">
          <div className="flex items-center space-x-2 mb-1">
            <h4 className="font-semibold text-foreground">{driver?.name}</h4>
            {driver?.isPro && (
              <div className="bg-primary text-primary-foreground text-xs px-2 py-0.5 rounded-full">
                PRO
              </div>
            )}
          </div>
          
          <div className="flex items-center space-x-1 mb-2">
            <div className="flex items-center">
              {[...Array(5)]?.map((_, i) => (
                <Icon
                  key={i}
                  name="Star"
                  size={14}
                  className={`${
                    i < Math.floor(driver?.rating)
                      ? 'text-warning fill-current' :'text-muted-foreground'
                  }`}
                />
              ))}
            </div>
            <span className="text-sm font-medium text-foreground">
              {driver?.rating}
            </span>
            <span className="text-sm text-muted-foreground">
              ({driver?.reviewCount} reviews)
            </span>
          </div>
          
          <p className="text-sm text-muted-foreground mb-3">
            Member since {driver?.memberSince} • {driver?.totalRides} rides completed
          </p>
          
          {/* Vehicle Information */}
          <div className="bg-muted/50 rounded-lg p-3 mb-3">
            <div className="flex items-center space-x-2 mb-2">
              <Icon name="Car" size={16} className="text-muted-foreground" />
              <span className="font-medium text-sm text-foreground">
                {driver?.vehicle?.make} {driver?.vehicle?.model}
              </span>
              <span className="text-sm text-muted-foreground">
                ({driver?.vehicle?.year})
              </span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">
                Color: {driver?.vehicle?.color}
              </span>
              <span className="text-muted-foreground">
                Plate: {driver?.vehicle?.licensePlate}
              </span>
            </div>
          </div>
          
          {/* Verification Badges */}
          <div className="flex flex-wrap gap-2 mb-4">
            {verificationBadges?.map((badge) => (
              <div
                key={badge?.type}
                className={`flex items-center space-x-1 text-xs px-2 py-1 rounded-full ${
                  badge?.verified
                    ? 'bg-success/10 text-success' :'bg-muted text-muted-foreground'
                }`}
              >
                <Icon
                  name={badge?.verified ? "CheckCircle" : "XCircle"}
                  size={12}
                />
                <span>{badge?.label}</span>
              </div>
            ))}
          </div>
          
          {/* Action Buttons */}
          <div className="flex space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={onMessage}
              iconName="MessageCircle"
              iconPosition="left"
              className="flex-1"
            >
              Message
            </Button>
            <Button
              variant="outline"
              size="sm"
              iconName="Phone"
              iconPosition="left"
              className="flex-1"
            >
              Call
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DriverProfile;