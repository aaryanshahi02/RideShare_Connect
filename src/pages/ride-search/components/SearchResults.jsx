import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import RideCard from './RideCard';

const SearchResults = ({ 
  rides, 
  isLoading, 
  onRideHover, 
  onRideLeave, 
  onToggleMap, 
  showMap,
  searchQuery 
}) => {
  if (isLoading) {
    return (
      <div className="space-y-4">
        {[...Array(3)]?.map((_, index) => (
          <div key={index} className="bg-card border border-border rounded-lg p-6 animate-pulse">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-muted rounded-full"></div>
                <div className="space-y-2">
                  <div className="h-4 bg-muted rounded w-24"></div>
                  <div className="h-3 bg-muted rounded w-32"></div>
                </div>
              </div>
              <div className="text-right space-y-2">
                <div className="h-6 bg-muted rounded w-16"></div>
                <div className="h-3 bg-muted rounded w-12"></div>
              </div>
            </div>
            <div className="space-y-3">
              <div className="h-4 bg-muted rounded w-full"></div>
              <div className="h-4 bg-muted rounded w-3/4"></div>
              <div className="h-10 bg-muted rounded w-full"></div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (rides?.length === 0 && searchQuery) {
    return (
      <div className="text-center py-12">
        <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
          <Icon name="Search" size={32} className="text-muted-foreground" />
        </div>
        <h3 className="text-lg font-semibold text-foreground mb-2">No rides found</h3>
        <p className="text-muted-foreground mb-6 max-w-md mx-auto">
          We couldn't find any rides matching your search criteria. Try adjusting your filters or search for a different route.
        </p>
        <div className="space-y-3">
          <div className="text-sm text-muted-foreground">Suggestions:</div>
          <ul className="text-sm text-muted-foreground space-y-1">
            <li>• Try different pickup or destination locations</li>
            <li>• Adjust your travel date or time</li>
            <li>• Increase your price range</li>
            <li>• Consider different vehicle types</li>
          </ul>
        </div>
      </div>
    );
  }

  if (rides?.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
          <Icon name="Car" size={32} className="text-muted-foreground" />
        </div>
        <h3 className="text-lg font-semibold text-foreground mb-2">Ready to find your ride?</h3>
        <p className="text-muted-foreground mb-6">
          Enter your pickup and destination locations to discover available rides.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Results Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-foreground">
            {rides?.length} ride{rides?.length === 1 ? '' : 's'} found
          </h2>
          {searchQuery && (
            <p className="text-sm text-muted-foreground mt-1">
              {searchQuery?.origin} → {searchQuery?.destination}
              {searchQuery?.date && ` • ${searchQuery?.date}`}
            </p>
          )}
        </div>
        
        {/* Map Toggle - Desktop Only */}
        <div className="hidden lg:block">
          <Button
            variant={showMap ? "default" : "outline"}
            onClick={onToggleMap}
            iconName="Map"
            iconPosition="left"
          >
            {showMap ? 'Hide Map' : 'Show Map'}
          </Button>
        </div>
      </div>
      {/* Quick Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4 bg-muted/30 rounded-lg">
        <div className="text-center">
          <div className="text-lg font-semibold text-foreground">
            Rs.{Math.min(...rides?.map(r => r?.price))}
          </div>
          <div className="text-sm text-muted-foreground">Lowest Price</div>
        </div>
        <div className="text-center">
          <div className="text-lg font-semibold text-foreground">
            {Math.max(...rides?.map(r => r?.driver?.rating))?.toFixed(1)}
          </div>
          <div className="text-sm text-muted-foreground">Top Rating</div>
        </div>
        <div className="text-center">
          <div className="text-lg font-semibold text-foreground">
            {rides?.filter(r => r?.instantBooking)?.length}
          </div>
          <div className="text-sm text-muted-foreground">Instant Book</div>
        </div>
        <div className="text-center">
          <div className="text-lg font-semibold text-foreground">
            {rides?.reduce((sum, r) => sum + r?.availableSeats, 0)}
          </div>
          <div className="text-sm text-muted-foreground">Total Seats</div>
        </div>
      </div>
      {/* Ride Cards */}
      <div className="space-y-4">
        {rides?.map((ride) => (
          <RideCard
            key={ride?.id}
            ride={ride}
            onHover={onRideHover}
            onLeave={onRideLeave}
          />
        ))}
      </div>
      {/* Load More Button */}
      {rides?.length >= 10 && (
        <div className="text-center pt-6">
          <Button variant="outline" iconName="ChevronDown" iconPosition="right">
            Load More Rides
          </Button>
        </div>
      )}
    </div>
  );
};

export default SearchResults;