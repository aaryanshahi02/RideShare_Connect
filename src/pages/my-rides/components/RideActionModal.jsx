import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const RideActionModal = ({ 
  isOpen, 
  onClose, 
  action, 
  ride, 
  onConfirm 
}) => {
  const [rating, setRating] = useState(5);
  const [review, setReview] = useState('');
  const [cancelReason, setCancelReason] = useState('');
  const [message, setMessage] = useState('');

  if (!isOpen || !ride) return null;

  const handleConfirm = () => {
    const data = {
      rideId: ride?.id,
      action,
      ...(action === 'rate' && { rating, review }),
      ...(action === 'cancel' && { reason: cancelReason }),
      ...(action === 'contact' && { message })
    };
    onConfirm(data);
    onClose();
  };

  const renderContent = () => {
    switch (action) {
      case 'cancel':
        return (
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-error/10 rounded-full flex items-center justify-center">
                <Icon name="X" size={24} className="text-error" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-foreground">Cancel Ride</h3>
                <p className="text-sm text-muted-foreground">
                  Are you sure you want to cancel this ride?
                </p>
              </div>
            </div>
            <div className="bg-muted/50 rounded-lg p-3">
              <p className="text-sm font-medium text-foreground mb-1">{ride?.route}</p>
              <p className="text-sm text-muted-foreground">
                {new Date(ride.date)?.toLocaleDateString()} at {ride?.time}
              </p>
            </div>
            <Input
              label="Reason for cancellation (optional)"
              type="text"
              placeholder="Please provide a reason..."
              value={cancelReason}
              onChange={(e) => setCancelReason(e?.target?.value)}
            />
            <div className="bg-warning/10 border border-warning/20 rounded-lg p-3">
              <div className="flex items-start space-x-2">
                <Icon name="AlertTriangle" size={16} className="text-warning mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-warning">Cancellation Policy</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Cancelling within 2 hours of departure may result in a cancellation fee.
                  </p>
                </div>
              </div>
            </div>
          </div>
        );

      case 'rate':
        return (
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-warning/10 rounded-full flex items-center justify-center">
                <Icon name="Star" size={24} className="text-warning" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-foreground">Rate Your Ride</h3>
                <p className="text-sm text-muted-foreground">
                  How was your experience?
                </p>
              </div>
            </div>
            <div className="bg-muted/50 rounded-lg p-3">
              <p className="text-sm font-medium text-foreground mb-1">{ride?.route}</p>
              <p className="text-sm text-muted-foreground">
                {new Date(ride.date)?.toLocaleDateString()} at {ride?.time}
              </p>
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Rating
              </label>
              <div className="flex items-center space-x-1">
                {[1, 2, 3, 4, 5]?.map((star) => (
                  <button
                    key={star}
                    onClick={() => setRating(star)}
                    className="p-1 hover:scale-110 transition-transform"
                  >
                    <Icon
                      name="Star"
                      size={24}
                      className={`${
                        star <= rating
                          ? 'text-warning fill-current' :'text-muted-foreground'
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>
            <Input
              label="Review (optional)"
              type="text"
              placeholder="Share your experience..."
              value={review}
              onChange={(e) => setReview(e?.target?.value)}
            />
          </div>
        );

      case 'contact':
        return (
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                <Icon name="MessageCircle" size={24} className="text-primary" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-foreground">Contact {ride?.type === 'driver' ? 'Passenger' : 'Driver'}</h3>
                <p className="text-sm text-muted-foreground">
                  Send a message about your ride
                </p>
              </div>
            </div>
            <div className="bg-muted/50 rounded-lg p-3">
              <p className="text-sm font-medium text-foreground mb-1">{ride?.route}</p>
              <p className="text-sm text-muted-foreground">
                {new Date(ride.date)?.toLocaleDateString()} at {ride?.time}
              </p>
            </div>
            <Input
              label="Message"
              type="text"
              placeholder="Type your message..."
              value={message}
              onChange={(e) => setMessage(e?.target?.value)}
              required
            />
          </div>
        );

      default:
        return null;
    }
  };

  const getActionButton = () => {
    switch (action) {
      case 'cancel':
        return { label: 'Cancel Ride', variant: 'destructive', icon: 'X' };
      case 'rate':
        return { label: 'Submit Rating', variant: 'default', icon: 'Star' };
      case 'contact':
        return { label: 'Send Message', variant: 'default', icon: 'Send' };
      default:
        return { label: 'Confirm', variant: 'default', icon: 'Check' };
    }
  };

  const actionButton = getActionButton();

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-card border border-border rounded-lg max-w-md w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          {renderContent()}
          
          <div className="flex items-center justify-end space-x-3 mt-6 pt-4 border-t border-border">
            <Button
              variant="ghost"
              onClick={onClose}
            >
              Cancel
            </Button>
            <Button
              variant={actionButton?.variant}
              onClick={handleConfirm}
              iconName={actionButton?.icon}
              iconPosition="left"
              disabled={action === 'contact' && !message?.trim()}
            >
              {actionButton?.label}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RideActionModal;