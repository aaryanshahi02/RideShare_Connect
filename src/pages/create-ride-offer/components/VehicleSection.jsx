import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Select from '../../../components/ui/Select';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';

const VehicleSection = ({ formData, updateFormData }) => {
  const [showAddVehicle, setShowAddVehicle] = useState(false);

  const registeredVehicles = [
    {
      value: 'vehicle-1',
      label: 'Honda Civic 2020 - ABC 123',
      description: '4 seats available',
      details: {
        make: 'Honda',
        model: 'Civic',
        year: 2020,
        licensePlate: 'ABC 123',
        color: 'Silver',
        seats: 4,
        fuelType: 'Gasoline',
        comfort: 'Standard'
      }
    },
    {
      value: 'vehicle-2',
      label: 'Toyota Camry 2019 - XYZ 789',
      description: '4 seats available',
      details: {
        make: 'Toyota',
        model: 'Camry',
        year: 2019,
        licensePlate: 'XYZ 789',
        color: 'Black',
        seats: 4,
        fuelType: 'Gasoline',
        comfort: 'Comfort'
      }
    }
  ];

  const comfortLevels = [
    { value: 'basic', label: 'Basic', description: 'Standard vehicle, no extras' },
    { value: 'standard', label: 'Standard', description: 'Air conditioning, music' },
    { value: 'comfort', label: 'Comfort', description: 'Premium features, extra space' },
    { value: 'luxury', label: 'Luxury', description: 'High-end vehicle with all amenities' }
  ];

  const selectedVehicle = registeredVehicles?.find(v => v?.value === formData?.selectedVehicle);

  const handleVehicleChange = (vehicleId) => {
    updateFormData('selectedVehicle', vehicleId);
    const vehicle = registeredVehicles?.find(v => v?.value === vehicleId);
    if (vehicle) {
      updateFormData('availableSeats', vehicle?.details?.seats);
      updateFormData('comfortLevel', vehicle?.details?.comfort?.toLowerCase());
    }
  };

  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-2">
          <Icon name="Car" size={20} className="text-primary" />
          <h3 className="text-lg font-semibold text-foreground">Vehicle Selection</h3>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={() => setShowAddVehicle(true)}
          iconName="Plus"
          iconPosition="left"
        >
          Add Vehicle
        </Button>
      </div>
      <div className="space-y-4">
        <Select
          label="Select your vehicle"
          placeholder="Choose a registered vehicle"
          options={registeredVehicles}
          value={formData?.selectedVehicle}
          onChange={handleVehicleChange}
          required
        />

        {selectedVehicle && (
          <div className="bg-muted rounded-lg p-4">
            <div className="flex items-start space-x-4">
              <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center">
                <Icon name="Car" size={24} className="text-primary" />
              </div>
              <div className="flex-1">
                <h4 className="font-medium text-foreground">
                  {selectedVehicle?.details?.make} {selectedVehicle?.details?.model} {selectedVehicle?.details?.year}
                </h4>
                <p className="text-sm text-muted-foreground">
                  {selectedVehicle?.details?.color} • {selectedVehicle?.details?.licensePlate}
                </p>
                <div className="flex items-center space-x-4 mt-2">
                  <div className="flex items-center space-x-1">
                    <Icon name="Users" size={16} className="text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">
                      {selectedVehicle?.details?.seats} seats
                    </span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Icon name="Fuel" size={16} className="text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">
                      {selectedVehicle?.details?.fuelType}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="Available seats"
            type="number"
            min="1"
            max={selectedVehicle?.details?.seats || 4}
            value={formData?.availableSeats}
            onChange={(e) => updateFormData('availableSeats', parseInt(e?.target?.value))}
            description={`Maximum ${selectedVehicle?.details?.seats || 4} seats in this vehicle`}
            required
          />

          <Select
            label="Comfort level"
            placeholder="Select comfort level"
            options={comfortLevels}
            value={formData?.comfortLevel}
            onChange={(value) => updateFormData('comfortLevel', value)}
            required
          />
        </div>

        {/* Vehicle Features */}
        <div className="space-y-3">
          <label className="block text-sm font-medium text-foreground">
            Vehicle features (optional)
          </label>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {[
              { key: 'airConditioning', label: 'Air Conditioning', icon: 'Wind' },
              { key: 'musicSystem', label: 'Music System', icon: 'Music' },
              { key: 'phoneCharger', label: 'Phone Charger', icon: 'Battery' },
              { key: 'wifiHotspot', label: 'WiFi Hotspot', icon: 'Wifi' },
              { key: 'petFriendly', label: 'Pet Friendly', icon: 'Heart' },
              { key: 'smokingAllowed', label: 'Smoking Allowed', icon: 'Cigarette' }
            ]?.map((feature) => (
              <label key={feature?.key} className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData?.vehicleFeatures?.[feature?.key] || false}
                  onChange={(e) => updateFormData('vehicleFeatures', {
                    ...formData?.vehicleFeatures,
                    [feature?.key]: e?.target?.checked
                  })}
                  className="rounded border-border text-primary focus:ring-primary"
                />
                <Icon name={feature?.icon} size={16} className="text-muted-foreground" />
                <span className="text-sm text-foreground">{feature?.label}</span>
              </label>
            ))}
          </div>
        </div>
      </div>
      {/* Add Vehicle Modal Placeholder */}
      {showAddVehicle && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-card rounded-lg p-6 w-full max-w-md mx-4">
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-lg font-semibold text-foreground">Add New Vehicle</h4>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setShowAddVehicle(false)}
              >
                <Icon name="X" size={20} />
              </Button>
            </div>
            <p className="text-muted-foreground text-sm mb-4">
              Vehicle registration is required for verification. This feature will redirect you to the vehicle management page.
            </p>
            <div className="flex space-x-3">
              <Button
                variant="outline"
                onClick={() => setShowAddVehicle(false)}
                className="flex-1"
              >
                Cancel
              </Button>
              <Button
                onClick={() => {
                  setShowAddVehicle(false);
                  // In real app, navigate to vehicle registration
                }}
                className="flex-1"
              >
                Continue
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default VehicleSection;