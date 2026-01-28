import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Switch } from './ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Calendar } from './ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from './ui/collapsible';
import { Separator } from './ui/separator';
import { Badge } from './ui/badge';
import { Checkbox } from './ui/checkbox';
import { CalendarIcon, Upload, ChevronDown, ChevronUp, Plus, X } from 'lucide-react';
import { format } from 'date-fns';
import type { TravelRequestData, HotelDetails, VehicleDetails, FlightDetails } from './TravelRequestWizard';

interface TravelRequestFormProps {
  data: TravelRequestData;
  onUpdate: (updates: Partial<TravelRequestData>) => void;
}

export function TravelRequestForm({ data, onUpdate }: TravelRequestFormProps) {
  const [optionalFieldsOpen, setOptionalFieldsOpen] = useState(false);
  const [fileInputKey, setFileInputKey] = useState(0);

  const addHotel = () => {
    const newHotel: HotelDetails = {
      id: `hotel-${Date.now()}`,
      city: '',
      checkInDate: null,
      checkOutDate: null
    };
    
    onUpdate({
      hotels: [...data.hotels, newHotel]
    });
  };

  const removeHotel = (hotelId: string) => {
    onUpdate({
      hotels: data.hotels.filter(hotel => hotel.id !== hotelId)
    });
  };

  const updateHotel = (hotelId: string, updates: Partial<HotelDetails>) => {
    onUpdate({
      hotels: data.hotels.map(hotel => 
        hotel.id === hotelId ? { ...hotel, ...updates } : hotel
      )
    });
  };

  const addVehicle = () => {
    const newVehicle: VehicleDetails = {
      id: `vehicle-${Date.now()}`,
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
    };
    
    onUpdate({
      vehicles: [...data.vehicles, newVehicle]
    });
  };

  const removeVehicle = (vehicleId: string) => {
    onUpdate({
      vehicles: data.vehicles.filter(vehicle => vehicle.id !== vehicleId)
    });
  };

  const updateVehicle = (vehicleId: string, updates: Partial<VehicleDetails>) => {
    onUpdate({
      vehicles: data.vehicles.map(vehicle => 
        vehicle.id === vehicleId ? { ...vehicle, ...updates } : vehicle
      )
    });
  };

  const addFlight = () => {
    const newFlight: FlightDetails = {
      id: `flight-${Date.now()}`,
      departureCity: '',
      arrivalCity: '',
      departureDate: null,
      returnDate: data.tripType === 'round-trip' ? null : undefined
    };
    
    onUpdate({
      flights: [...data.flights, newFlight]
    });
  };

  const removeFlight = (flightId: string) => {
    onUpdate({
      flights: data.flights.filter(flight => flight.id !== flightId)
    });
  };

  const updateFlight = (flightId: string, updates: Partial<FlightDetails>) => {
    onUpdate({
      flights: data.flights.map(flight => 
        flight.id === flightId ? { ...flight, ...updates } : flight
      )
    });
  };

  const timeZones = [
    'UTC-12:00 (Baker Island)',
    'UTC-11:00 (American Samoa)',
    'UTC-10:00 (Hawaii)',
    'UTC-09:00 (Alaska)',
    'UTC-08:00 (Pacific Time)',
    'UTC-07:00 (Mountain Time)',
    'UTC-06:00 (Central Time)',
    'UTC-05:00 (Eastern Time)',
    'UTC-04:00 (Atlantic Time)',
    'UTC-03:00 (Brazil)',
    'UTC-02:00 (South Georgia)',
    'UTC-01:00 (Azores)',
    'UTC+00:00 (London)',
    'UTC+01:00 (Central Europe)',
    'UTC+02:00 (Eastern Europe)',
    'UTC+03:00 (Moscow)',
    'UTC+04:00 (Dubai)',
    'UTC+05:00 (Pakistan)',
    'UTC+05:30 (India)',
    'UTC+06:00 (Bangladesh)',
    'UTC+07:00 (Thailand)',
    'UTC+08:00 (China)',
    'UTC+09:00 (Japan)',
    'UTC+10:00 (Australia East)',
    'UTC+11:00 (Solomon Islands)',
    'UTC+12:00 (New Zealand)'
  ];

  const sampleEmployees = [
    'John Smith', 'Sarah Johnson', 'Michael Brown', 'Emily Davis', 'David Wilson'
  ];

  const sampleApprovers = [
    'Manager - Alice Cooper', 'Director - Bob Taylor', 'VP - Carol White', 'CEO - David Black'
  ];

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    onUpdate({ approvalDocuments: [...data.approvalDocuments, ...files] });
  };

  const removeFile = (index: number) => {
    const newFiles = data.approvalDocuments.filter((_, i) => i !== index);
    onUpdate({ approvalDocuments: newFiles });
    setFileInputKey(prev => prev + 1); // Reset file input
  };

  const DateTimePicker = ({ date, onSelect, placeholder }: { 
    date: Date | null; 
    onSelect: (date: Date | null) => void; 
    placeholder: string;
  }) => {
    const [selectedDate, setSelectedDate] = useState<Date | undefined>(date || undefined);
    const [hours, setHours] = useState(date ? date.getHours().toString().padStart(2, '0') : '09');
    const [minutes, setMinutes] = useState(date ? date.getMinutes().toString().padStart(2, '0') : '00');

    const handleDateSelect = (newDate: Date | undefined) => {
      setSelectedDate(newDate);
      if (newDate) {
        const updatedDate = new Date(newDate);
        updatedDate.setHours(parseInt(hours), parseInt(minutes));
        onSelect(updatedDate);
      } else {
        onSelect(null);
      }
    };

    const handleTimeChange = (newHours: string, newMinutes: string) => {
      setHours(newHours);
      setMinutes(newMinutes);
      if (selectedDate) {
        const updatedDate = new Date(selectedDate);
        updatedDate.setHours(parseInt(newHours), parseInt(newMinutes));
        onSelect(updatedDate);
      }
    };

    return (
      <Popover>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            className="w-full justify-start text-left font-normal"
          >
            <CalendarIcon className="mr-2 h-4 w-4" />
            {date ? format(date, "PPP 'at' HH:mm") : <span>{placeholder}</span>}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto p-0">
          <div className="p-3">
            <Calendar
              mode="single"
              selected={selectedDate}
              onSelect={handleDateSelect}
              initialFocus
            />
            <Separator className="my-3" />
            <div className="flex items-center justify-center space-x-2">
              <Label className="text-sm font-medium">Time:</Label>
              <Select value={hours} onValueChange={(value) => handleTimeChange(value, minutes)}>
                <SelectTrigger className="w-16">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {Array.from({ length: 24 }, (_, i) => i.toString().padStart(2, '0')).map((hour) => (
                    <SelectItem key={hour} value={hour}>
                      {hour}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <span className="text-sm">:</span>
              <Select value={minutes} onValueChange={(value) => handleTimeChange(hours, value)}>
                <SelectTrigger className="w-16">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {Array.from({ length: 60 }, (_, i) => i.toString().padStart(2, '0')).map((minute) => (
                    <SelectItem key={minute} value={minute}>
                      {minute}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </PopoverContent>
      </Popover>
    );
  };

  return (
    <div className="space-y-8">
      {/* Mandatory Fields */}
      <Card>
        <CardHeader>
          <CardTitle className="text-[#003366] flex items-center space-x-2">
            <span>Mandatory Information</span>
            <Badge variant="destructive">Required</Badge>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Client Billable */}
            <div className="space-y-2">
              <Label>Client Billable</Label>
              <div className="flex items-center space-x-2">
                <Switch
                  checked={data.clientBillable}
                  onCheckedChange={(checked) => onUpdate({ clientBillable: checked })}
                />
                <span className="text-sm text-muted-foreground">
                  {data.clientBillable ? 'Yes' : 'No'}
                </span>
              </div>
            </div>

            {/* Traveller Name */}
            <div className="space-y-2">
              <Label>Traveller Name *</Label>
              <Select value={data.travellerName} onValueChange={(value) => onUpdate({ travellerName: value })}>
                <SelectTrigger>
                  <SelectValue placeholder="Select traveller" />
                </SelectTrigger>
                <SelectContent>
                  {sampleEmployees.map((employee) => (
                    <SelectItem key={employee} value={employee}>
                      {employee}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Approver Name */}
            <div className="space-y-2">
              <Label>Approver Name *</Label>
              <Select value={data.approverName} onValueChange={(value) => onUpdate({ approverName: value })}>
                <SelectTrigger>
                  <SelectValue placeholder="Select approver" />
                </SelectTrigger>
                <SelectContent>
                  {sampleApprovers.map((approver) => (
                    <SelectItem key={approver} value={approver}>
                      {approver}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Client Name */}
            <div className="space-y-2">
              <Label>Client Name *</Label>
              <Input
                value={data.clientName}
                onChange={(e) => onUpdate({ clientName: e.target.value })}
                placeholder="Enter client name"
              />
            </div>

            {/* Travel Start Date */}
            <div className="space-y-2">
              <Label>Travel Start Date *</Label>
              <DateTimePicker
                date={data.travelStartDate}
                onSelect={(date) => onUpdate({ travelStartDate: date })}
                placeholder="Select start date and time"
              />
            </div>

            {/* Travel End Date */}
            <div className="space-y-2">
              <Label>Travel End Date *</Label>
              <DateTimePicker
                date={data.travelEndDate}
                onSelect={(date) => onUpdate({ travelEndDate: date })}
                placeholder="Select end date and time"
              />
            </div>

            {/* Time Zone */}
            <div className="space-y-2">
              <Label>Time Zone *</Label>
              <Select value={data.timeZone} onValueChange={(value) => onUpdate({ timeZone: value })}>
                <SelectTrigger>
                  <SelectValue placeholder="Select time zone" />
                </SelectTrigger>
                <SelectContent>
                  {timeZones.map((tz) => (
                    <SelectItem key={tz} value={tz}>
                      {tz}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Raise Travel on Behalf of */}

          </div>

          {/* Client Address */}
          <div className="space-y-2">
            <Label>Client Address *</Label>
            <Textarea
              value={data.clientAddress}
              onChange={(e) => onUpdate({ clientAddress: e.target.value })}
              placeholder="Enter complete client address"
              rows={3}
            />
          </div>

          {/* Upload Approval Documents */}
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Label>Upload Approval Documents</Label>
              <Badge variant="outline" className="text-xs">Optional</Badge>
            </div>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-[#007BFF] transition-colors">
              <Upload className="mx-auto h-12 w-12 text-gray-400 mb-4" />
              <div className="space-y-2">
                <p className="text-sm">
                  <label htmlFor={`file-upload-${fileInputKey}`} className="cursor-pointer text-[#007BFF] hover:underline">
                    Click to upload
                  </label>
                  {' '}or drag and drop
                </p>
                <p className="text-xs text-muted-foreground">PDF, DOC, DOCX up to 10MB (Optional)</p>
              </div>
              <input
                key={fileInputKey}
                id={`file-upload-${fileInputKey}`}
                type="file"
                multiple
                accept=".pdf,.doc,.docx"
                onChange={handleFileUpload}
                className="hidden"
              />
            </div>
            
            {data.approvalDocuments.length > 0 && (
              <div className="space-y-2 mt-4">
                <Label className="text-sm">Uploaded Files:</Label>
                {data.approvalDocuments.map((file, index) => (
                  <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                    <span className="text-sm truncate">{file.name}</span>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => removeFile(index)}
                      className="h-6 w-6 p-0 text-red-500 hover:text-red-700"
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Conditional Sections based on selected travel options */}
      {data.travelOptions.includes('flight') && (
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-[#003366]">Flight Details</CardTitle>
              {data.tripType === 'multi-city' && (
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={addFlight}
                  className="border-[#007BFF] text-[#007BFF] hover:bg-blue-50"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Add Flight
                </Button>
              )}
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Trip Type Selection */}
            <div className="space-y-2">
              <Label>Trip Type</Label>
              <Select 
                value={data.tripType} 
                onValueChange={(value: any) => {
                  // Update trip type and adjust flights array accordingly
                  const updatedFlights = data.flights.map(flight => ({
                    ...flight,
                    returnDate: value === 'round-trip' ? (flight.returnDate || null) : undefined
                  }));
                  
                  onUpdate({ 
                    tripType: value,
                    flights: updatedFlights
                  });
                }}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="one-way">One Way</SelectItem>
                  <SelectItem value="round-trip">Round Trip</SelectItem>
                  <SelectItem value="multi-city">Multi-city</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Flight Details */}
            <div className="space-y-6">
              {data.flights.map((flight, index) => (
                <div key={flight.id} className="border rounded-lg p-4 space-y-4">
                  <div className="flex items-center justify-between">
                    <h4 className="font-medium text-[#003366]">
                      {data.tripType === 'multi-city' ? `Flight ${index + 1}` : 'Flight Details'}
                    </h4>
                    {data.tripType === 'multi-city' && data.flights.length > 1 && (
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => removeFlight(flight.id)}
                        className="border-red-200 text-red-600 hover:bg-red-50"
                      >
                        <X className="w-4 h-4" />
                      </Button>
                    )}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label>Leaving From</Label>
                      <Input
                        value={flight.departureCity}
                        onChange={(e) => updateFlight(flight.id, { departureCity: e.target.value })}
                        placeholder="City / Country / Airport"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label>Going To</Label>
                      <Input
                        value={flight.arrivalCity}
                        onChange={(e) => updateFlight(flight.id, { arrivalCity: e.target.value })}
                        placeholder="City / Country / Airport"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label>Departure Date & Time</Label>
                      <DateTimePicker
                        date={flight.departureDate}
                        onSelect={(date) => updateFlight(flight.id, { departureDate: date })}
                        placeholder="Select departure date and time"
                      />
                    </div>

                    {data.tripType === 'round-trip' && (
                      <div className="space-y-2">
                        <Label>Return Date & Time</Label>
                        <DateTimePicker
                          date={flight.returnDate || null}
                          onSelect={(date) => updateFlight(flight.id, { returnDate: date })}
                          placeholder="Select return date and time"
                        />
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {data.travelOptions.includes('hotel') && (
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-[#003366]">Hotel Details</CardTitle>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={addHotel}
                className="border-[#007BFF] text-[#007BFF] hover:bg-blue-50"
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Hotel
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            {data.hotels.map((hotel, index) => (
              <div key={hotel.id} className="border rounded-lg p-4 space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="font-medium text-[#003366]">
                    Hotel {index + 1}
                  </h4>
                  {data.hotels.length > 1 && (
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => removeHotel(hotel.id)}
                      className="border-red-200 text-red-600 hover:bg-red-50"
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  )}
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="space-y-2">
                    <Label>City Name / Area</Label>
                    <Input
                      value={hotel.city}
                      onChange={(e) => updateHotel(hotel.id, { city: e.target.value })}
                      placeholder="Enter city or area"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Check-In Date</Label>
                    <DateTimePicker
                      date={hotel.checkInDate}
                      onSelect={(date) => updateHotel(hotel.id, { checkInDate: date })}
                      placeholder="Select check-in date and time"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Check-Out Date</Label>
                    <DateTimePicker
                      date={hotel.checkOutDate}
                      onSelect={(date) => updateHotel(hotel.id, { checkOutDate: date })}
                      placeholder="Select check-out date and time"
                    />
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
            <div className="flex items-center justify-between">
              <CardTitle className="text-[#003366]">Vehicle Details</CardTitle>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={addVehicle}
                className="border-[#007BFF] text-[#007BFF] hover:bg-blue-50"
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Vehicle
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            {data.vehicles.map((vehicle, index) => (
              <div key={vehicle.id} className="border rounded-lg p-4 space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="font-medium text-[#003366]">
                    Vehicle {index + 1}
                  </h4>
                  {data.vehicles.length > 1 && (
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => removeVehicle(vehicle.id)}
                      className="border-red-200 text-red-600 hover:bg-red-50"
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  )}
                </div>
                
                {/* Round Trip Toggle */}
                <div className="space-y-2">
                  <Label>Round Trip</Label>
                  <div className="flex items-center space-x-2">
                    <Switch
                      checked={vehicle.isRoundTrip}
                      onCheckedChange={(checked) => updateVehicle(vehicle.id, { isRoundTrip: checked })}
                    />
                    <span className="text-sm text-muted-foreground">
                      {vehicle.isRoundTrip ? 'Yes' : 'No'}
                    </span>
                  </div>
                </div>

                {/* Outbound Trip Details */}
                <div className="space-y-4">
                  <div className="flex items-center space-x-2">
                    <h5 className="text-sm font-medium text-[#003366]">
                      {vehicle.isRoundTrip ? 'Outbound Trip' : 'Trip Details'}
                    </h5>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label>Pickup City / Area</Label>
                      <Input
                        value={vehicle.pickupCity}
                        onChange={(e) => updateVehicle(vehicle.id, { pickupCity: e.target.value })}
                        placeholder="Enter pickup city"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label>Pickup Landmark</Label>
                      <Input
                        value={vehicle.pickupLandmark}
                        onChange={(e) => updateVehicle(vehicle.id, { pickupLandmark: e.target.value })}
                        placeholder="Enter pickup landmark"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label>Drop City / Area</Label>
                      <Input
                        value={vehicle.dropCity}
                        onChange={(e) => updateVehicle(vehicle.id, { dropCity: e.target.value })}
                        placeholder="Enter drop city"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label>Drop Landmark</Label>
                      <Input
                        value={vehicle.dropLandmark}
                        onChange={(e) => updateVehicle(vehicle.id, { dropLandmark: e.target.value })}
                        placeholder="Enter drop landmark"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label>Pickup Date & Time</Label>
                      <DateTimePicker
                        date={vehicle.pickupDateTime}
                        onSelect={(date) => updateVehicle(vehicle.id, { pickupDateTime: date })}
                        placeholder="Select pickup date and time"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label>Cab Usage Type</Label>
                      <Select 
                        value={vehicle.cabUsageType} 
                        onValueChange={(value) => updateVehicle(vehicle.id, { cabUsageType: value })}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select usage type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="intracity">Intracity</SelectItem>
                          <SelectItem value="airport-pickup">Airport Pickup</SelectItem>
                          <SelectItem value="airport-drop">Airport Drop</SelectItem>
                          <SelectItem value="intercity">Intercity</SelectItem>
                          <SelectItem value="local-travel">Local Travel</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>

                {/* Return Trip Details - Only show when Round Trip is enabled */}
                {vehicle.isRoundTrip && (
                  <div className="space-y-4 border-t pt-4">
                    <div className="flex items-center space-x-2">
                      <h5 className="text-sm font-medium text-[#003366]">Return Trip</h5>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label>Return Pickup City / Area</Label>
                        <Input
                          value={vehicle.returnPickupCity}
                          onChange={(e) => updateVehicle(vehicle.id, { returnPickupCity: e.target.value })}
                          placeholder="Enter return pickup city"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label>Return Pickup Landmark</Label>
                        <Input
                          value={vehicle.returnPickupLandmark}
                          onChange={(e) => updateVehicle(vehicle.id, { returnPickupLandmark: e.target.value })}
                          placeholder="Enter return pickup landmark"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label>Return Drop City / Area</Label>
                        <Input
                          value={vehicle.returnDropCity}
                          onChange={(e) => updateVehicle(vehicle.id, { returnDropCity: e.target.value })}
                          placeholder="Enter return drop city"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label>Return Drop Landmark</Label>
                        <Input
                          value={vehicle.returnDropLandmark}
                          onChange={(e) => updateVehicle(vehicle.id, { returnDropLandmark: e.target.value })}
                          placeholder="Enter return drop landmark"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label>Return Pickup Date & Time</Label>
                        <DateTimePicker
                          date={vehicle.returnPickupDateTime}
                          onSelect={(date) => updateVehicle(vehicle.id, { returnPickupDateTime: date })}
                          placeholder="Select return pickup date and time"
                        />
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      {/* Optional Fields */}
      <Card>
        <Collapsible open={optionalFieldsOpen} onOpenChange={setOptionalFieldsOpen}>
          <CollapsibleTrigger asChild>
            <CardHeader className="cursor-pointer hover:bg-gray-50 transition-colors">
              <CardTitle className="text-[#003366] flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <span>Optional Fields</span>
                  <Badge variant="outline">Optional</Badge>
                </div>
                {optionalFieldsOpen ? (
                  <ChevronUp className="h-4 w-4" />
                ) : (
                  <ChevronDown className="h-4 w-4" />
                )}
              </CardTitle>
            </CardHeader>
          </CollapsibleTrigger>
          <CollapsibleContent>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label>Meal Allowance</Label>
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      checked={data.mealAllowance}
                      onCheckedChange={(checked) => onUpdate({ mealAllowance: checked === true })}
                    />
                    <span className="text-sm">Include meal allowance</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Frequent Flyer Number</Label>
                  <Input
                    value={data.frequentFlyerNumber}
                    onChange={(e) => onUpdate({ frequentFlyerNumber: e.target.value })}
                    placeholder="Enter frequent flyer number"
                  />
                </div>

                <div className="space-y-2">
                  <Label>Seat Preference</Label>
                  <Select value={data.seatPreference} onValueChange={(value) => onUpdate({ seatPreference: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select preference" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="window">Window</SelectItem>
                      <SelectItem value="aisle">Aisle</SelectItem>
                      <SelectItem value="middle">Middle</SelectItem>
                      <SelectItem value="no-preference">No Preference</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2 md:col-span-2">
                  <Label>Self-Accommodation</Label>
                  <div className="flex items-center space-x-2">
                    <Switch
                      checked={data.selfAccommodation}
                      onCheckedChange={(checked) => onUpdate({ selfAccommodation: checked })}
                    />
                    <span className="text-sm text-muted-foreground">
                      {data.selfAccommodation ? 'Yes, I will arrange my own accommodation' : 'No, please arrange accommodation'}
                    </span>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <Label>Notes to Admin</Label>
                <Textarea
                  value={data.notesToAdmin}
                  onChange={(e) => onUpdate({ notesToAdmin: e.target.value })}
                  placeholder="Any additional notes or special requirements..."
                  rows={4}
                />
              </div>
            </CardContent>
          </CollapsibleContent>
        </Collapsible>
      </Card>
    </div>
  );
}