import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ActivityFeed = () => {
  const navigate = useNavigate();
  const [showAll, setShowAll] = useState(false);

  const activities = [
    {
      id: 1,
      type: 'ride_completed',
      title: 'Ride completed',
      description: 'Trip to Town completed successfully',
      timestamp: new Date(Date.now() - 1800000), // 30 minutes ago
      icon: 'CheckCircle',
      iconColor: 'text-success',
      actionable: true,
      rideId: 'ride-456'
    },
    {
      id: 2,
      type: 'message_received',
      title: 'New message',
      description: 'Sarah sent you a message about tomorrow\'s ride',
      timestamp: new Date(Date.now() - 3600000), // 1 hour ago
      icon: 'MessageCircle',
      iconColor: 'text-primary',
      actionable: false
    },
    {
      id: 3,
      type: 'ride_request',
      title: 'Ride request received',
      description: 'Mukul wants to join your ride to Airport',
      timestamp: new Date(Date.now() - 7200000), // 2 hours ago
      icon: 'UserPlus',
      iconColor: 'text-warning',
      actionable: true,
      rideId: 'ride-789'
    },
    {
      id: 4,
      type: 'payment_received',
      title: 'Payment received',
      description: 'You received Rs.15.75 for your last ride',
      timestamp: new Date(Date.now() - 14400000), // 4 hours ago
      icon: 'DollarSign',
      iconColor: 'text-success',
      actionable: false
    },
    {
      id: 5,
      type: 'ride_cancelled',
      title: 'Ride cancelled',
      description: 'Your ride to Mall has been cancelled by driver',
      timestamp: new Date(Date.now() - 21600000), // 6 hours ago
      icon: 'XCircle',
      iconColor: 'text-error',
      actionable: false
    },
    {
      id: 6,
      type: 'rating_received',
      title: 'New rating',
      description: 'You received a 5-star rating from Mayank',
      timestamp: new Date(Date.now() - 28800000), // 8 hours ago
      icon: 'Star',
      iconColor: 'text-warning',
      actionable: false
    }
  ];

  const formatTimestamp = (timestamp) => {
    const now = new Date();
    const diff = now - timestamp;
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 60) {
      return `${minutes}m ago`;
    } else if (hours < 24) {
      return `${hours}h ago`;
    } else {
      return `${days}d ago`;
    }
  };

  const handleActivityClick = (activity) => {
    if (activity?.actionable) {
      if (activity?.type === 'ride_completed' || activity?.type === 'ride_request') {
        navigate('/ride-details');
      }
    }
  };

  const displayedActivities = showAll ? activities : activities?.slice(0, 4);

  return (
    <div className="bg-card border border-border rounded-lg p-6 card-elevation-1">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-lg font-semibold text-foreground">Recent Activity</h2>
          <p className="text-sm text-muted-foreground">Stay updated with your ride activities</p>
        </div>
        <Button
          variant="ghost"
          size="sm"
          iconName="RefreshCw"
          iconSize={16}
        >
          Refresh
        </Button>
      </div>
      <div className="space-y-4">
        {displayedActivities?.map((activity, index) => (
          <div
            key={activity?.id}
            className={`flex items-start space-x-3 p-3 rounded-lg transition-colors ${
              activity?.actionable 
                ? 'hover:bg-muted cursor-pointer' :'bg-muted/30'
            } ${index !== displayedActivities?.length - 1 ? 'border-b border-border pb-4' : ''}`}
            onClick={() => handleActivityClick(activity)}
          >
            <div className={`${activity?.iconColor} mt-1`}>
              <Icon name={activity?.icon} size={18} />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <p className="text-sm font-medium text-foreground">{activity?.title}</p>
                  <p className="text-sm text-muted-foreground mt-1">{activity?.description}</p>
                </div>
                <div className="flex items-center space-x-2 ml-2">
                  <span className="text-xs text-muted-foreground whitespace-nowrap">
                    {formatTimestamp(activity?.timestamp)}
                  </span>
                  {activity?.actionable && (
                    <Icon name="ChevronRight" size={14} className="text-muted-foreground" />
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      {activities?.length > 4 && (
        <div className="mt-4 pt-4 border-t border-border">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowAll(!showAll)}
            iconName={showAll ? "ChevronUp" : "ChevronDown"}
            iconPosition="right"
            fullWidth
          >
            {showAll ? 'Show Less' : `Show All (${activities?.length - 4} more)`}
          </Button>
        </div>
      )}
    </div>
  );
};

export default ActivityFeed;