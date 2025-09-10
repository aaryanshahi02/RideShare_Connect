import React from 'react';
import Select from '../../../components/ui/Select';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const FilterControls = ({ 
  filters, 
  onFilterChange, 
  onClearFilters, 
  isExpanded, 
  onToggleExpanded 
}) => {
  const statusOptions = [
    { value: 'all', label: 'All Status' },
    { value: 'confirmed', label: 'Confirmed' },
    { value: 'pending', label: 'Pending' },
    { value: 'in_progress', label: 'In Progress' },
    { value: 'completed', label: 'Completed' },
    { value: 'cancelled', label: 'Cancelled' }
  ];

  const sortOptions = [
    { value: 'date_desc', label: 'Newest First' },
    { value: 'date_asc', label: 'Oldest First' },
    { value: 'price_desc', label: 'Price: High to Low' },
    { value: 'price_asc', label: 'Price: Low to High' },
    { value: 'route', label: 'Route A-Z' }
  ];

  const typeOptions = [
    { value: 'all', label: 'All Types' },
    { value: 'driver', label: 'My Offers' },
    { value: 'passenger', label: 'My Bookings' }
  ];

  const hasActiveFilters = () => {
    return filters?.status !== 'all' || 
           filters?.type !== 'all' || 
           filters?.route !== '' ||
           filters?.dateFrom !== '' ||
           filters?.dateTo !== '';
  };

  return (
    <div className="bg-card border border-border rounded-lg p-4 mb-6">
      {/* Basic Controls */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-4">
          <Select
            options={statusOptions}
            value={filters?.status}
            onChange={(value) => onFilterChange('status', value)}
            placeholder="Filter by status"
            className="w-40"
          />
          
          <Select
            options={sortOptions}
            value={filters?.sort}
            onChange={(value) => onFilterChange('sort', value)}
            placeholder="Sort by"
            className="w-40"
          />
        </div>

        <div className="flex items-center space-x-2">
          {hasActiveFilters() && (
            <Button
              variant="ghost"
              size="sm"
              onClick={onClearFilters}
              iconName="X"
              iconPosition="left"
            >
              Clear Filters
            </Button>
          )}
          
          <Button
            variant="outline"
            size="sm"
            onClick={onToggleExpanded}
            iconName={isExpanded ? "ChevronUp" : "ChevronDown"}
            iconPosition="right"
          >
            {isExpanded ? 'Less Filters' : 'More Filters'}
          </Button>
        </div>
      </div>
      {/* Expanded Controls */}
      {isExpanded && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 pt-4 border-t border-border">
          <Select
            label="Ride Type"
            options={typeOptions}
            value={filters?.type}
            onChange={(value) => onFilterChange('type', value)}
          />

          <Input
            label="Route Search"
            type="text"
            placeholder="Search by route..."
            value={filters?.route}
            onChange={(e) => onFilterChange('route', e?.target?.value)}
          />

          <Input
            label="From Date"
            type="date"
            value={filters?.dateFrom}
            onChange={(e) => onFilterChange('dateFrom', e?.target?.value)}
          />

          <Input
            label="To Date"
            type="date"
            value={filters?.dateTo}
            onChange={(e) => onFilterChange('dateTo', e?.target?.value)}
          />
        </div>
      )}
      {/* Active Filters Display */}
      {hasActiveFilters() && (
        <div className="flex items-center space-x-2 mt-4 pt-4 border-t border-border">
          <Icon name="Filter" size={16} className="text-muted-foreground" />
          <span className="text-sm text-muted-foreground">Active filters:</span>
          
          {filters?.status !== 'all' && (
            <div className="bg-primary/10 text-primary px-2 py-1 rounded-full text-xs flex items-center space-x-1">
              <span>Status: {statusOptions?.find(opt => opt?.value === filters?.status)?.label}</span>
              <button 
                onClick={() => onFilterChange('status', 'all')}
                className="hover:bg-primary/20 rounded-full p-0.5"
              >
                <Icon name="X" size={12} />
              </button>
            </div>
          )}

          {filters?.type !== 'all' && (
            <div className="bg-secondary/10 text-secondary px-2 py-1 rounded-full text-xs flex items-center space-x-1">
              <span>Type: {typeOptions?.find(opt => opt?.value === filters?.type)?.label}</span>
              <button 
                onClick={() => onFilterChange('type', 'all')}
                className="hover:bg-secondary/20 rounded-full p-0.5"
              >
                <Icon name="X" size={12} />
              </button>
            </div>
          )}

          {filters?.route && (
            <div className="bg-accent/10 text-accent px-2 py-1 rounded-full text-xs flex items-center space-x-1">
              <span>Route: {filters?.route}</span>
              <button 
                onClick={() => onFilterChange('route', '')}
                className="hover:bg-accent/20 rounded-full p-0.5"
              >
                <Icon name="X" size={12} />
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default FilterControls;