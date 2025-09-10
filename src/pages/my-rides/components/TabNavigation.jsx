import React from 'react';
import Icon from '../../../components/AppIcon';

const TabNavigation = ({ activeTab, onTabChange, rideCounts }) => {
  const tabs = [
    {
      id: 'upcoming',
      label: 'Upcoming Rides',
      icon: 'Calendar',
      count: rideCounts?.upcoming || 0
    },
    {
      id: 'requests',
      label: 'Ride Requests',
      icon: 'Clock',
      count: rideCounts?.requests || 0
    },
    {
      id: 'past',
      label: 'Past Rides',
      icon: 'History',
      count: rideCounts?.past || 0
    }
  ];

  return (
    <div className="bg-card border border-border rounded-lg p-1 mb-6">
      <div className="flex space-x-1">
        {tabs?.map((tab) => (
          <button
            key={tab?.id}
            onClick={() => onTabChange(tab?.id)}
            className={`flex-1 flex items-center justify-center space-x-2 px-4 py-3 rounded-md transition-all duration-200 ${
              activeTab === tab?.id
                ? 'bg-primary text-primary-foreground shadow-sm'
                : 'text-muted-foreground hover:text-foreground hover:bg-muted'
            }`}
          >
            <Icon 
              name={tab?.icon} 
              size={18} 
              className={activeTab === tab?.id ? 'text-primary-foreground' : 'text-current'} 
            />
            <span className="font-medium">{tab?.label}</span>
            {tab?.count > 0 && (
              <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                activeTab === tab?.id
                  ? 'bg-primary-foreground/20 text-primary-foreground'
                  : 'bg-muted text-muted-foreground'
              }`}>
                {tab?.count}
              </span>
            )}
          </button>
        ))}
      </div>
    </div>
  );
};

export default TabNavigation;