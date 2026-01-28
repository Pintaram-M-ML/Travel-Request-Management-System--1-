import React from 'react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Checkbox } from './ui/checkbox';
import { Plane, Building, Car, UserCheck, Truck } from 'lucide-react';
import type { TravelOption } from './TravelRequestWizard';

interface TravelOptionsSelectorProps {
  selectedOptions: TravelOption[];
  onSelect: (options: TravelOption[]) => void;
}

export function TravelOptionsSelector({ selectedOptions, onSelect }: TravelOptionsSelectorProps) {
  const travelOptions = [
    {
      id: 'flight' as TravelOption,
      title: 'Flight Booking',
      description: 'Book air travel for your trip',
      icon: Plane,
      details: ['Domestic & International flights', 'Flexible booking options', 'Seat preferences', 'Frequent flyer programs']
    },
    {
      id: 'hotel' as TravelOption,
      title: 'Hotel Accommodation',
      description: 'Reserve hotel rooms for your stay',
      icon: Building,
      details: ['Business-friendly hotels', 'Corporate rates', 'Flexible cancellation', 'Extended stay options']
    },
    {
      id: 'company-vehicle' as TravelOption,
      title: 'Company Vehicle',
      description: 'Use company-provided transportation',
      icon: Truck,
      details: ['Company fleet vehicles', 'Professional drivers', 'Airport transfers', 'Business meetings transport']
    },
    {
      id: 'self-vehicle' as TravelOption,
      title: 'Self Vehicle',
      description: 'Use your personal vehicle with reimbursement',
      icon: UserCheck,
      details: ['Mileage reimbursement', 'Fuel allowances', 'Parking expenses', 'Toll reimbursements']
    }
  ];

  const handleOptionToggle = (optionId: TravelOption) => {
    const newOptions = selectedOptions.includes(optionId)
      ? selectedOptions.filter(id => id !== optionId)
      : [...selectedOptions, optionId];
    
    onSelect(newOptions);
  };

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h3 className="mb-2 text-[#003366]">Choose Your Travel Options</h3>
        <p className="text-muted-foreground">
          Select all the travel services you need. You can choose multiple options to create a comprehensive travel package.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {travelOptions.map((option) => {
          const Icon = option.icon;
          const isSelected = selectedOptions.includes(option.id);

          return (
            <Card
              key={option.id}
              className={`cursor-pointer transition-all duration-200 hover:shadow-lg ${
                isSelected 
                  ? 'ring-2 ring-[#007BFF] border-[#007BFF] bg-[#007BFF]/5' 
                  : 'hover:border-[#007BFF]/30'
              }`}
              onClick={() => handleOptionToggle(option.id)}
            >
              <CardContent className="p-6">
                <div className="flex items-start space-x-4">
                  <div className="flex items-center space-x-3 flex-1">
                    <Checkbox
                      checked={isSelected}
                      onChange={() => handleOptionToggle(option.id)}
                      className="mt-1"
                    />
                    
                    <div className={`flex-shrink-0 w-12 h-12 rounded-lg flex items-center justify-center ${
                      isSelected ? 'bg-[#007BFF] text-white' : 'bg-gray-100 text-[#003366]'
                    }`}>
                      <Icon className="w-6 h-6" />
                    </div>
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-2 mb-2">
                      <h4 className="text-[#003366]">{option.title}</h4>
                      {isSelected && (
                        <Badge className="bg-[#007BFF] hover:bg-[#0056B3]">
                          Selected
                        </Badge>
                      )}
                    </div>
                    
                    <p className="text-muted-foreground text-sm mb-4">
                      {option.description}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {selectedOptions.length > 0 && (
        <div className="mt-8 p-4 bg-[#007BFF]/5 border border-[#007BFF]/20 rounded-lg">
          <div className="flex items-center space-x-2 mb-2">
            <div className="w-2 h-2 bg-[#007BFF] rounded-full" />
            <span className="text-sm text-[#003366]">
              <strong>{selectedOptions.length}</strong> travel option{selectedOptions.length > 1 ? 's' : ''} selected
            </span>
          </div>
          <div className="flex flex-wrap gap-2 mt-3">
            {selectedOptions.map((optionId) => {
              const option = travelOptions.find(opt => opt.id === optionId);
              return (
                <Badge key={optionId} variant="secondary" className="bg-[#007BFF]/10 text-[#003366]">
                  {option?.title}
                </Badge>
              );
            })}
          </div>
        </div>
      )}

      {selectedOptions.length === 0 && (
        <div className="mt-8 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-yellow-500 rounded-full" />
            <span className="text-sm text-yellow-800">
              Please select at least one travel option to proceed.
            </span>
          </div>
        </div>
      )}
    </div>
  );
}