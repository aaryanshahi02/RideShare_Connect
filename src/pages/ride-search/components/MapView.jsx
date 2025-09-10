import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const MapView = ({ rides, selectedRide, onRideSelect, isVisible }) => {
  const [mapCenter, setMapCenter] = useState({ lat: 40.7128, lng: -74.0060 }); // Default to NYC
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    if (selectedRide && selectedRide?.origin) {
      setMapCenter({
        lat: selectedRide?.origin?.lat || 40.7128,
        lng: selectedRide?.origin?.lng || -74.0060
      });
    }
  }, [selectedRide]);

  const toggleFullscreen = () => {
    setIsFullscreen(!isFullscreen);
  };

  if (!isVisible) {
    return null;
  }

  return (
    <div className={`bg-card border border-border rounded-lg overflow-hidden ${
      isFullscreen ? 'fixed inset-4 z-50' : 'h-96'
    }`}>
      {/* Map Header */}
      <div className="flex items-center justify-between p-4 border-b border-border bg-muted/30">
        <div className="flex items-center space-x-2">
          <Icon name="Map" size={20} className="text-primary" />
          <h3 className="font-semibold text-foreground">Route Map</h3>
          {selectedRide && (
            <span className="text-sm text-muted-foreground">
              • {selectedRide?.origin?.name} to {selectedRide?.destination?.name}
            </span>
          )}
        </div>
        <div className="flex items-center space-x-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleFullscreen}
            iconName={isFullscreen ? "Minimize2" : "Maximize2"}
          />
          {isFullscreen && (
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleFullscreen}
              iconName="X"
            />
          )}
        </div>
      </div>
      {/* Map Container */}
      <div className="relative h-full">
        <iframe
          width="100%"
          height="100%"
          loading="lazy"
          title="Ride Route Map"
          referrerPolicy="no-referrer-when-downgrade"
          src={`https://www.google.com/maps?q=${mapCenter?.lat},${mapCenter?.lng}&z=12&output=embed`}
          className="w-full h-full"
        />

        {/* Map Overlay with Ride Info */}
        {selectedRide && (
          <div className="absolute top-4 left-4 right-4 bg-card/95 backdrop-blur-sm border border-border rounded-lg p-4 shadow-elevation-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                  <Icon name="User" size={20} color="white" />
                </div>
                <div>
                  <p className="font-semibold text-foreground">{selectedRide?.driver?.name}</p>
                  <div className="flex items-center space-x-2">
                    <div className="flex items-center space-x-1">
                      <Icon name="Star" size={14} className="text-warning fill-current" />
                      <span className="text-sm text-muted-foreground">
                        {selectedRide?.driver?.rating}
                      </span>
                    </div>
                    <span className="text-sm text-muted-foreground">•</span>
                    <span className="text-sm text-muted-foreground">
                      {selectedRide?.vehicle?.model}
                    </span>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-xl font-bold text-primary">Rs.{selectedRide?.price}</div>
                <div className="text-sm text-muted-foreground">per person</div>
              </div>
            </div>

            <div className="mt-3 pt-3 border-t border-border">
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center space-x-2">
                  <Icon name="Clock" size={16} className="text-muted-foreground" />
                  <span className="text-muted-foreground">
                    {selectedRide?.duration} • {selectedRide?.distance}
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <Icon name="Users" size={16} className="text-muted-foreground" />
                  <span className="text-muted-foreground">
                    {selectedRide?.availableSeats} seats available
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Ride Markers List */}
        {!selectedRide && rides?.length > 0 && (
          <div className="absolute top-4 right-4 w-64 max-h-80 overflow-y-auto bg-card/95 backdrop-blur-sm border border-border rounded-lg shadow-elevation-2">
            <div className="p-3 border-b border-border">
              <h4 className="font-semibold text-foreground">Available Rides</h4>
              <p className="text-sm text-muted-foreground">{rides?.length} rides found</p>
            </div>
            <div className="space-y-1 p-2">
              {rides?.slice(0, 5)?.map((ride) => (
                <button
                  key={ride?.id}
                  onClick={() => onRideSelect(ride)}
                  className="w-full p-3 text-left hover:bg-muted rounded-lg transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-sm text-foreground">
                        {ride?.driver?.name}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {ride?.origin?.name} → {ride?.destination?.name}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-primary">Rs.{ride?.price}</p>
                      <p className="text-xs text-muted-foreground">
                        {ride?.availableSeats} seats
                      </p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* No Rides Message */}
        {rides?.length === 0 && (
          <div className="absolute inset-0 flex items-center justify-center bg-muted/50">
            <div className="text-center">
              <Icon name="MapPin" size={48} className="text-muted-foreground mx-auto mb-2" />
              <p className="text-muted-foreground">No rides to display on map</p>
              <p className="text-sm text-muted-foreground">Try adjusting your search filters</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MapView;