import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import ActiveRideStatusBar from '../../components/ui/ActiveRideStatusBar';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import RouteSection from './components/RouteSection';
import DateTimeSection from './components/DateTimeSection';
import VehicleSection from './components/VehicleSection';
import PricingSection from './components/PricingSection';
import PreferencesSection from './components/PreferencesSection';
import MapPreview from './components/MapPreview';
import RidePreview from './components/RidePreview';

const CreateRideOffer = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [formData, setFormData] = useState({
    // Route data
    origin: '',
    destination: '',
    routeInfo: null,
    
    // Date & Time
    departureDate: '',
    departureTime: '',
    flexibleTime: false,
    isRecurring: false,
    recurringDays: [],
    recurringUntil: '',
    bookingDeadline: '',
    
    // Vehicle
    selectedVehicle: '',
    availableSeats: 1,
    comfortLevel: 'standard',
    vehicleFeatures: {},
    
    // Pricing
    pricePerSeat: '',
    totalEarnings: '0.00',
    acceptCash: false,
    requireUpfront: true,
    allowPartialRefunds: false,
    splitTolls: false,
    splitParking: false,
    
    // Preferences
    genderPreference: 'any',
    ageRange: 'any',
    smokingPolicy: 'no-smoking',
    musicPreference: 'driver-choice',
    smallBagsAllowed: 1,
    largeBagsAllowed: 1,
    petFriendly: false,
    childSeatAvailable: false,
    wheelchairAccessible: false,
    silentRide: false,
    instantBooking: false,
    responseTime: 2,
    additionalNotes: ''
  });

  const steps = [
    { id: 1, title: 'Route', icon: 'MapPin', component: RouteSection },
    { id: 2, title: 'Date & Time', icon: 'Calendar', component: DateTimeSection },
    { id: 3, title: 'Vehicle', icon: 'Car', component: VehicleSection },
    { id: 4, title: 'Pricing', icon: 'DollarSign', component: PricingSection },
    { id: 5, title: 'Preferences', icon: 'Users', component: PreferencesSection }
  ];

  useEffect(() => {
    // Set default booking deadline to 2 hours before departure
    if (formData?.departureDate && formData?.departureTime) {
      const departureDateTime = new Date(`${formData.departureDate}T${formData.departureTime}`);
      const deadlineDateTime = new Date(departureDateTime.getTime() - 2 * 60 * 60 * 1000);
      const deadline = deadlineDateTime?.toISOString()?.slice(0, 16);
      
      if (deadline !== formData?.bookingDeadline) {
        updateFormData('bookingDeadline', deadline);
      }
    }
  }, [formData?.departureDate, formData?.departureTime]);

  const updateFormData = (key, value) => {
    setFormData(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const handleRouteCalculated = (routeInfo) => {
    updateFormData('routeInfo', routeInfo);
  };

  const validateStep = (stepId) => {
    switch (stepId) {
      case 1:
        return formData?.origin && formData?.destination;
      case 2:
        return formData?.departureDate && formData?.departureTime;
      case 3:
        return formData?.selectedVehicle && formData?.availableSeats > 0;
      case 4:
        return formData?.pricePerSeat && parseFloat(formData?.pricePerSeat) > 0;
      case 5:
        return true; // Preferences are optional
      default:
        return true;
    }
  };

  const getStepStatus = (stepId) => {
    if (stepId < currentStep) return 'completed';
    if (stepId === currentStep) return 'current';
    return 'upcoming';
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      if (currentStep < steps?.length) {
        setCurrentStep(currentStep + 1);
      } else {
        setShowPreview(true);
      }
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // In real app, submit to backend
      console.log('Submitting ride offer:', formData);
      
      // Navigate to success page or ride management
      navigate('/my-rides', { 
        state: { 
          message: 'Ride offer created successfully!',
          newRide: formData 
        }
      });
    } catch (error) {
      console.error('Error creating ride offer:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSaveDraft = () => {
    // Save to localStorage or backend
    localStorage.setItem('rideOfferDraft', JSON.stringify(formData));
    // Show success message
    alert('Draft saved successfully!');
  };

  const loadDraft = () => {
    const draft = localStorage.getItem('rideOfferDraft');
    if (draft) {
      setFormData(JSON.parse(draft));
      alert('Draft loaded successfully!');
    }
  };

  const currentStepData = steps?.find(step => step?.id === currentStep);
  const CurrentStepComponent = currentStepData?.component;

  if (showPreview) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <ActiveRideStatusBar isVisible={false} />
        
        <main className="pt-16 pb-20 md:pb-8">
          <div className="max-w-4xl mx-auto px-4 py-8">
            <div className="mb-8">
              <Button
                variant="ghost"
                onClick={() => setShowPreview(false)}
                iconName="ArrowLeft"
                iconPosition="left"
                className="mb-4"
              >
                Back to Edit
              </Button>
              <h1 className="text-3xl font-bold text-foreground">Review Your Ride Offer</h1>
              <p className="text-muted-foreground mt-2">
                Review all details before publishing your ride offer
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <RidePreview 
                  formData={formData} 
                  onEdit={() => setShowPreview(false)}
                />
              </div>
              
              <div className="space-y-4">
                <MapPreview formData={formData} />
                
                <div className="bg-card rounded-lg border border-border p-6">
                  <h3 className="font-semibold text-foreground mb-4">Publish Options</h3>
                  <div className="space-y-3">
                    <Button
                      onClick={handleSubmit}
                      loading={isSubmitting}
                      iconName="Send"
                      iconPosition="left"
                      className="w-full"
                    >
                      {isSubmitting ? 'Publishing...' : 'Publish Ride Offer'}
                    </Button>
                    
                    <Button
                      variant="outline"
                      onClick={handleSaveDraft}
                      iconName="Save"
                      iconPosition="left"
                      className="w-full"
                    >
                      Save as Draft
                    </Button>
                    
                    <Button
                      variant="ghost"
                      onClick={() => navigate('/user-dashboard')}
                      iconName="X"
                      iconPosition="left"
                      className="w-full"
                    >
                      Cancel
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <ActiveRideStatusBar isVisible={false} />
      <main className="pt-16 pb-20 md:pb-8">
        <div className="max-w-6xl mx-auto px-4 py-8">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h1 className="text-3xl font-bold text-foreground">Create Ride Offer</h1>
                <p className="text-muted-foreground mt-2">
                  Share your journey and earn money by offering rides to fellow travelers
                </p>
              </div>
              
              <div className="flex space-x-3">
                <Button
                  variant="outline"
                  onClick={loadDraft}
                  iconName="Upload"
                  iconPosition="left"
                >
                  Load Draft
                </Button>
                <Button
                  variant="ghost"
                  onClick={() => navigate('/user-dashboard')}
                  iconName="X"
                  iconPosition="left"
                >
                  Cancel
                </Button>
              </div>
            </div>

            {/* Progress Steps */}
            <div className="flex items-center justify-between bg-card rounded-lg border border-border p-4">
              {steps?.map((step, index) => (
                <React.Fragment key={step?.id}>
                  <div className="flex items-center space-x-3">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-colors ${
                      getStepStatus(step?.id) === 'completed' 
                        ? 'bg-success border-success text-success-foreground'
                        : getStepStatus(step?.id) === 'current' ?'bg-primary border-primary text-primary-foreground' :'bg-background border-border text-muted-foreground'
                    }`}>
                      {getStepStatus(step?.id) === 'completed' ? (
                        <Icon name="Check" size={16} />
                      ) : (
                        <Icon name={step?.icon} size={16} />
                      )}
                    </div>
                    <div className="hidden md:block">
                      <p className={`text-sm font-medium ${
                        getStepStatus(step?.id) === 'current' ?'text-foreground' :'text-muted-foreground'
                      }`}>
                        {step?.title}
                      </p>
                    </div>
                  </div>
                  
                  {index < steps?.length - 1 && (
                    <div className={`flex-1 h-0.5 mx-4 ${
                      getStepStatus(step?.id) === 'completed' 
                        ? 'bg-success' :'bg-border'
                    }`} />
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>

          {/* Main Content */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Form Section */}
            <div className="lg:col-span-2">
              {CurrentStepComponent && (
                <CurrentStepComponent
                  formData={formData}
                  updateFormData={updateFormData}
                  onRouteCalculated={handleRouteCalculated}
                />
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              <MapPreview formData={formData} />
              
              {/* Quick Actions */}
              <div className="bg-card rounded-lg border border-border p-6">
                <h3 className="font-semibold text-foreground mb-4">Quick Actions</h3>
                <div className="space-y-3">
                  <Button
                    variant="outline"
                    onClick={handleSaveDraft}
                    iconName="Save"
                    iconPosition="left"
                    className="w-full"
                  >
                    Save Draft
                  </Button>
                  
                  <Button
                    variant="outline"
                    onClick={() => setShowPreview(true)}
                    iconName="Eye"
                    iconPosition="left"
                    className="w-full"
                    disabled={!validateStep(1)}
                  >
                    Preview Ride
                  </Button>
                </div>
              </div>

              {/* Tips */}
              <div className="bg-primary/5 rounded-lg border border-primary/20 p-6">
                <div className="flex items-center space-x-2 mb-3">
                  <Icon name="Lightbulb" size={20} className="text-primary" />
                  <h3 className="font-semibold text-foreground">Tips for Success</h3>
                </div>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-start space-x-2">
                    <Icon name="Check" size={14} className="text-success mt-0.5" />
                    <span>Set competitive pricing to attract more riders</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <Icon name="Check" size={14} className="text-success mt-0.5" />
                    <span>Enable instant booking for faster confirmations</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <Icon name="Check" size={14} className="text-success mt-0.5" />
                    <span>Add vehicle features to stand out</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <Icon name="Check" size={14} className="text-success mt-0.5" />
                    <span>Be clear about luggage and passenger policies</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-between mt-8 pt-6 border-t border-border">
            <Button
              variant="outline"
              onClick={handlePrevious}
              disabled={currentStep === 1}
              iconName="ArrowLeft"
              iconPosition="left"
            >
              Previous
            </Button>

            <div className="flex items-center space-x-2 text-sm text-muted-foreground">
              <span>Step {currentStep} of {steps?.length}</span>
              {!validateStep(currentStep) && (
                <div className="flex items-center space-x-1 text-warning">
                  <Icon name="AlertTriangle" size={14} />
                  <span>Please complete required fields</span>
                </div>
              )}
            </div>

            <Button
              onClick={handleNext}
              disabled={!validateStep(currentStep)}
              iconName={currentStep === steps?.length ? "Eye" : "ArrowRight"}
              iconPosition="right"
            >
              {currentStep === steps?.length ? 'Preview' : 'Next'}
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default CreateRideOffer;