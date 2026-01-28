import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { TravelTypeSelector } from './TravelTypeSelector';
import { TravelOptionsSelector } from './TravelOptionsSelector';
import { TravelRequestForm } from './TravelRequestForm';
import { ReviewSubmit } from './ReviewSubmit';
import { Plane, MapPin, Calendar, CheckCircle, ArrowLeft } from 'lucide-react';

export type TravelType = 'domestic' | 'international';
export type TravelOption = 'flight' | 'hotel' | 'company-vehicle' | 'self-vehicle';

export interface HotelDetails {
  id: string;
  city: string;
  checkInDate: Date | null;
  checkOutDate: Date | null;
}

export interface VehicleDetails {
  id: string;
  pickupCity: string;
  pickupLandmark: string;
  dropCity: string;
  dropLandmark: string;
  pickupDateTime: Date | null;
  cabUsageType: string;
  isRoundTrip: boolean;
  returnPickupCity: string;
  returnPickupLandmark: string;
  returnDropCity: string;
  returnDropLandmark: string;
  returnPickupDateTime: Date | null;
}

export interface FlightDetails {
  id: string;
  departureCity: string;
  arrivalCity: string;
  departureDate: Date | null;
  returnDate?: Date | null; // Only for round-trip flights
}

export interface TravelRequestData {
  travelType: TravelType;
  travelOptions: TravelOption[];
  clientBillable: boolean;
  travellerName: string;
  approverName: string;
  clientName: string;
  clientAddress: string;
  travelStartDate: Date | null;
  travelEndDate: Date | null;
  timeZone: string;
  approvalDocuments: File[];
  
  // Flight details
  tripType: 'one-way' | 'round-trip' | 'multi-city';
  flights: FlightDetails[];
  
  // Hotel details
  hotels: HotelDetails[];
  
  // Vehicle details
  vehicles: VehicleDetails[];
  
  // Optional fields
  raiseOnBehalfOf: string;
  mealAllowance: boolean;
  frequentFlyerNumber: string;
  seatPreference: string;
  selfAccommodation: boolean;
  notesToAdmin: string;
}

const steps = [
  { id: 1, title: 'Travel Type', icon: MapPin, description: 'Select who this is for and travel type' },
  { id: 2, title: 'Travel Options', icon: Plane, description: 'Choose your travel needs' },
  { id: 3, title: 'Travel Details', icon: Calendar, description: 'Fill in travel information' },
  { id: 4, title: 'Review & Submit', icon: CheckCircle, description: 'Review and submit request' }
];

interface TravelRequestWizardProps {
  onComplete: () => void;
  onCancel: () => void;
}

