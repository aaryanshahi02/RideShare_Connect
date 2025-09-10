import React from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const EmptyState = ({ type, hasFilters, onClearFilters }) => {
  const navigate = useNavigate();

  const getEmptyStateConfig = () => {
    if (hasFilters) {
      return {
        icon: 'Search',
        title: 'No rides match your filters',
        description: 'Try adjusting your search criteria or clearing filters to see more results.',
        action: {
          label: 'Clear Filters',
          onClick: onClearFilters,
          variant: 'outline'
        }
      };
    }

    switch (type) {
      case 'upcoming':
        return {
          icon: 'Calendar',
          title: 'No upcoming rides',
          description: 'You don\'t have any confirmed rides or active offers. Start by searching for a ride or creating a new offer.',
          action: {
            label: 'Find a Ride',
            onClick: () => navigate('/ride-search'),
            variant: 'default'
          },
          secondaryAction: {
            label: 'Offer a Ride',
            onClick: () => navigate('/create-ride-offer'),
            variant: 'outline'
          }
        };
      case 'requests':
        return {
          icon: 'Clock',
          title: 'No pending requests',
          description: 'You don\'t have any ride requests waiting for approval. Check back later or create a new ride offer.',
          action: {
            label: 'Create Ride Offer',
            onClick: () => navigate('/create-ride-offer'),
            variant: 'default'
          }
        };
      case 'past':
        return {
          icon: 'History',
          title: 'No ride history',
          description: 'You haven\'t completed any rides yet. Your past trips will appear here once you start using the service.',
          action: {
            label: 'Find Your First Ride',
            onClick: () => navigate('/ride-search'),
            variant: 'default'
          }
        };
      default:
        return {
          icon: 'Car',
          title: 'No rides found',
          description: 'Start your journey by finding a ride or offering one to others.',
          action: {
            label: 'Get Started',
            onClick: () => navigate('/ride-search'),
            variant: 'default'
          }
        };
    }
  };

  const config = getEmptyStateConfig();

  return (
    <div className="flex flex-col items-center justify-center py-16 px-4">
      <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mb-6">
        <Icon name={config?.icon} size={48} className="text-muted-foreground" />
      </div>
      <h3 className="text-xl font-semibold text-foreground mb-2">
        {config?.title}
      </h3>
      <p className="text-muted-foreground text-center max-w-md mb-8">
        {config?.description}
      </p>
      <div className="flex items-center space-x-3">
        <Button
          variant={config?.action?.variant}
          onClick={config?.action?.onClick}
          iconName="Plus"
          iconPosition="left"
        >
          {config?.action?.label}
        </Button>
        
        {config?.secondaryAction && (
          <Button
            variant={config?.secondaryAction?.variant}
            onClick={config?.secondaryAction?.onClick}
            iconName="Search"
            iconPosition="left"
          >
            {config?.secondaryAction?.label}
          </Button>
        )}
      </div>
    </div>
  );
};

export default EmptyState;