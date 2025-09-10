import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';

const RouteSection = ({ formData, updateFormData, onRouteCalculated }) => {
  const [intermediateStops, setIntermediateStops] = useState([]);
  const [showAddStop, setShowAddStop] = useState(false);

  const handleOriginChange = (e) => {
    updateFormData('origin', e?.target?.value);
    if (e?.target?.value && formData?.destination) {
      calculateRoute();
    }
  };

  const handleDestinationChange = (e) => {
    updateFormData('destination', e?.target?.value);
    if (formData?.origin && e?.target?.value) {
      calculateRoute();
    }
  };

  const calculateRoute = () => {
    // Mock route calculation
    const mockDistance = Math.floor(Math.random() * 200) + 50;
    const mockDuration = Math.floor(mockDistance / 60 * 60);
    onRouteCalculated({
      distance: mockDistance,
      duration: mockDuration,
      estimatedFuel: (mockDistance * 0.08)?.toFixed(2)
    });
  };

  const addIntermediateStop = () => {
    if (intermediateStops?.length < 3) {
      setIntermediateStops([...intermediateStops, { id: Date.now(), location: '' }]);
      setShowAddStop(false);
    }
  };

  const removeIntermediateStop = (id) => {
    setIntermediateStops(intermediateStops?.filter(stop => stop?.id !== id));
  };

  const updateIntermediateStop = (id, location) => {
    setIntermediateStops(intermediateStops?.map(stop => 
      stop?.id === id ? { ...stop, location } : stop
    ));
  };

  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <div className="flex items-center space-x-2 mb-6">
        <Icon name="MapPin" size={20} className="text-primary" />
        <h3 className="text-lg font-semibold text-foreground">Route Planning</h3>
      </div>
      <div className="space-y-4">
        {/* Origin */}
        <div className="relative">
          <Input
            label="Pickup Location"
            type="text"
            placeholder="Enter pickup address or landmark"
            value={formData?.origin}
            onChange={handleOriginChange}
            required
          />
          <div className="absolute left-3 top-9 w-3 h-3 bg-success rounded-full border-2 border-white shadow-sm"></div>
        </div>

        {/* Intermediate Stops */}
        {intermediateStops?.map((stop, index) => (
          <div key={stop?.id} className="relative">
            <Input
              label={`Stop ${index + 1}`}
              type="text"
              placeholder="Enter intermediate stop"
              value={stop?.location}
              onChange={(e) => updateIntermediateStop(stop?.id, e?.target?.value)}
            />
            <div className="absolute left-3 top-9 w-3 h-3 bg-warning rounded-full border-2 border-white shadow-sm"></div>
            <Button
              variant="ghost"
              size="icon"
              className="absolute right-2 top-8"
              onClick={() => removeIntermediateStop(stop?.id)}
            >
              <Icon name="X" size={16} />
            </Button>
          </div>
        ))}

        {/* Add Stop Button */}
        {intermediateStops?.length < 3 && (
          <Button
            variant="outline"
            onClick={addIntermediateStop}
            iconName="Plus"
            iconPosition="left"
            className="w-full"
          >
            Add Intermediate Stop
          </Button>
        )}

        {/* Destination */}
        <div className="relative">
          <Input
            label="Drop-off Location"
            type="text"
            placeholder="Enter destination address or landmark"
            value={formData?.destination}
            onChange={handleDestinationChange}
            required
          />
          <div className="absolute left-3 top-9 w-3 h-3 bg-error rounded-full border-2 border-white shadow-sm"></div>
        </div>

        {/* Route Info */}
        {formData?.routeInfo && (
          <div className="bg-muted rounded-lg p-4 mt-4">
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <p className="text-2xl font-bold text-primary">{formData?.routeInfo?.distance}</p>
                <p className="text-sm text-muted-foreground">km</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-primary">{Math.floor(formData?.routeInfo?.duration / 60)}h {formData?.routeInfo?.duration % 60}m</p>
                <p className="text-sm text-muted-foreground">duration</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-primary">${formData?.routeInfo?.estimatedFuel}</p>
                <p className="text-sm text-muted-foreground">fuel cost</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default RouteSection;