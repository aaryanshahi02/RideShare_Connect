import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const MapPreview = ({ formData }) => {
  const [mapView, setMapView] = useState('route'); // 'route', 'traffic', 'satellite'

  // Mock coordinates for demonstration
  const mockCoordinates = {
    origin: { lat: 40.7128, lng: -74.0060 }, // New York
    destination: { lat: 40.7589, lng: -73.9851 } // Times Square
  };

  const mapViews = [
    { id: 'route', label: 'Route', icon: 'Route' },
    { id: 'traffic', label: 'Traffic', icon: 'AlertTriangle' },
    { id: 'satellite', label: 'Satellite', icon: 'Satellite' }
  ];

  const trafficConditions = [
    { segment: 'Origin to Highway', condition: 'light', time: '5 min', color: 'text-success' },
    { segment: 'Highway (Main Route)', condition: 'moderate', time: '45 min', color: 'text-warning' },
    { segment: 'City Streets to Destination', condition: 'heavy', time: '15 min', color: 'text-error' }
  ];

  if (!formData?.origin || !formData?.destination) {
    return (
      <div className="bg-card rounded-lg border border-border p-6">
        <div className="flex items-center space-x-2 mb-4">
          <Icon name="Map" size={20} className="text-primary" />
          <h3 className="text-lg font-semibold text-foreground">Route Preview</h3>
        </div>
        <div className="flex items-center justify-center h-64 bg-muted rounded-lg">
          <div className="text-center">
            <Icon name="MapPin" size={48} className="text-muted-foreground mx-auto mb-2" />
            <p className="text-muted-foreground">
              Enter origin and destination to see route preview
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <Icon name="Map" size={20} className="text-primary" />
          <h3 className="text-lg font-semibold text-foreground">Route Preview</h3>
        </div>
        
        {/* Map View Toggle */}
        <div className="flex space-x-1">
          {mapViews?.map((view) => (
            <Button
              key={view?.id}
              variant={mapView === view?.id ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setMapView(view?.id)}
              iconName={view?.icon}
              iconPosition="left"
            >
              {view?.label}
            </Button>
          ))}
        </div>
      </div>
      {/* Map Container */}
      <div className="relative h-64 bg-muted rounded-lg overflow-hidden mb-4">
        <iframe
          width="100%"
          height="100%"
          loading="lazy"
          title="Route Preview"
          referrerPolicy="no-referrer-when-downgrade"
          src={`https://www.google.com/maps?q=${mockCoordinates?.origin?.lat},${mockCoordinates?.origin?.lng}&z=12&output=embed`}
          className="border-0"
        />
        
        {/* Map Overlay Controls */}
        <div className="absolute top-3 right-3 flex flex-col space-y-2">
          <Button variant="secondary" size="icon">
            <Icon name="ZoomIn" size={16} />
          </Button>
          <Button variant="secondary" size="icon">
            <Icon name="ZoomOut" size={16} />
          </Button>
          <Button variant="secondary" size="icon">
            <Icon name="Maximize" size={16} />
          </Button>
        </div>

        {/* Route Markers */}
        <div className="absolute top-4 left-4 bg-white rounded-lg shadow-md p-2">
          <div className="flex items-center space-x-2 text-sm">
            <div className="w-3 h-3 bg-success rounded-full"></div>
            <span className="font-medium">Start</span>
          </div>
        </div>
        
        <div className="absolute bottom-4 right-4 bg-white rounded-lg shadow-md p-2">
          <div className="flex items-center space-x-2 text-sm">
            <div className="w-3 h-3 bg-error rounded-full"></div>
            <span className="font-medium">End</span>
          </div>
        </div>
      </div>
      {/* Route Information */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <div className="space-y-3">
          <h4 className="font-medium text-foreground">Route Details</h4>
          <div className="space-y-2">
            <div className="flex items-start space-x-2">
              <Icon name="Circle" size={12} className="text-success mt-1" />
              <div>
                <p className="text-sm font-medium text-foreground">Pickup</p>
                <p className="text-xs text-muted-foreground">{formData?.origin}</p>
              </div>
            </div>
            <div className="flex items-start space-x-2">
              <Icon name="MapPin" size={12} className="text-error mt-1" />
              <div>
                <p className="text-sm font-medium text-foreground">Destination</p>
                <p className="text-xs text-muted-foreground">{formData?.destination}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <h4 className="font-medium text-foreground">Trip Summary</h4>
          {formData?.routeInfo && (
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Distance</span>
                <span className="text-sm font-medium text-foreground">
                  {formData?.routeInfo?.distance} km
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Duration</span>
                <span className="text-sm font-medium text-foreground">
                  {Math.floor(formData?.routeInfo?.duration / 60)}h {formData?.routeInfo?.duration % 60}m
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Fuel Cost</span>
                <span className="text-sm font-medium text-foreground">
                  ${formData?.routeInfo?.estimatedFuel}
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
      {/* Traffic Conditions */}
      {mapView === 'traffic' && (
        <div className="space-y-3">
          <h4 className="font-medium text-foreground">Current Traffic Conditions</h4>
          <div className="space-y-2">
            {trafficConditions?.map((condition, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className={`w-3 h-3 rounded-full ${
                    condition?.condition === 'light' ? 'bg-success' :
                    condition?.condition === 'moderate' ? 'bg-warning' : 'bg-error'
                  }`}></div>
                  <span className="text-sm font-medium text-foreground">
                    {condition?.segment}
                  </span>
                </div>
                <div className="text-right">
                  <span className={`text-sm font-medium ${condition?.color}`}>
                    {condition?.condition}
                  </span>
                  <p className="text-xs text-muted-foreground">{condition?.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
      {/* Alternative Routes */}
      <div className="mt-4 pt-4 border-t border-border">
        <div className="flex items-center justify-between">
          <h4 className="font-medium text-foreground">Alternative Routes</h4>
          <Button variant="outline" size="sm" iconName="RefreshCw" iconPosition="left">
            Refresh
          </Button>
        </div>
        <div className="mt-3 space-y-2">
          <div className="flex items-center justify-between p-2 bg-primary/5 border border-primary/20 rounded-lg">
            <div className="flex items-center space-x-2">
              <Icon name="Route" size={16} className="text-primary" />
              <span className="text-sm font-medium text-foreground">Fastest Route</span>
              <span className="text-xs bg-primary text-primary-foreground px-2 py-1 rounded">
                Current
              </span>
            </div>
            <span className="text-sm text-muted-foreground">
              {formData?.routeInfo?.duration ? `${Math.floor(formData?.routeInfo?.duration / 60)}h ${formData?.routeInfo?.duration % 60}m` : 'Calculating...'}
            </span>
          </div>
          <div className="flex items-center justify-between p-2 hover:bg-muted rounded-lg cursor-pointer">
            <div className="flex items-center space-x-2">
              <Icon name="Route" size={16} className="text-muted-foreground" />
              <span className="text-sm text-foreground">Scenic Route</span>
            </div>
            <span className="text-sm text-muted-foreground">+15 min</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MapPreview;