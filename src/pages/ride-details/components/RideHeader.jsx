import React from 'react';
import { useNavigate } from 'react-router-dom';

import Button from '../../../components/ui/Button';

const RideHeader = ({ ride }) => {
  const navigate = useNavigate();

  return (
    <div className="bg-card border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between py-4">
          <div className="flex items-center space-x-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => navigate(-1)}
              iconName="ArrowLeft"
            />
            <div>
              <h1 className="text-xl font-semibold text-foreground">
                {ride?.from} → {ride?.to}
              </h1>
              <p className="text-sm text-muted-foreground">
                {ride?.date} • {ride?.time}
              </p>
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <Button
              variant="ghost"
              size="icon"
              iconName="Share2"
            />
            <Button
              variant="ghost"
              size="icon"
              iconName="Heart"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default RideHeader;