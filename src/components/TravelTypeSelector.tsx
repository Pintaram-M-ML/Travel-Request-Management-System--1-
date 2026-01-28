import React from 'react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Label } from './ui/label';
import { Globe, MapPin, Users } from 'lucide-react';
import type { TravelType } from './TravelRequestWizard';

interface TravelTypeSelectorProps {
  selectedType: TravelType;
  onSelect: (type: TravelType) => void;
  raiseOnBehalfOf: string;
  onRaiseOnBehalfOfChange: (value: string) => void;
}

export function TravelTypeSelector({ selectedType, onSelect, raiseOnBehalfOf, onRaiseOnBehalfOfChange }: TravelTypeSelectorProps) {
  const raiseOnBehalfOptions = [
    { value: 'self', label: 'Self (My own travel)' },
    { value: 'colleague', label: 'Colleague' },
    { value: 'team-member', label: 'Team Member' },
    { value: 'client', label: 'Client' },
    { value: 'vendor', label: 'Vendor/Partner' },
    { value: 'other', label: 'Other' }
  ];

  const travelTypes = [
    {
      id: 'domestic' as TravelType,
      title: 'Domestic Travel',
      description: 'Travel within the country',
      icon: MapPin,
      features: ['Same country travel', 'Local regulations', 'Native currency', 'No visa requirements']
    },
    {
      id: 'international' as TravelType,
      title: 'International Travel',
      description: 'Travel to other countries',
      icon: Globe,
      features: ['Cross-border travel', 'International regulations', 'Currency conversion', 'Visa may be required']
    }
  ];

  const isTravelTypeDisabled = !raiseOnBehalfOf;

  return (
    <div className="space-y-8">
      {/* Raise Travel on Behalf of Section */}
      <div className="space-y-4">
        <Card className="border-l-4 border-l-[#007BFF] bg-[#007BFF]/5">
          <CardContent className="p-6">
            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-[#007BFF] text-white flex items-center justify-center">
                <Users className="w-6 h-6" />
              </div>
              <div className="flex-1 space-y-4">
                <div>
                  <h4 className="text-[#003366] mb-2">Raise Travel on Behalf of</h4>
                  <p className="text-sm text-muted-foreground mb-4">
                    Please specify who this travel request is for before proceeding with travel type selection.
                  </p>
                </div>
                <div className="max-w-md">
                  <Label htmlFor="raise-on-behalf-of">Who is this travel request for? *</Label>
                  <Select value={raiseOnBehalfOf} onValueChange={onRaiseOnBehalfOfChange}>
                    <SelectTrigger className="bg-white">
                      <SelectValue placeholder="Select who this travel request is for..." />
                    </SelectTrigger>
                    <SelectContent>
                      {raiseOnBehalfOptions.map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                          {option.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Travel Type Selection Section */}
      <div className={`space-y-6 ${isTravelTypeDisabled ? 'opacity-50 pointer-events-none' : ''}`}>
        <div className="text-center mb-8">
          <h3 className="mb-2 text-[#003366]">Select Your Travel Type</h3>
          <p className="text-muted-foreground">
            {isTravelTypeDisabled 
              ? 'Please select who this travel request is for above to continue.'
              : 'Choose whether your travel will be domestic or international to help us customize your request form.'
            }
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {travelTypes.map((type) => {
            const Icon = type.icon;
            const isSelected = selectedType === type.id;

            return (
              <Card
                key={type.id}
                className={`cursor-pointer transition-all duration-200 hover:shadow-lg ${
                  isSelected 
                    ? 'ring-2 ring-[#007BFF] border-[#007BFF] bg-[#007BFF]/5' 
                    : 'hover:border-[#007BFF]/30'
                } ${isTravelTypeDisabled ? 'cursor-not-allowed' : ''}`}
                onClick={() => !isTravelTypeDisabled && onSelect(type.id)}
              >
              <CardContent className="p-6">
                <div className="flex items-start space-x-4">
                  <div className={`flex-shrink-0 w-12 h-12 rounded-lg flex items-center justify-center ${
                    isSelected ? 'bg-[#007BFF] text-white' : 'bg-gray-100 text-[#003366]'
                  }`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-2 mb-2">
                      <h4 className="text-[#003366]">{type.title}</h4>
                      {isSelected && (
                        <Badge className="bg-[#007BFF] hover:bg-[#0056B3]">
                          Selected
                        </Badge>
                      )}
                    </div>
                    
                    <p className="text-muted-foreground text-sm mb-4">
                      {type.description}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
          })}
        </div>
      </div>

      {selectedType && !isTravelTypeDisabled && (
        <div className="mt-8 p-4 bg-[#007BFF]/5 border border-[#007BFF]/20 rounded-lg">
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-[#007BFF] rounded-full" />
            <span className="text-sm text-[#003366]">
              You've selected <strong>{selectedType === 'domestic' ? 'Domestic' : 'International'}</strong> travel for{' '}
              <strong>{raiseOnBehalfOptions.find(opt => opt.value === raiseOnBehalfOf)?.label}</strong>. 
              The form will be customized based on your selections.
            </span>
          </div>
        </div>
      )}
    </div>
  );
}