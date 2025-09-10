import React from 'react';
import Icon from '../../../components/AppIcon';

const MobileTrustSection = () => {
  const trustIndicators = [
    {
      icon: 'Shield',
      text: 'SSL Secured'
    },
    {
      icon: 'UserCheck',
      text: 'Verified Drivers'
    },
    {
      icon: 'Star',
      text: '4.8/5 Rating'
    }
  ];

  return (
    <div className="lg:hidden mt-8 px-4">
      <div className="bg-muted/30 rounded-lg p-4">
        <div className="flex items-center justify-center space-x-6">
          {trustIndicators?.map((indicator, index) => (
            <div key={index} className="flex items-center space-x-2">
              <Icon name={indicator?.icon} size={16} className="text-primary" />
              <span className="text-xs font-medium text-foreground">{indicator?.text}</span>
            </div>
          ))}
        </div>
        
        <div className="mt-4 text-center">
          <p className="text-xs text-muted-foreground">
            Trusted by 50,000+ users • 2M+ rides completed
          </p>
        </div>
      </div>
    </div>
  );
};

export default MobileTrustSection;