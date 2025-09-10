import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const RouteMap = ({ ride }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="bg-card rounded-lg border border-border overflow-hidden">
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-foreground">Route Details</h3>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsExpanded(!isExpanded)}
            iconName={isExpanded ? "ChevronUp" : "ChevronDown"}
            iconPosition="right"
          >
            {isExpanded ? "Collapse" : "Expand"}
          </Button>
        </div>
      </div>
      <div className={`relative ${isExpanded ? 'h-96' : 'h-48'} transition-all duration-300`}>
        <iframe
          width="100%"
          height="100%"
          loading="lazy"
          title="Route Map"
          referrerPolicy="no-referrer-when-downgrade"
          src={`https://www.google.com/maps?q=${ride?.fromCoords?.lat},${ride?.fromCoords?.lng}&z=12&output=embed`}
          className="w-full h-full"
        />
        
        {/* Route Info Overlay */}
        <div className="absolute bottom-4 left-4 right-4">
          <div className="bg-card/95 backdrop-blur-sm rounded-lg p-3 border border-border">
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center space-x-2">
                <Icon name="Clock" size={16} className="text-muted-foreground" />
                <span className="text-foreground">{ride?.duration}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Icon name="Route" size={16} className="text-muted-foreground" />
                <span className="text-foreground">{ride?.distance}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Icon name="Navigation" size={16} className="text-success" />
                <span className="text-foreground">Live Traffic</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Route Points */}
      <div className="p-4 space-y-3">
        <div className="flex items-start space-x-3">
          <div className="w-3 h-3 bg-success rounded-full mt-1.5" />
          <div>
            <p className="font-medium text-sm text-foreground">Pickup Point</p>
            <p className="text-sm text-muted-foreground">{ride?.pickupAddress}</p>
            <p className="text-xs text-muted-foreground">{ride?.time}</p>
          </div>
        </div>
        
        <div className="ml-1.5 border-l-2 border-dashed border-muted h-6" />
        
        <div className="flex items-start space-x-3">
          <div className="w-3 h-3 bg-error rounded-full mt-1.5" />
          <div>
            <p className="font-medium text-sm text-foreground">Drop-off Point</p>
            <p className="text-sm text-muted-foreground">{ride?.dropoffAddress}</p>
            <p className="text-xs text-muted-foreground">
              ETA: {ride?.estimatedArrival}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RouteMap;