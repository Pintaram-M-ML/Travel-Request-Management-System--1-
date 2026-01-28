import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { Alert, AlertDescription } from './ui/alert';
import { CheckCircle, AlertTriangle, Plane, Building, Car, UserCheck, FileText, Calendar, MapPin, Clock } from 'lucide-react';
import { format } from 'date-fns';
import type { TravelRequestData } from './TravelRequestWizard';

interface ReviewSubmitProps {
  data: TravelRequestData;
  onSubmit: () => void;
}

export function ReviewSubmit({ data, onSubmit }: ReviewSubmitProps) {
  const travelOptionIcons = {
    flight: Plane,
    hotel: Building,
    'company-vehicle': Car,
    'self-vehicle': UserCheck
  };

  const travelOptionNames = {
    flight: 'Flight Booking',
    hotel: 'Hotel Accommodation',
    'company-vehicle': 'Company Vehicle',
    'self-vehicle': 'Self Vehicle'
  };

  // Validation checks
  const requiredFields = [
    { field: 'travellerName', label: 'Traveller Name', value: data.travellerName },
    { field: 'approverName', label: 'Approver Name', value: data.approverName },
    { field: 'clientName', label: 'Client Name', value: data.clientName },
    { field: 'clientAddress', label: 'Client Address', value: data.clientAddress },
    { field: 'travelStartDate', label: 'Travel Start Date', value: data.travelStartDate },
    { field: 'travelEndDate', label: 'Travel End Date', value: data.travelEndDate },
    { field: 'timeZone', label: 'Time Zone', value: data.timeZone },
    { field: 'approvalDocuments', label: 'Approval Documents', value: data.approvalDocuments.length > 0 }
  ];

  const missingFields = requiredFields.filter(field => !field.value);
  const isValid = missingFields.length === 0 && data.travelOptions.length > 0;

  const handleSubmit = () => {
    if (isValid) {
      onSubmit();
    }
  };

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h3 className="mb-2 text-[#003366]">Review Your Travel Request</h3>
        <p className="text-muted-foreground">
          Please review all the information below before submitting your travel request.
        </p>
      </div>

      {/* Validation Alert */}
      {!isValid && (
        <Alert>
          <AlertTriangle className="h-4 w-4" />
          <AlertDescription>
            Please complete all required fields before submitting:
            <ul className="mt-2 list-disc list-inside">
              {missingFields.map(field => (
                <li key={field.field} className="text-sm">{field.label}</li>
              ))}
              {data.travelOptions.length === 0 && (
                <li className="text-sm">At least one travel option must be selected</li>
              )}
            </ul>
          </AlertDescription>
        </Alert>
      )}

      {/* Travel Overview */}
      <Card>
        <CardHeader>
          <CardTitle className="text-[#003366] flex items-center space-x-2">
            <MapPin className="h-5 w-5" />
            <span>Travel Overview</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="text-sm text-muted-foreground">Travel Type</label>
              <div className="mt-1">
                <Badge variant={data.travelType === 'international' ? 'default' : 'secondary'}>
                  {data.travelType === 'international' ? 'International' : 'Domestic'}
                </Badge>
              </div>
            </div>
            
            <div>
              <label className="text-sm text-muted-foreground">Travel Period</label>
              <div className="mt-1 flex items-center space-x-2">
                <Calendar className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm">
                  {data.travelStartDate && data.travelEndDate 
                    ? `${format(data.travelStartDate, 'MMM dd')} - ${format(data.travelEndDate, 'MMM dd, yyyy')}`
                    : 'Dates not set'
                  }
                </span>
              </div>
            </div>

            <div>
              <label className="text-sm text-muted-foreground">Client Billable</label>
              <div className="mt-1">
                <Badge variant={data.clientBillable ? 'default' : 'outline'}>
                  {data.clientBillable ? 'Yes' : 'No'}
                </Badge>
              </div>
            </div>
          </div>

          <Separator />

          {/* Travel Options */}
          <div>
            <label className="text-sm text-muted-foreground">Selected Travel Options</label>
            <div className="mt-2 flex flex-wrap gap-2">
              {data.travelOptions.length > 0 ? (
                data.travelOptions.map(option => {
                  const Icon = travelOptionIcons[option];
                  return (
                    <div key={option} className="flex items-center space-x-2 px-3 py-2 bg-[#007BFF]/10 border border-[#007BFF]/20 rounded-lg">
                      <Icon className="h-4 w-4 text-[#007BFF]" />
                      <span className="text-sm text-[#003366]">{travelOptionNames[option]}</span>
                    </div>
                  );
                })
              ) : (
                <span className="text-sm text-red-600">No travel options selected</span>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Personal & Business Information */}
      <Card>
        <CardHeader>
          <CardTitle className="text-[#003366] flex items-center space-x-2">
            <FileText className="h-5 w-5" />
            <span>Personal & Business Information</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="text-sm text-muted-foreground">Traveller</label>
              <p className="mt-1">{data.travellerName || 'Not specified'}</p>
            </div>
            
            <div>
              <label className="text-sm text-muted-foreground">Approver</label>
              <p className="mt-1">{data.approverName || 'Not specified'}</p>
            </div>
            
            <div>
              <label className="text-sm text-muted-foreground">Client Name</label>
              <p className="mt-1">{data.clientName || 'Not specified'}</p>
            </div>
            
            <div>
              <label className="text-sm text-muted-foreground">Time Zone</label>
              <p className="mt-1">{data.timeZone || 'Not specified'}</p>
            </div>
            
            <div className="md:col-span-2">
              <label className="text-sm text-muted-foreground">Client Address</label>
              <p className="mt-1">{data.clientAddress || 'Not specified'}</p>
            </div>

            <div className="md:col-span-2">
              <label className="text-sm text-muted-foreground">Approval Documents</label>
              <div className="mt-1">
                {data.approvalDocuments.length > 0 ? (
                  <div className="space-y-1">
                    {data.approvalDocuments.map((file, index) => (
                      <div key={index} className="text-sm text-[#007BFF] flex items-center space-x-2">
                        <FileText className="h-3 w-3" />
                        <span>{file.name}</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <span className="text-sm text-red-600">No documents uploaded</span>
                )}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Travel Details */}
      {data.travelOptions.includes('flight') && (
        <Card>
          <CardHeader>
            <CardTitle className="text-[#003366] flex items-center space-x-2">
              <Plane className="h-5 w-5" />
              <span>Flight Details ({data.flights.length})</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="mb-4">
              <label className="text-sm text-muted-foreground">Trip Type</label>
              <p className="mt-1 capitalize">{data.tripType.replace('-', ' ')}</p>
            </div>

            {data.flights.map((flight, index) => (
              <div key={flight.id} className={`${index > 0 ? 'border-t pt-6' : ''}`}>
                <div className="mb-3">
                  <label className="text-sm font-medium text-[#003366]">
                    {data.tripType === 'multi-city' ? `Flight ${index + 1}` : 'Flight Details'}
                  </label>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="text-sm text-muted-foreground">Route</label>
                    <p className="mt-1">
                      {flight.departureCity && flight.arrivalCity 
                        ? `${flight.departureCity} → ${flight.arrivalCity}`
                        : 'Not specified'
                      }
                    </p>
                  </div>
                  
                  <div>
                    <label className="text-sm text-muted-foreground">Departure Date & Time</label>
                    <p className="mt-1">
                      {flight.departureDate ? format(flight.departureDate, "PPP 'at' HH:mm") : 'Not set'}
                    </p>
                  </div>
                  
                  {data.tripType === 'round-trip' && (
                    <div>
                      <label className="text-sm text-muted-foreground">Return Date & Time</label>
                      <p className="mt-1">
                        {flight.returnDate ? format(flight.returnDate, "PPP 'at' HH:mm") : 'Not set'}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      {data.travelOptions.includes('hotel') && (
        <Card>
          <CardHeader>
            <CardTitle className="text-[#003366] flex items-center space-x-2">
              <Building className="h-5 w-5" />
              <span>Hotel Details ({data.hotels.length})</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {data.hotels.map((hotel, index) => (
              <div key={hotel.id} className={`${index > 0 ? 'border-t pt-6' : ''}`}>
                <div className="mb-3">
                  <label className="text-sm font-medium text-[#003366]">Hotel {index + 1}</label>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <label className="text-sm text-muted-foreground">City/Area</label>
                    <p className="mt-1">{hotel.city || 'Not specified'}</p>
                  </div>
                  
                  <div>
                    <label className="text-sm text-muted-foreground">Check-in</label>
                    <p className="mt-1">
                      {hotel.checkInDate ? format(hotel.checkInDate, "PPP 'at' HH:mm") : 'Not set'}
                    </p>
                  </div>
                  
                  <div>
                    <label className="text-sm text-muted-foreground">Check-out</label>
                    <p className="mt-1">
                      {hotel.checkOutDate ? format(hotel.checkOutDate, "PPP 'at' HH:mm") : 'Not set'}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      {(data.travelOptions.includes('company-vehicle') || data.travelOptions.includes('self-vehicle')) && (
        <Card>
          <CardHeader>
            <CardTitle className="text-[#003366] flex items-center space-x-2">
              <Car className="h-5 w-5" />
              <span>Vehicle Details ({data.vehicles.length})</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {data.vehicles.map((vehicle, index) => (
              <div key={vehicle.id} className={`${index > 0 ? 'border-t pt-6' : ''}`}>
                <div className="mb-3 flex items-center justify-between">
                  <label className="text-sm font-medium text-[#003366]">Vehicle {index + 1}</label>
                  {vehicle.isRoundTrip && (
                    <Badge variant="outline" className="text-xs text-[#007BFF] border-[#007BFF]/20">
                      Round Trip
                    </Badge>
                  )}
                </div>
                
                {/* Outbound Trip Details */}
                <div className="space-y-4">
                  <div className="mb-2">
                    <label className="text-xs font-medium text-[#003366] uppercase tracking-wide">
                      {vehicle.isRoundTrip ? 'Outbound Trip' : 'Trip Details'}
                    </label>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="text-sm text-muted-foreground">Pickup Location</label>
                      <p className="mt-1">
                        {vehicle.pickupCity && vehicle.pickupLandmark 
                          ? `${vehicle.pickupCity}, ${vehicle.pickupLandmark}`
                          : 'Not specified'
                        }
                      </p>
                    </div>
                    
                    <div>
                      <label className="text-sm text-muted-foreground">Drop Location</label>
                      <p className="mt-1">
                        {vehicle.dropCity && vehicle.dropLandmark 
                          ? `${vehicle.dropCity}, ${vehicle.dropLandmark}`
                          : 'Not specified'
                        }
                      </p>
                    </div>
                    
                    <div>
                      <label className="text-sm text-muted-foreground">Pickup Date & Time</label>
                      <p className="mt-1">
                        {vehicle.pickupDateTime ? format(vehicle.pickupDateTime, "PPP 'at' HH:mm") : 'Not set'}
                      </p>
                    </div>
                    
                    <div>
                      <label className="text-sm text-muted-foreground">Usage Type</label>
                      <p className="mt-1 capitalize">{vehicle.cabUsageType.replace('-', ' ') || 'Not specified'}</p>
                    </div>
                  </div>
                </div>

                {/* Return Trip Details - Only show when Round Trip is enabled */}
                {vehicle.isRoundTrip && (
                  <div className="space-y-4 border-t pt-4 mt-4">
                    <div className="mb-2">
                      <label className="text-xs font-medium text-[#003366] uppercase tracking-wide">
                        Return Trip
                      </label>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="text-sm text-muted-foreground">Return Pickup Location</label>
                        <p className="mt-1">
                          {vehicle.returnPickupCity && vehicle.returnPickupLandmark 
                            ? `${vehicle.returnPickupCity}, ${vehicle.returnPickupLandmark}`
                            : 'Not specified'
                          }
                        </p>
                      </div>
                      
                      <div>
                        <label className="text-sm text-muted-foreground">Return Drop Location</label>
                        <p className="mt-1">
                          {vehicle.returnDropCity && vehicle.returnDropLandmark 
                            ? `${vehicle.returnDropCity}, ${vehicle.returnDropLandmark}`
                            : 'Not specified'
                          }
                        </p>
                      </div>
                      
                      <div>
                        <label className="text-sm text-muted-foreground">Return Pickup Date & Time</label>
                        <p className="mt-1">
                          {vehicle.returnPickupDateTime ? format(vehicle.returnPickupDateTime, "PPP 'at' HH:mm") : 'Not set'}
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      {/* Optional Information */}
      {(data.raiseOnBehalfOf || data.mealAllowance || data.frequentFlyerNumber || 
        data.seatPreference || data.selfAccommodation || data.notesToAdmin) && (
        <Card>
          <CardHeader>
            <CardTitle className="text-[#003366]">Additional Information</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {data.raiseOnBehalfOf && (
                <div>
                  <label className="text-sm text-muted-foreground">Raised on behalf of</label>
                  <p className="mt-1 capitalize">{data.raiseOnBehalfOf.replace('-', ' ')}</p>
                </div>
              )}
              
              {data.mealAllowance && (
                <div>
                  <label className="text-sm text-muted-foreground">Meal Allowance</label>
                  <p className="mt-1">Included</p>
                </div>
              )}
              
              {data.frequentFlyerNumber && (
                <div>
                  <label className="text-sm text-muted-foreground">Frequent Flyer Number</label>
                  <p className="mt-1">{data.frequentFlyerNumber}</p>
                </div>
              )}
              
              {data.seatPreference && (
                <div>
                  <label className="text-sm text-muted-foreground">Seat Preference</label>
                  <p className="mt-1 capitalize">{data.seatPreference}</p>
                </div>
              )}
              
              {data.selfAccommodation && (
                <div>
                  <label className="text-sm text-muted-foreground">Accommodation</label>
                  <p className="mt-1">Self-arranged</p>
                </div>
              )}
              
              {data.notesToAdmin && (
                <div>
                  <label className="text-sm text-muted-foreground">Notes to Admin</label>
                  <p className="mt-1 text-sm bg-gray-50 p-3 rounded border">{data.notesToAdmin}</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Submit Section */}
      <Card>
        <CardContent className="pt-6">
          <div className="text-center space-y-4">
            {isValid ? (
              <div className="flex items-center justify-center space-x-2 text-green-600 mb-4">
                <CheckCircle className="h-5 w-5" />
                <span>All required information has been provided</span>
              </div>
            ) : (
              <div className="flex items-center justify-center space-x-2 text-red-600 mb-4">
                <AlertTriangle className="h-5 w-5" />
                <span>Please complete all required fields</span>
              </div>
            )}
            
            <Button
              onClick={handleSubmit}
              disabled={!isValid}
              className="w-full md:w-auto bg-[#007BFF] hover:bg-[#0056B3] disabled:opacity-50"
              size="lg"
            >
              {isValid ? 'Submit Travel Request' : 'Complete Required Fields'}
            </Button>
            
            <p className="text-xs text-muted-foreground">
              By submitting this request, you confirm that all information is accurate and complete.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}