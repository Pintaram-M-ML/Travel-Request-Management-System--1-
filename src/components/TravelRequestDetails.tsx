import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import { Input } from './ui/input';
import { Alert, AlertDescription } from './ui/alert';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { CheckCircle, X, Plane, Building, Car, UserCheck, FileText, Calendar, MapPin, Clock, AlertTriangle } from 'lucide-react';
import { format } from 'date-fns';
import { getRequestById, updateRequestStatus } from './mockData';
import { BookingManagement } from './BookingManagement';
import { BookingDisplay } from './BookingDisplay';
import { toast } from 'sonner@2.0.3';

interface TravelRequestDetailsProps {
  requestId: string;
  userRole: 'employee' | 'manager' | 'admin';
  onClose: () => void;
}

export function TravelRequestDetails({ requestId, userRole, onClose }: TravelRequestDetailsProps) {
  const [comments, setComments] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [showBookingForm, setShowBookingForm] = useState(false);

  const request = getRequestById(requestId);

  if (!request) {
    return (
      <Card>
        <CardContent className="py-12 text-center">
          <div className="text-muted-foreground">Travel request not found.</div>
          <Button onClick={onClose} className="mt-4">
            Back to Dashboard
          </Button>
        </CardContent>
      </Card>
    );
  }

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

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'manager-approved':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'manager-rejected':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'admin-processing':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'booked':
        return 'bg-purple-100 text-purple-800 border-purple-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'pending':
        return 'Pending Manager Approval';
      case 'manager-approved':
        return 'Approved - Ready for Booking';
      case 'manager-rejected':
        return 'Rejected by Manager';
      case 'admin-processing':
        return 'Being Processed by Admin';
      case 'booked':
        return 'Booking Complete';
      default:
        return status;
    }
  };

  const handleApprove = () => {
    setIsProcessing(true);
    
    setTimeout(() => {
      const success = updateRequestStatus(requestId, 'manager-approved', comments);
      if (success) {
        toast.success('Travel request approved successfully');
        setIsProcessing(false);
        onClose();
      }
    }, 1000);
  };

  const handleReject = () => {
    setIsProcessing(true);
    
    setTimeout(() => {
      const success = updateRequestStatus(requestId, 'manager-rejected', comments);
      if (success) {
        toast.success('Travel request rejected');
        setIsProcessing(false);
        onClose();
      }
    }, 1000);
  };

  const handleStartBooking = () => {
    setIsProcessing(true);
    
    setTimeout(() => {
      const success = updateRequestStatus(requestId, 'admin-processing', comments);
      if (success) {
        toast.success('Booking process started');
        setIsProcessing(false);
      }
    }, 1000);
  };

  const handleSaveBookingDetails = (bookingData: any) => {
    setIsProcessing(true);
    
    setTimeout(() => {
      const success = updateRequestStatus(requestId, 'booked', 'All booking details completed and documents uploaded');
      if (success) {
        // In a real application, you would save the booking details to the database
        console.log('Booking details saved:', bookingData);
        toast.success('Booking completed successfully');
        setIsProcessing(false);
        setShowBookingForm(false);
        onClose();
      }
    }, 1000);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-[#003366] flex items-center gap-2">
                <FileText className="w-5 h-5" />
                Travel Request Details
              </CardTitle>
              <p className="text-muted-foreground mt-1">Request ID: {request.id}</p>
            </div>
            <Badge className={`${getStatusColor(request.status)} border`}>
              {getStatusLabel(request.status)}
            </Badge>
          </div>
        </CardHeader>
      </Card>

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
                <Badge variant={request.travelType === 'international' ? 'default' : 'secondary'}>
                  {request.travelType === 'international' ? 'International' : 'Domestic'}
                </Badge>
              </div>
            </div>
            
            <div>
              <label className="text-sm text-muted-foreground">Travel Period</label>
              <div className="mt-1 flex items-center space-x-2">
                <Calendar className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm">
                  {format(request.travelStartDate, 'MMM dd')} - {format(request.travelEndDate, 'MMM dd, yyyy')}
                </span>
              </div>
            </div>

            <div>
              <label className="text-sm text-muted-foreground">Client Billable</label>
              <div className="mt-1">
                <Badge variant={request.clientBillable ? 'default' : 'outline'}>
                  {request.clientBillable ? 'Yes' : 'No'}
                </Badge>
              </div>
            </div>
          </div>

          <Separator />

          {/* Travel Options */}
          <div>
            <label className="text-sm text-muted-foreground">Selected Travel Options</label>
            <div className="mt-2 flex flex-wrap gap-2">
              {request.travelOptions.map(option => {
                const Icon = travelOptionIcons[option] || Car;
                const name = travelOptionNames[option] || option.replace('-', ' ');
                return (
                  <div key={option} className="flex items-center space-x-2 px-3 py-2 bg-[#007BFF]/10 border border-[#007BFF]/20 rounded-lg">
                    <Icon className="h-4 w-4 text-[#007BFF]" />
                    <span className="text-sm text-[#003366]">{name}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Personal & Business Information */}
      <Card>
        <CardHeader>
          <CardTitle className="text-[#003366]">Personal & Business Information</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="text-sm text-muted-foreground">Traveller</label>
              <p className="mt-1">{request.travellerName}</p>
            </div>
            
            <div>
              <label className="text-sm text-muted-foreground">Approver</label>
              <p className="mt-1">{request.approverName}</p>
            </div>
            
            <div>
              <label className="text-sm text-muted-foreground">Client Name</label>
              <p className="mt-1">{request.clientName}</p>
            </div>
            
            <div>
              <label className="text-sm text-muted-foreground">Time Zone</label>
              <p className="mt-1">{request.timeZone}</p>
            </div>
            
            <div className="md:col-span-2">
              <label className="text-sm text-muted-foreground">Client Address</label>
              <p className="mt-1">{request.clientAddress}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Flight Details */}
      {request.travelOptions.includes('flight') && (
        <Card>
          <CardHeader>
            <CardTitle className="text-[#003366] flex items-center space-x-2">
              <Plane className="h-5 w-5" />
              <span>Flight Details</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="text-sm text-muted-foreground">Trip Type</label>
                <p className="mt-1 capitalize">{request.tripType.replace('-', ' ')}</p>
              </div>
              
              <div>
                <label className="text-sm text-muted-foreground">Departure Date</label>
                <p className="mt-1">
                  {request.departureDate ? format(request.departureDate, "PPP 'at' HH:mm") : 'Not set'}
                </p>
              </div>
              
              {request.tripType === 'round-trip' && request.returnDate && (
                <div>
                  <label className="text-sm text-muted-foreground">Return Date</label>
                  <p className="mt-1">
                    {format(request.returnDate, "PPP 'at' HH:mm")}
                  </p>
                </div>
              )}
              
              <div>
                <label className="text-sm text-muted-foreground">From</label>
                <p className="mt-1">{request.departureCity}</p>
              </div>
              
              <div>
                <label className="text-sm text-muted-foreground">To</label>
                <p className="mt-1">{request.arrivalCity}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Booking Details Display */}
      {(request.status === 'booked' || request.status === 'completed') && request.bookingDetails && (
        <BookingDisplay request={request} />
      )}

      {/* Comments and Actions */}
      {(request.managerComments || request.adminComments) && (
        <Card>
          <CardHeader>
            <CardTitle className="text-[#003366]">Comments</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {request.managerComments && (
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <div className="font-medium text-green-800 mb-2">Manager Comments</div>
                <p className="text-sm text-green-700">{request.managerComments}</p>
              </div>
            )}
            {request.adminComments && (
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <div className="font-medium text-blue-800 mb-2">Admin Comments</div>
                <p className="text-sm text-blue-700">{request.adminComments}</p>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Manager Actions */}
      {userRole === 'manager' && request.status === 'pending' && (
        <Card>
          <CardHeader>
            <CardTitle className="text-[#003366]">Manager Actions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="comments">Comments</Label>
              <Textarea
                id="comments"
                placeholder="Add comments about this request..."
                value={comments}
                onChange={(e) => setComments(e.target.value)}
                className="mt-2"
              />
            </div>
            
            <div className="flex gap-4">
              <Button
                onClick={handleApprove}
                disabled={isProcessing}
                className="bg-green-600 hover:bg-green-700"
              >
                <CheckCircle className="w-4 h-4 mr-2" />
                {isProcessing ? 'Processing...' : 'Approve Request'}
              </Button>
              
              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="destructive" disabled={isProcessing}>
                    <X className="w-4 h-4 mr-2" />
                    Reject Request
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Reject Travel Request</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4">
                    <Alert>
                      <AlertTriangle className="h-4 w-4" />
                      <AlertDescription>
                        Are you sure you want to reject this travel request? This action cannot be undone.
                      </AlertDescription>
                    </Alert>
                    <div>
                      <Label htmlFor="reject-reason">Reason for rejection</Label>
                      <Textarea
                        id="reject-reason"
                        placeholder="Please provide a reason for rejection..."
                        value={comments}
                        onChange={(e) => setComments(e.target.value)}
                        className="mt-2"
                        required
                      />
                    </div>
                    <div className="flex gap-4">
                      <Button
                        onClick={handleReject}
                        disabled={isProcessing || !comments.trim()}
                        variant="destructive"
                      >
                        {isProcessing ? 'Processing...' : 'Confirm Rejection'}
                      </Button>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Admin Actions */}
      {userRole === 'admin' && (
        <>
          {request.status === 'manager-approved' && (
            <Card>
              <CardHeader>
                <CardTitle className="text-[#003366]">Admin Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="admin-comments">Processing Notes</Label>
                  <Textarea
                    id="admin-comments"
                    placeholder="Add notes about the booking process..."
                    value={comments}
                    onChange={(e) => setComments(e.target.value)}
                    className="mt-2"
                  />
                </div>
                
                <Button
                  onClick={handleStartBooking}
                  disabled={isProcessing}
                  className="bg-[#007BFF] hover:bg-[#0056B3]"
                >
                  <Clock className="w-4 h-4 mr-2" />
                  {isProcessing ? 'Processing...' : 'Start Booking Process'}
                </Button>
              </CardContent>
            </Card>
          )}

          {request.status === 'admin-processing' && !showBookingForm && (
            <Card>
              <CardHeader>
                <CardTitle className="text-[#003366]">Booking Management</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8">
                  <p className="text-muted-foreground mb-4">
                    Complete the booking details for all selected travel options and upload supporting documents.
                  </p>
                  <Button
                    onClick={() => setShowBookingForm(true)}
                    className="bg-[#007BFF] hover:bg-[#0056B3]"
                  >
                    <FileText className="w-4 h-4 mr-2" />
                    Manage Booking Details
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {request.status === 'admin-processing' && showBookingForm && (
            <BookingManagement
              request={request}
              onSave={handleSaveBookingDetails}
              isProcessing={isProcessing}
            />
          )}
        </>
      )}
    </div>
  );
}