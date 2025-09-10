import React from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const QuickActionPanel = () => {
  const navigate = useNavigate();

  const quickActions = [
    {
      id: 'find-rides',
      title: 'Find Rides',
      description: 'Search for available rides',
      icon: 'Search',
      color: 'bg-primary text-primary-foreground',
      hoverColor: 'hover:bg-primary/90',
      route: '/ride-search'
    },
    {
      id: 'offer-ride',
      title: 'Offer Ride',
      description: 'Share your journey',
      icon: 'Plus',
      color: 'bg-secondary text-secondary-foreground',
      hoverColor: 'hover:bg-secondary/90',
      route: '/create-ride-offer'
    }
  ];

  const handleActionClick = (route) => {
    navigate(route);
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 card-elevation-1">
      <div className="mb-4">
        <h2 className="text-lg font-semibold text-foreground">Quick Actions</h2>
        <p className="text-sm text-muted-foreground">Get started with your next ride</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {quickActions?.map((action) => (
          <button
            key={action?.id}
            onClick={() => handleActionClick(action?.route)}
            className={`${action?.color} ${action?.hoverColor} rounded-lg p-4 text-left transition-all duration-200 hover-lift group`}
          >
            <div className="flex items-start space-x-3">
              <div className="p-2 bg-white/20 rounded-lg group-hover:bg-white/30 transition-colors">
                <Icon name={action?.icon} size={24} />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-base mb-1">{action?.title}</h3>
                <p className="text-sm opacity-90">{action?.description}</p>
              </div>
              <Icon name="ArrowRight" size={20} className="opacity-70 group-hover:opacity-100 transition-opacity" />
            </div>
          </button>
        ))}
      </div>
      {/* Additional Quick Links */}
      <div className="mt-6 pt-4 border-t border-border">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigate('/my-rides')}
            iconName="History"
            iconPosition="left"
            iconSize={16}
            className="justify-start"
          >
            My Rides
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigate('/ride-search')}
            iconName="MapPin"
            iconPosition="left"
            iconSize={16}
            className="justify-start"
          >
            Nearby
          </Button>
          <Button
            variant="ghost"
            size="sm"
            iconName="CreditCard"
            iconPosition="left"
            iconSize={16}
            className="justify-start"
          >
            Payments
          </Button>
          <Button
            variant="ghost"
            size="sm"
            iconName="Settings"
            iconPosition="left"
            iconSize={16}
            className="justify-start"
          >
            Settings
          </Button>
        </div>
      </div>
    </div>
  );
};

export default QuickActionPanel;