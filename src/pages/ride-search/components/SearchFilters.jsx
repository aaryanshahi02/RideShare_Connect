import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import Button from '../../../components/ui/Button';

const SearchFilters = ({ filters, onFiltersChange, onSearch, isLoading }) => {
  const [showAdvanced, setShowAdvanced] = useState(false);

  const vehicleTypes = [
    { value: 'any', label: 'Any Vehicle' },
    { value: 'sedan', label: 'Sedan' },
    { value: 'suv', label: 'SUV' },
    { value: 'hatchback', label: 'Hatchback' },
    { value: 'minivan', label: 'Minivan' }
  ];

  const passengerOptions = [
    { value: '1', label: '1 Passenger' },
    { value: '2', label: '2 Passengers' },
    { value: '3', label: '3 Passengers' },
    { value: '4', label: '4 Passengers' },
    { value: '5+', label: '5+ Passengers' }
  ];

  const sortOptions = [
    { value: 'price_low', label: 'Price: Low to High' },
    { value: 'price_high', label: 'Price: High to Low' },
    { value: 'departure_early', label: 'Departure: Earliest' },
    { value: 'departure_late', label: 'Departure: Latest' },
    { value: 'rating', label: 'Highest Rated' },
    { value: 'duration', label: 'Shortest Duration' }
  ];

  const handleInputChange = (field, value) => {
    onFiltersChange({
      ...filters,
      [field]: value
    });
  };

  const handlePriceRangeChange = (field, value) => {
    onFiltersChange({
      ...filters,
      priceRange: {
        ...filters?.priceRange,
        [field]: value
      }
    });
  };

  const resetFilters = () => {
    onFiltersChange({
      origin: '',
      destination: '',
      date: '',
      time: '',
      passengers: '1',
      priceRange: { min: 0, max: 100 },
      vehicleType: 'any',
      minRating: 0,
      sortBy: 'departure_early'
    });
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 space-y-6">
      {/* Primary Search Fields */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input
          label="From"
          type="text"
          placeholder="Enter pickup location"
          value={filters?.origin}
          onChange={(e) => handleInputChange('origin', e?.target?.value)}
          className="w-full"
        />
        <Input
          label="To"
          type="text"
          placeholder="Enter destination"
          value={filters?.destination}
          onChange={(e) => handleInputChange('destination', e?.target?.value)}
          className="w-full"
        />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Input
          label="Date"
          type="date"
          value={filters?.date}
          onChange={(e) => handleInputChange('date', e?.target?.value)}
          min={new Date()?.toISOString()?.split('T')?.[0]}
          className="w-full"
        />
        <Input
          label="Time"
          type="time"
          value={filters?.time}
          onChange={(e) => handleInputChange('time', e?.target?.value)}
          className="w-full"
        />
        <Select
          label="Passengers"
          options={passengerOptions}
          value={filters?.passengers}
          onChange={(value) => handleInputChange('passengers', value)}
          className="w-full"
        />
      </div>
      {/* Advanced Filters Toggle */}
      <div className="flex items-center justify-between pt-4 border-t border-border">
        <Button
          variant="ghost"
          onClick={() => setShowAdvanced(!showAdvanced)}
          iconName={showAdvanced ? "ChevronUp" : "ChevronDown"}
          iconPosition="right"
        >
          Advanced Filters
        </Button>
        <div className="flex items-center space-x-2">
          <Button variant="outline" onClick={resetFilters}>
            Reset
          </Button>
          <Button 
            variant="default" 
            onClick={onSearch}
            loading={isLoading}
            iconName="Search"
            iconPosition="left"
          >
            Search Rides
          </Button>
        </div>
      </div>
      {/* Advanced Filters */}
      {showAdvanced && (
        <div className="space-y-4 pt-4 border-t border-border">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Price Range */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Price Range</label>
              <div className="flex items-center space-x-2">
                <Input
                  type="number"
                  placeholder="Min"
                  value={filters?.priceRange?.min}
                  onChange={(e) => handlePriceRangeChange('min', parseInt(e?.target?.value) || 0)}
                  className="w-20"
                />
                <span className="text-muted-foreground">to</span>
                <Input
                  type="number"
                  placeholder="Max"
                  value={filters?.priceRange?.max}
                  onChange={(e) => handlePriceRangeChange('max', parseInt(e?.target?.value) || 100)}
                  className="w-20"
                />
                <span className="text-sm text-muted-foreground">USD</span>
              </div>
            </div>

            {/* Vehicle Type */}
            <Select
              label="Vehicle Type"
              options={vehicleTypes}
              value={filters?.vehicleType}
              onChange={(value) => handleInputChange('vehicleType', value)}
              className="w-full"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Minimum Rating */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Minimum Driver Rating</label>
              <div className="flex items-center space-x-2">
                <input
                  type="range"
                  min="0"
                  max="5"
                  step="0.5"
                  value={filters?.minRating}
                  onChange={(e) => handleInputChange('minRating', parseFloat(e?.target?.value))}
                  className="flex-1 h-2 bg-muted rounded-lg appearance-none cursor-pointer"
                />
                <div className="flex items-center space-x-1 min-w-16">
                  <Icon name="Star" size={16} className="text-warning fill-current" />
                  <span className="text-sm font-medium">{filters?.minRating}</span>
                </div>
              </div>
            </div>

            {/* Sort By */}
            <Select
              label="Sort By"
              options={sortOptions}
              value={filters?.sortBy}
              onChange={(value) => handleInputChange('sortBy', value)}
              className="w-full"
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default SearchFilters;