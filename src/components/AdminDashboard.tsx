import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { TravelRequestDetails } from './TravelRequestDetails';
import { getRequestsForAdmin } from './mockData';
import { Search, Calendar, MapPin, Settings, ArrowLeft, Plane, Building, Car, Truck, Plus } from 'lucide-react';
import { format } from 'date-fns';

interface AdminDashboardProps {
  currentUser: {
    id: string;
    name: string;
    role: string;
  };
}

export function AdminDashboard({ currentUser }: AdminDashboardProps) {
  const [selectedRequestId, setSelectedRequestId] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  
  const requests = getRequestsForAdmin();
  
  const filteredRequests = requests.filter(request =>
    request.employeeName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    request.clientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    request.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'manager-approved':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'admin-processing':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'manager-approved':
        return 'Ready for Booking';
      case 'admin-processing':
        return 'Processing';
      default:
        return status;
    }
  };

  if (selectedRequestId) {
    return (
      <div>
        <Button
          variant="outline"
          onClick={() => setSelectedRequestId(null)}
          className="mb-6"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Booking Queue
        </Button>
        <TravelRequestDetails 
          requestId={selectedRequestId} 
          userRole="admin"
          onClose={() => setSelectedRequestId(null)}
        />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card>
        <CardHeader>
          <CardTitle className="text-[#003366] flex items-center gap-2">
            <Settings className="w-5 h-5" />
            Travel Booking Management
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-4">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Input
                  placeholder="Search by employee, client, or request ID..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Button
                variant="outline"
                className="border-blue-200 text-blue-700 hover:bg-blue-50"
                onClick={() => {
                  // Quick company vehicle booking action
                  console.log('Quick Company Vehicle Booking');
                }}
              >
                <Truck className="w-4 h-4 mr-2" />
                Quick Company Vehicle
              </Button>
              <div className="text-sm text-muted-foreground">
                Total Requests: {requests.length}
              </div>
              <div className="flex gap-2">
                <Badge className="bg-green-100 text-green-800 border-green-200">
                  Ready: {requests.filter(r => r.status === 'manager-approved').length}
                </Badge>
                <Badge className="bg-blue-100 text-blue-800 border-blue-200">
                  Processing: {requests.filter(r => r.status === 'admin-processing').length}
                </Badge>
              </div>
            </div>
          </div>
          
          {/* Company Vehicle Requests Summary */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Truck className="w-4 h-4 text-blue-700" />
                </div>
                <div>
                  <h4 className="text-sm font-medium text-blue-900">Company Vehicle Requests</h4>
                  <p className="text-xs text-blue-700">
                    {requests.filter(r => r.travelOptions.includes('company-vehicle')).length} requests need company vehicles
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Badge className="bg-blue-100 text-blue-800 border-blue-300">
                  Active Fleet Available
                </Badge>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Request Cards */}
      <div className="grid grid-cols-1 gap-4">
        {filteredRequests.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <div className="text-muted-foreground">
                {requests.length === 0 
                  ? "No approved travel requests require booking."
                  : "No requests match your search criteria."
                }
              </div>
            </CardContent>
          </Card>
        ) : (
          filteredRequests.map((request) => (
            <Card key={request.id} className="hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <h3 className="text-lg font-medium text-[#003366]">
                        {request.id}
                      </h3>
                      <Badge className={`${getStatusColor(request.status)} border`}>
                        {getStatusLabel(request.status)}
                      </Badge>
                      <Badge variant="outline" className="text-xs">
                        {request.travelType === 'international' ? 'International' : 'Domestic'}
                      </Badge>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
                      <div className="flex items-center gap-2 text-sm">
                        <span className="text-muted-foreground">Employee:</span>
                        <span className="font-medium">{request.employeeName}</span>
                      </div>
                      
                      <div className="flex items-center gap-2 text-sm">
                        <MapPin className="w-4 h-4 text-muted-foreground" />
                        <span className="text-muted-foreground">Client:</span>
                        <span>{request.clientName}</span>
                      </div>
                      
                      <div className="flex items-center gap-2 text-sm">
                        <Calendar className="w-4 h-4 text-muted-foreground" />
                        <span className="text-muted-foreground">Travel:</span>
                        <span>
                          {format(request.travelStartDate, 'MMM dd')} - {format(request.travelEndDate, 'MMM dd, yyyy')}
                        </span>
                      </div>

                      <div className="flex items-center gap-2 text-sm">
                        <span className="text-muted-foreground">Approved:</span>
                        <span>{format(request.lastUpdated, 'MMM dd, yyyy')}</span>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex flex-wrap gap-2">
                        {request.travelOptions.map((option) => {
                          const getOptionIcon = (opt: string) => {
                            switch (opt) {
                              case 'flight':
                                return <Plane className="w-3 h-3 mr-1" />;
                              case 'hotel':
                                return <Building className="w-3 h-3 mr-1" />;
                              case 'company-vehicle':
                                return <Truck className="w-3 h-3 mr-1" />;
                              case 'self-vehicle':
                                return <Car className="w-3 h-3 mr-1" />;
                              default:
                                return <Plane className="w-3 h-3 mr-1" />;
                            }
                          };

                          const getOptionColor = (opt: string) => {
                            switch (opt) {
                              case 'company-vehicle':
                                return 'bg-blue-50 text-blue-700 border-blue-200';
                              default:
                                return '';
                            }
                          };

                          return (
                            <Badge 
                              key={option} 
                              variant="secondary" 
                              className={`text-xs ${getOptionColor(option)}`}
                            >
                              {getOptionIcon(option)}
                              {option === 'company-vehicle' ? 'Company Vehicle' : option.replace('-', ' ')}
                            </Badge>
                          );
                        })}
                      </div>
                      
                      {request.clientBillable && (
                        <Badge variant="outline" className="text-xs bg-green-50 text-green-700 border-green-200">
                          Client Billable
                        </Badge>
                      )}
                    </div>

                    {request.managerComments && (
                      <div className="bg-green-50 border border-green-200 rounded-lg p-3 mb-3">
                        <div className="text-xs text-muted-foreground mb-1">Manager Comments:</div>
                        <div className="text-sm text-green-800">{request.managerComments}</div>
                      </div>
                    )}
                  </div>
                  
                  <Button
                    onClick={() => setSelectedRequestId(request.id)}
                    className="ml-4 bg-[#007BFF] hover:bg-[#0056B3]"
                  >
                    {request.status === 'manager-approved' ? 'Start Booking' : 'View Details'}
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}