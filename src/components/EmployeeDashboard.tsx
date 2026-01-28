import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { TravelRequestDetails } from './TravelRequestDetails';
import { getRequestsByEmployee } from './mockData';
import { Search, Calendar, MapPin, Eye, ArrowLeft } from 'lucide-react';
import { format } from 'date-fns';

interface EmployeeDashboardProps {
  currentUser: {
    id: string;
    name: string;
    role: string;
  };
}

export function EmployeeDashboard({ currentUser }: EmployeeDashboardProps) {
  const [selectedRequestId, setSelectedRequestId] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  
  const requests = getRequestsByEmployee(currentUser.id);
  
  const filteredRequests = requests.filter(request =>
    request.clientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    request.travellerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    request.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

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
      case 'completed':
        return 'bg-gray-100 text-gray-800 border-gray-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'pending':
        return 'Pending Approval';
      case 'manager-approved':
        return 'Approved';
      case 'manager-rejected':
        return 'Rejected';
      case 'admin-processing':
        return 'Being Processed';
      case 'booked':
        return 'Booked';
      case 'completed':
        return 'Completed';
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
          Back to My Requests
        </Button>
        <TravelRequestDetails 
          requestId={selectedRequestId} 
          userRole="employee"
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
            <Eye className="w-5 h-5" />
            My Travel Requests
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-4">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                placeholder="Search by client, traveler, or request ID..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <span>Total: {requests.length}</span>
              <span>|</span>
              <span>Filtered: {filteredRequests.length}</span>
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
                  ? "You haven't submitted any travel requests yet."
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
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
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
                        <span className="text-muted-foreground">Submitted:</span>
                        <span>{format(request.submittedAt, 'MMM dd, yyyy')}</span>
                      </div>
                    </div>
                    
                    <div className="flex flex-wrap gap-2 mb-4">
                      {request.travelOptions.map((option) => (
                        <Badge key={option} variant="secondary" className="text-xs">
                          {option.replace('-', ' ')}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setSelectedRequestId(request.id)}
                    className="ml-4"
                  >
                    <Eye className="w-4 h-4 mr-2" />
                    View Details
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