import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';
import { Checkbox } from '../../../components/ui/Checkbox';

const PricingSection = ({ formData, updateFormData }) => {
  const [pricingMode, setPricingMode] = useState('auto'); // 'auto' or 'manual'
  const [costBreakdown, setCostBreakdown] = useState({
    fuel: 0,
    tolls: 0,
    parking: 0,
    maintenance: 0
  });

  useEffect(() => {
    if (pricingMode === 'auto' && formData?.routeInfo) {
      calculateAutomaticPricing();
    }
  }, [pricingMode, formData?.routeInfo, formData?.availableSeats]);

  const calculateAutomaticPricing = () => {
    if (!formData?.routeInfo) return;

    const distance = formData?.routeInfo?.distance;
    const fuelCost = parseFloat(formData?.routeInfo?.estimatedFuel);
    const tollsEstimate = distance > 100 ? 15 : distance > 50 ? 8 : 0;
    const maintenanceCost = distance * 0.05;
    
    const breakdown = {
      fuel: fuelCost,
      tolls: tollsEstimate,
      parking: 5,
      maintenance: maintenanceCost
    };

    setCostBreakdown(breakdown);

    const totalCost = Object.values(breakdown)?.reduce((sum, cost) => sum + cost, 0);
    const pricePerSeat = (totalCost / (formData?.availableSeats || 1) * 1.1)?.toFixed(2); // 10% margin

    updateFormData('pricePerSeat', pricePerSeat);
    updateFormData('totalEarnings', (pricePerSeat * (formData?.availableSeats || 1))?.toFixed(2));
  };

  const handleManualPriceChange = (price) => {
    updateFormData('pricePerSeat', price);
    updateFormData('totalEarnings', (price * (formData?.availableSeats || 1))?.toFixed(2));
  };

  const pricingPresets = [
    { label: 'Budget', multiplier: 0.8, description: 'Lower price to attract more riders' },
    { label: 'Standard', multiplier: 1.0, description: 'Recommended market price' },
    { label: 'Premium', multiplier: 1.3, description: 'Higher price for premium service' }
  ];

  const applyPricingPreset = (multiplier) => {
    const baseCost = Object.values(costBreakdown)?.reduce((sum, cost) => sum + cost, 0);
    const adjustedPrice = ((baseCost / (formData?.availableSeats || 1)) * multiplier)?.toFixed(2);
    handleManualPriceChange(adjustedPrice);
  };

  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <div className="flex items-center space-x-2 mb-6">
        <Icon name="DollarSign" size={20} className="text-primary" />
        <h3 className="text-lg font-semibold text-foreground">Pricing & Costs</h3>
      </div>
      {/* Pricing Mode Selection */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-foreground mb-3">
          Pricing method
        </label>
        <div className="flex space-x-3">
          <Button
            variant={pricingMode === 'auto' ? 'default' : 'outline'}
            onClick={() => setPricingMode('auto')}
            iconName="Calculator"
            iconPosition="left"
            className="flex-1"
          >
            Auto Calculate
          </Button>
          <Button
            variant={pricingMode === 'manual' ? 'default' : 'outline'}
            onClick={() => setPricingMode('manual')}
            iconName="Edit"
            iconPosition="left"
            className="flex-1"
          >
            Set Manually
          </Button>
        </div>
      </div>
      {pricingMode === 'auto' && formData?.routeInfo && (
        <div className="mb-6">
          <h4 className="font-medium text-foreground mb-3">Cost Breakdown</h4>
          <div className="bg-muted rounded-lg p-4 space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Fuel cost</span>
              <span className="font-medium text-foreground">Rs.{costBreakdown?.fuel?.toFixed(2)}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Tolls (estimated)</span>
              <span className="font-medium text-foreground">Rs.{costBreakdown?.tolls?.toFixed(2)}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Parking</span>
              <span className="font-medium text-foreground">Rs.{costBreakdown?.parking?.toFixed(2)}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Maintenance</span>
              <span className="font-medium text-foreground">Rs.{costBreakdown?.maintenance?.toFixed(2)}</span>
            </div>
            <div className="border-t border-border pt-2">
              <div className="flex justify-between items-center">
                <span className="font-medium text-foreground">Total trip cost</span>
                <span className="font-bold text-foreground">
                  Rs.{Object.values(costBreakdown)?.reduce((sum, cost) => sum + cost, 0)?.toFixed(2)}
                </span>
              </div>
            </div>
          </div>

          {/* Pricing Presets */}
          <div className="mt-4">
            <label className="block text-sm font-medium text-foreground mb-3">
              Quick pricing options
            </label>
            <div className="grid grid-cols-3 gap-3">
              {pricingPresets?.map((preset) => (
                <Button
                  key={preset?.label}
                  variant="outline"
                  onClick={() => applyPricingPreset(preset?.multiplier)}
                  className="flex flex-col h-auto py-3"
                >
                  <span className="font-medium">{preset?.label}</span>
                  <span className="text-xs text-muted-foreground mt-1">
                    {preset?.description}
                  </span>
                </Button>
              ))}
            </div>
          </div>
        </div>
      )}
      {/* Price Per Seat */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <Input
          label="Price per seat"
          type="number"
          min="1"
          step="0.50"
          value={formData?.pricePerSeat}
          onChange={(e) => handleManualPriceChange(e?.target?.value)}
          description="Amount each passenger will pay"
          required
        />

        <div className="space-y-2">
          <label className="block text-sm font-medium text-foreground">
            Total earnings
          </label>
          <div className="h-10 px-3 py-2 bg-muted border border-border rounded-md flex items-center">
            <span className="text-lg font-bold text-success">
              Rs.{formData?.totalEarnings || '0.00'}
            </span>
          </div>
          <p className="text-xs text-muted-foreground">
            For {formData?.availableSeats || 0} passengers
          </p>
        </div>
      </div>
      {/* Payment Options */}
      <div className="space-y-4">
        <h4 className="font-medium text-foreground">Payment preferences</h4>
        
        <div className="space-y-3">
          <Checkbox
            label="Accept cash payments"
            description="Allow passengers to pay in cash during the trip"
            checked={formData?.acceptCash || false}
            onChange={(e) => updateFormData('acceptCash', e?.target?.checked)}
          />

          <Checkbox
            label="Require upfront payment"
            description="Passengers must pay when booking (recommended)"
            checked={formData?.requireUpfront || true}
            onChange={(e) => updateFormData('requireUpfront', e?.target?.checked)}
          />

          <Checkbox
            label="Allow partial refunds"
            description="Offer partial refunds for cancellations 24h+ in advance"
            checked={formData?.allowPartialRefunds || false}
            onChange={(e) => updateFormData('allowPartialRefunds', e?.target?.checked)}
          />
        </div>
      </div>
      {/* Cost Splitting Options */}
      <div className="mt-6 pt-6 border-t border-border">
        <h4 className="font-medium text-foreground mb-4">Additional costs</h4>
        <div className="space-y-3">
          <Checkbox
            label="Split toll costs equally"
            description="Divide actual toll costs among all passengers"
            checked={formData?.splitTolls || false}
            onChange={(e) => updateFormData('splitTolls', e?.target?.checked)}
          />

          <Checkbox
            label="Split parking fees"
            description="Share parking costs at destination"
            checked={formData?.splitParking || false}
            onChange={(e) => updateFormData('splitParking', e?.target?.checked)}
          />
        </div>
      </div>
    </div>
  );
};

export default PricingSection;