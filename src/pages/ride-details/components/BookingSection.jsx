import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';

const BookingSection = ({ ride, onBook }) => {
  const navigate = useNavigate();
  const [selectedSeats, setSelectedSeats] = useState(1);
  const [isLoading, setIsLoading] = useState(false);

  const seatOptions = [...Array(ride?.availableSeats)]?.map((_, i) => ({
    value: i + 1,
    label: `${i + 1} seat${i > 0 ? 's' : ''}`
  }));

  const serviceFee = 2.50;
  const subtotal = selectedSeats * ride?.pricePerSeat;
  const total = subtotal + serviceFee;

  const handleBooking = async () => {
    setIsLoading(true);
    try {
      // Simulate booking process
      await new Promise(resolve => setTimeout(resolve, 2000));
      onBook({ seats: selectedSeats, total });
      navigate('/my-rides');
    } catch (error) {
      console.error('Booking failed:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-card rounded-lg border border-border p-6 sticky top-20">
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-2xl font-bold text-foreground">
            Rs.{ride?.pricePerSeat}
          </span>
          <span className="text-sm text-muted-foreground">per seat</span>
        </div>
        <div className="flex items-center space-x-1 text-sm">
          <Icon name="Star" size={14} className="text-warning fill-current" />
          <span className="font-medium text-foreground">{ride?.driver?.rating}</span>
          <span className="text-muted-foreground">
            ({ride?.driver?.reviewCount} reviews)
          </span>
        </div>
      </div>
      {/* Seat Selection */}
      <div className="mb-4">
        <Select
          label="Number of seats"
          options={seatOptions}
          value={selectedSeats}
          onChange={setSelectedSeats}
          className="mb-4"
        />
      </div>
      {/* Price Breakdown */}
      <div className="space-y-2 mb-4 pb-4 border-b border-border">
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">
            Rs.{ride?.pricePerSeat} × {selectedSeats} seat{selectedSeats > 1 ? 's' : ''}
          </span>
          <span className="text-foreground">Rs.{subtotal?.toFixed(2)}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Service fee</span>
          <span className="text-foreground">Rs.{serviceFee?.toFixed(2)}</span>
        </div>
      </div>
      <div className="flex justify-between font-semibold text-foreground mb-6">
        <span>Total</span>
        <span>Rs.{total?.toFixed(2)}</span>
      </div>
      {/* Booking Button */}
      <Button
        variant="default"
        size="lg"
        fullWidth
        loading={isLoading}
        onClick={handleBooking}
        disabled={ride?.availableSeats === 0}
        className="mb-4"
      >
        {ride?.availableSeats === 0 ? 'Fully Booked' : 'Book Ride'}
      </Button>
      {/* Additional Info */}
      <div className="space-y-2 text-xs text-muted-foreground">
        <div className="flex items-center space-x-2">
          <Icon name="Shield" size={12} />
          <span>Your payment is protected</span>
        </div>
        <div className="flex items-center space-x-2">
          <Icon name="Clock" size={12} />
          <span>Free cancellation until 24h before departure</span>
        </div>
        <div className="flex items-center space-x-2">
          <Icon name="MessageCircle" size={12} />
          <span>Contact driver after booking</span>
        </div>
      </div>
      {/* Emergency Contact */}
      <div className="mt-4 pt-4 border-t border-border">
        <div className="flex items-center space-x-2 text-xs text-muted-foreground">
          <Icon name="Phone" size={12} />
          <span>24/7 Support: +1-800-RIDESHARE</span>
        </div>
      </div>
    </div>
  );
};

export default BookingSection;