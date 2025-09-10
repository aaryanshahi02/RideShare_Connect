import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const TrustPanel = () => {
  const securityFeatures = [
    {
      icon: 'Shield',
      title: 'Bank-Level Security',
      description: 'Your data is protected with 256-bit SSL encryption'
    },
    {
      icon: 'UserCheck',
      title: 'Verified Drivers',
      description: 'All drivers undergo background checks and verification'
    },
    {
      icon: 'Star',
      title: 'Trusted by 50K+ Users',
      description: 'Join thousands of satisfied riders and drivers'
    }
  ];

  const testimonials = [
    {
      id: 1,
      name: 'Shreya Dubey',
      role: 'Regular Commuter',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
      rating: 5,
      comment: `RideShare Connect has transformed my daily commute. I've saved over Rs.200 this month while meeting great people!`
    },
    {
      id: 2,
      name: 'Mayank Chauhan',role: 'Driver Partner',avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
      rating: 5,
      comment: `As a driver, I love how easy it is to connect with riders. The platform is secure and payments are always on time.`
    },
    {
      id: 3,
      name: 'Mayur Sharma',role: 'College Student',avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
      rating: 5,
      comment: `Perfect for my weekend trips home. Safe, affordable, and I've made some lasting friendships through shared rides.`
    }
  ];

  const stats = [
    { label: 'Active Users', value: '50,000+' },
    { label: 'Rides Completed', value: '2M+' },
    { label: 'Cities Covered', value: '150+' },
    { label: 'CO₂ Saved', value: '500 tons' }
  ];

  return (
    <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-primary/5 to-secondary/5 p-12 flex-col justify-center">
      <div className="max-w-lg">
        {/* Header */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-foreground mb-4">
            Join the Future of Transportation
          </h2>
          <p className="text-lg text-muted-foreground">
            Connect with fellow travelers, share costs, and reduce your carbon footprint with our trusted rideshare platform.
          </p>
        </div>

        {/* Security Features */}
        <div className="mb-8">
          <h3 className="text-xl font-semibold text-foreground mb-4">Why Choose Us?</h3>
          <div className="space-y-4">
            {securityFeatures?.map((feature, index) => (
              <div key={index} className="flex items-start space-x-3">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Icon name={feature?.icon} size={20} className="text-primary" />
                </div>
                <div>
                  <h4 className="font-medium text-foreground">{feature?.title}</h4>
                  <p className="text-sm text-muted-foreground">{feature?.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="mb-8">
          <div className="grid grid-cols-2 gap-4">
            {stats?.map((stat, index) => (
              <div key={index} className="text-center p-4 bg-card rounded-lg shadow-elevation-1">
                <div className="text-2xl font-bold text-primary">{stat?.value}</div>
                <div className="text-sm text-muted-foreground">{stat?.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Testimonial */}
        <div className="bg-card rounded-xl p-6 shadow-elevation-2">
          <div className="flex items-center space-x-2 mb-3">
            <div className="flex space-x-1">
              {[...Array(5)]?.map((_, i) => (
                <Icon key={i} name="Star" size={16} className="text-warning fill-current" />
              ))}
            </div>
            <span className="text-sm text-muted-foreground">Recent Review</span>
          </div>
          
          <div className="flex items-start space-x-4">
            <Image
              src={testimonials?.[0]?.avatar}
              alt={testimonials?.[0]?.name}
              className="w-12 h-12 rounded-full object-cover"
            />
            <div className="flex-1">
              <p className="text-sm text-foreground mb-2">"{testimonials?.[0]?.comment}"</p>
              <div>
                <p className="font-medium text-sm text-foreground">{testimonials?.[0]?.name}</p>
                <p className="text-xs text-muted-foreground">{testimonials?.[0]?.role}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Trust Badges */}
        <div className="mt-8 flex items-center justify-center space-x-6 opacity-60">
          <div className="flex items-center space-x-2">
            <Icon name="Shield" size={20} className="text-success" />
            <span className="text-sm font-medium text-foreground">SSL Secured</span>
          </div>
          <div className="flex items-center space-x-2">
            <Icon name="Award" size={20} className="text-warning" />
            <span className="text-sm font-medium text-foreground">Verified Platform</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrustPanel;