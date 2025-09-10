import React from 'react';
import Icon from '../../../components/AppIcon';

const UserStatsCard = ({ userStats }) => {
  const stats = [
    {
      id: 'total_rides',
      label: 'Total Rides',
      value: userStats?.totalRides,
      icon: 'Car',
      color: 'text-primary',
      bgColor: 'bg-primary/10'
    },
    {
      id: 'money_saved',
      label: 'Money Saved',
      value: `$${userStats?.moneySaved}`,
      icon: 'DollarSign',
      color: 'text-success',
      bgColor: 'bg-success/10'
    },
    {
      id: 'rating',
      label: 'Your Rating',
      value: userStats?.rating,
      icon: 'Star',
      color: 'text-warning',
      bgColor: 'bg-warning/10'
    },
    {
      id: 'co2_saved',
      label: 'CO₂ Saved',
      value: `${userStats?.co2Saved}kg`,
      icon: 'Leaf',
      color: 'text-secondary',
      bgColor: 'bg-secondary/10'
    }
  ];

  return (
    <div className="bg-card border border-border rounded-lg p-6 card-elevation-1">
      <div className="mb-4">
        <h2 className="text-lg font-semibold text-foreground">Your Impact</h2>
        <p className="text-sm text-muted-foreground">Track your ride sharing journey</p>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats?.map((stat) => (
          <div key={stat?.id} className="text-center">
            <div className={`${stat?.bgColor} ${stat?.color} w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-2`}>
              <Icon name={stat?.icon} size={20} />
            </div>
            <p className="text-2xl font-bold text-foreground">{stat?.value}</p>
            <p className="text-xs text-muted-foreground">{stat?.label}</p>
          </div>
        ))}
      </div>
      {/* Progress towards next milestone */}
      <div className="mt-6 pt-4 border-t border-border">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-foreground">Next Milestone</span>
          <span className="text-sm text-muted-foreground">{userStats?.totalRides}/50 rides</span>
        </div>
        <div className="w-full bg-muted rounded-full h-2">
          <div 
            className="bg-primary h-2 rounded-full transition-all duration-500 ease-out"
            style={{ width: `${(userStats?.totalRides / 50) * 100}%` }}
          />
        </div>
        <p className="text-xs text-muted-foreground mt-2">
          {50 - userStats?.totalRides} more rides to unlock Premium benefits
        </p>
      </div>
    </div>
  );
};

export default UserStatsCard;