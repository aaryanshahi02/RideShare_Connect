import React from 'react';
import Icon from '../../../components/AppIcon';
import Select from '../../../components/ui/Select';
import Input from '../../../components/ui/Input';
import { Checkbox } from '../../../components/ui/Checkbox';

const PreferencesSection = ({ formData, updateFormData }) => {
  const genderPreferences = [
    { value: 'any', label: 'Any gender', description: 'Accept all passengers' },
    { value: 'same', label: 'Same gender only', description: 'Only passengers of your gender' },
    { value: 'female', label: 'Female passengers only', description: 'Women-only ride' },
    { value: 'male', label: 'Male passengers only', description: 'Men-only ride' }
  ];

  const ageRanges = [
    { value: 'any', label: 'Any age', description: 'All age groups welcome' },
    { value: '18-25', label: '18-25 years', description: 'Young adults' },
    { value: '26-35', label: '26-35 years', description: 'Young professionals' },
    { value: '36-50', label: '36-50 years', description: 'Middle-aged adults' },
    { value: '50+', label: '50+ years', description: 'Mature adults' }
  ];

  const smokingPolicies = [
    { value: 'no-smoking', label: 'No smoking', description: 'Smoke-free ride' },
    { value: 'smoking-breaks', label: 'Smoking breaks', description: 'Stops allowed for smoking' },
    { value: 'smoking-allowed', label: 'Smoking allowed', description: 'Smoking permitted in vehicle' }
  ];

  const musicPreferences = [
    { value: 'driver-choice', label: "Driver\'s choice", description: 'You control the music' },
    { value: 'passenger-input', label: 'Passenger input welcome', description: 'Open to music suggestions' },
    { value: 'no-music', label: 'Quiet ride', description: 'Prefer silence or minimal sound' },
    { value: 'discussion', label: 'Open to conversation', description: 'Enjoy chatting during the ride' }
  ];

  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <div className="flex items-center space-x-2 mb-6">
        <Icon name="Users" size={20} className="text-primary" />
        <h3 className="text-lg font-semibold text-foreground">Passenger Preferences</h3>
      </div>
      <div className="space-y-6">
        {/* Gender Preference */}
        <Select
          label="Gender preference"
          placeholder="Select gender preference"
          options={genderPreferences}
          value={formData?.genderPreference}
          onChange={(value) => updateFormData('genderPreference', value)}
        />

        {/* Age Range */}
        <Select
          label="Preferred age range"
          placeholder="Select age range"
          options={ageRanges}
          value={formData?.ageRange}
          onChange={(value) => updateFormData('ageRange', value)}
        />

        {/* Smoking Policy */}
        <Select
          label="Smoking policy"
          placeholder="Select smoking policy"
          options={smokingPolicies}
          value={formData?.smokingPolicy}
          onChange={(value) => updateFormData('smokingPolicy', value)}
        />

        {/* Music & Conversation */}
        <Select
          label="Music & conversation"
          placeholder="Select preference"
          options={musicPreferences}
          value={formData?.musicPreference}
          onChange={(value) => updateFormData('musicPreference', value)}
        />

        {/* Luggage Policy */}
        <div className="space-y-3">
          <label className="block text-sm font-medium text-foreground">
            Luggage allowance
          </label>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Small bags per passenger"
              type="number"
              min="0"
              max="3"
              value={formData?.smallBagsAllowed || 1}
              onChange={(e) => updateFormData('smallBagsAllowed', parseInt(e?.target?.value))}
              description="Backpacks, handbags"
            />
            <Input
              label="Large bags per passenger"
              type="number"
              min="0"
              max="2"
              value={formData?.largeBagsAllowed || 1}
              onChange={(e) => updateFormData('largeBagsAllowed', parseInt(e?.target?.value))}
              description="Suitcases, large bags"
            />
          </div>
        </div>

        {/* Special Requirements */}
        <div className="space-y-4">
          <label className="block text-sm font-medium text-foreground">
            Special accommodations
          </label>
          <div className="space-y-3">
            <Checkbox
              label="Pet-friendly ride"
              description="Allow passengers to bring small pets"
              checked={formData?.petFriendly || false}
              onChange={(e) => updateFormData('petFriendly', e?.target?.checked)}
            />

            <Checkbox
              label="Child seat available"
              description="You can provide a child safety seat"
              checked={formData?.childSeatAvailable || false}
              onChange={(e) => updateFormData('childSeatAvailable', e?.target?.checked)}
            />

            <Checkbox
              label="Wheelchair accessible"
              description="Vehicle can accommodate wheelchair users"
              checked={formData?.wheelchairAccessible || false}
              onChange={(e) => updateFormData('wheelchairAccessible', e?.target?.checked)}
            />

            <Checkbox
              label="Silent ride"
              description="Prefer minimal conversation during the trip"
              checked={formData?.silentRide || false}
              onChange={(e) => updateFormData('silentRide', e?.target?.checked)}
            />
          </div>
        </div>

        {/* Instant Booking */}
        <div className="pt-6 border-t border-border">
          <div className="space-y-4">
            <Checkbox
              label="Enable instant booking"
              description="Passengers can book immediately without your approval"
              checked={formData?.instantBooking || false}
              onChange={(e) => updateFormData('instantBooking', e?.target?.checked)}
            />

            {!formData?.instantBooking && (
              <Input
                label="Response time for requests"
                type="number"
                min="1"
                max="24"
                value={formData?.responseTime || 2}
                onChange={(e) => updateFormData('responseTime', parseInt(e?.target?.value))}
                description="Hours to respond to booking requests"
              />
            )}
          </div>
        </div>

        {/* Additional Notes */}
        <div>
          <Input
            label="Additional notes (optional)"
            type="textarea"
            placeholder="Any special instructions or information for passengers..."
            value={formData?.additionalNotes}
            onChange={(e) => updateFormData('additionalNotes', e?.target?.value)}
            description="Max 200 characters"
            maxLength="200"
          />
        </div>
      </div>
    </div>
  );
};

export default PreferencesSection;