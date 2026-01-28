import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Separator } from './ui/separator';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Plane, Building, Car, Upload, FileText, Download, X, Plus, UserPlus } from 'lucide-react';
import { toast } from 'sonner@2.0.3';
import type { TravelRequest, AdminUser } from './mockData';
import { adminUsers, assignRequestToAdmin } from './mockData';
import { RichTextEditor } from './RichTextEditor';

interface BookingManagementProps {
  request: TravelRequest;
  onSave: (bookingDetails: any) => void;
  isProcessing: boolean;
}

export function BookingManagement({ request, onSave, isProcessing }: BookingManagementProps) {
  const [activeTab, setActiveTab] = useState(() => {
    // Prioritize vehicle tab when available
    if (request.travelOptions.includes('company-vehicle') || request.travelOptions.includes('self-vehicle')) {
      return 'vehicle';
    }
    return request.travelOptions[0] || 'flight';
  });
  const [selectedAdmin, setSelectedAdmin] = useState('');
  const [flightDetails, setFlightDetails] = useState({
    airline: '',
    flightNumber: '',
    departureAirport: request.departureCity || '',
    arrivalAirport: request.arrivalCity || '',
    departureTime: '',
    ticketPrice: 0,
    currency: 'USD',
    returnAirline: '',
    returnFlightNumber: '',
    returnDepartureTime: '',
    returnTicketPrice: 0,
    returnCurrency: 'USD',
    additionalDetails: '',
    documents: {
      tickets: [] as File[],
      invoices: [] as File[]
    }
  });

  const [hotelDetails, setHotelDetails] = useState({
    hotelName: '',
    hotelAddress: request.clientAddress || '',
    checkInDate: request.checkInDate ? request.checkInDate.toISOString().split('T')[0] : '',
    checkOutDate: request.checkOutDate ? request.checkOutDate.toISOString().split('T')[0] : '',
    totalAmount: 0,
    currency: 'USD',
    amenities: [] as string[],
    documents: {
      vouchers: [] as File[],
      invoices: [] as File[]
    }
  });



  const [vehicleDetails, setVehicleDetails] = useState({
    pickupLocation: request.pickupCity || '',
    dropLocation: request.dropCity || '',
    pickupTime: request.pickupDateTime ? request.pickupDateTime.toISOString().slice(0, 16) : '',
    dropTime: '',
    driverName: '',
    driverContact: '',
    vehicleNumber: '',
    totalAmount: 0,
    currency: 'USD',
    documents: {
      vouchers: [] as File[],
      invoices: [] as File[]
    }
  });

  const handleFileUpload = (section: 'flight' | 'hotel' | 'vehicle', type: string, files: FileList | null) => {
    if (!files) return;
    
    const newFiles = Array.from(files);
    
    if (section === 'flight') {
      setFlightDetails(prev => ({
        ...prev,
        documents: {
          ...prev.documents,
          [type]: [...prev.documents[type as keyof typeof prev.documents], ...newFiles]
        }
      }));
    } else if (section === 'hotel') {
      setHotelDetails(prev => ({
        ...prev,
        documents: {
          ...prev.documents,
          [type]: [...prev.documents[type as keyof typeof prev.documents], ...newFiles]
        }
      }));
    } else if (section === 'vehicle') {
      setVehicleDetails(prev => ({
        ...prev,
        documents: {
          ...prev.documents,
          [type]: [...prev.documents[type as keyof typeof prev.documents], ...newFiles]
        }
      }));
    }
  };

  const removeFile = (section: 'flight' | 'hotel' | 'vehicle', type: string, index: number) => {
    if (section === 'flight') {
      setFlightDetails(prev => ({
        ...prev,
        documents: {
          ...prev.documents,
          [type]: prev.documents[type as keyof typeof prev.documents].filter((_, i) => i !== index)
        }
      }));
    } else if (section === 'hotel') {
      setHotelDetails(prev => ({
        ...prev,
        documents: {
          ...prev.documents,
          [type]: prev.documents[type as keyof typeof prev.documents].filter((_, i) => i !== index)
        }
      }));
    } else if (section === 'vehicle') {
      setVehicleDetails(prev => ({
        ...prev,
        documents: {
          ...prev.documents,
          [type]: prev.documents[type as keyof typeof prev.documents].filter((_, i) => i !== index)
        }
      }));
    }
  };

  const handleSave = () => {
    const bookingData = {
      ...(request.travelOptions.includes('flight') && { flight: flightDetails }),
      ...(request.travelOptions.includes('hotel') && { hotel: hotelDetails }),
      ...(request.travelOptions.includes('company-vehicle') || request.travelOptions.includes('self-vehicle')) && { vehicle: vehicleDetails }
    };
    
    onSave(bookingData);
  };

  const handleAssignRequest = (section: 'flight' | 'hotel' | 'vehicle') => {
    if (!selectedAdmin) {
      toast.error('Please select an admin to assign the request to');
      return;
    }

    const success = assignRequestToAdmin(request.id, selectedAdmin, section);
    const admin = adminUsers.find(a => a.id === selectedAdmin);
    
    if (success && admin) {
      toast.success(`${section.charAt(0).toUpperCase() + section.slice(1)} booking assigned to ${admin.name} (${admin.department})`);
      setSelectedAdmin(''); // Clear selection after assignment
    } else {
      toast.error('Failed to assign request. Please try again.');
    }
  };

  const isFormValid = () => {
    let valid = true;
    
    if (request.travelOptions.includes('flight')) {
      valid = valid && flightDetails.airline && flightDetails.flightNumber;
    }
    
    if (request.travelOptions.includes('hotel')) {
      valid = valid && hotelDetails.hotelName;
    }


    
    if (request.travelOptions.includes('company-vehicle') || request.travelOptions.includes('self-vehicle')) {
      valid = valid && vehicleDetails.driverName;
    }
    
    return valid;
  };

  // Count total tabs to determine grid layout
  const totalTabs = [
    request.travelOptions.includes('flight') && 'flight',
    request.travelOptions.includes('hotel') && 'hotel',  
    (request.travelOptions.includes('company-vehicle') || request.travelOptions.includes('self-vehicle')) && 'vehicle'
  ].filter(Boolean).length;

  const getGridCols = () => {
    if (totalTabs === 1) return 'grid-cols-1';
    if (totalTabs === 2) return 'grid-cols-2';
    if (totalTabs === 3) return 'grid-cols-3';
    return 'grid-cols-4';
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-[#003366] flex items-center gap-2">
          <FileText className="w-5 h-5" />
          Booking Details Management
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className={`grid w-full ${getGridCols()}`}>
            {request.travelOptions.includes('flight') && (
              <TabsTrigger value="flight" className="flex items-center gap-2">
                <Plane className="w-4 h-4" />
                Flight
              </TabsTrigger>
            )}
            {request.travelOptions.includes('hotel') && (
              <TabsTrigger value="hotel" className="flex items-center gap-2">
                <Building className="w-4 h-4" />
                Hotel
              </TabsTrigger>
            )}

            {(request.travelOptions.includes('company-vehicle') || request.travelOptions.includes('self-vehicle')) && (
              <TabsTrigger value="vehicle" className="flex items-center gap-2">
                <Car className="w-4 h-4" />
                Vehicle
              </TabsTrigger>
            )}
          </TabsList>

          {/* Flight Booking Details */}
          {request.travelOptions.includes('flight') && (
            <TabsContent value="flight" className="space-y-6">
              {/* Assignment Section */}
              <Card className="border-l-4 border-l-blue-500 bg-blue-50/30">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm text-[#003366] flex items-center gap-2">
                    <UserPlus className="w-4 h-4" />
                    Assign Flight Booking
                  </CardTitle>
                  <p className="text-xs text-muted-foreground">Delegate this flight booking task to a specific admin user</p>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-3">
                    <div className="flex-1">
                      <Select value={selectedAdmin} onValueChange={setSelectedAdmin}>
                        <SelectTrigger className="bg-white">
                          <SelectValue placeholder="Select admin to assign this flight booking to..." />
                        </SelectTrigger>
                        <SelectContent>
                          {adminUsers.map((admin) => (
                            <SelectItem key={admin.id} value={admin.id}>
                              <div className="flex flex-col">
                                <span className="font-medium">{admin.name}</span>
                                <span className="text-xs text-muted-foreground">{admin.department} • {admin.email}</span>
                              </div>
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <Button
                      onClick={() => handleAssignRequest('flight')}
                      disabled={!selectedAdmin}
                      variant="outline"
                      size="sm"
                      className="border-blue-200 text-blue-700 hover:bg-blue-50 bg-white"
                    >
                      <UserPlus className="w-4 h-4 mr-2" />
                      Assign
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Separator />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                
                <div>
                  <Label htmlFor="airline">Airline *</Label>
                  <Input
                    id="airline"
                    placeholder="e.g., American Airlines"
                    value={flightDetails.airline}
                    onChange={(e) => setFlightDetails(prev => ({ ...prev, airline: e.target.value }))}
                  />
                </div>
                
                <div>
                  <Label htmlFor="flight-number">Flight Number *</Label>
                  <Input
                    id="flight-number"
                    placeholder="e.g., AA1234"
                    value={flightDetails.flightNumber}
                    onChange={(e) => setFlightDetails(prev => ({ ...prev, flightNumber: e.target.value }))}
                  />
                </div>
                

                
                <div>
                  <Label htmlFor="departure-time">Departure Time</Label>
                  <Input
                    id="departure-time"
                    type="datetime-local"
                    value={flightDetails.departureTime}
                    onChange={(e) => setFlightDetails(prev => ({ ...prev, departureTime: e.target.value }))}
                  />
                </div>
                

                

                
                <div>
                  <Label htmlFor="ticket-price">Ticket Price</Label>
                  <div className="flex gap-2">
                    <Input
                      id="ticket-price"
                      type="number"
                      placeholder="0.00"
                      value={flightDetails.ticketPrice || ''}
                      onChange={(e) => setFlightDetails(prev => ({ ...prev, ticketPrice: parseFloat(e.target.value) || 0 }))}
                    />
                    <Select value={flightDetails.currency} onValueChange={(value) => setFlightDetails(prev => ({ ...prev, currency: value }))}>
                      <SelectTrigger className="w-24">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="USD">USD</SelectItem>
                        <SelectItem value="EUR">EUR</SelectItem>
                        <SelectItem value="GBP">GBP</SelectItem>
                        <SelectItem value="INR">INR</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>

              {request.tripType === 'round-trip' && (
                <>
                  <Separator />
                  <h4 className="font-medium text-[#003366]">Return Flight Details</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="return-airline">Return Airline *</Label>
                      <Input
                        id="return-airline"
                        placeholder="e.g., American Airlines"
                        value={flightDetails.returnAirline}
                        onChange={(e) => setFlightDetails(prev => ({ ...prev, returnAirline: e.target.value }))}
                      />
                    </div>
                    
                    <div>
                      <Label htmlFor="return-flight-number">Return Flight Number *</Label>
                      <Input
                        id="return-flight-number"
                        placeholder="e.g., AA5678"
                        value={flightDetails.returnFlightNumber}
                        onChange={(e) => setFlightDetails(prev => ({ ...prev, returnFlightNumber: e.target.value }))}
                      />
                    </div>
                    
                    <div>
                      <Label htmlFor="return-departure-time">Return Departure Time</Label>
                      <Input
                        id="return-departure-time"
                        type="datetime-local"
                        value={flightDetails.returnDepartureTime}
                        onChange={(e) => setFlightDetails(prev => ({ ...prev, returnDepartureTime: e.target.value }))}
                      />
                    </div>
                    
                    <div>
                      <Label htmlFor="return-ticket-price">Return Ticket Price</Label>
                      <div className="flex gap-2">
                        <Input
                          id="return-ticket-price"
                          type="number"
                          placeholder="0.00"
                          value={flightDetails.returnTicketPrice || ''}
                          onChange={(e) => setFlightDetails(prev => ({ ...prev, returnTicketPrice: parseFloat(e.target.value) || 0 }))}
                        />
                        <Select value={flightDetails.returnCurrency} onValueChange={(value) => setFlightDetails(prev => ({ ...prev, returnCurrency: value }))}>
                          <SelectTrigger className="w-24">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="USD">USD</SelectItem>
                            <SelectItem value="EUR">EUR</SelectItem>
                            <SelectItem value="GBP">GBP</SelectItem>
                            <SelectItem value="INR">INR</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    

                  </div>
                </>
              )}

              <Separator />
              <div className="space-y-4">
                <h4 className="font-medium text-[#003366]">Additional Flight Details</h4>
                <div>
                  <Label htmlFor="flight-additional-details">Notes & Additional Information</Label>
                  <p className="text-xs text-muted-foreground mb-2">
                    Enter any additional flight details, booking notes, special requirements, or copy/paste relevant information here.
                  </p>
                  <RichTextEditor
                    id="flight-additional-details"
                    placeholder="e.g., Booking confirmation details, special meal requests, seat preferences, connecting flight information, baggage allowance, travel insurance details, etc."
                    value={flightDetails.additionalDetails}
                    onChange={(value) => setFlightDetails(prev => ({ ...prev, additionalDetails: value }))}
                    className="w-full"
                  />
                </div>
              </div>

              <Separator />
              <div className="space-y-4">
                <h4 className="font-medium text-[#003366]">Flight Documents</h4>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label>Tickets</Label>
                    <div className="mt-2 space-y-2">
                      <Input
                        type="file"
                        multiple
                        accept=".pdf,.jpg,.jpeg,.png"
                        onChange={(e) => handleFileUpload('flight', 'tickets', e.target.files)}
                      />
                      {flightDetails.documents.tickets.map((file, index) => (
                        <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                          <span className="text-sm">{file.name}</span>
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => removeFile('flight', 'tickets', index)}
                          >
                            <X className="w-4 h-4" />
                          </Button>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <Label>Invoices</Label>
                    <div className="mt-2 space-y-2">
                      <Input
                        type="file"
                        multiple
                        accept=".pdf,.jpg,.jpeg,.png"
                        onChange={(e) => handleFileUpload('flight', 'invoices', e.target.files)}
                      />
                      {flightDetails.documents.invoices.map((file, index) => (
                        <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                          <span className="text-sm">{file.name}</span>
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => removeFile('flight', 'invoices', index)}
                          >
                            <X className="w-4 h-4" />
                          </Button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>
          )}

          {/* Hotel Booking Details */}
          {request.travelOptions.includes('hotel') && (
            <TabsContent value="hotel" className="space-y-6">
              {/* Assignment Section */}
              <Card className="border-l-4 border-l-purple-500 bg-purple-50/30">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm text-[#003366] flex items-center gap-2">
                    <UserPlus className="w-4 h-4" />
                    Assign Hotel Booking
                  </CardTitle>
                  <p className="text-xs text-muted-foreground">Delegate this hotel booking task to a specific admin user</p>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-3">
                    <div className="flex-1">
                      <Select value={selectedAdmin} onValueChange={setSelectedAdmin}>
                        <SelectTrigger className="bg-white">
                          <SelectValue placeholder="Select admin to assign this hotel booking to..." />
                        </SelectTrigger>
                        <SelectContent>
                          {adminUsers.map((admin) => (
                            <SelectItem key={admin.id} value={admin.id}>
                              <div className="flex flex-col">
                                <span className="font-medium">{admin.name}</span>
                                <span className="text-xs text-muted-foreground">{admin.department} • {admin.email}</span>
                              </div>
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <Button
                      onClick={() => handleAssignRequest('hotel')}
                      disabled={!selectedAdmin}
                      variant="outline"
                      size="sm"
                      className="border-purple-200 text-purple-700 hover:bg-purple-50 bg-white"
                    >
                      <UserPlus className="w-4 h-4 mr-2" />
                      Assign
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Separator />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                
                <div>
                  <Label htmlFor="hotel-name">Hotel Name *</Label>
                  <Input
                    id="hotel-name"
                    placeholder="e.g., Grand Plaza Hotel"
                    value={hotelDetails.hotelName}
                    onChange={(e) => setHotelDetails(prev => ({ ...prev, hotelName: e.target.value }))}
                  />
                </div>
                
                <div className="md:col-span-2">
                  <Label htmlFor="hotel-address">Hotel Address</Label>
                  <Textarea
                    id="hotel-address"
                    placeholder="Complete hotel address"
                    value={hotelDetails.hotelAddress}
                    onChange={(e) => setHotelDetails(prev => ({ ...prev, hotelAddress: e.target.value }))}
                  />
                </div>
                

                
                <div>
                  <Label htmlFor="check-in">Check-in Date</Label>
                  <Input
                    id="check-in"
                    type="date"
                    value={hotelDetails.checkInDate}
                    onChange={(e) => setHotelDetails(prev => ({ ...prev, checkInDate: e.target.value }))}
                  />
                </div>
                
                <div>
                  <Label htmlFor="check-out">Check-out Date</Label>
                  <Input
                    id="check-out"
                    type="date"
                    value={hotelDetails.checkOutDate}
                    onChange={(e) => setHotelDetails(prev => ({ ...prev, checkOutDate: e.target.value }))}
                  />
                </div>
                

                

                
                <div>
                  <Label htmlFor="total-amount">Total Amount</Label>
                  <div className="flex gap-2">
                    <Input
                      id="total-amount"
                      type="number"
                      placeholder="0.00"
                      value={hotelDetails.totalAmount || ''}
                      onChange={(e) => setHotelDetails(prev => ({ ...prev, totalAmount: parseFloat(e.target.value) || 0 }))}
                    />
                    <Select value={hotelDetails.currency} onValueChange={(value) => setHotelDetails(prev => ({ ...prev, currency: value }))}>
                      <SelectTrigger className="w-24">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="USD">USD</SelectItem>
                        <SelectItem value="EUR">EUR</SelectItem>
                        <SelectItem value="GBP">GBP</SelectItem>
                        <SelectItem value="INR">INR</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>

              <Separator />
              <div className="space-y-4">
                <h4 className="font-medium text-[#003366]">Hotel Documents</h4>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label>Vouchers</Label>
                    <div className="mt-2 space-y-2">
                      <Input
                        type="file"
                        multiple
                        accept=".pdf,.jpg,.jpeg,.png"
                        onChange={(e) => handleFileUpload('hotel', 'vouchers', e.target.files)}
                      />
                      {hotelDetails.documents.vouchers.map((file, index) => (
                        <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                          <span className="text-sm">{file.name}</span>
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => removeFile('hotel', 'vouchers', index)}
                          >
                            <X className="w-4 h-4" />
                          </Button>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <Label>Invoices</Label>
                    <div className="mt-2 space-y-2">
                      <Input
                        type="file"
                        multiple
                        accept=".pdf,.jpg,.jpeg,.png"
                        onChange={(e) => handleFileUpload('hotel', 'invoices', e.target.files)}
                      />
                      {hotelDetails.documents.invoices.map((file, index) => (
                        <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                          <span className="text-sm">{file.name}</span>
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => removeFile('hotel', 'invoices', index)}
                          >
                            <X className="w-4 h-4" />
                          </Button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>
          )}




          {/* Vehicle Booking Details */}
          {(request.travelOptions.includes('company-vehicle') || request.travelOptions.includes('self-vehicle')) && (
            <TabsContent value="vehicle" className="space-y-6">
              {/* Assignment Section */}
              <Card className="border-l-4 border-l-orange-500 bg-orange-50/30">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm text-[#003366] flex items-center gap-2">
                    <UserPlus className="w-4 h-4" />
                    Assign Vehicle Booking
                  </CardTitle>
                  <p className="text-xs text-muted-foreground">Delegate this vehicle booking task to a specific admin user</p>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-3">
                    <div className="flex-1">
                      <Select value={selectedAdmin} onValueChange={setSelectedAdmin}>
                        <SelectTrigger className="bg-white">
                          <SelectValue placeholder="Select admin to assign this vehicle booking to..." />
                        </SelectTrigger>
                        <SelectContent>
                          {adminUsers.map((admin) => (
                            <SelectItem key={admin.id} value={admin.id}>
                              <div className="flex flex-col">
                                <span className="font-medium">{admin.name}</span>
                                <span className="text-xs text-muted-foreground">{admin.department} • {admin.email}</span>
                              </div>
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <Button
                      onClick={() => handleAssignRequest('vehicle')}
                      disabled={!selectedAdmin}
                      variant="outline"
                      size="sm"
                      className="border-orange-200 text-orange-700 hover:bg-orange-50 bg-white"
                    >
                      <UserPlus className="w-4 h-4 mr-2" />
                      Assign
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Separator />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                
                <div>
                  <Label htmlFor="vehicle-number">Vehicle Number</Label>
                  <Input
                    id="vehicle-number"
                    placeholder="e.g., ABC-1234"
                    value={vehicleDetails.vehicleNumber}
                    onChange={(e) => setVehicleDetails(prev => ({ ...prev, vehicleNumber: e.target.value }))}
                  />
                </div>
                
                <div>
                  <Label htmlFor="driver-name">Driver Name</Label>
                  <Input
                    id="driver-name"
                    placeholder="Driver's full name"
                    value={vehicleDetails.driverName}
                    onChange={(e) => setVehicleDetails(prev => ({ ...prev, driverName: e.target.value }))}
                  />
                </div>
                
                <div>
                  <Label htmlFor="driver-contact">Driver Contact</Label>
                  <Input
                    id="driver-contact"
                    placeholder="Phone number"
                    value={vehicleDetails.driverContact}
                    onChange={(e) => setVehicleDetails(prev => ({ ...prev, driverContact: e.target.value }))}
                  />
                </div>
                
                <div>
                  <Label htmlFor="pickup-time">Pickup Time</Label>
                  <Input
                    id="pickup-time"
                    type="datetime-local"
                    value={vehicleDetails.pickupTime}
                    onChange={(e) => setVehicleDetails(prev => ({ ...prev, pickupTime: e.target.value }))}
                  />
                </div>
                
                <div>
                  <Label htmlFor="drop-time">Drop Time</Label>
                  <Input
                    id="drop-time"
                    type="datetime-local"
                    value={vehicleDetails.dropTime}
                    onChange={(e) => setVehicleDetails(prev => ({ ...prev, dropTime: e.target.value }))}
                  />
                </div>
                
                <div>
                  <Label htmlFor="vehicle-total">Total Amount</Label>
                  <div className="flex gap-2">
                    <Input
                      id="vehicle-total"
                      type="number"
                      placeholder="0.00"
                      value={vehicleDetails.totalAmount || ''}
                      onChange={(e) => setVehicleDetails(prev => ({ ...prev, totalAmount: parseFloat(e.target.value) || 0 }))}
                    />
                    <Select value={vehicleDetails.currency} onValueChange={(value) => setVehicleDetails(prev => ({ ...prev, currency: value }))}>
                      <SelectTrigger className="w-24">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="USD">USD</SelectItem>
                        <SelectItem value="EUR">EUR</SelectItem>
                        <SelectItem value="GBP">GBP</SelectItem>
                        <SelectItem value="INR">INR</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>

              <Separator />
              <div className="space-y-4">
                <h4 className="font-medium text-[#003366]">Vehicle Documents</h4>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label>Vouchers</Label>
                    <div className="mt-2 space-y-2">
                      <Input
                        type="file"
                        multiple
                        accept=".pdf,.jpg,.jpeg,.png"
                        onChange={(e) => handleFileUpload('vehicle', 'vouchers', e.target.files)}
                      />
                      {vehicleDetails.documents.vouchers.map((file, index) => (
                        <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                          <span className="text-sm">{file.name}</span>
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => removeFile('vehicle', 'vouchers', index)}
                          >
                            <X className="w-4 h-4" />
                          </Button>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <Label>Invoices</Label>
                    <div className="mt-2 space-y-2">
                      <Input
                        type="file"
                        multiple
                        accept=".pdf,.jpg,.jpeg,.png"
                        onChange={(e) => handleFileUpload('vehicle', 'invoices', e.target.files)}
                      />
                      {vehicleDetails.documents.invoices.map((file, index) => (
                        <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                          <span className="text-sm">{file.name}</span>
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => removeFile('vehicle', 'invoices', index)}
                          >
                            <X className="w-4 h-4" />
                          </Button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>
          )}
        </Tabs>

        <div className="mt-8 flex justify-end">
          <Button
            onClick={handleSave}
            disabled={!isFormValid() || isProcessing}
            className="bg-green-600 hover:bg-green-700"
          >
            {isProcessing ? 'Saving...' : 'Save All Booking Details'}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}