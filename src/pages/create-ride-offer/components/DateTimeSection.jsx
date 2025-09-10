import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';
import { Checkbox } from '../../../components/ui/Checkbox';

const DateTimeSection = ({ formData, updateFormData }) => {
  const [isRecurring, setIsRecurring] = useState(false);
  const [recurringDays, setRecurringDays] = useState([]);

  const daysOfWeek = [
    { id: 'monday', label: 'Mon' },
    { id: 'tuesday', label: 'Tue' },
    { id: 'wednesday', label: 'Wed' },
    { id: 'thursday', label: 'Thu' },
    { id: 'friday', label: 'Fri' },
    { id: 'saturday', label: 'Sat' },
    { id: 'sunday', label: 'Sun' }
  ];

  const handleRecurringChange = (checked) => {
    setIsRecurring(checked);
    updateFormData('isRecurring', checked);
    if (!checked) {
      setRecurringDays([]);
      updateFormData('recurringDays', []);
    }
  };

  const handleDayToggle = (dayId) => {
    const updatedDays = recurringDays?.includes(dayId)
      ? recurringDays?.filter(day => day !== dayId)
      : [...recurringDays, dayId];
    
    setRecurringDays(updatedDays);
    updateFormData('recurringDays', updatedDays);
  };

  const getMinDate = () => {
    const today = new Date();
    return today?.toISOString()?.split('T')?.[0];
  };

  const getMinTime = () => {
    const now = new Date();
    const selectedDate = new Date(formData.departureDate);
    const today = new Date();
    
    if (selectedDate?.toDateString() === today?.toDateString()) {
      // If selected date is today, minimum time is current time + 2 hours
      const minTime = new Date(now.getTime() + 2 * 60 * 60 * 1000);
      return minTime?.toTimeString()?.slice(0, 5);
    }
    return '00:00';
  };

  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <div className="flex items-center space-x-2 mb-6">
        <Icon name="Calendar" size={20} className="text-primary" />
        <h3 className="text-lg font-semibold text-foreground">Date & Time</h3>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input
          label="Departure Date"
          type="date"
          value={formData?.departureDate}
          onChange={(e) => updateFormData('departureDate', e?.target?.value)}
          min={getMinDate()}
          required
        />

        <Input
          label="Departure Time"
          type="time"
          value={formData?.departureTime}
          onChange={(e) => updateFormData('departureTime', e?.target?.value)}
          min={getMinTime()}
          required
        />
      </div>
      {/* Flexible Time Option */}
      <div className="mt-4">
        <Checkbox
          label="Flexible departure time (±30 minutes)"
          description="Allow passengers to request slight time adjustments"
          checked={formData?.flexibleTime || false}
          onChange={(e) => updateFormData('flexibleTime', e?.target?.checked)}
        />
      </div>
      {/* Recurring Trip Option */}
      <div className="mt-6 pt-6 border-t border-border">
        <Checkbox
          label="Recurring trip"
          description="This is a regular trip that repeats weekly"
          checked={isRecurring}
          onChange={(e) => handleRecurringChange(e?.target?.checked)}
        />

        {isRecurring && (
          <div className="mt-4 space-y-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Repeat on days
              </label>
              <div className="flex flex-wrap gap-2">
                {daysOfWeek?.map((day) => (
                  <Button
                    key={day?.id}
                    variant={recurringDays?.includes(day?.id) ? "default" : "outline"}
                    size="sm"
                    onClick={() => handleDayToggle(day?.id)}
                    className="w-12 h-10"
                  >
                    {day?.label}
                  </Button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Recurring until"
                type="date"
                value={formData?.recurringUntil}
                onChange={(e) => updateFormData('recurringUntil', e?.target?.value)}
                min={formData?.departureDate}
              />

              <div className="flex items-end">
                <Button
                  variant="outline"
                  onClick={() => {
                    const threeMonthsLater = new Date();
                    threeMonthsLater?.setMonth(threeMonthsLater?.getMonth() + 3);
                    updateFormData('recurringUntil', threeMonthsLater?.toISOString()?.split('T')?.[0]);
                  }}
                  className="w-full"
                >
                  Set 3 months
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
      {/* Booking Deadline */}
      <div className="mt-6 pt-6 border-t border-border">
        <Input
          label="Booking deadline"
          type="datetime-local"
          description="Last moment passengers can book this ride"
          value={formData?.bookingDeadline}
          onChange={(e) => updateFormData('bookingDeadline', e?.target?.value)}
          min={new Date()?.toISOString()?.slice(0, 16)}
          max={`${formData?.departureDate}T${formData?.departureTime}`}
        />
      </div>
    </div>
  );
};

export default DateTimeSection;