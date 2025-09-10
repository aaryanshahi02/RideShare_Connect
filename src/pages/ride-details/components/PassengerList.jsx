import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const PassengerList = ({ passengers, totalSeats, availableSeats }) => {
  const bookedSeats = totalSeats - availableSeats;

  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-foreground">Passengers</h3>
        <div className="text-sm text-muted-foreground">
          {bookedSeats}/{totalSeats} seats booked
        </div>
      </div>
      {/* Seat Visualization */}
      <div className="mb-4">
        <div className="flex space-x-2">
          {[...Array(totalSeats)]?.map((_, index) => {
            const isBooked = index < bookedSeats;
            return (
              <div
                key={index}
                className={`w-8 h-8 rounded-lg border-2 flex items-center justify-center ${
                  isBooked
                    ? 'bg-primary border-primary text-primary-foreground'
                    : 'bg-muted border-muted-foreground/20 text-muted-foreground'
                }`}
              >
                <Icon name={isBooked ? "User" : "UserPlus"} size={14} />
              </div>
            );
          })}
        </div>
        <div className="flex items-center space-x-4 mt-2 text-xs text-muted-foreground">
          <div className="flex items-center space-x-1">
            <div className="w-3 h-3 bg-primary rounded" />
            <span>Booked</span>
          </div>
          <div className="flex items-center space-x-1">
            <div className="w-3 h-3 bg-muted rounded" />
            <span>Available</span>
          </div>
        </div>
      </div>
      {/* Passenger List */}
      {passengers?.length > 0 ? (
        <div className="space-y-3">
          {passengers?.map((passenger) => (
            <div key={passenger?.id} className="flex items-center space-x-3">
              <Image
                src={passenger?.photo}
                alt={passenger?.name}
                className="w-10 h-10 rounded-full object-cover"
              />
              <div className="flex-1">
                <div className="flex items-center space-x-2">
                  <p className="font-medium text-sm text-foreground">
                    {passenger?.name}
                  </p>
                  {passenger?.isVerified && (
                    <Icon name="CheckCircle" size={14} className="text-success" />
                  )}
                </div>
                <div className="flex items-center space-x-1">
                  <div className="flex items-center">
                    {[...Array(5)]?.map((_, i) => (
                      <Icon
                        key={i}
                        name="Star"
                        size={12}
                        className={`${
                          i < Math.floor(passenger?.rating)
                            ? 'text-warning fill-current' :'text-muted-foreground'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-xs text-muted-foreground">
                    {passenger?.rating} ({passenger?.reviewCount})
                  </span>
                </div>
              </div>
              <div className="text-xs text-muted-foreground">
                {passenger?.seatsBooked} seat{passenger?.seatsBooked > 1 ? 's' : ''}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-6">
          <Icon name="Users" size={32} className="text-muted-foreground mx-auto mb-2" />
          <p className="text-sm text-muted-foreground">No passengers yet</p>
          <p className="text-xs text-muted-foreground">Be the first to book this ride!</p>
        </div>
      )}
    </div>
  );
};

export default PassengerList;