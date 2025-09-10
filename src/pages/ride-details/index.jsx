import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import Header from '../../components/ui/Header';
import ActiveRideStatusBar from '../../components/ui/ActiveRideStatusBar';
import RideHeader from './components/RideHeader';
import RouteMap from './components/RouteMap';
import DriverProfile from './components/DriverProfile';
import TripDetails from './components/TripDetails';
import PassengerList from './components/PassengerList';
import BookingSection from './components/BookingSection';
import ReviewsSection from './components/ReviewsSection';

const RideDetails = () => {
  const { rideId } = useParams();
  const [ride, setRide] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // Mock ride data
  const mockRide = {
    id: 'ride-123',
    from: 'Delhi',
    to: 'Gurgaon',
    date: 'December 15, 2024',
    time: '2:30 PM',
    duration: '1h 45m',
    distance: '95 miles',
    pricePerSeat: 25.00,
    totalSeats: 4,
    availableSeats: 2,
    estimatedArrival: '4:15 PM',
    cancellationFee: 5.00,
    pickupAddress: 'KarolBagh, Delhi',
    dropoffAddress: 'Sector-16, Gurgaon',
    fromCoords: { lat: 40.7128, lng: -74.0060 },
    toCoords: { lat: 39.9526, lng: -75.1652 },
    notes: `Comfortable ride in a clean vehicle. I prefer to keep conversations light and play soft music. Please be ready 5 minutes before pickup time. No smoking or strong perfumes please.`,
    amenities: {
      wifi: true,
      ac: true,
      music: true,
      smoking: false,
      pets: false,
      luggage: true
    },
    driver: {
      id: 'driver-456',
      name: 'Mishra',
      photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
      rating: 4.8,
      reviewCount: 127,
      memberSince: 'March 2022',
      totalRides: 234,
      isOnline: true,
      isPro: true,
      phoneVerified: true,
      emailVerified: true,
      licenseVerified: true,
      backgroundCheck: true,
      vehicle: {
        make: 'Honda',
        model: 'Civic',
        year: 2021,
        color: 'Silver',
        licensePlate: 'ABC-1234'
      }
    },
    passengers: [
      {
        id: 'passenger-1',
        name: 'Shreya Dubey',
        photo: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
        rating: 4.9,
        reviewCount: 45,
        isVerified: true,
        seatsBooked: 1
      },
      {
        id: 'passenger-2',
        name: 'Devesh Singh',
        photo: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
        rating: 4.7,
        reviewCount: 32,
        isVerified: true,
        seatsBooked: 1
      }
    ]
  };

  const mockReviews = [
    {
      id: 'review-1',
      reviewer: {
        name: 'Eaka Singh',
        photo: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face'
      },
      rating: 5,
      date: 'December 8, 2024',
      comment: `Excellent ride with Munna! He was punctual, friendly, and his car was spotless. Great music selection and smooth driving. Would definitely ride with him again!`,
      driverResponse: `Thank you Eaka! It was a pleasure having you as a passenger. Safe travels!`
    },
    {
      id: 'review-2',
      reviewer: {
        name: 'Jaylal Yadav',
        photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face'
      },
      rating: 5,
      date: 'December 5, 2024',
      comment: `Mishra is a fantastic driver! Very professional, great communication, and made the journey comfortable. His car has all the amenities mentioned. Highly recommended!`
    },
    {
      id: 'review-3',
      reviewer: {
        name: 'Lavanya Singh',
        photo: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face'
      },
      rating: 4,
      date: 'November 28, 2024',
      comment: `Good ride overall. Mishra was on time and the car was clean. Only minor issue was the music was a bit loud for my preference, but he adjusted it when I asked.`,
      driverResponse: `Thanks for the feedback Lavanya! I'll keep the music volume in mind for future rides.`
    },
    {
      id: 'review-4',
      reviewer: {
        name: 'Rishabh Khatri',photo: 'https://images.unsplash.com/photo-1507591064344-4c6ce005b128?w=150&h=150&fit=crop&crop=face'
      },
      rating: 5,
      date: 'November 22, 2024',comment: `Perfect ride! Mishra's communication was excellent from booking to drop-off. Very safe driver and great conversation. The car was comfortable and well-maintained.`
    }
  ];

  useEffect(() => {
    // Simulate loading ride data
    const loadRideData = async () => {
      setIsLoading(true);
      try {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000));
        setRide(mockRide);
      } catch (error) {
        console.error('Failed to load ride data:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadRideData();
  }, [rideId]);

  const handleBooking = (bookingData) => {
    console.log('Booking ride:', bookingData);
    // Handle booking logic here
  };

  const handleMessage = () => {
    console.log('Opening message dialog');
    // Handle messaging logic here
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <ActiveRideStatusBar isVisible={false} />
        <div className="pt-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="animate-pulse space-y-6">
              <div className="h-8 bg-muted rounded w-1/3" />
              <div className="h-64 bg-muted rounded" />
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-6">
                  <div className="h-48 bg-muted rounded" />
                  <div className="h-32 bg-muted rounded" />
                </div>
                <div className="h-96 bg-muted rounded" />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!ride) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <ActiveRideStatusBar isVisible={false} />
        <div className="pt-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="text-center">
              <h1 className="text-2xl font-bold text-foreground mb-4">
                Ride Not Found
              </h1>
              <p className="text-muted-foreground">
                The ride you're looking for doesn't exist or has been removed.
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <ActiveRideStatusBar isVisible={false} />
      <div className="pt-16">
        <RideHeader ride={ride} />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              <RouteMap ride={ride} />
              <DriverProfile 
                driver={ride?.driver} 
                onMessage={handleMessage}
              />
              <TripDetails ride={ride} />
              <PassengerList 
                passengers={ride?.passengers}
                totalSeats={ride?.totalSeats}
                availableSeats={ride?.availableSeats}
              />
              <ReviewsSection 
                reviews={mockReviews}
                driverRating={ride?.driver?.rating}
                totalReviews={ride?.driver?.reviewCount}
              />
            </div>
            
            {/* Booking Sidebar */}
            <div className="lg:col-span-1">
              <BookingSection 
                ride={ride}
                onBook={handleBooking}
              />
            </div>
          </div>
        </div>
      </div>
      {/* Mobile Bottom Padding */}
      <div className="h-20 md:hidden" />
    </div>
  );
};

export default RideDetails;