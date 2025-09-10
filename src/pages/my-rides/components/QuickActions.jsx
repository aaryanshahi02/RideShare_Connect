import React from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const QuickActions = ({ activeTab, rideCounts }) => {
  const navigate = useNavigate();

  const getQuickActions = () => {
    switch (activeTab) {
      case 'upcoming':
        return [
          {
            label: 'Find New Ride',
            icon: 'Search',
            onClick: () => navigate('/ride-search'),
            variant: 'default'
          },
          {
            label: 'Offer Ride',
            icon: 'Plus',
            onClick: () => navigate('/create-ride-offer'),
            variant: 'outline'
          }
        ];
      case 'requests':
        return [
          {
            label: 'Create Offer',
            icon: 'Plus',
            onClick: () => navigate('/create-ride-offer'),
            variant: 'default'
          }
        ];
      case 'past':
        return [
          {
            label: 'Book Again',
            icon: 'RotateCcw',
            onClick: () => navigate('/ride-search'),
            variant: 'outline'
          },
          {
            label: 'New Ride',
            icon: 'Search',
            onClick: () => navigate('/ride-search'),
            variant: 'default'
          }
        ];
      default:
        return [];
    }
  };

  const actions = getQuickActions();

  if (actions?.length === 0) {
    return null;
  }

  return (
    <div className="bg-card border border-border rounded-lg p-4 mb-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Icon name="Zap" size={20} className="text-primary" />
          <h3 className="font-semibold text-foreground">Quick Actions</h3>
        </div>
        
        <div className="flex items-center space-x-2">
          {actions?.map((action, index) => (
            <Button
              key={index}
              variant={action?.variant}
              size="sm"
              onClick={action?.onClick}
              iconName={action?.icon}
              iconPosition="left"
            >
              {action?.label}
            </Button>
          ))}
        </div>
      </div>
      {/* Stats Display */}
      <div className="grid grid-cols-3 gap-4 mt-4 pt-4 border-t border-border">
        <div className="text-center">
          <p className="text-2xl font-bold text-primary">{rideCounts?.upcoming || 0}</p>
          <p className="text-sm text-muted-foreground">Upcoming</p>
        </div>
        <div className="text-center">
          <p className="text-2xl font-bold text-warning">{rideCounts?.requests || 0}</p>
          <p className="text-sm text-muted-foreground">Pending</p>
        </div>
        <div className="text-center">
          <p className="text-2xl font-bold text-muted-foreground">{rideCounts?.past || 0}</p>
          <p className="text-sm text-muted-foreground">Completed</p>
        </div>
      </div>
    </div>
  );
};

export default QuickActions;