import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Separator } from './ui/separator';
import { Plane, Building, Car, Download, FileText, Calendar, Clock, MapPin, User, CreditCard } from 'lucide-react';
import { format } from 'date-fns';
import type { TravelRequest } from './mockData';

interface BookingDisplayProps {
  request: TravelRequest;
}

export function BookingDisplay({ request }: BookingDisplayProps) {
  if (!request.bookingDetails) {
    return null;
  }

  const downloadFile = (fileName: string) => {
    // Mock download functionality
    console.log(`Downloading ${fileName}`);
  };

  return (
    <div className="space-y-6">
      {/* Flight Booking Details */}
      {request.bookingDetails.flight && (
        <Card>
          <CardHeader>
            <CardTitle className="text-[#003366] flex items-center gap-2">
              <Plane className="w-5 h-5" />
              Flight Booking Details
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between mb-4">
              <Badge className="bg-blue-100 text-blue-800 border-blue-200">
                Booking Ref: {request.bookingDetails.flight.bookingRef}
              </Badge>
              <Badge className="bg-green-100 text-green-800 border-green-200">
                {request.bookingDetails.flight.currency} {request.bookingDetails.flight.ticketPrice.toFixed(2)}
              </Badge>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <div className="flex items-center gap-2">
                <Plane className="w-4 h-4 text-muted-foreground" />
                <div>
                  <div className="text-sm text-muted-foreground">Airline</div>
                  <div className="font-medium">{request.bookingDetails.flight.airline}</div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-muted-foreground" />
                <div>
                  <div className="text-sm text-muted-foreground">Flight Number</div>
                  <div className="font-medium">{request.bookingDetails.flight.flightNumber}</div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Badge variant="outline" className="text-xs">
                  {request.bookingDetails.flight.ticketClass}
                </Badge>
                <div>
                  <div className="text-sm text-muted-foreground">Seat</div>
                  <div className="font-medium">{request.bookingDetails.flight.seatNumber}</div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-muted-foreground" />
                <div>
                  <div className="text-sm text-muted-foreground">From</div>
                  <div className="font-medium">{request.bookingDetails.flight.departureAirport}</div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-muted-foreground" />
                <div>
                  <div className="text-sm text-muted-foreground">To</div>
                  <div className="font-medium">{request.bookingDetails.flight.arrivalAirport}</div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-muted-foreground" />
                <div>
                  <div className="text-sm text-muted-foreground">Departure</div>
                  <div className="font-medium">
                    {request.bookingDetails.flight.departureTime 
                      ? format(new Date(request.bookingDetails.flight.departureTime), 'MMM dd, HH:mm')
                      : 'Not set'
                    }
                  </div>
                </div>
              </div>
            </div>

            {request.tripType === 'round-trip' && request.bookingDetails.flight.returnFlightNumber && (
              <>
                <Separator />
                <div className="space-y-3">
                  <h4 className="font-medium text-[#003366]">Return Flight</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    <div className="flex items-center gap-2">
                      <FileText className="w-4 h-4 text-muted-foreground" />
                      <div>
                        <div className="text-sm text-muted-foreground">Flight Number</div>
                        <div className="font-medium">{request.bookingDetails.flight.returnFlightNumber}</div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <div>
                        <div className="text-sm text-muted-foreground">Seat</div>
                        <div className="font-medium">{request.bookingDetails.flight.returnSeatNumber}</div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-muted-foreground" />
                      <div>
                        <div className="text-sm text-muted-foreground">Departure</div>
                        <div className="font-medium">
                          {request.bookingDetails.flight.returnDepartureTime 
                            ? format(new Date(request.bookingDetails.flight.returnDepartureTime), 'MMM dd, HH:mm')
                            : 'Not set'
                          }
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </>
            )}

            <Separator />
            <div className="space-y-3">
              <h4 className="font-medium text-[#003366]">Flight Documents</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <div className="text-sm text-muted-foreground mb-2">Tickets</div>
                  <div className="space-y-2">
                    {request.bookingDetails.flight.documents.tickets.map((file, index) => (
                      <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                        <div className="flex items-center gap-2">
                          <FileText className="w-4 h-4 text-blue-600" />
                          <span className="text-sm">{file.name}</span>
                        </div>
                        <Button size="sm" variant="ghost" onClick={() => downloadFile(file.name)}>
                          <Download className="w-4 h-4" />
                        </Button>
                      </div>
                    ))}
                    {request.bookingDetails.flight.documents.tickets.length === 0 && (
                      <div className="text-sm text-muted-foreground">No tickets uploaded</div>
                    )}
                  </div>
                </div>

                <div>
                  <div className="text-sm text-muted-foreground mb-2">Invoices</div>
                  <div className="space-y-2">
                    {request.bookingDetails.flight.documents.invoices.map((file, index) => (
                      <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                        <div className="flex items-center gap-2">
                          <FileText className="w-4 h-4 text-green-600" />
                          <span className="text-sm">{file.name}</span>
                        </div>
                        <Button size="sm" variant="ghost" onClick={() => downloadFile(file.name)}>
                          <Download className="w-4 h-4" />
                        </Button>
                      </div>
                    ))}
                    {request.bookingDetails.flight.documents.invoices.length === 0 && (
                      <div className="text-sm text-muted-foreground">No invoices uploaded</div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Hotel Booking Details */}
      {request.bookingDetails.hotel && (
        <Card>
          <CardHeader>
            <CardTitle className="text-[#003366] flex items-center gap-2">
              <Building className="w-5 h-5" />
              Hotel Booking Details
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between mb-4">
              <Badge className="bg-purple-100 text-purple-800 border-purple-200">
                Booking Ref: {request.bookingDetails.hotel.bookingRef}
              </Badge>
              <Badge className="bg-green-100 text-green-800 border-green-200">
                {request.bookingDetails.hotel.currency} {request.bookingDetails.hotel.totalAmount.toFixed(2)}
              </Badge>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <div className="flex items-center gap-2">
                <Building className="w-4 h-4 text-muted-foreground" />
                <div>
                  <div className="text-sm text-muted-foreground">Hotel Name</div>
                  <div className="font-medium">{request.bookingDetails.hotel.hotelName}</div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Badge variant="outline" className="text-xs">
                  {request.bookingDetails.hotel.roomType}
                </Badge>
                <div>
                  <div className="text-sm text-muted-foreground">Room Type</div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-muted-foreground" />
                <div>
                  <div className="text-sm text-muted-foreground">Stay Duration</div>
                  <div className="font-medium">{request.bookingDetails.hotel.numberOfNights} nights</div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-muted-foreground" />
                <div>
                  <div className="text-sm text-muted-foreground">Check-in</div>
                  <div className="font-medium">
                    {format(new Date(request.bookingDetails.hotel.checkInDate), 'MMM dd, yyyy')}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-muted-foreground" />
                <div>
                  <div className="text-sm text-muted-foreground">Check-out</div>
                  <div className="font-medium">
                    {format(new Date(request.bookingDetails.hotel.checkOutDate), 'MMM dd, yyyy')}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <CreditCard className="w-4 h-4 text-muted-foreground" />
                <div>
                  <div className="text-sm text-muted-foreground">Rate per night</div>
                  <div className="font-medium">{request.bookingDetails.hotel.currency} {request.bookingDetails.hotel.roomRate.toFixed(2)}</div>
                </div>
              </div>
            </div>

            <div className="md:col-span-2">
              <div className="text-sm text-muted-foreground">Address</div>
              <div className="font-medium">{request.bookingDetails.hotel.hotelAddress}</div>
            </div>

            <Separator />
            <div className="space-y-3">
              <h4 className="font-medium text-[#003366]">Hotel Documents</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <div className="text-sm text-muted-foreground mb-2">Vouchers</div>
                  <div className="space-y-2">
                    {request.bookingDetails.hotel.documents.vouchers.map((file, index) => (
                      <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                        <div className="flex items-center gap-2">
                          <FileText className="w-4 h-4 text-purple-600" />
                          <span className="text-sm">{file.name}</span>
                        </div>
                        <Button size="sm" variant="ghost" onClick={() => downloadFile(file.name)}>
                          <Download className="w-4 h-4" />
                        </Button>
                      </div>
                    ))}
                    {request.bookingDetails.hotel.documents.vouchers.length === 0 && (
                      <div className="text-sm text-muted-foreground">No vouchers uploaded</div>
                    )}
                  </div>
                </div>

                <div>
                  <div className="text-sm text-muted-foreground mb-2">Invoices</div>
                  <div className="space-y-2">
                    {request.bookingDetails.hotel.documents.invoices.map((file, index) => (
                      <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                        <div className="flex items-center gap-2">
                          <FileText className="w-4 h-4 text-green-600" />
                          <span className="text-sm">{file.name}</span>
                        </div>
                        <Button size="sm" variant="ghost" onClick={() => downloadFile(file.name)}>
                          <Download className="w-4 h-4" />
                        </Button>
                      </div>
                    ))}
                    {request.bookingDetails.hotel.documents.invoices.length === 0 && (
                      <div className="text-sm text-muted-foreground">No invoices uploaded</div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Vehicle Booking Details */}
      {request.bookingDetails.vehicle && (
        <Card>
          <CardHeader>
            <CardTitle className="text-[#003366] flex items-center gap-2">
              <Car className="w-5 h-5" />
              Vehicle Booking Details
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between mb-4">
              <Badge className="bg-orange-100 text-orange-800 border-orange-200">
                Booking Ref: {request.bookingDetails.vehicle.bookingRef}
              </Badge>
              <Badge className="bg-green-100 text-green-800 border-green-200">
                {request.bookingDetails.vehicle.currency} {request.bookingDetails.vehicle.totalAmount.toFixed(2)}
              </Badge>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <div className="flex items-center gap-2">
                <Car className="w-4 h-4 text-muted-foreground" />
                <div>
                  <div className="text-sm text-muted-foreground">Provider</div>
                  <div className="font-medium">{request.bookingDetails.vehicle.provider}</div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Badge variant="outline" className="text-xs">
                  {request.bookingDetails.vehicle.vehicleType}
                </Badge>
                <div>
                  <div className="text-sm text-muted-foreground">Vehicle Type</div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-muted-foreground" />
                <div>
                  <div className="text-sm text-muted-foreground">Vehicle Number</div>
                  <div className="font-medium">{request.bookingDetails.vehicle.vehicleNumber || 'TBD'}</div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <User className="w-4 h-4 text-muted-foreground" />
                <div>
                  <div className="text-sm text-muted-foreground">Driver</div>
                  <div className="font-medium">{request.bookingDetails.vehicle.driverName || 'TBD'}</div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <div>
                  <div className="text-sm text-muted-foreground">Driver Contact</div>
                  <div className="font-medium">{request.bookingDetails.vehicle.driverContact || 'TBD'}</div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <CreditCard className="w-4 h-4 text-muted-foreground" />
                <div>
                  <div className="text-sm text-muted-foreground">Rate per KM</div>
                  <div className="font-medium">
                    {request.bookingDetails.vehicle.ratePerKm 
                      ? `${request.bookingDetails.vehicle.currency} ${request.bookingDetails.vehicle.ratePerKm.toFixed(2)}`
                      : 'Fixed rate'
                    }
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-muted-foreground" />
                <div>
                  <div className="text-sm text-muted-foreground">Pickup</div>
                  <div className="font-medium">{request.bookingDetails.vehicle.pickupLocation}</div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-muted-foreground" />
                <div>
                  <div className="text-sm text-muted-foreground">Drop</div>
                  <div className="font-medium">{request.bookingDetails.vehicle.dropLocation}</div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-muted-foreground" />
                <div>
                  <div className="text-sm text-muted-foreground">Pickup Time</div>
                  <div className="font-medium">
                    {request.bookingDetails.vehicle.pickupTime 
                      ? format(new Date(request.bookingDetails.vehicle.pickupTime), 'MMM dd, HH:mm')
                      : 'Not set'
                    }
                  </div>
                </div>
              </div>
            </div>

            <Separator />
            <div className="space-y-3">
              <h4 className="font-medium text-[#003366]">Vehicle Documents</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <div className="text-sm text-muted-foreground mb-2">Vouchers</div>
                  <div className="space-y-2">
                    {request.bookingDetails.vehicle.documents.vouchers.map((file, index) => (
                      <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                        <div className="flex items-center gap-2">
                          <FileText className="w-4 h-4 text-orange-600" />
                          <span className="text-sm">{file.name}</span>
                        </div>
                        <Button size="sm" variant="ghost" onClick={() => downloadFile(file.name)}>
                          <Download className="w-4 h-4" />
                        </Button>
                      </div>
                    ))}
                    {request.bookingDetails.vehicle.documents.vouchers.length === 0 && (
                      <div className="text-sm text-muted-foreground">No vouchers uploaded</div>
                    )}
                  </div>
                </div>

                <div>
                  <div className="text-sm text-muted-foreground mb-2">Invoices</div>
                  <div className="space-y-2">
                    {request.bookingDetails.vehicle.documents.invoices.map((file, index) => (
                      <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                        <div className="flex items-center gap-2">
                          <FileText className="w-4 h-4 text-green-600" />
                          <span className="text-sm">{file.name}</span>
                        </div>
                        <Button size="sm" variant="ghost" onClick={() => downloadFile(file.name)}>
                          <Download className="w-4 h-4" />
                        </Button>
                      </div>
                    ))}
                    {request.bookingDetails.vehicle.documents.invoices.length === 0 && (
                      <div className="text-sm text-muted-foreground">No invoices uploaded</div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}