export function TravelRequestWizard({ onComplete, onCancel }: TravelRequestWizardProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [travelData, setTravelData] = useState<TravelRequestData>({
    travelType: 'domestic',
    travelOptions: [],
    clientBillable: false,
    travellerName: '',
    approverName: '',
    clientName: '',
    clientAddress: '',
    travelStartDate: null,
    travelEndDate: null,
    timeZone: '',
    approvalDocuments: [],
    tripType: 'one-way',
    flights: [{
      id: 'flight-1',
      departureCity: '',
      arrivalCity: '',
      departureDate: null,
      returnDate: null
    }],
    hotels: [{
      id: 'hotel-1',
      city: '',
      checkInDate: null,
      checkOutDate: null
    }],
    vehicles: [{
      id: 'vehicle-1',
      pickupCity: '',
      pickupLandmark: '',
      dropCity: '',
      dropLandmark: '',
      pickupDateTime: null,
      cabUsageType: '',
      isRoundTrip: false,
      returnPickupCity: '',
      returnPickupLandmark: '',
      returnDropCity: '',
      returnDropLandmark: '',
      returnPickupDateTime: null
    }],
    raiseOnBehalfOf: '',
    mealAllowance: false,
    frequentFlyerNumber: '',
    seatPreference: '',
    selfAccommodation: false,
    notesToAdmin: ''
  });

  const progress = (currentStep / steps.length) * 100;

  const validateCurrentStep = () => {
    switch (currentStep) {
      case 1:
        return travelData.raiseOnBehalfOf !== '' && travelData.travelType !== '';
      case 2:
        return travelData.travelOptions.length > 0;
      case 3:
        // Required fields validation (approval documents are now optional)
        return (
          travelData.travellerName.trim() !== '' &&
          travelData.approverName.trim() !== '' &&
          travelData.clientName.trim() !== '' &&
          travelData.clientAddress.trim() !== '' &&
          travelData.travelStartDate !== null &&
          travelData.travelEndDate !== null &&
          travelData.timeZone.trim() !== ''
        );
      default:
        return true;
    }
  };

  const handleNext = () => {
    if (validateCurrentStep() && currentStep < steps.length) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleStepClick = (stepNumber: number) => {
    setCurrentStep(stepNumber);
  };

  const updateTravelData = (updates: Partial<TravelRequestData>) => {
    setTravelData(prev => ({ ...prev, ...updates }));
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <TravelTypeSelector
            selectedType={travelData.travelType}
            onSelect={(type) => updateTravelData({ travelType: type })}
            raiseOnBehalfOf={travelData.raiseOnBehalfOf}
            onRaiseOnBehalfOfChange={(value) => updateTravelData({ raiseOnBehalfOf: value })}
          />
        );
      case 2:
        return (
          <TravelOptionsSelector
            selectedOptions={travelData.travelOptions}
            onSelect={(options) => updateTravelData({ travelOptions: options })}
          />
        );
      case 3:
        return (
          <TravelRequestForm
            data={travelData}
            onUpdate={updateTravelData}
          />
        );
      case 4:
        return (
          <ReviewSubmit
            data={travelData}
            onSubmit={() => {
              console.log('Submitting travel request:', travelData);
              onComplete();
            }}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto p-6">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="mb-2 text-[#003366]">Travel Request Management</h1>
              <p className="text-muted-foreground">Submit your corporate travel request with all necessary details</p>
            </div>
            <Button
              variant="outline"
              onClick={onCancel}
              className="border-[#003366] text-[#003366] hover:bg-[#003366] hover:text-white"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Dashboard
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar - Step Navigation */}
          <div className="lg:col-span-1">
            <Card className="sticky top-6">
              <CardHeader>
                <div className="flex items-center justify-between mb-2">
                  <CardTitle className="text-[#003366]">Progress</CardTitle>
                  <div className="text-sm text-[#003366] font-medium">
                    {Math.round(progress)}%
                  </div>
                </div>
                <Progress value={progress} className="w-full" />
              </CardHeader>
              <CardContent className="space-y-4">
                {steps.map((step, index) => {
                  const Icon = step.icon;
                  const isActive = currentStep === step.id;
                  const isCompleted = currentStep > step.id;
                  
                  return (
                    <div
                      key={step.id}
                      className={`flex items-start space-x-3 p-3 rounded-lg cursor-pointer transition-colors ${
                        isActive 
                          ? 'bg-[#007BFF]/10 border border-[#007BFF]/20' 
                          : isCompleted 
                          ? 'bg-green-50 border border-green-200 hover:bg-green-100' 
                          : 'hover:bg-gray-50'
                      }`}
                      onClick={() => handleStepClick(step.id)}
                    >
                      <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                        isActive 
                          ? 'bg-[#007BFF] text-white' 
                          : isCompleted 
                          ? 'bg-green-500 text-white' 
                          : 'bg-gray-200 text-gray-600'
                      }`}>
                        {isCompleted ? (
                          <CheckCircle className="w-4 h-4" />
                        ) : (
                          <Icon className="w-4 h-4" />
                        )}
                      </div>
                      <div className="min-w-0">
                        <div className={`font-medium text-sm ${
                          isActive ? 'text-[#007BFF]' : isCompleted ? 'text-green-700' : 'text-gray-900'
                        }`}>
                          {step.title}
                        </div>
                        <div className="text-xs text-muted-foreground mt-1">
                          {step.description}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-[#003366]">
                      Step {currentStep}: {steps[currentStep - 1].title}
                    </CardTitle>
                    <p className="text-muted-foreground mt-1">
                      {steps[currentStep - 1].description}
                    </p>
                  </div>
                  <Badge variant="outline" className="text-[#007BFF] border-[#007BFF]/20">
                    {currentStep} of {steps.length}
                  </Badge>
                </div>
              </CardHeader>
              <Separator />
              <CardContent className="pt-6">
                {renderStepContent()}
              </CardContent>
              
              {/* Navigation Buttons */}
              <div className="p-6 pt-0">
                <div className="flex justify-between">
                  <Button
                    variant="outline"
                    onClick={handlePrevious}
                    disabled={currentStep === 1}
                    className="min-w-24"
                  >
                    Previous
                  </Button>
                  <Button
                    onClick={handleNext}
                    disabled={currentStep === steps.length || !validateCurrentStep()}
                    className="min-w-24 bg-[#007BFF] hover:bg-[#0056B3]"
                  >
                    {currentStep === steps.length ? 'Submit' : 'Next'}
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}