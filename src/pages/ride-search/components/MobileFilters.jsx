import React from 'react';
import Icon from '../../../components/AppIcon';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import Button from '../../../components/ui/Button';

const MobileFilters = ({ isOpen, onClose, filters, onFiltersChange, onSearch, isLoading }) => {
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

  const handleSearch = () => {
    onSearch();
    onClose();
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/50 z-40 md:hidden"
        onClick={onClose}
      />
      {/* Slide-out Panel */}
      <div className="fixed inset-y-0 right-0 w-full max-w-sm bg-background z-50 transform transition-transform duration-300 ease-in-out md:hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border">
          <h2 className="text-lg font-semibold text-foreground">Search Filters</h2>
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            iconName="X"
          />
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-4 space-y-6">
          {/* Location Fields */}
          <div className="space-y-4">
            <Input
              label="From"
              type="text"
              placeholder="Enter pickup location"
              value={filters?.origin}
              onChange={(e) => handleInputChange('origin', e?.target?.value)}
            />
            <Input
              label="To"
              type="text"
              placeholder="Enter destination"
              value={filters?.destination}
              onChange={(e) => handleInputChange('destination', e?.target?.value)}
            />
          </div>

          {/* Date and Time */}
          <div className="space-y-4">
            <Input
              label="Date"
              type="date"
              value={filters?.date}
              onChange={(e) => handleInputChange('date', e?.target?.value)}
              min={new Date()?.toISOString()?.split('T')?.[0]}
            />
            <Input
              label="Time"
              type="time"
              value={filters?.time}
              onChange={(e) => handleInputChange('time', e?.target?.value)}
            />
          </div>

          {/* Passengers */}
          <Select
            label="Passengers"
            options={passengerOptions}
            value={filters?.passengers}
            onChange={(value) => handleInputChange('passengers', value)}
          />

          {/* Price Range */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">Price Range</label>
            <div className="flex items-center space-x-2">
              <Input
                type="number"
                placeholder="Min"
                value={filters?.priceRange?.min}
                onChange={(e) => handlePriceRangeChange('min', parseInt(e?.target?.value) || 0)}
                className="flex-1"
              />
              <span className="text-muted-foreground">to</span>
              <Input
                type="number"
                placeholder="Max"
                value={filters?.priceRange?.max}
                onChange={(e) => handlePriceRangeChange('max', parseInt(e?.target?.value) || 100)}
                className="flex-1"
              />
            </div>
          </div>

          {/* Vehicle Type */}
          <Select
            label="Vehicle Type"
            options={vehicleTypes}
            value={filters?.vehicleType}
            onChange={(value) => handleInputChange('vehicleType', value)}
          />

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
          />
        </div>

        {/* Footer Actions */}
        <div className="p-4 border-t border-border bg-muted/30">
          <div className="flex space-x-3">
            <Button
              variant="outline"
              onClick={resetFilters}
              className="flex-1"
            >
              Reset
            </Button>
            <Button
              variant="default"
              onClick={handleSearch}
              loading={isLoading}
              iconName="Search"
              iconPosition="left"
              className="flex-1"
            >
              Search
            </Button>
          </div>
        </div>
      </div>
    </>
  );
};

export default MobileFilters;